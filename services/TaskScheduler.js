import TaskQueue from "../queue/TaskQueue.js";
import Worker from "../workers/Worker.js";

class TaskScheduler {
  constructor() {
    this.queue = new TaskQueue();
    this.worker = new Worker();
    this.isRunning = false;
  }

  addTask(task) {
    this.queue.enqueue(task);
  }

  async start() {
    if (this.isRunning) return;
    this.isRunning = true;

    while (this.isRunning) {
      if (this.queue.isEmpty()) {
        await this.sleep(500);
        continue;
      }

      const task = this.queue.dequeue();
      const success = await this.worker.execute(task);

      if (!success && task.retriesLeft > 0) {
        this.queue.enqueue(task);
      }
    }
  }

  stop() {
    this.isRunning = false;
  }

  sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export default TaskScheduler;
