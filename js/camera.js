export class CameraController {
  constructor(videoElement) {
    this.videoElement = videoElement;
    this.stream = null;
  }

  async start() {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("Camera API not supported in this browser.");
    }

    this.stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false,
    });

    this.videoElement.srcObject = this.stream;
    await this.videoElement.play();

    return this.stream;
  }

  stop() {
    if (this.stream) {
      for (const track of this.stream.getTracks()) {
        track.stop();
      }
    }

    this.videoElement.srcObject = null;
    this.stream = null;
  }

  isRunning() {
    return Boolean(this.stream);
  }
}
