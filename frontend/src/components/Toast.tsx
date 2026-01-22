'use client';

import React, { useState, useEffect } from 'react';

type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
    message: string;
    type: ToastType;
    onClose: () => void;
    duration?: number;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div className={`toast toast-${type}`}>
            <p>{message}</p>
        </div>
    );
};

interface ToastOptions {
    message: string;
    type: ToastType;
}

let toastCallback: ((options: ToastOptions) => void) | null = null;

export const showToast = (message: string, type: ToastType = 'info') => {
    if (toastCallback) {
        toastCallback({ message, type });
    }
};

export const ToastContainer: React.FC = () => {
    const [toast, setToast] = useState<ToastOptions | null>(null);

    useEffect(() => {
        toastCallback = (options: ToastOptions) => {
            setToast(options);
        };

        return () => {
            toastCallback = null;
        };
    }, []);

    if (!toast) return null;

    return (
        <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
        />
    );
};
