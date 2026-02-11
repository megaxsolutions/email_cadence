import { Injectable } from '@nestjs/common';
import { Connection, Client, WorkflowHandle } from '@temporalio/client';
import { Enrollment, WorkflowState } from './types';

// Temporal configuration - can be set via environment variables
const TEMPORAL_ADDRESS = process.env.TEMPORAL_ADDRESS || 'localhost:7233';
const TEMPORAL_NAMESPACE = process.env.TEMPORAL_NAMESPACE || 'default';
const TASK_QUEUE = process.env.TASK_QUEUE || 'email-cadence-queue';

@Injectable()
export class EnrollmentService {
  private enrollments: Map<string, Enrollment> = new Map();
  private idCounter = 1;
  private client: Client | null = null;

  async getTemporalClient(): Promise<Client> {
    if (!this.client) {
      const connection = await Connection.connect({ address: TEMPORAL_ADDRESS });
      this.client = new Client({ connection, namespace: TEMPORAL_NAMESPACE });
    }
    return this.client;
  }

  async create(cadenceId: string, contactEmail: string, cadenceSteps: any[]): Promise<Enrollment> {
    const enrollmentId = `enr_${this.idCounter++}`;
    const workflowId = `cadence-workflow-${enrollmentId}`;

    const client = await this.getTemporalClient();

    // Start the workflow
    const handle = await client.workflow.start('emailCadenceWorkflow', {
      taskQueue: TASK_QUEUE,
      workflowId,
      args: [{ contactEmail, steps: cadenceSteps }],
    });

    const enrollment: Enrollment = {
      id: enrollmentId,
      cadenceId,
      contactEmail,
      workflowId,
      currentStepIndex: 0,
      stepsVersion: 1,
      status: 'RUNNING',
    };

    this.enrollments.set(enrollmentId, enrollment);
    return enrollment;
  }

  async findOne(id: string): Promise<Enrollment | undefined> {
    const enrollment = this.enrollments.get(id);
    if (!enrollment) return undefined;

    try {
      const client = await this.getTemporalClient();
      const handle: WorkflowHandle = client.workflow.getHandle(enrollment.workflowId);

      // Query the workflow for current state
      const state = await handle.query<WorkflowState>('getState');

      // Update enrollment with latest state
      enrollment.currentStepIndex = state.currentStepIndex;
      enrollment.stepsVersion = state.stepsVersion;
      enrollment.status = state.status;

      this.enrollments.set(id, enrollment);
    } catch (error) {
      console.error('Error querying workflow:', error);
    }

    return enrollment;
  }

  async updateCadence(enrollmentId: string, newSteps: any[]): Promise<void> {
    const enrollment = this.enrollments.get(enrollmentId);
    if (!enrollment) {
      throw new Error('Enrollment not found');
    }

    const client = await this.getTemporalClient();
    const handle: WorkflowHandle = client.workflow.getHandle(enrollment.workflowId);

    // Send signal to update cadence
    await handle.signal('updateCadence', newSteps);
  }
}
