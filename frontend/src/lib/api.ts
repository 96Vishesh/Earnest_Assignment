// API Client for Task Management System

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
    accessToken = token;
    if (token) {
        localStorage.setItem('accessToken', token);
    } else {
        localStorage.removeItem('accessToken');
    }
};

export const getAccessToken = (): string | null => {
    if (accessToken) return accessToken;
    if (typeof window !== 'undefined') {
        accessToken = localStorage.getItem('accessToken');
    }
    return accessToken;
};

export const clearTokens = () => {
    accessToken = null;
    if (typeof window !== 'undefined') {
        localStorage.removeItem('accessToken');
    }
};

interface FetchOptions extends RequestInit {
    skipAuth?: boolean;
}

const refreshAccessToken = async (): Promise<string | null> => {
    try {
        const response = await fetch(`${API_URL}/auth/refresh`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (response.ok) {
            const data = await response.json();
            setAccessToken(data.accessToken);
            return data.accessToken;
        }
        return null;
    } catch (error) {
        return null;
    }
};

export const apiFetch = async <T>(
    endpoint: string,
    options: FetchOptions = {}
): Promise<T> => {
    const { skipAuth = false, ...fetchOptions } = options;

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(fetchOptions.headers as Record<string, string>),
    };

    if (!skipAuth) {
        const token = getAccessToken();
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
    }

    let response = await fetch(`${API_URL}${endpoint}`, {
        ...fetchOptions,
        headers,
        credentials: 'include',
    });

    // If token expired, try to refresh
    if (response.status === 401 && !skipAuth) {
        const newToken = await refreshAccessToken();
        if (newToken) {
            headers['Authorization'] = `Bearer ${newToken}`;
            response = await fetch(`${API_URL}${endpoint}`, {
                ...fetchOptions,
                headers,
                credentials: 'include',
            });
        } else {
            clearTokens();
            if (typeof window !== 'undefined') {
                window.location.href = '/login';
            }
            throw new Error('Session expired. Please login again.');
        }
    }

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
    }

    return data;
};

// Auth API
export const authApi = {
    register: (data: { name: string; email: string; password: string }) =>
        apiFetch('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
            skipAuth: true,
        }),

    login: (data: { email: string; password: string }) =>
        apiFetch('/auth/login', {
            method: 'POST',
            body: JSON.stringify(data),
            skipAuth: true,
        }),

    logout: () =>
        apiFetch('/auth/logout', {
            method: 'POST',
        }),

    me: () => apiFetch('/auth/me'),
};

// Tasks API
export const tasksApi = {
    getAll: (params?: {
        page?: number;
        limit?: number;
        status?: string;
        search?: string;
    }) => {
        const searchParams = new URLSearchParams();
        if (params?.page) searchParams.set('page', params.page.toString());
        if (params?.limit) searchParams.set('limit', params.limit.toString());
        if (params?.status) searchParams.set('status', params.status);
        if (params?.search) searchParams.set('search', params.search);

        const query = searchParams.toString();
        return apiFetch(`/tasks${query ? `?${query}` : ''}`);
    },

    getById: (id: string) => apiFetch(`/tasks/${id}`),

    create: (data: {
        title: string;
        description?: string;
        status?: string;
        priority?: string;
        dueDate?: string | null;
    }) =>
        apiFetch('/tasks', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    update: (
        id: string,
        data: {
            title?: string;
            description?: string | null;
            status?: string;
            priority?: string;
            dueDate?: string | null;
        }
    ) =>
        apiFetch(`/tasks/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        }),

    delete: (id: string) =>
        apiFetch(`/tasks/${id}`, {
            method: 'DELETE',
        }),

    toggle: (id: string) =>
        apiFetch(`/tasks/${id}/toggle`, {
            method: 'PATCH',
        }),
};
