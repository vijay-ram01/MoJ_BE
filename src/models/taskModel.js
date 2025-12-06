import pool from '../config/database.js';

class TaskModel {
  static async findAll() {
    const [rows] = await pool.query(
      'SELECT * FROM tasks ORDER BY due_date ASC'
    );
    return rows;
  }

  static async create(taskData) {
    const { title, description, status, dueDate } = taskData;
    const [result] = await pool.query(
      'INSERT INTO tasks (title, description, status, due_date) VALUES (?, ?, ?, ?)',
      [title, description || '', status, dueDate]
    );
    return result.insertId;
  }

}

export default TaskModel;