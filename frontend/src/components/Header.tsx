'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export const Header: React.FC = () => {
    const { user, logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
            window.location.href = '/login';
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <header className="header">
            <div className="container header-content">
                <Link href={user ? '/dashboard' : '/'}>
                    <h1>✓ TaskMaster</h1>
                </Link>
                <div className="header-actions">
                    {user ? (
                        <>
                            <span style={{ color: 'var(--text-secondary)' }}>
                                Welcome, {user.name}
                            </span>
                            <button onClick={handleLogout} className="btn btn-ghost">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/login">
                                <button className="btn btn-ghost">Login</button>
                            </Link>
                            <Link href="/register">
                                <button className="btn btn-primary">Sign Up</button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};
