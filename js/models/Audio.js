export class Audio {
  constructor(file) {
    this.file = file;
    this.name = file.name.replace(/\.[^.]+$/, "");
    this.fileName = file.name;
    this.url = URL.createObjectURL(file);
    this.type = file.type || "audio";
  }

  get durationLabel() {
    return this.durationSeconds == null ? "--:--" : Audio.formatTime(this.durationSeconds);
  }

  static formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  }

  release() {
    URL.revokeObjectURL(this.url);
  }
}