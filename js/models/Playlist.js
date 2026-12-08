export class Playlist {
  constructor(name = "All tracks") { this.name = name; this.audioList = []; }
  add(audio) { if (!(audio instanceof Object) || this.audioList.includes(audio)) return; this.audioList.push(audio); }
  remove(audio) { this.audioList = this.audioList.filter((item) => item !== audio); }
  get length() { return this.audioList.length; }
  getTrack(index) { return this.audioList[index] ?? null; }
  shuffle() {
    for (let i = this.audioList.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.audioList[i], this.audioList[j]] = [this.audioList[j], this.audioList[i]];
    }
    return this.audioList;
  }
}