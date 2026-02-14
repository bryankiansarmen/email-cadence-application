'use client';

import { useQuery } from '@tanstack/react-query';
import { fetcher } from '@/lib/api';
import { Cadence } from '@email-cadence/types';
import Link from 'next/link';
import { Plus, List } from 'lucide-react';
import StepList from '../components/step-list';

export default function CadencesPage() {
    const { data: cadences, isLoading, error } = useQuery<Cadence[]>({
        queryKey: ['cadences'],
        queryFn: () => fetcher('/cadences'),
    });

    if (isLoading) return <div className="p-8 text-center">Loading cadences...</div>;
    if (error) return <div className="p-8 text-center text-red-500">Error loading cadences</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold flex items-center">
                    <List className="w-6 h-6 mr-2" /> Cadences
                </h1>
                <Link
                    href="/cadences/new"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center"
                >
                    <Plus className="w-4 h-4 mr-2" /> Create New
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {cadences?.map((cadence) => (
                    <div key={cadence.id} className="bg-white p-6 rounded-lg shadow border dark:bg-gray-800 dark:border-gray-700">
                        <h2 className="text-xl font-semibold mb-2">{cadence.name}</h2>
                        <div className="text-sm text-gray-500 mb-4 dark:text-gray-400">
                            {cadence.steps?.length || 0} steps defined
                        </div>

                        <div className="mb-4 max-h-40 overflow-y-auto border-t border-b py-2 dark:border-gray-700">
                            <StepList steps={cadence.steps} />
                        </div>

                        <Link
                            href={`/cadences/${cadence.id}/edit`}
                            className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 rounded text-sm font-semibold dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white"
                        >
                            Edit Cadence
                        </Link>
                    </div>
                ))}
                {cadences?.length === 0 && (
                    <div className="col-span-full text-center py-12 bg-gray-50 rounded-lg dark:bg-gray-800">
                        <p className="text-gray-500">No cadences found. Create your first one!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
