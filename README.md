# 🎯 Guess The Number

A beginner-friendly browser game built with **HTML**, **CSS**, and **vanilla JavaScript** — no libraries, no frameworks, no build tools.

> A great portfolio project to demonstrate DOM manipulation, event handling, input validation, and game logic.

---

## 📸 Screenshot

![Guess The Number screenshot](screenshot.png)

<!-- Replace screenshot.png with an actual screenshot after running the project -->

---

## ✨ Features

- 🎲 **Random number** between 1 and 100 every game
- 🔺🔻 **Higher / Lower hints** after each guess
- 🔟 **10-attempt limit** tracked with an animated dot row
- 📋 **Guess history** — all your previous guesses shown in order
- ✅ **Input validation** — catches empty fields, non-numbers, and out-of-range values
- 🏆 **Win / 💀 Lose overlay** with attempt summary
- 🔄 **Play Again** button to restart instantly
- ⌨️ **Keyboard support** — press Enter to submit a guess
- 📱 **Fully responsive** — works on mobile, tablet, and desktop

---

## 🗂 Project Structure

```
guess-the-number/
├── index.html   ← page structure and layout
├── style.css    ← all visual styling and animations
├── script.js    ← all game logic
└── README.md    ← this file
```

---

## 🚀 How To Run

No installation required. Just open the project in your browser:

**Option A — Double-click**
1. Download or clone this repository
2. Double-click `index.html`
3. The game opens in your default browser

**Option B — VS Code Live Server (recommended)**
1. Open the project folder in [VS Code](https://code.visualstudio.com/)
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**

**Option C — Clone with Git**
```bash
git clone https://github.com/YOUR-USERNAME/guess-the-number.git
cd guess-the-number
# then open index.html in your browser
```

---

## 🧠 How The Code Works

| File | Responsibility |
|------|---------------|
| `index.html` | Defines the card layout, input field, dot row, history list, and result overlay |
| `style.css` | Retro-terminal theme, dot animations, slide-in history items, responsive layout |
| `script.js` | Game state (`secretNumber`, `attemptsLeft`, `gameOver`), validation, feedback messages, history, and win/lose logic |

**Key JavaScript concepts used:**
- `Math.random()` and `Math.floor()` to generate a random integer
- `parseInt()` and `isNaN()` for input validation
- DOM methods: `getElementById`, `createElement`, `appendChild`, `prepend`
- Event listeners: `addEventListener('keydown', …)` for Enter-key support
- CSS class toggling: `classList.add / remove` for visual feedback

---

## 🔮 Future Improvements

- [ ] **Difficulty levels** — Easy (15 attempts), Medium (10), Hard (5)
- [ ] **High score tracker** using `localStorage`
- [ ] **Sound effects** — correct, too-high, too-low, game-over tones
- [ ] **Animations** — shake the card on a wrong guess
- [ ] **Statistics modal** — win rate, average attempts, best score
- [ ] **Custom range** — let the player choose min/max values
- [ ] **Dark / Light theme toggle**

---

## 🛠 Built With

- HTML5
- CSS3 (custom properties, animations, flexbox)
- Vanilla JavaScript (ES6+)
- [Google Fonts](https://fonts.google.com/) — Syne & DM Mono

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

*Built as a portfolio project — feel free to fork, extend, and make it your own!*
