import { proxyActivities, defineSignal, defineQuery, setHandler, sleep, workflowInfo } from '@temporalio/workflow';
import type * as activities from './activities';
import { Cadence, Step, Enrollment } from '@email-cadence/types';

const { sendEmail } = proxyActivities<typeof activities>({
    startToCloseTimeout: '1 minute',
});

// Signals
export const updateCadenceSignal = defineSignal<[Step[]]>('updateCadence');

// Queries
export const getStateQuery = defineQuery<Enrollment>('getState');

export interface WorkflowInput {
    cadence: Cadence;
    contactEmail: string;
}

export async function emailCadenceWorkflow(input: WorkflowInput): Promise<void> {
    let currentStepIndex = 0;
    let steps = input.cadence.steps;
    let stepsVersion = 0;
    let status: 'RUNNING' | 'COMPLETED' | 'FAILED' = 'RUNNING';

    // Query Handler
    setHandler(getStateQuery, () => ({
        id: workflowInfo().workflowId,
        cadenceId: input.cadence.id,
        contactEmail: input.contactEmail,
        currentStepIndex,
        status,
        stepsVersion,
        steps,
    }));

    // Signal Handler
    setHandler(updateCadenceSignal, (newSteps: Step[]) => {
        console.log('Received updateCadence signal');
        steps = newSteps;
        stepsVersion++;
    });

    try {
        while (currentStepIndex < steps.length) {
            const step = steps[currentStepIndex];

            if (step.type === 'SEND_EMAIL') {
                await sendEmail(step, input.contactEmail);
            } else if (step.type === 'WAIT') {
                if (step.seconds) {
                    await sleep(step.seconds * 1000);
                }
            }

            // Check if steps changed and if we are still within bounds
            if (currentStepIndex >= steps.length) {
                break;
            }

            currentStepIndex++;
        }
        status = 'COMPLETED';
    } catch (err) {
        status = 'FAILED';
        throw err;
    }
}
