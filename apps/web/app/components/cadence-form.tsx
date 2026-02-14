'use client';

import { useState } from 'react';
import { Step } from '@email-cadence/types';
import { Plus, Trash, Mail, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { fetcher } from '@/lib/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Cadence } from '@email-cadence/types';

export default function CadenceForm({ initialData }: { initialData?: Cadence }) {
    const queryClient = useQueryClient();
    const router = useRouter();
    const [name, setName] = useState(initialData?.name || '');
    const [steps, setSteps] = useState<Step[]>(initialData?.steps || []);

    const addStep = (type: 'SEND_EMAIL' | 'WAIT') => {
        const newStep: Step = type === 'SEND_EMAIL'
            ? { id: Date.now().toString(), type, subject: '', body: '' }
            : { id: Date.now().toString(), type, seconds: 0 };
        setSteps([...steps, newStep]);
    };

    const updateStep = (index: number, updates: Partial<Step>) => {
        const newSteps = [...steps];
        newSteps[index] = { ...newSteps[index], ...updates } as Step;
        setSteps(newSteps);
    };

    const removeStep = (index: number) => {
        setSteps(steps.filter((_, i) => i !== index));
    };

    const mutation = useMutation({
        mutationFn: async (data: { name: string; steps: Step[] }) => {
            const url = initialData ? `/cadences/${initialData.id}` : '/cadences';
            const method = initialData ? 'PUT' : 'POST';
            return fetcher(url, {
                method,
                body: JSON.stringify(data),
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cadences'] });
            if (initialData) {
                queryClient.invalidateQueries({ queryKey: ['cadence', initialData.id] });
            }
            router.push('/cadences');
            router.refresh();
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name) return alert('Name is required');
        if (steps.length === 0) return alert('At least one step is required');
        mutation.mutate({ name, steps });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
            <div>
                <label className="block text-sm font-medium mb-1">Cadence Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                    placeholder="e.g., Welcome Series"
                />
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-medium">Steps</h3>
                {steps.map((step, index) => (
                    <div key={step.id} className="border p-4 rounded bg-gray-50 flex gap-4 dark:bg-gray-800 dark:border-gray-700">
                        <span className="font-bold text-gray-400 mt-2">{index + 1}</span>
                        <div className="flex-1 space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-sm flex items-center">
                                    {step.type === 'SEND_EMAIL' ? <Mail className="w-4 h-4 mr-2" /> : <Clock className="w-4 h-4 mr-2" />}
                                    {step.type}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => removeStep(index)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    <Trash className="w-4 h-4" />
                                </button>
                            </div>

                            {step.type === 'SEND_EMAIL' && (
                                <>
                                    <input
                                        type="text"
                                        placeholder="Subject"
                                        value={step.subject || ''}
                                        onChange={(e) => updateStep(index, { subject: e.target.value })}
                                        className="w-full p-2 border rounded text-sm dark:bg-gray-900 dark:border-gray-700"
                                    />
                                    <textarea
                                        placeholder="Body"
                                        value={step.body || ''}
                                        onChange={(e) => updateStep(index, { body: e.target.value })}
                                        className="w-full p-2 border rounded text-sm dark:bg-gray-900 dark:border-gray-700"
                                        rows={3}
                                    />
                                </>
                            )}

                            {step.type === 'WAIT' && (
                                <div className="flex items-center gap-2">
                                    <span className="text-sm">Wait</span>
                                    <input
                                        type="number"
                                        value={step.seconds || 0}
                                        onChange={(e) => updateStep(index, { seconds: parseInt(e.target.value) || 0 })}
                                        className="w-24 p-2 border rounded text-sm dark:bg-gray-900 dark:border-gray-700"
                                    />
                                    <span className="text-sm">seconds</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {steps.length === 0 && (
                    <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded text-gray-500">
                        No steps yet. Add one below.
                    </div>
                )}

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => addStep('SEND_EMAIL')}
                        className="flex-1 py-2 border-2 border-blue-500 text-blue-500 rounded hover:bg-blue-50 font-medium flex justify-center items-center"
                    >
                        <Plus className="w-4 h-4 mr-2" /> Add Email
                    </button>
                    <button
                        type="button"
                        onClick={() => addStep('WAIT')}
                        className="flex-1 py-2 border-2 border-orange-500 text-orange-500 rounded hover:bg-orange-50 font-medium flex justify-center items-center"
                    >
                        <Plus className="w-4 h-4 mr-2" /> Add Wait
                    </button>
                </div>
            </div>

            <div className="pt-4 border-t">
                <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                >
                    {mutation.isPending ? (initialData ? 'Updating...' : 'Creating...') : (initialData ? 'Update Cadence' : 'Create Cadence')}
                </button>
            </div>
        </form>
    );
}
