'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
import { fetcher } from '@/lib/api';
import { Cadence } from '@email-cadence/types';

export default function NewEnrollmentPage() {
    const router = useRouter();
    const [cadenceId, setCadenceId] = useState('');
    const [contactEmail, setContactEmail] = useState('');

    const { data: cadences, isLoading: isLoadingCadences } = useQuery<Cadence[]>({
        queryKey: ['cadences'],
        queryFn: () => fetcher('/cadences'),
    });

    const mutation = useMutation({
        mutationFn: async (data: { cadenceId: string; contactEmail: string }) => {
            return fetcher<{ id: string }>('/enrollments', {
                method: 'POST',
                body: JSON.stringify(data),
            });
        },
        onSuccess: (data) => {
            router.push(`/enrollments/${data.id}`);
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!cadenceId) return alert('Please select a cadence');
        if (!contactEmail) return alert('Please enter an email');
        mutation.mutate({ cadenceId, contactEmail });
    };

    if (isLoadingCadences) return <div>Loading...</div>;

    return (
        <div className="max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Enroll Contact</h1>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow border dark:bg-gray-800 dark:border-gray-700">
                <div>
                    <label className="block text-sm font-medium mb-1">Select Cadence</label>
                    <select
                        value={cadenceId}
                        onChange={(e) => setCadenceId(e.target.value)}
                        className="w-full p-2 border rounded dark:bg-gray-900 dark:border-gray-700"
                    >
                        <option value="">-- Select a Cadence --</option>
                        {cadences?.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name} ({c.steps?.length} steps)
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Contact Email</label>
                    <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full p-2 border rounded dark:bg-gray-900 dark:border-gray-700"
                        placeholder="contact@example.com"
                    />
                </div>

                <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
                >
                    {mutation.isPending ? 'Enrolling...' : 'Start Enrollment'}
                </button>
            </form>
        </div>
    );
}
