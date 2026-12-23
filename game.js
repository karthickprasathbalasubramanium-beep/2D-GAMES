(() => {
  const canvas = document.querySelector("#game-canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Unable to initialize the 2D canvas context.");
  }

  const width = canvas.width;
  const height = canvas.height;
  let previousFrameTime = 0;
  let elapsedTime = 0;

  function update(deltaSeconds) {
    elapsedTime += deltaSeconds;
  }

  function render() {
    context.clearRect(0, 0, width, height);

    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#193541");
    sky.addColorStop(1, "#294d50");
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

    context.fillStyle = "#37665c";
    context.beginPath();
    context.moveTo(0, 330);
    context.quadraticCurveTo(180, 270, 360, 330);
    context.quadraticCurveTo(590, 390, 800, 300);
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.closePath();
    context.fill();

    const bob = Math.sin(elapsedTime * 2) * 4;
    context.fillStyle = "#f4c95d";
    context.fillRect(width / 2 - 18, 310 + bob, 36, 44);
    context.fillStyle = "#f3f6f7";
    context.font = "600 20px system-ui, sans-serif";
    context.textAlign = "center";
    context.fillText("Your adventure starts here", width / 2, 100);
  }

  function frame(timestamp) {
    const deltaSeconds = previousFrameTime
      ? Math.min((timestamp - previousFrameTime) / 1000, 0.05)
      : 0;
    previousFrameTime = timestamp;

    update(deltaSeconds);
    render();
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
