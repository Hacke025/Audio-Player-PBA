# Auralis — Offline Music Player

Auralis is a browser-based music player built for an AP Computer Science A Create Performance Task / PBA-style object-oriented application.

## Current features

- Import a local music folder (supported browsers: current Chrome and Edge)
- Display and search imported tracks
- Play, pause, skip, seek, and adjust volume
- Automatically continue to the next track
- Keep music files on the user's device; the app does not upload them

## Run locally

Because browser folder access requires a secure context, run this project from localhost or publish it with GitHub Pages.

For a simple local server, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## GitHub Pages

In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. Once GitHub finishes publishing, open the Pages URL over HTTPS.

## Browser compatibility

The folder picker uses the File System Access API, available in current Chromium-based browsers such as Chrome and Edge. Other browsers use a folder-input fallback where supported. Audio format support depends on the browser and operating system.

## Project structure

- `js/models/Audio.js` — represents an audio track
- `js/models/Playlist.js` — manages a collection of tracks
- `js/services/MusicLibrary.js` — imports audio files from a selected folder
- `js/services/AudioPlayer.js` — controls the browser's audio element
- `js/ui/interface.js` — renders tracks and player information
- `js/app.js` — connects the application components
- `original-java/` — reserved for the original Java PBA source files

## Java PBA source

The original Java implementation should be added to `original-java/` unchanged so the submitted Java work remains available as evidence of the original object-oriented design. The browser application is a JavaScript adaptation of those design ideas; GitHub Pages serves the static website and does not execute the Java source.