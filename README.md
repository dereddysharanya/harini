# A Little World Made Just for Harini ❤️

A personal, interactive, Pinterest-inspired birthday surprise storybook built in a **single-folder MERN Stack (MongoDB, Express.js, React.js, Node.js)** setup with **Vite** and **Framer Motion**.

---

## Project Structure

```text
harini/
├── .env.example
├── index.html
├── package.json                  # Single package.json for both API & React UI
├── vite.config.js                # Proxies /api to Express in development
├── public/
│   └── photos/                   # Drop your personal photos here
├── server/                       # Express + MongoDB backend
│   ├── index.js                  # Express server (API + serves dist/ in production)
│   ├── config/db.js              # MongoDB connection via Mongoose
│   ├── controllers/birthdayController.js
│   ├── models/
│   │   ├── BirthdayContent.js    # Editable messages, photos, and captions
│   │   └── WishLog.js            # Logs candle wishes in MongoDB
│   ├── routes/birthdayRoutes.js
│   └── seed/
│       ├── defaultBirthdayData.js
│       └── seedDatabase.js
└── src/                          # React + Vite frontend
    ├── App.jsx
    ├── main.jsx
    ├── data/fallbackContent.js
    ├── services/api.js
    ├── components/
    │   ├── FloatingAtmosphere.jsx
    │   ├── StoryProgressNav.jsx
    │   ├── HeroMemoriesSection.jsx
    │   ├── MemoryJourneySection.jsx
    │   ├── SecretEnvelopeSection.jsx
    │   ├── BirthdayCakeSection.jsx
    │   ├── FinalSurpriseSection.jsx
    │   └── PhotoLightbox.jsx
    └── styles/
        ├── variables.css
        ├── global.css
        └── sections.css
```

---

## Prerequisites

- **Node.js** (v18 or newer) and **npm**
- **MongoDB** (local [MongoDB Community Server](https://www.mongodb.com/try/download/community) or a [MongoDB Atlas](https://www.mongodb.com/atlas) URI)

---

## Installation & Running (Single Folder)

1. **Install all dependencies once:**
   ```powershell
   cd "C:\Users\D Koushik Reddy\OneDrive\Desktop\harini"
   npm install
   ```

2. **Create `.env` from `.env.example`:**
   ```powershell
   Copy-Item .env.example .env
   ```
   Update `MONGODB_URI` in `.env` if you are using MongoDB Atlas.

3. **Seed MongoDB (optional — the server also auto-seeds if empty):**
   ```powershell
   npm run seed
   ```

4. **Start both Express API and Vite React app with one command:**
   ```powershell
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

### Production Build (Single Port)

```powershell
npm run build
npm start
```
Express serves both `/api/*` and the built React app from `http://localhost:5000`.

---

## Replacing Photos & Editing Captions

1. Add your photos into `public/photos/` (for example `hero-1.jpg`, `journey-1.jpg`).
2. Update the photo `url` paths and captions in [defaultBirthdayData.js](file:///C:/Users/D%20Koushik%20Reddy/OneDrive/Desktop/harini/server/seed/defaultBirthdayData.js) (and [fallbackContent.js](file:///C:/Users/D%20Koushik%20Reddy/OneDrive/Desktop/harini/src/data/fallbackContent.js)), then run:
   ```powershell
   npm run seed
   ```
3. Or update live content via REST API:
   - `GET /api/birthday` — Fetch full storybook content
   - `PUT /api/birthday` — Update any section (`hero`, `journey`, `letter`, `cake`, `finalSurprise`)
   - `POST /api/birthday/memories` — Add a new memory photo card
   - `PATCH /api/birthday/memories/:memoryId` — Edit a memory caption, title, or photo URL
   - `POST /api/birthday/wish` — Record a candle wish timestamp in MongoDB
