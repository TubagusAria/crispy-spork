# Simple To‑Do List

This is a minimal, plain-HTML/CSS/JS to-do list app that stores tasks in the browser `localStorage`.

Files
- `index.html` — main page
- `styles.css` — basic styling
- `app.js` — application logic (add, toggle complete, delete, persist)

How to use
1. Open `index.html` in your browser (double-click or use Live Server).
2. Type a task and press `Tambah` or Enter.
3. Tasks are saved automatically to localStorage.

Push to GitHub
1. Create a new repo on GitHub.
2. In your local folder (`todo-web`), run:

```powershell
git init
git add .
git commit -m "Add simple todo web app"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Replace the remote URL with your repo URL. After pushing you can enable GitHub Pages (if you want a hosted demo).

Single-file version
- `single.html` — a single-file (HTML + CSS + JS) variant that supports drag & drop reordering and works directly when opened or when deployed to GitHub Pages.

To use the single-file version on GitHub Pages, push the repo then set the Pages source to the `main` branch (root) — GitHub will serve `single.html` if you navigate to it, or you can rename it to `index.html` in the repo root so the page loads directly.

Next ideas
