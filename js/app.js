import { CameraController } from "./camera.js";
import { EmotionDetector } from "./detector.js";

const video = document.querySelector("#cameraFeed");
const overlay = document.querySelector("#videoOverlay");
const statusText = document.querySelector("#statusText");
const emotionText = document.querySelector("#emotionText");
const labelList = document.querySelector("#labelList");
const startBtn = document.querySelector("#startBtn");
const stopBtn = document.querySelector("#stopBtn");

const camera = new CameraController(video);
const detector = new EmotionDetector();

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.classList.toggle("error", isError);
}

function setOverlay(message) {
  overlay.textContent = message;
}

function renderLabels(labels) {
  labelList.innerHTML = "";
  for (const label of labels) {
    const li = document.createElement("li");
    li.textContent = label;
    labelList.appendChild(li);
  }
}

async function init() {
  await detector.init();
  renderLabels(detector.getSupportedLabels());
  setStatus("Phase 1 ready. Start camera to continue.");
}

startBtn.addEventListener("click", async () => {
  try {
    setStatus("Starting camera...");
    await camera.start();
    setOverlay("Live camera feed");
    emotionText.textContent = "Detection pipeline will be added in Phase 2/3.";
    setStatus("Camera active.");
    startBtn.disabled = true;
    stopBtn.disabled = false;
  } catch (error) {
    setStatus(`Camera error: ${error.message}`, true);
    setOverlay("Camera unavailable");
  }
});

stopBtn.addEventListener("click", () => {
  camera.stop();
  setOverlay("Camera is off");
  setStatus("Camera stopped.");
  emotionText.textContent = "Awaiting model in Phase 2+";
  startBtn.disabled = false;
  stopBtn.disabled = true;
});

window.addEventListener("beforeunload", () => {
  if (camera.isRunning()) {
    camera.stop();
  }
});

init().catch((error) => {
  setStatus(`Initialization error: ${error.message}`, true);
});
