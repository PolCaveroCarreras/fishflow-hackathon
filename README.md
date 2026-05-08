# 🐟 FishFlow — Hackathon Results

## Live site

**https://polcaverocarreras.github.io/fishflow-hackathon/**

(Serves the vanilla HTML version from `index.html` + `data.json`)

## React version (local dev)

### Start the Vite server

```bash
cd fishflow-react
npm install    # first time only
npm run dev
```

Open **http://127.0.0.1:5173/**

### Stop the Vite server

Press `Ctrl+C` in the terminal running it.

If it was started in the background:
```bash
lsof -ti:5173 | xargs kill
```

## Update data

Edit `data.json` (vanilla) or `fishflow-react/public/data.json` (React), refresh the browser.

## Deploy to GitHub Pages

```bash
git add -A && git commit -m "update" && git push
```

Site updates automatically in ~30 seconds.
