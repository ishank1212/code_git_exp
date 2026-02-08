const SUPPORTED_EMOTIONS = [
  "happy",
  "neutral",
  "sad",
  "surprised",
  "angry",
  "fearful",
  "disgusted",
];

export class EmotionDetector {
  constructor() {
    this.isReady = false;
  }

  async init() {
    // Phase 1 scaffold: model integration starts in Phase 2/3.
    this.isReady = true;
  }

  getSupportedLabels() {
    return [...SUPPORTED_EMOTIONS];
  }
}
