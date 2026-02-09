# Task Scheduler

A lightweight, low-level design implementation of a task scheduler in Node.js that manages asynchronous task execution with retry logic and status tracking.

## Overview

This task scheduler provides a simple yet effective way to queue and execute tasks asynchronously. It includes built-in retry mechanisms, task status tracking, and a worker-based execution model.

## Features

- **Task Queue Management**: FIFO queue for managing pending tasks
- **Automatic Retries**: Configurable retry attempts for failed tasks
- **Task Status Tracking**: Monitor task states (PENDING, RUNNING, SUCCESS, FAILED)
- **Worker-Based Execution**: Dedicated worker for executing tasks asynchronously
- **Error Handling**: Graceful handling of task failures with retry logic
- **Start/Stop Control**: Control the scheduler lifecycle

## Architecture

```
TaskScheduler (main orchestrator)
├── TaskQueue (FIFO queue for tasks)
├── Worker (executes individual tasks)
└── Task (represents a single task to execute)
```

### Components

- **Task**: Represents a unit of work with an ID, async handler function, and retry count
- **TaskQueue**: FIFO queue implementation for managing pending tasks
- **Worker**: Executes tasks and handles errors
- **TaskScheduler**: Main orchestrator that coordinates the queue and worker

## Installation

```bash
npm install
```

## Usage

```javascript
import Task from "./models/Task.js";
import TaskScheduler from "./services/TaskScheduler.js";

// Create a scheduler instance
const scheduler = new TaskScheduler();

// Create tasks with a handler function and optional retry count
const task1 = new Task("task-1", async () => {
  console.log("Task 1 executed");
});

const task2 = new Task(
  "task-2",
  async () => {
    console.log("Task 2 with retries");
    throw new Error("This will retry");
  },
  3,
); // 3 retries

// Add tasks to the scheduler
scheduler.addTask(task1);
scheduler.addTask(task2);

// Start the scheduler
scheduler.start();

// Stop the scheduler when needed
// scheduler.stop();
```

## Running the Project

```bash
npm start
```

## Project Structure

```
task-scheduler/
├── index.js                 # Entry point with usage examples
├── package.json             # Project dependencies and metadata
├── models/
│   └── Task.js              # Task model with id, handler, and retries
├── queue/
│   └── TaskQueue.js         # FIFO queue implementation
├── services/
│   └── TaskScheduler.js     # Main scheduler orchestrator
└── workers/
    └── Worker.js            # Worker for executing tasks
```

## Task Lifecycle

1. **PENDING**: Task is created or re-queued after a failed attempt
2. **RUNNING**: Task is currently being executed
3. **SUCCESS**: Task completed successfully
4. **FAILED**: Task failed after exhausting all retries

## API Reference

### TaskScheduler

- **`addTask(task)`**: Add a task to the queue
- **`start()`**: Start the scheduler and begin processing tasks
- **`stop()`**: Stop the scheduler

### Task

- **Constructor**: `new Task(id, handler, retries = 3)`
  - `id`: Unique identifier for the task
  - `handler`: Async function to execute
  - `retries`: Number of retry attempts (default: 3)

## Key Concepts

- **Retry Logic**: Failed tasks are automatically re-queued if retries remain
- **Async Execution**: All task handlers must be async functions
- **Queue-Based**: FIFO ordering ensures fair task processing
- **Polling**: Scheduler polls the queue at 500ms intervals

## Future Enhancements

- Priority-based task queuing
- Task scheduling (delayed execution)
- Event listeners for task lifecycle events
- Task timeout handling
- Concurrent task execution with worker pools
