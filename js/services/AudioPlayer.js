export class AudioPlayer {
  constructor() {
    this.element = new Audio();
    this.currentTrack = null;
    this.onTimeUpdate = null;
    this.onEnded = null;
    this.onMetadata = null;
    this.element.addEventListener("timeupdate", () => this.onTimeUpdate?.(this.element.currentTime, this.element.duration));
    this.element.addEventListener("loadedmetadata", () => {
      if (this.currentTrack && Number.isFinite(this.element.duration)) {
        this.currentTrack.durationSeconds = this.element.duration;
        this.onMetadata?.(this.currentTrack);
      }
    });
    this.element.addEventListener("ended", () => this.onEnded?.());
    this.element.volume = 0.8;
  }

  async play(track) {
    if (track && track !== this.currentTrack) {
      this.currentTrack = track;
      this.element.src = track.url;
      this.element.load();
    }
    if (!this.currentTrack) return;
    await this.element.play();
  }

  pause() { this.element.pause(); }
  toggle() { return this.element.paused ? this.play() : this.pause(); }
  seek(percent) {
    if (Number.isFinite(this.element.duration)) this.element.currentTime = (percent / 100) * this.element.duration;
  }
  setVolume(value) { this.element.volume = Math.max(0, Math.min(1, Number(value))); }
  get isPlaying() { return !this.element.paused; }
  get currentTime() { return this.element.currentTime; }
  get duration() { return this.element.duration; }
}