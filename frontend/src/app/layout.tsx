import type { Metadata } from 'next';
import { AuthProvider } from '@/context/AuthContext';
import { ToastContainer } from '@/components/Toast';
import { Header } from '@/components/Header';
import './globals.css';

export const metadata: Metadata = {
    title: 'TaskMaster - Manage Your Tasks',
    description: 'A modern task management system built with Next.js and TypeScript',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>
                    <Header />
                    {children}
                    <ToastContainer />
                </AuthProvider>
            </body>
        </html>
    );
}
