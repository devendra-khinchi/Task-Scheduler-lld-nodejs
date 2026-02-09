class Task {
  constructor(id, handler, retries = 3) {
    this.id = id;
    this.handler = handler;
    this.retriesLeft = retries;
    this.status = "PENDING";
  }
}

export default Task;
