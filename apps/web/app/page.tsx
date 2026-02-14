import Link from 'next/link';
import { Mail, List, PlusCircle, Activity } from 'lucide-react';

export default function Home() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
                <div className="flex items-center mb-4">
                    <List className="w-6 h-6 mr-2 text-blue-500" />
                    <h2 className="text-xl font-semibold">Cadences</h2>
                </div>
                <p className="text-gray-600 mb-4 dark:text-gray-300">Manage your email sequences and templates.</p>
                <div className="flex space-x-4">
                    <Link
                        href="/cadences"
                        className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white"
                    >
                        View All
                    </Link>
                    <Link
                        href="/cadences/new"
                        className="flex-1 text-center bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
                    >
                        Create New
                    </Link>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
                <div className="flex items-center mb-4">
                    <Activity className="w-6 h-6 mr-2 text-green-500" />
                    <h2 className="text-xl font-semibold">Enrollments</h2>
                </div>
                <p className="text-gray-600 mb-4 dark:text-gray-300">Track active contacts in your cadences.</p>
                <div className="flex space-x-4">
                    <Link
                        href="/enrollments"
                        className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white"
                    >
                        View All
                    </Link>
                    <Link
                        href="/enrollments/new"
                        className="flex-1 text-center bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded"
                    >
                        Enroll Contact
                    </Link>
                </div>
            </div>
        </div>
    );
}
