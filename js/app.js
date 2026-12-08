import { Playlist } from "./models/Playlist.js";
import { MusicLibrary } from "./services/MusicLibrary.js";
import { AudioPlayer } from "./services/AudioPlayer.js";
import { AuralisInterface } from "./ui/interface.js";

const playlist = new Playlist();
const library = new MusicLibrary();
const player = new AudioPlayer();
const ui = new AuralisInterface({ playlist, player, onPlay: (track) => player.play(track) });

const importButtons = ["#import-button", "#empty-import"];
const fallbackInput = document.querySelector("#folder-fallback");
const backdrop = document.querySelector("#playlist-backdrop");

async function importFolder() {
  try {
    if ("showDirectoryPicker" in window) {
      const tracks = await library.chooseFolder();
      if (!tracks.length) {
        alert("No supported audio files were found in that folder.");
        return;
      }
      ui.addTracks(tracks);
    } else {
      fallbackInput.click();
    }
  } catch (error) {
    if (error.name !== "AbortError") alert(error.message || "The folder could not be opened.");
  }
}

function openPlaylist() {
  backdrop.classList.remove("hidden");
  document.querySelector("#close-playlist").focus();
}
function closePlaylist() {
  backdrop.classList.add("hidden");
  document.querySelector("#open-playlist").focus();
}

importButtons.forEach((selector) => document.querySelector(selector).addEventListener("click", importFolder));
fallbackInput.addEventListener("change", () => {
  const tracks = library.importFileList(fallbackInput.files);
  if (!tracks.length) alert("No supported audio files were found in that folder.");
  else ui.addTracks(tracks);
  fallbackInput.value = "";
});

document.querySelector("#search-input").addEventListener("input", (event) => ui.render(event.target.value));
document.querySelector("#open-playlist").addEventListener("click", openPlaylist);
document.querySelector("#close-playlist").addEventListener("click", closePlaylist);
backdrop.addEventListener("click", (event) => { if (event.target === backdrop) closePlaylist(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !backdrop.classList.contains("hidden")) closePlaylist(); });
document.querySelector("#shuffle-button").addEventListener("click", async () => {
  try {
    await ui.shuffleAndPlay();
  } catch (error) {
    alert("A song in the shuffled playlist could not be played.");
  }
});
document.querySelector("#play-button").addEventListener("click", async () => {
  try {
    if (!player.currentTrack) {
      if (playlist.length) await ui.playIndex(0);
      return;
    }
    await player.toggle();
    ui.setPlaying(player.isPlaying);
  } catch (error) { alert("This track could not be played by your browser."); }
});
document.querySelector("#next-button").addEventListener("click", () => ui.next().catch(() => alert("The next track could not be played.")));
document.querySelector("#previous-button").addEventListener("click", () => ui.previous().catch(() => alert("The previous track could not be played.")));
document.querySelector("#seek-bar").addEventListener("input", (event) => player.seek(Number(event.target.value)));
document.querySelector("#volume-bar").addEventListener("input", (event) => player.setVolume(event.target.value));
player.onTimeUpdate = (current, duration) => ui.updateProgress(current, duration);
player.onMetadata = () => ui.render(document.querySelector("#search-input").value);
player.onEnded = () => ui.next().catch(() => ui.setPlaying(false));

if (!window.isSecureContext) {
  console.warn("Auralis folder access requires a secure context such as GitHub Pages HTTPS or localhost.");
}