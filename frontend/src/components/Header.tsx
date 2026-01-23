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
                <div className="header-left">
                    <div className="header-icon">
                        📋
                    </div>
                    <div className="header-title">
                        <h1>Task Manager</h1>
                        {user && <span className="header-email">{user.email}</span>}
                    </div>
                </div>
                <div className="header-actions">
                    {user ? (
                        <button onClick={handleLogout} className="btn btn-ghost">
                            <span>⎋</span> Sign Out
                        </button>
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
