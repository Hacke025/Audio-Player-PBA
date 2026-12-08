import { Audio } from "../models/Audio.js";

export class AuralisInterface {
  constructor({ playlist, player, onPlay }) {
    this.playlist = playlist;
    this.player = player;
    this.onPlay = onPlay;
    this.currentIndex = -1;
    this.elements = {
      list: document.querySelector("#track-list"),
      queue: document.querySelector("#queue-list"),
      count: document.querySelector("#track-count"),
      title: document.querySelector("#now-title"),
      artist: document.querySelector("#now-artist"),
      play: document.querySelector("#play-button"),
      current: document.querySelector("#current-time"),
      duration: document.querySelector("#duration"),
      seek: document.querySelector("#seek-bar")
    };
  }

  addTracks(tracks) {
    tracks.forEach((track) => this.playlist.add(track));
    this.render();
  }

  render(filter = "") {
    const visible = this.playlist.audioList
      .map((track, index) => ({ track, index }))
      .filter(({ track }) => track.name.toLowerCase().includes(filter.toLowerCase()));
    this.elements.count.textContent = this.playlist.length;
    if (!visible.length) {
      this.elements.list.innerHTML = '<div class="empty-state"><div class="empty-icon">♫</div><h3>No matching tracks</h3><p>Try another search or import a music folder.</p></div>';
      return;
    }
    this.elements.list.innerHTML = visible.map(({ track, index }) => `
      <div class="track-row">
        <span class="track-number">${index + 1}</span>
        <div class="track-meta"><strong>${this.escape(track.name)}</strong><small>${this.escape(track.fileName)}</small></div>
        <span class="track-duration">${track.durationLabel}</span>
        <button class="track-play" data-play-index="${index}" aria-label="Play ${this.escape(track.name)}">▶</button>
      </div>`).join("");
    this.elements.list.querySelectorAll("[data-play-index]").forEach((button) => {
      button.addEventListener("click", () => this.playIndex(Number(button.dataset.playIndex)));
    });
    this.renderQueue();
  }

  renderQueue() {
    this.elements.queue.innerHTML = this.playlist.audioList.map((track, index) => `
      <div class="track-row"><span class="track-number">${index + 1}</span><div class="track-meta"><strong>${this.escape(track.name)}</strong><small>${this.escape(track.fileName)}</small></div><span></span><button class="track-play" data-queue-index="${index}">▶</button></div>`).join("") || '<p class="muted">Your queue is empty.</p>';
    this.elements.queue.querySelectorAll("[data-queue-index]").forEach((button) => button.addEventListener("click", () => this.playIndex(Number(button.dataset.queueIndex))));
  }

  async playIndex(index) {
    const track = this.playlist.getTrack(index);
    if (!track) return;
    this.currentIndex = index;
    await this.onPlay(track);
    this.elements.title.textContent = track.name;
    this.elements.artist.textContent = track.fileName;
    this.elements.play.textContent = "Ⅱ";
  }

  async next() {
    if (!this.playlist.length) return;
    await this.playIndex((this.currentIndex + 1) % this.playlist.length);
  }

  async previous() {
    if (!this.playlist.length) return;
    if (this.player.currentTime > 3) this.player.seek(0);
    else await this.playIndex((this.currentIndex - 1 + this.playlist.length) % this.playlist.length);
  }

  updateProgress(current, duration) {
    this.elements.current.textContent = Audio.formatTime(current);
    this.elements.duration.textContent = Audio.formatTime(duration);
    this.elements.seek.value = duration ? (current / duration) * 100 : 0;
  }

  setPlaying(playing) { this.elements.play.textContent = playing ? "Ⅱ" : "▶"; }

  escape(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
}