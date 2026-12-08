# Sana Afrin — Birthday Surprise

A single-page interactive React birthday experience.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Add your personal photos
Copy your photos and MP4 videos into `public/photos/`. Example names:
- `memory1.jpg`
- `memory2.mp4`
- `memory3.jpg`
- `memory4.mp4`

Then edit the `memories` array in `src/App.jsx`. For a photo use `{ type: "image", src: "/photos/memory1.jpg", caption: "Your caption" }`. For a video use `{ type: "video", src: "/photos/memory2.mp4", caption: "Your caption" }`. Keep the `type` value accurate (`image` or `video`).

## Add music
Add an audio file you are allowed to use to `public/music/` and name it:
`romantic-song.mp3`
Then tap the Music control in the website. Browsers require a user tap before audio can play.

## Personalize the final letter
Edit the text in the `final` scene inside `src/App.jsx`.

## Build for hosting
Run `npm run build`. Upload the generated `dist/` folder to Vercel or another static host.


## Optional music
Add your chosen audio file at `public/music/romantic-song.mp3` for the music player.

## Birthday memories
Add your own photos/videos under `public/photos/` and update the `memories` array in `src/App.jsx`.
