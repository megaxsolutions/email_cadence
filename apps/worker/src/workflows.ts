import {
  proxyActivities,
  defineSignal,
  defineQuery,
  setHandler,
  sleep,
  condition,
} from '@temporalio/workflow';
import type { CadenceStep, WorkflowInput, WorkflowState, EmailResult } from './types';

// Proxy activities with a timeout
const { sendEmail } = proxyActivities<{
  sendEmail(email: string, subject: string, body: string): Promise<EmailResult>;
}>({
  startToCloseTimeout: '10 seconds',
});

// Define signals and queries
export const updateCadenceSignal = defineSignal<[CadenceStep[]]>('updateCadence');
export const getStateQuery = defineQuery<WorkflowState>('getState');

export async function emailCadenceWorkflow(input: WorkflowInput): Promise<void> {
  let steps = input.steps;
  let currentStepIndex = 0;
  let stepsVersion = 1;
  type Status = 'RUNNING' | 'COMPLETED' | 'FAILED';
  let status: Status = 'RUNNING';
  const completedSteps = new Set<number>();

  // Handler for updating cadence mid-workflow
  setHandler(updateCadenceSignal, (newSteps: CadenceStep[]) => {
    console.log(`🔄 Received updateCadence signal. Current step: ${currentStepIndex}`);

    // Keep track of already completed steps
    // The completed steps remain completed

    // Update steps
    steps = newSteps;
    stepsVersion++;

    console.log(`   New steps count: ${newSteps.length}`);
    console.log(`   Steps version: ${stepsVersion}`);

    // If new steps length <= currentStepIndex, mark workflow as completed
    if (newSteps.length <= currentStepIndex) {
      status = 'COMPLETED' as Status;
      console.log(`   ✅ Workflow marked as COMPLETED (no more steps)`);
    }
  });

  // Handler for state query
  setHandler(getStateQuery, (): WorkflowState => {
    return {
      currentStepIndex,
      stepsVersion,
      status,
    };
  });

  // Execute steps sequentially
  while (currentStepIndex < steps.length && status === 'RUNNING') {
    const step = steps[currentStepIndex];

    // Check if this step was already completed before an update
    if (!completedSteps.has(currentStepIndex)) {
      console.log(`\n▶️  Executing step ${currentStepIndex + 1}/${steps.length} (${step.type})`);

      try {
        if (step.type === 'SEND_EMAIL') {
          if (!step.subject || !step.body) {
            console.error('❌ SEND_EMAIL step missing subject or body');
            status = 'FAILED' as Status;
            break;
          }

          await sendEmail(input.contactEmail, step.subject, step.body);
        } else if (step.type === 'WAIT') {
          if (!step.seconds) {
            console.error('❌ WAIT step missing seconds');
            status = 'FAILED' as Status;
            break;
          }

          console.log(`⏳ Waiting for ${step.seconds} seconds...`);
          await sleep(`${step.seconds} seconds`);
          console.log(`✅ Wait completed`);
        }

        // Mark this step as completed
        completedSteps.add(currentStepIndex);
      } catch (error) {
        console.error(`❌ Error executing step ${currentStepIndex}:`, error);
        status = 'FAILED' as Status;
        break;
      }
    } else {
      console.log(`⏭️  Step ${currentStepIndex} already completed, skipping`);
    }

    currentStepIndex++;

    // Check if workflow was marked completed due to update
    if ((status as Status) === 'COMPLETED') {
      break;
    }
  }

  // Mark as completed if we've finished all steps
  if (currentStepIndex >= steps.length && (status as Status) === 'RUNNING') {
    status = 'COMPLETED' as Status;
    console.log('\n🎉 All steps completed successfully!');
  }

  console.log(`\n📊 Final status: ${status}`);
}
