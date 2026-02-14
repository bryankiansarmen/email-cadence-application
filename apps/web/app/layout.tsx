import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import Providers from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Email Cadence App',
    description: 'Manage your email processing cadences',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Providers>
                    <nav className="bg-gray-800 text-white p-4">
                        <div className="container mx-auto flex justify-between items-center">
                            <Link href="/" className="text-xl font-bold">EmailCadenceApp</Link>
                            <div className="space-x-4">
                                <Link href="/cadences" className="hover:text-gray-300">Cadences</Link>
                                <Link href="/enrollments" className="hover:text-gray-300">Enrollments</Link>
                            </div>
                        </div>
                    </nav>
                    <main className="container mx-auto p-4">
                        {children}
                    </main>
                </Providers>
            </body>
        </html>
    );
}
