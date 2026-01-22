import { Request, Response } from 'express';
import { taskService } from '../services/task.service';
import { TaskQueryParams } from '../types';

export class TaskController {
    async createTask(req: Request, res: Response) {
        try {
            const userId = req.user?.userId;

            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { title, description, status, priority, dueDate } = req.body;

            const task = await taskService.createTask(userId, {
                title,
                description,
                status,
                priority,
                dueDate: dueDate ? new Date(dueDate) : undefined,
            });

            res.status(201).json({ message: 'Task created successfully', task });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to create task';
            res.status(400).json({ error: message });
        }
    }

    async getTasks(req: Request, res: Response) {
        try {
            const userId = req.user?.userId;

            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const query: TaskQueryParams = {
                page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
                limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 10,
                status: req.query.status as TaskQueryParams['status'],
                search: req.query.search as string,
                sortBy: req.query.sortBy as TaskQueryParams['sortBy'],
                sortOrder: req.query.sortOrder as TaskQueryParams['sortOrder'],
            };

            const result = await taskService.getTasks(userId, query);

            res.status(200).json(result);
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to get tasks';
            res.status(500).json({ error: message });
        }
    }

    async getTaskById(req: Request, res: Response) {
        try {
            const userId = req.user?.userId;
            const taskId = req.params.id;

            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const task = await taskService.getTaskById(userId, taskId);

            res.status(200).json({ task });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Task not found';
            res.status(404).json({ error: message });
        }
    }

    async updateTask(req: Request, res: Response) {
        try {
            const userId = req.user?.userId;
            const taskId = req.params.id;

            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const { title, description, status, priority, dueDate } = req.body;

            const task = await taskService.updateTask(userId, taskId, {
                title,
                description,
                status,
                priority,
                dueDate: dueDate === null ? null : dueDate ? new Date(dueDate) : undefined,
            });

            res.status(200).json({ message: 'Task updated successfully', task });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to update task';
            res.status(400).json({ error: message });
        }
    }

    async deleteTask(req: Request, res: Response) {
        try {
            const userId = req.user?.userId;
            const taskId = req.params.id;

            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            await taskService.deleteTask(userId, taskId);

            res.status(200).json({ message: 'Task deleted successfully' });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to delete task';
            res.status(400).json({ error: message });
        }
    }

    async toggleTask(req: Request, res: Response) {
        try {
            const userId = req.user?.userId;
            const taskId = req.params.id;

            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized' });
            }

            const task = await taskService.toggleTaskStatus(userId, taskId);

            res.status(200).json({ message: 'Task status toggled successfully', task });
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to toggle task';
            res.status(400).json({ error: message });
        }
    }
}

export const taskController = new TaskController();
