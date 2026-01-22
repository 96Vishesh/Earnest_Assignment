'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function HomePage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && user) {
            router.push('/dashboard');
        }
    }, [user, isLoading, router]);

    if (isLoading) {
        return (
            <div className="loading" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
            <h1 style={{
                fontSize: '4rem',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, var(--primary-light), var(--primary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
            }}>
                Welcome to TaskMaster
            </h1>
            <p style={{
                fontSize: '1.25rem',
                color: 'var(--text-secondary)',
                marginBottom: '3rem',
                maxWidth: '600px',
                margin: '0 auto 3rem auto'
            }}>
                Your modern task management solution. Organize, track, and complete your tasks with ease.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/register">
                    <button className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '0.875rem 2rem' }}>
                        Get Started
                    </button>
                </Link>
                <Link href="/login">
                    <button className="btn btn-ghost" style={{ fontSize: '1.125rem', padding: '0.875rem 2rem' }}>
                        Sign In
                    </button>
                </Link>
            </div>

            <div style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', maxWidth: '900px', margin: '5rem auto 0' }}>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Easy Task Management</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Create, edit, and organize your tasks effortlessly</p>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Smart Filtering</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Find tasks quickly with search and filters</p>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Secure & Private</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Your data is protected with JWT authentication</p>
                </div>
            </div>
        </div>
    );
}
