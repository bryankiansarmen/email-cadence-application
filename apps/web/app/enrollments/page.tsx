'use client';

import { useQuery } from '@tanstack/react-query';
import { fetcher } from '@/lib/api';
import Link from 'next/link';
import { Plus, Users } from 'lucide-react';

export default function EnrollmentsPage() {
    const { data: enrollmentIds, isLoading, error } = useQuery<string[]>({
        queryKey: ['enrollments'],
        queryFn: () => fetcher('/enrollments'),
    });

    if (isLoading) return <div className="p-8 text-center">Loading enrollments...</div>;
    if (error) return <div className="p-8 text-center text-red-500">Error loading enrollments</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold flex items-center">
                    <Users className="w-6 h-6 mr-2" /> Enrollments
                </h1>
                <Link
                    href="/enrollments/new"
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center"
                >
                    <Plus className="w-4 h-4 mr-2" /> Enroll Contact
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow border overflow-hidden dark:bg-gray-800 dark:border-gray-700">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-900">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                        {enrollmentIds?.map((id) => (
                            <tr key={id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                                    {id}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    <Link href={`/enrollments/${id}`} className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                                        View Details
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {enrollmentIds?.length === 0 && (
                            <tr>
                                <td colSpan={2} className="px-6 py-4 text-center text-gray-500">
                                    No enrollments found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
