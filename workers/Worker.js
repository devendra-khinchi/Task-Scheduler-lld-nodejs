class Worker {
  async execute(task) {
    try {
      task.status = "RUNNING";
      await task.handler();
      task.status = "SUCCESS";
      return true;
    } catch (error) {
      task.retriesLeft -= 1;
      task.status = task.retriesLeft > 0 ? "PENDING" : "FAILED";
      return false;
    }
  }
}

export default Worker;
