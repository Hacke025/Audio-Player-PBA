import { Audio } from "../models/Audio.js";

const AUDIO_EXTENSIONS = new Set(["mp3", "wav", "ogg", "oga", "m4a", "aac", "flac", "opus", "weba"]);

export class MusicLibrary {
  async chooseFolder() {
    if (!("showDirectoryPicker" in window)) {
      throw new Error("Your browser does not support folder access. Use the folder-selection fallback or open Auralis in a current version of Chrome or Edge.");
    }
    const directory = await window.showDirectoryPicker({ mode: "read" });
    const files = [];
    await this.collectAudioFiles(directory, files);
    return files.map((file) => new Audio(file));
  }

  async collectAudioFiles(directory, results) {
    for await (const entry of directory.values()) {
      if (entry.kind === "directory") {
        await this.collectAudioFiles(entry, results);
      } else if (entry.kind === "file" && this.isAudioFile(entry.name)) {
        results.push(await entry.getFile());
      }
    }
  }

  importFileList(fileList) {
    return Array.from(fileList)
      .filter((file) => this.isAudioFile(file.name))
      .map((file) => new Audio(file));
  }

  isAudioFile(name) {
    const extension = name.split(".").pop()?.toLowerCase();
    return AUDIO_EXTENSIONS.has(extension);
  }
}