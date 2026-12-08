export class Playlist {
  constructor(name = "All songs") {
    this.name = name;
    this.audioList = [];
  }

  add(audio) {
    if (!(audio instanceof Object) || this.audioList.includes(audio)) return;
    this.audioList.push(audio);
  }

  remove(audio) {
    this.audioList = this.audioList.filter((item) => item !== audio);
  }

  get length() {
    return this.audioList.length;
  }

  getTrack(index) {
    return this.audioList[index] ?? null;
  }

  shuffled() {
    const copy = [...this.audioList];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  shuffle() {
    this.audioList = this.shuffled();
    return this.audioList;
  }
}