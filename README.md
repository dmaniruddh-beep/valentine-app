# Valentine Web App

This is a small responsive web app that asks "Will you be my Valentine?" — the **No** button playfully dodges clicks/taps so only **Yes** is reachable. After she clicks **Yes**, a celebration (confetti + hearts) appears.

Files added:
- `index.html`
- `styles.css`
- `script.js`

Quick local preview:

1. In the project folder, run a simple static server. For example with Python 3:

```bash
python3 -m http.server 8000
# open http://localhost:8000 in your browser (mobile or desktop)
```

Deploy to GitHub Pages:

1. Create a new GitHub repository and push these files to the `main` branch.
2. In the repo settings -> Pages, set the source to the `main` branch (root).
3. Save — GitHub will publish the site (usually at `https://<your-username>.github.io/<repo>`).

Personalization ideas:
- Replace the subtitle or celebration message with a personal note.
- Add a photo or GIF by inserting an `<img>` inside the `.celebration-content`.
- If you want, I can add a custom message, background image, or include an uploaded photo/GIF.

Note about the GIF included:
- I added an example GIF at `celebration-content` that loads from an external URL; change or replace it by editing `index.html` and modifying the `src` on the `img#celebrateGif` element.
- To include a local GIF, add your file to an `assets/` folder and set `src="assets/your-gif.gif"` in `index.html`.

Add your personal image (the one you attached) into the site:

1. Create an `assets/` folder next to `index.html`.
2. Save your image as `assets/personal.jpg` (or `personal.png`).
3. The celebration panel will automatically show `assets/personal.jpg` when she clicks `Yes`.

If you want me to embed the image into the project files here, upload the exact image file and I'll add it to `assets/` for you and update `index.html` to reference it directly. If the image is missing or fails to load the page will silently hide the personal image so no broken icon appears.

New creative features added:
- Typing animation: the celebration now types a short personalized message when she clicks `Yes`.
- Synthesized melody: a small WebAudio chime plays during the celebration (no external audio required).
- Sparkle cursor: subtle sparkles follow the cursor on the page for extra whimsy.

If you'd like any of these adjusted (longer message, different melody, disable sparkles for mobile), tell me which and I'll change it.

Tell me if you want me to:
- add your custom text/photo/GIF into the celebration,
- commit and create a git repo here and push (I can provide the exact commands), or
- generate a ready-to-upload ZIP.
