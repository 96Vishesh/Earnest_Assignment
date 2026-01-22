// Type definitions for the Task Management System

export interface UserPayload {
    userId: string;
    email: string;
}

export interface TokenPair {
    accessToken: string;
    refreshToken: string;
}

export interface CreateUserInput {
    email: string;
    password: string;
    name: string;
}

export interface LoginInput {
    email: string;
    password: string;
}

export interface CreateTaskInput {
    title: string;
    description?: string;
    status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
    priority?: 'LOW' | 'MEDIUM' | 'HIGH';
    dueDate?: Date;
}

export interface UpdateTaskInput {
    title?: string;
    description?: string;
    status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
    priority?: 'LOW' | 'MEDIUM' | 'HIGH';
    dueDate?: Date | null;
}

export interface TaskQueryParams {
    page?: number;
    limit?: number;
    status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
    search?: string;
    sortBy?: 'createdAt' | 'dueDate' | 'priority';
    sortOrder?: 'asc' | 'desc';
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

// Express Request extension
declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}
