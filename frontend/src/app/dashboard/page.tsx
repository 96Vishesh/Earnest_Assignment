'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { TaskList } from '@/components/TaskList';
import { tasksApi } from '@/lib/api';
import { Task } from '@/types';

export default function DashboardPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [stats, setStats] = useState({
        total: 0,
        toDo: 0,
        inProgress: 0,
        completed: 0,
        completionPercentage: 0
    });
    const [showTaskForm, setShowTaskForm] = useState(false);

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    useEffect(() => {
        if (user) {
            fetchTasks();
        }
    }, [user]);

    const fetchTasks = async () => {
        try {
            const response = await tasksApi.getAll({}) as { data: Task[] };
            const allTasks = response.data;
            setTasks(allTasks);

            // Calculate stats
            const total = allTasks.length;
            const toDo = allTasks.filter((t: Task) => t.status === 'PENDING').length;
            const inProgress = allTasks.filter((t: Task) => t.status === 'IN_PROGRESS').length;
            const completed = allTasks.filter((t: Task) => t.status === 'COMPLETED').length;
            const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

            setStats({
                total,
                toDo,
                inProgress,
                completed,
                completionPercentage
            });
        } catch (error) {
            console.error('Failed to fetch tasks:', error);
        }
    };

    if (isLoading) {
        return (
            <div className="loading" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
                <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Loading...</p>
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <div className="container dashboard">
            {/* Welcome Section */}
            <div className="welcome-section">
                <div className="welcome-header">
                    <div className="welcome-text">
                        <h2>Welcome back!</h2>
                        <p>Here's an overview of your tasks</p>
                    </div>
                    <button
                        onClick={() => setShowTaskForm(true)}
                        className="btn btn-primary"
                    >
                        + New Task
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon gray">
                            📋
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">{stats.total}</div>
                            <div className="stat-label">Total Tasks</div>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon orange">
                            🕐
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">{stats.toDo}</div>
                            <div className="stat-label">To Do</div>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon blue">
                            📈
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">{stats.inProgress}</div>
                            <div className="stat-label">In Progress</div>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon green">
                            ✓
                        </div>
                        <div className="stat-info">
                            <div className="stat-value">{stats.completed}</div>
                            <div className="stat-label">Completed</div>
                        </div>
                    </div>
                </div>

                {/* Progress Section */}
                <div className="progress-section">
                    <div className="progress-header">
                        <h3>Completion Progress</h3>
                        <span className="progress-percentage">{stats.completionPercentage}%</span>
                    </div>
                    <div className="progress-bar-container">
                        <div
                            className="progress-bar"
                            style={{ width: `${stats.completionPercentage}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            {/* Task List */}
            <TaskList
                showTaskForm={showTaskForm}
                setShowTaskForm={setShowTaskForm}
                onTasksChange={fetchTasks}
            />
        </div>
    );
}
