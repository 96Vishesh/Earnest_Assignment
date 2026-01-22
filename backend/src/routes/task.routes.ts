import { Router } from 'express';
import { taskController } from '../controllers/task.controller';
import { validate, createTaskSchema, updateTaskSchema } from '../middleware/validation.middleware';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// All routes require authentication
router.use(authMiddleware);

// Task CRUD routes
router.get('/', taskController.getTasks.bind(taskController));
router.post('/', validate(createTaskSchema), taskController.createTask.bind(taskController));
router.get('/:id', taskController.getTaskById.bind(taskController));
router.patch('/:id', validate(updateTaskSchema), taskController.updateTask.bind(taskController));
router.delete('/:id', taskController.deleteTask.bind(taskController));

// Toggle task status
router.patch('/:id/toggle', taskController.toggleTask.bind(taskController));

export default router;
