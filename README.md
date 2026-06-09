# 🐉 Dragons of Mugloar Web App

A modern, high-fidelity web application for playing the **Dragons of Mugloar** strategy game. Built with a focus on immersive aesthetics, robust state management, and full test coverage.

## ✨ Features

- **Thematic Adventure** - Start the game and watch your dragon progress through a list of rumors and rewards.
- **Dynamic Rumor Board** - Real-time task fetching with difficulty badges (Easy to Deadly) synced with game logic.
- **Merchant's Shop** - Upgrade your dragon with items from the shop that persist across your session.
- **Reputation Tracking** - Monitor your reputation with the People, the State, and the Underworld.
- **Immersive Feedback** - Success and failure messages are displayed directly in the UI context.
- **Resilient Architecture** - Built-in error handling for API failures and network interruptions.
- **Responsive Mastery** - Two-column grid layouts for desktop and fluid stack layouts for mobile.

## 🛠️ Tech Stack

- **Vue 3** - Composition API for lean, reactive logic.
- **Vite** - Lightning-fast build tool and development server.
- **Vanilla CSS** - Premium, custom-crafted design system using CSS Variables, HSL color palettes, and Glassmorphism effects.
- **Vitest** - Modern unit testing framework for components, composables, and API layers.
- **Lucide Vue Next** - Crisp, modern iconography.

## 📁 Project Structure

```
dragonsofmugloas/
├── src/
│   ├── api/                # Network layer (gameApi, shopApi, apiClient)
│   ├── components/         # UI Components (Card, Badge, Button, etc.)
│   ├── composables/        # Singleton State Management (useGame, useShop)
│   ├── constants/          # Static Config (Task Probability groups)
│   ├── lib/                # Shared utilities
│   ├── App.vue             # Main Layout & View Orchestration
│   └── index.css           # Global Design System & Variables
├── .env                    # API Endpoint Configuration
├── package.json            # Dependencies & Scripts
└── vitest.config.js        # Test Configuration
```

## 🧪 Testing Coverage

The project maintains a rigorous test suite with **35+ unit tests** organized into nested `__tests__` directories:

### Core Areas Covered:
- **API Defense**: Verifying successful responses and handling 404/500/Malformed JSON errors.
- **Composable Logic**: Testing the "Brain" of the app (Starting games, resolving tasks, updating global state).
- **Component Integrity**: Ensuring UI elements like `Messages`, `Shop`, and `GameOver` render correctly and trigger the right actions.
- **Utility Logic**: Verifying reputation rounding and styling helpers.

**Run the tests:**
```bash
npm test
```

## 🚀 Getting Started

### Installation
1. Clone the repository.
2. Install dependencies:
```bash
npm install
```

### Development
Start the adventure locally:
```bash
npm run dev
```

### Production Build
Prepare for deployment:
```bash
npm run build
```

## 🎮 How to Play

1. **Start New Adventure**: Click the heroic play button to begin.
2. **Hear Rumors**: Tasks appear automatically. Check the **Difficulty Badge** to assess risk.
3. **Solve Tasks**: Click "Solve Task" to attempt a mission. Success rewards you with gold and score.
4. **Visit Shop**: Spend your hard-earned gold to buy items and level up.
5. **Check Reputation**: See how the world views your dragon's exploits.
6. **Survive**: Keep your **Lives** above zero to maximize your High Score!

## 📜 License
This project is open source and intended for educational and strategy gaming enthusiasts.

## 📸 Screenshots

### New Game
![alt text](screenshots/new_game.png)

### Shop
![alt text](screenshots/shop.png)

### Reputation
![alt text](screenshots/reputation.png)

### Help Window
![alt text](screenshots/help_window.png)

### Game Over
![alt text](screenshots/game_over.png)

### Mobile Layout
![alt text](screenshots/mobile_layout.png)
