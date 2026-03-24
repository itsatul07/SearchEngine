class URLFrontier {
  constructor() {
    this.queue = [];
    this.visited = new Set();
  }

  add(url) {
    if (!this.visited.has(url)) {
      this.queue.push(url);
      this.visited.add(url);
    }
  }

  getNext() {
    return this.queue.shift();
  }

  isEmpty() {
    return this.queue.length === 0;
  }
  isFull(){
    return this.queue.length >= 5000; // Arbitrary limit for demonstration
  }
}



module.exports = URLFrontier;