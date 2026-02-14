export type StepType = 'SEND_EMAIL' | 'WAIT';

export interface Step {
    id: string;
    type: StepType;
    subject?: string;
    body?: string;
    seconds?: number;
}

export interface Cadence {
    id: string;
    name: string;
    steps: Step[];
}

export interface Enrollment {
    id: string;
    cadenceId: string;
    contactEmail: string;
    currentStepIndex: number;
    status: 'RUNNING' | 'COMPLETED' | 'FAILED';
    stepsVersion: number;
    steps?: Step[];
}
