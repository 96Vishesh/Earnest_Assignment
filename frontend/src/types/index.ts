// Type definitions for Task Management System Frontend

export interface User {
    id: string;
    email: string;
    name: string;
    createdAt?: string;
}

export interface Task {
    id: string;
    title: string;
    description: string | null;
    status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    dueDate: string | null;
    createdAt: string;
    updatedAt: string;
    userId: string;
}

export interface TaskFormData {
    title: string;
    description?: string;
    status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
    priority?: 'LOW' | 'MEDIUM' | 'HIGH';
    dueDate?: string | null;
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface AuthResponse {
    message: string;
    user: User;
    accessToken: string;
}

export interface RefreshResponse {
    message: string;
    accessToken: string;
}

export interface TaskFilters {
    status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | '';
    search?: string;
    page?: number;
    limit?: number;
}
