# Backend - Task Manager

A backend REST API for the Task Manager application built using Node.js + Express.js with a MySQL database.
This API powers the frontend task listing and task creation functionalities.

## Tech Stack
* Node.js
* Express.js
* MySQL
* dotenv for environment configuration
* CORS enabled for frontend communication

## API endpoints
* **GET api/tasks** - *get all tasks*
* **POST api/tasks** - *create new task*

## Installation & Setup Instructions
### Backend Server Setup
**Step 1:** Clone the repository
* *Open new your terminal*
* *git clone https://github.com/vijay-ram01/MoJ_BE.git*
* run this command *cd MoJ_BE*

**Step 2:** Install dependencies
* run *npm install*

**Step 3:** Start the BE development server
* run *node server.js*

The backend application will be availabe at **http://localhost:3001/**

### Database Setup
**Step 1:** Login to MySQL
* **Open new terminal**
* run this command *mysql -u root -p*

**Step 2:** Run the SQL script to create database and table
```
CREATE DATABASE IF NOT EXISTS task_manager;
USE Moj_task;

CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('To Do', 'In Progress', 'Completed') NOT NULL DEFAULT 'To Do',
    due_date DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Step 3:** Verify table creation
```
SHOW TABLES;
DESCRIBE tasks;
```

( *Make sure to setup the front-end aswell. Follow the instructions at* **https://github.com/vijay-ram01/MoJ_FE** )
