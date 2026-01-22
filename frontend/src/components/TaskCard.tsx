'use client';

import React from 'react';
import { Task } from '@/types';

interface TaskCardProps {
    task: Task;
    onToggle: (id: string) => void;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onEdit, onDelete }) => {
    const getStatusBadge = (status: Task['status']) => {
        const statusMap = {
            PENDING: { class: 'status-pending', label: 'Pending' },
            IN_PROGRESS: { class: 'status-in-progress', label: 'In Progress' },
            COMPLETED: { class: 'status-completed', label: 'Completed' },
        };
        const { class: className, label } = statusMap[status];
        return <span className={`status-badge ${className}`}>{label}</span>;
    };

    const getPriorityBadge = (priority: Task['priority']) => {
        const priorityMap = {
            LOW: { class: 'priority-low', label: 'Low' },
            MEDIUM: { class: 'priority-medium', label: 'Medium' },
            HIGH: { class: 'priority-high', label: 'High' },
        };
        const { class: className, label } = priorityMap[priority];
        return <span className={`priority-badge ${className}`}>{label}</span>;
    };

    const formatDate = (date: string | null) => {
        if (!date) return null;
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    return (
        <div className="card">
            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{task.title}</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {getStatusBadge(task.status)}
                </div>
            </div>

            {task.description && (
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.6' }}>
                    {task.description}
                </p>
            )}

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                {getPriorityBadge(task.priority)}
                {task.dueDate && (
                    <span style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                    }}>
                        📅 {formatDate(task.dueDate)}
                    </span>
                )}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button onClick={() => onToggle(task.id)} className="btn btn-primary" style={{ flex: 1 }}>
                    Toggle Status
                </button>
                <button onClick={() => onEdit(task)} className="btn btn-secondary">
                    Edit
                </button>
                <button onClick={() => onDelete(task.id)} className="btn btn-danger">
                    Delete
                </button>
            </div>
        </div>
    );
};
