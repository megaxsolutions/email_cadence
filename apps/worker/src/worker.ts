import { Worker, NativeConnection } from '@temporalio/worker';
import * as activities from './activities';

// Temporal configuration - can be set via environment variables
const TEMPORAL_ADDRESS = process.env.TEMPORAL_ADDRESS || 'localhost:7233';
const TEMPORAL_NAMESPACE = process.env.TEMPORAL_NAMESPACE || 'default';
const TASK_QUEUE = process.env.TASK_QUEUE || 'email-cadence-queue';

async function run() {
  console.log('🚀 Starting Temporal Worker...');
  console.log(`   Temporal Address: ${TEMPORAL_ADDRESS}`);
  console.log(`   Namespace: ${TEMPORAL_NAMESPACE}`);
  console.log(`   Task Queue: ${TASK_QUEUE}`);

  try {
    // Connect to Temporal server
    const connection = await NativeConnection.connect({
      address: TEMPORAL_ADDRESS,
    });

    // Create and run the worker
    const worker = await Worker.create({
      connection,
      namespace: TEMPORAL_NAMESPACE,
      taskQueue: TASK_QUEUE,
      workflowsPath: require.resolve('./workflows'),
      activities,
    });

    console.log('✅ Worker started successfully!');
    console.log('   Waiting for workflow tasks...\n');

    await worker.run();
  } catch (error) {
    console.error('❌ Error starting worker:', error);
    process.exit(1);
  }
}

run().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
