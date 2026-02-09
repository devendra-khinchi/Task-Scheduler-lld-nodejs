import Task from "./models/Task.js";
import TaskScheduler from "./services/TaskScheduler.js";

const scheduler = new TaskScheduler();

const successTask = new Task("task-1", async () =>
  console.log("Task 1 executed"),
);

const failingTask = new Task(
  "task-2",
  async () => {
    console.log("Task 2 failed");
    throw new Error("Failure");
  },
  2,
);

scheduler.addTask(successTask);
scheduler.addTask(failingTask);

scheduler.start();
