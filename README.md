# 🌌 Star Wars Character App

A **React.js + Vite** project that displays Star Wars characters with powerful **search**, **filters**, **mock authentication**, and **persistent login** using local storage and JWT simulation.  
The app provides a premium UI/UX experience with animations, hover effects, and clean design.

---

## 🚀 Features

### 🧑‍🚀 Core Functionality
- Browse Star Wars characters fetched from [SWAPI](https://swapi.dev/).
- Infinite navigation using **Prev / Next** buttons with centered loader animation.
- Responsive grid-based character cards.
- Hover on character image → show name, species, homeworld, and films elegantly.

### 🔍 Search & Filter
- **Search** by character name (supports partial matches).
- **Filter** by:
  - Homeworld 🌍  
  - Species 👽  
  - Film 🎬  
- **Combined Search + Filter** supported.

### 🔐 Mock Authentication
- Login with fake credentials:
  - **Username:** `deepak`
  - **Password:** `1234`
- Generates a **mock JWT token** stored in `localStorage`.
- Persistent session across refreshes.
- Auto logout when token expires.
- Logout button available in the header.

### 💡 UI/UX Highlights
- Smooth animations on card hover.
- Fully responsive on desktop, tablet, and mobile.
- TailwindCSS-based layout for simplicity and speed.
- Clean white background for modern visual consistency.

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/star-wars-character-app.git
cd star-wars-character-app

2️⃣ Install Dependencies
npm install
npm run dev

Now open your browser at 👉 http://localhost:5173
