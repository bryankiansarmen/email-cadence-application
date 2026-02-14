import { Step } from '@email-cadence/types';
import { Mail, Clock } from 'lucide-react';

export default function StepList({
    steps,
    currentStepIndex,
    status
}: {
    steps: Step[];
    currentStepIndex?: number;
    status?: string;
}) {
    if (!steps || steps.length === 0) {
        return <div className="text-gray-500 italic">No steps defined.</div>;
    }

    return (
        <div className="space-y-4">
            {steps.map((step, index) => {
                const isActive = (status?.toUpperCase() === 'RUNNING') && (index === currentStepIndex);
                const isCompleted = (status?.toUpperCase() === 'COMPLETED') || (index < (currentStepIndex ?? 0));

                return (
                    <div
                        key={step.id}
                        className={`relative border-2 p-4 rounded-lg shadow-sm flex items-start transition-all duration-300 ${isActive
                            ? 'bg-blue-50 border-blue-500 dark:bg-blue-900/40 dark:border-blue-500 ring-1 ring-blue-500 scale-[1.02]'
                            : 'bg-white border-gray-100 dark:bg-gray-800 dark:border-gray-700'
                            }`}
                    >
                        {isActive && (
                            <div className="absolute -top-3 -right-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg animate-pulse uppercase tracking-wider">
                                Active Step
                            </div>
                        )}
                        <div className="mr-4 mt-1">
                            <span className={`flex items-center justify-center w-6 h-6 rounded-full text-sm font-bold ${isActive
                                ? 'bg-blue-600 text-white'
                                : isCompleted
                                    ? 'bg-green-500 text-white'
                                    : 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                                }`}>
                                {isCompleted && !isActive ? '✓' : index + 1}
                            </span>
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center mb-2">
                                {step.type === 'SEND_EMAIL' ? (
                                    <Mail className="w-4 h-4 mr-2 text-blue-500" />
                                ) : (
                                    <Clock className="w-4 h-4 mr-2 text-orange-500" />
                                )}
                                <span className="font-semibold text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400">
                                    {step.type.replace('_', ' ')}
                                </span>
                            </div>

                            {step.type === 'SEND_EMAIL' && (
                                <div>
                                    <p className="font-medium">{step.subject}</p>
                                    <p className="text-gray-600 text-sm mt-1 dark:text-gray-400">{step.body}</p>
                                </div>
                            )}

                            {step.type === 'WAIT' && (
                                <p className="text-gray-700 dark:text-gray-300">Wait for {step.seconds} seconds</p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
