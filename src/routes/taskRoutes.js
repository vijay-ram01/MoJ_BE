import express from 'express';
import { body, param } from 'express-validator';
import TaskController from '../controllers/taskController.js';

const router = express.Router();

// Validation rules
const createTaskValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 255 })
    .withMessage('Title must be less than 255 characters'),
  body('description')
    .optional()
    .trim(),
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(['To Do', 'In Progress', 'Completed'])
    .withMessage('Status must be: To Do, In Progress, or Completed'),
  body('dueDate')
    .notEmpty()
    .withMessage('Due date is required')
    .isISO8601()
    .withMessage('Due date must be a valid date')
];

// Routes
router.get('/', TaskController.getAllTasks);
router.post('/', createTaskValidation, TaskController.createTask);

export default router;