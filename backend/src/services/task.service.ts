import { PrismaClient, Prisma } from '@prisma/client';
import { CreateTaskInput, UpdateTaskInput, TaskQueryParams, PaginatedResponse } from '../types';

const prisma = new PrismaClient();

export class TaskService {
    async createTask(userId: string, input: CreateTaskInput) {
        return prisma.task.create({
            data: {
                title: input.title,
                description: input.description,
                status: input.status || 'PENDING',
                priority: input.priority || 'MEDIUM',
                dueDate: input.dueDate,
                userId,
            },
        });
    }

    async getTasks(userId: string, query: TaskQueryParams): Promise<PaginatedResponse<any>> {
        const page = query.page || 1;
        const limit = query.limit || 10;
        const skip = (page - 1) * limit;

        // Build where clause
        const where: Prisma.TaskWhereInput = {
            userId,
        };

        if (query.status) {
            where.status = query.status;
        }

        if (query.search) {
            where.title = {
                contains: query.search,
                mode: 'insensitive',
            };
        }

        // Build order by
        const orderBy: Prisma.TaskOrderByWithRelationInput = {};
        const sortBy = query.sortBy || 'createdAt';
        const sortOrder = query.sortOrder || 'desc';
        orderBy[sortBy] = sortOrder;

        // Get tasks and count
        const [tasks, total] = await Promise.all([
            prisma.task.findMany({
                where,
                orderBy,
                skip,
                take: limit,
            }),
            prisma.task.count({ where }),
        ]);

        return {
            data: tasks,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async getTaskById(userId: string, taskId: string) {
        const task = await prisma.task.findFirst({
            where: {
                id: taskId,
                userId,
            },
        });

        if (!task) {
            throw new Error('Task not found');
        }

        return task;
    }

    async updateTask(userId: string, taskId: string, input: UpdateTaskInput) {
        // Check if task exists and belongs to user
        const existingTask = await this.getTaskById(userId, taskId);

        return prisma.task.update({
            where: { id: existingTask.id },
            data: {
                title: input.title,
                description: input.description,
                status: input.status,
                priority: input.priority,
                dueDate: input.dueDate,
            },
        });
    }

    async deleteTask(userId: string, taskId: string) {
        // Check if task exists and belongs to user
        const existingTask = await this.getTaskById(userId, taskId);

        await prisma.task.delete({
            where: { id: existingTask.id },
        });

        return { message: 'Task deleted successfully' };
    }

    async toggleTaskStatus(userId: string, taskId: string) {
        // Check if task exists and belongs to user
        const existingTask = await this.getTaskById(userId, taskId);

        // Toggle between statuses: PENDING -> IN_PROGRESS -> COMPLETED -> PENDING
        let newStatus: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
        switch (existingTask.status) {
            case 'PENDING':
                newStatus = 'IN_PROGRESS';
                break;
            case 'IN_PROGRESS':
                newStatus = 'COMPLETED';
                break;
            case 'COMPLETED':
                newStatus = 'PENDING';
                break;
            default:
                newStatus = 'PENDING';
        }

        return prisma.task.update({
            where: { id: existingTask.id },
            data: { status: newStatus },
        });
    }
}

export const taskService = new TaskService();
