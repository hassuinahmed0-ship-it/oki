const Timer = {
  total: 60,
  left: 60,
  interval: null,
  onEnd: null,

  start(onEnd) {
    this.onEnd = onEnd;
    this.left = this.total;
    this.render();
    clearInterval(this.interval);
    this.interval = setInterval(() => {
      this.left--;
      this.render();
      if (this.left <= 0) {
        clearInterval(this.interval);
        if (this.onEnd) this.onEnd();
      }
    }, 1000);
  },

  stop() {
    clearInterval(this.interval);
  },

  render() {
    const num = document.getElementById("timer-num");
    const prog = document.getElementById("timer-progress");
    if (num) num.textContent = this.left;
    if (prog) {
      const offset = 283 - (283 * (this.total - this.left) / this.total);
      prog.style.strokeDashoffset = offset;
    }
  }
};