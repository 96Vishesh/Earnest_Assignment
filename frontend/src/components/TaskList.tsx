'use client';

import React, { useState, useEffect } from 'react';
import { Task, TaskFormData, PaginatedResponse, TaskFilters } from '@/types';
import { tasksApi } from '@/lib/api';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { showToast } from './Toast';

interface TaskListProps {
    showTaskForm?: boolean;
    setShowTaskForm?: (show: boolean) => void;
    onTasksChange?: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({ showTaskForm = false, setShowTaskForm, onTasksChange }) => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState<TaskFilters>({
        status: '',
        search: '',
        page: 1,
        limit: 10,
    });
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
    });
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
    const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');

    // Sync modal state with prop
    useEffect(() => {
        if (showTaskForm !== undefined) {
            setShowModal(showTaskForm);
        }
    }, [showTaskForm]);

    const fetchTasks = async () => {
        try {
            setIsLoading(true);
            const params: any = {
                page: filters.page,
                limit: filters.limit,
            };
            if (filters.status) params.status = filters.status;
            if (filters.search) params.search = filters.search;

            const response = await tasksApi.getAll(params) as PaginatedResponse<Task>;
            setTasks(response.data);
            setPagination(response.pagination);
        } catch (error) {
            showToast(error instanceof Error ? error.message : 'Failed to fetch tasks', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [filters]);

    const handleCreateTask = async (data: TaskFormData) => {
        try {
            await tasksApi.create(data);
            showToast('Task created successfully', 'success');
            setShowModal(false);
            if (setShowTaskForm) setShowTaskForm(false);
            if (onTasksChange) onTasksChange();
            fetchTasks();
        } catch (error) {
            throw error;
        }
    };

    const handleUpdateTask = async (data: TaskFormData) => {
        if (!editingTask) return;
        try {
            await tasksApi.update(editingTask.id, data);
            showToast('Task updated successfully', 'success');
            setShowModal(false);
            setEditingTask(undefined);
            if (onTasksChange) onTasksChange();
            fetchTasks();
        } catch (error) {
            throw error;
        }
    };

    const handleToggleTask = async (id: string) => {
        try {
            await tasksApi.toggle(id);
            showToast('Task status updated', 'success');
            if (onTasksChange) onTasksChange();
            fetchTasks();
        } catch (error) {
            showToast(error instanceof Error ? error.message : 'Failed to toggle task', 'error');
        }
    };

    const handleDeleteTask = async (id: string) => {
        if (!confirm('Are you sure you want to delete this task?')) return;
        try {
            await tasksApi.delete(id);
            showToast('Task deleted successfully', 'success');
            if (onTasksChange) onTasksChange();
            fetchTasks();
        } catch (error) {
            showToast(error instanceof Error ? error.message : 'Failed to delete task', 'error');
        }
    };

    const handleEditTask = (task: Task) => {
        setEditingTask(task);
        setShowModal(true);
    };

    const handleModalClose = () => {
        setShowModal(false);
        setEditingTask(undefined);
        if (setShowTaskForm) setShowTaskForm(false);
    };

    return (
        <>
            {/* Tasks Section Header */}
            <div className="tasks-section-header">
                <h3>Your Tasks</h3>
                <div className="view-toggle">
                    <button
                        className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                        onClick={() => setViewMode('list')}
                    >
                        <span>☰</span> List
                    </button>
                    <button
                        className={`view-btn ${viewMode === 'kanban' ? 'active' : ''}`}
                        onClick={() => setViewMode('kanban')}
                    >
                        <span>⊞</span> Kanban
                    </button>
                </div>
            </div>

            <div className="filters">
                <div className="search-box">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="🔍 Search tasks..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
                    />
                </div>
                <select
                    className="form-control"
                    value={filters.status}
                    onChange={(e) => setFilters({ ...filters, status: e.target.value as any, page: 1 })}
                    style={{ minWidth: '150px' }}
                >
                    <option value="">All Statuses</option>
                    <option value="PENDING">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                </select>
            </div>

            {isLoading ? (
                <div className="loading">
                    <div className="spinner"></div>
                    <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Loading tasks...</p>
                </div>
            ) : tasks.length === 0 ? (
                <div className="empty-state">
                    <h3>No tasks found</h3>
                    <p>Create a new task to get started</p>
                </div>
            ) : (
                <>
                    <div className="tasks-grid">
                        {tasks.map((task) => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                onToggle={handleToggleTask}
                                onEdit={handleEditTask}
                                onDelete={handleDeleteTask}
                            />
                        ))}
                    </div>

                    {pagination.totalPages > 1 && (
                        <div className="pagination">
                            <button
                                onClick={() => setFilters({ ...filters, page: filters.page! - 1 })}
                                disabled={filters.page === 1}
                            >
                                Previous
                            </button>
                            <span>
                                Page {pagination.page} of {pagination.totalPages}
                            </span>
                            <button
                                onClick={() => setFilters({ ...filters, page: filters.page! + 1 })}
                                disabled={filters.page === pagination.totalPages}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}

            {showModal && (
                <div className="modal-overlay" onClick={handleModalClose}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingTask ? 'Edit Task' : 'Create New Task'}</h3>
                            <button className="close-btn" onClick={handleModalClose}>
                                ×
                            </button>
                        </div>
                        <TaskForm
                            task={editingTask}
                            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                            onCancel={handleModalClose}
                        />
                    </div>
                </div>
            )}
        </>
    );
};
