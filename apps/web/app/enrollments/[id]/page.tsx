'use client';

import { useState, use } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetcher } from '@/lib/api';
import { Enrollment, Cadence, Step } from '@email-cadence/types';
import StepList from '../../components/step-list';
import { RefreshCw, ArrowRight } from 'lucide-react';

export default function EnrollmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const unwrappedParams = use(params);
    const queryClient = useQueryClient();
    const [targetCadenceId, setTargetCadenceId] = useState('');
    const [isUpdating, setIsUpdating] = useState(false);

    const { data: enrollment, isLoading: isLoadingEnrollment, error } = useQuery<Enrollment>({
        queryKey: ['enrollment', unwrappedParams.id],
        queryFn: () => fetcher(`/enrollments/${unwrappedParams.id}`),
        refetchInterval: 1000, // Poll every second to see progress
    });

    const { data: cadences } = useQuery<Cadence[]>({
        queryKey: ['cadences'],
        queryFn: () => fetcher('/cadences'),
        enabled: isUpdating,
    });

    const updateMutation = useMutation({
        mutationFn: async (cadenceId: string) => {
            return fetcher(`/enrollments/${unwrappedParams.id}/update-cadence`, {
                method: 'POST',
                body: JSON.stringify({ cadenceId }),
            });
        },
        onSuccess: () => {
            setIsUpdating(false);
            setTargetCadenceId('');
            queryClient.invalidateQueries({ queryKey: ['enrollment', unwrappedParams.id] });
            alert('Update signal sent!');
        },
    });

    if (isLoadingEnrollment) return <div className="p-8 text-center">Loading enrollment...</div>;
    if (error) return <div className="p-8 text-center text-red-500">Error loading enrollment</div>;
    if (!enrollment) return <div className="p-8 text-center">Enrollment not found</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-2xl font-bold mb-2">Enrollment Details</h1>
                    <p className="text-gray-600 dark:text-gray-400">ID: {enrollment.id}</p>
                </div>
                <div className={`px-4 py-2 rounded-full font-bold text-sm ${enrollment.status === 'RUNNING' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                    enrollment.status === 'COMPLETED' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                        'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                    {enrollment.status}
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow border dark:bg-gray-800 dark:border-gray-700">
                        <h2 className="text-xl font-semibold mb-4">Contact Info</h2>
                        <p><span className="font-medium">Email:</span> {enrollment.contactEmail}</p>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow border dark:bg-gray-800 dark:border-gray-700">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold">Current Cadence Steps</h2>
                            {!isUpdating ? (
                                <button
                                    onClick={() => setIsUpdating(true)}
                                    disabled={enrollment.status !== 'RUNNING'}
                                    className="text-sm bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 disabled:opacity-50"
                                >
                                    Update Cadence
                                </button>
                            ) : (
                                <button
                                    onClick={() => setIsUpdating(false)}
                                    className="text-sm text-gray-500 hover:text-gray-700"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>

                        {isUpdating && (
                            <div className="mb-6 p-4 bg-purple-50 rounded border border-purple-200 dark:bg-purple-900/20 dark:border-purple-800">
                                <h3 className="font-semibold mb-2">Select new cadence definition</h3>
                                <div className="flex gap-2">
                                    <select
                                        value={targetCadenceId}
                                        onChange={(e) => setTargetCadenceId(e.target.value)}
                                        className="flex-1 p-2 border rounded dark:bg-gray-900 dark:border-gray-700"
                                    >
                                        <option value="">-- Choose Cadence --</option>
                                        {cadences?.map(c => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                    <button
                                        onClick={() => updateMutation.mutate(targetCadenceId)}
                                        disabled={!targetCadenceId || updateMutation.isPending}
                                        className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:opacity-50"
                                    >
                                        {updateMutation.isPending ? 'Sending...' : 'Signal Update'}
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 mt-2">
                                    This will send a 'updateCadence' signal to the workflow using the selected cadence's steps.
                                </p>
                            </div>
                        )}

                        <div className="relative">
                            <StepList
                                steps={enrollment.steps || []}
                                currentStepIndex={enrollment.currentStepIndex}
                                status={enrollment.status}
                            />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow border h-fit dark:bg-gray-800 dark:border-gray-700">
                    <h3 className="font-semibold mb-4">Debug Info</h3>
                    <pre className="text-xs bg-gray-100 p-2 rounded overflow-auto dark:bg-gray-900">
                        {JSON.stringify(enrollment, null, 2)}
                    </pre>
                    <div className="mt-4 text-center">
                        <button
                            onClick={() => queryClient.invalidateQueries({ queryKey: ['enrollment', unwrappedParams.id] })}
                            className="flex items-center justify-center w-full py-2 bg-gray-200 hover:bg-gray-300 rounded text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200"
                        >
                            <RefreshCw className="w-4 h-4 mr-2" /> Refresh Status
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
