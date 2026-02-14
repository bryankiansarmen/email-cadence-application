'use client';

import { use, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetcher } from '@/lib/api';
import { Cadence } from '@email-cadence/types';
import CadenceForm from '../../../components/cadence-form';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function EditCadencePage({ params }: { params: Promise<{ id: string }> }) {
    const unwrappedParams = use(params);

    const { data: cadence, isLoading, error } = useQuery<Cadence>({
        queryKey: ['cadence', unwrappedParams.id],
        queryFn: () => fetcher(`/cadences/${unwrappedParams.id}`),
    });

    if (isLoading) return <div className="p-8 text-center">Loading cadence...</div>;
    if (error) return <div className="p-8 text-center text-red-500">Error loading cadence</div>;
    if (!cadence) return <div className="p-8 text-center">Cadence not found</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/cadences" className="text-gray-500 hover:text-gray-700">
                    <ChevronLeft className="w-6 h-6" />
                </Link>
                <h1 className="text-2xl font-bold">Edit Cadence: {cadence.name}</h1>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border dark:bg-gray-800 dark:border-gray-700">
                <CadenceForm initialData={cadence} />
            </div>
        </div>
    );
}
