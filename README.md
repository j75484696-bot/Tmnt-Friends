# 🐢 TMNT Desktop Companions

Pixel-perfect Ninja Turtles that live permanently at the bottom of your screen.

---

## ⚡ Quick Start (Run without building)

**Step 1 — Install Node.js**
Download from https://nodejs.org (LTS version)

**Step 2 — Install dependencies**
Open a terminal in this folder and run:
```
npm install
```

**Step 3 — Launch the app**
```
npm start
```

The turtles will appear at the bottom of your screen immediately!
To quit: hover over the turtles and click the ✕ button in the top-right.

---

## 🎮 Interactions

| Action | Result |
|---|---|
| **Left click** a turtle | Forces a backflip |
| **Right click** a turtle | Makes them eat pizza |
| **Hover** over a turtle | They talk back |
| **Watch & wait** | They cycle: idle → training → eating → backflip |

---

## 🏗️ Build a standalone .exe (Windows)

To create a portable .exe you can double-click without Node.js:

```
npm run build-win
```

The .exe will appear in the `dist/` folder.

---

## ➕ Adding your own turtle / character

In `renderer.html`, find the `TURTLES` array and add a new entry:

```js
{
  id:'splinter', name:'Splinter', startPct:90,
  quotes:{
    idle:   ['Meditate...','Discipline.'],
    eating: ['Green tea.'],
    training:['Focus!'],
    backflip:['Impressive!'],
    hover:  ['I sense you.'],
  }
}
```

Then in `buildFrame()`, add a new color entry to `BANDANAS`:
```js
splinter: { main:'#8B4513', dark:'#5c2a0a', glow:'#cc8844' },
```

---

## 📁 File Structure

```
tmnt-app/
├── main.js          ← Electron window config (transparent, always-on-top)
├── renderer.html    ← All turtle logic, pixel art engine, animations
├── package.json     ← Project config
└── README.md        ← This file
```
