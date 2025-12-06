import TaskModel from '../models/taskModel.js';
import { validationResult } from 'express-validator';

class TaskController {
  // Get all tasks
  static async getAllTasks(req, res, next) {
    try {
      const tasks = await TaskModel.findAll();
      res.json({
        success: true,
        count: tasks.length,
        data: tasks
      });
    } catch (error) {
      next(error);
    }
  }
  
  // Create task
  static async createTask(req, res, next) {
    try {
      // Check validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const taskId = await TaskModel.create(req.body);
      const task = await TaskModel.findById(taskId);

      res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: task
      });
    } catch (error) {
      next(error);
    }
  }
}

export default TaskController;