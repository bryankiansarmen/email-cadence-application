import { Step } from '@email-cadence/types';

export async function sendEmail(
    step: Step,
    contactEmail: string
): Promise<{ success: boolean; messageId: string; timestamp: number }> {
    console.log(`[ACTIVITY] Sending email to ${contactEmail} for step ${step.id}`);
    console.log(`Subject: ${step.subject}`);
    console.log(`Body: ${step.body}`);

    // Simulate API latency
    await new Promise((resolve) => setTimeout(resolve, 500));

    const result = {
        success: true,
        messageId: `msg_${Date.now()}_${step.id}`,
        timestamp: Date.now(),
    };

    console.log(`[ACTIVITY] Result:`, result);
    return result;
}
