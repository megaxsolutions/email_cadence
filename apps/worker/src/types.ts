export interface CadenceStep {
  id: string;
  type: 'SEND_EMAIL' | 'WAIT';
  subject?: string;
  body?: string;
  seconds?: number;
}

export interface EmailResult {
  success: boolean;
  messageId: string;
  timestamp: number;
}

export interface WorkflowInput {
  contactEmail: string;
  steps: CadenceStep[];
}

export interface WorkflowState {
  currentStepIndex: number;
  stepsVersion: number;
  status: 'RUNNING' | 'COMPLETED' | 'FAILED';
}
