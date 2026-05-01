# DevPath 🚀 — Learning Roadmap Tracker

A full-stack web app to track your developer learning journey across 7 roadmaps.

## Features
- ✅ Email + Password login/register
- 📅 Per-day start date tracking
- 📝 Notes for every day
- 📊 Progress bar per phase and overall
- 🌐 English / বাংলা toggle
- 💾 All data saved to server (works across devices after login)

## 7 Roadmap Tracks
1. Java → Spring Boot → Data Science → ML (150 days)
2. Java → Spring Boot Only (80 days)
3. Data Science Only (60 days)
4. Machine Learning Only (70 days)
5. C# → .NET Developer (120 days)
6. Game Development with Unity + C# (140 days)
7. AI Engineer (150 days)

---

## 🚀 Deploy to Render.com (Free — Step by Step)

### Step 1 — GitHub এ push করো

```bash
cd roadmap-app
git init
git add .
git commit -m "initial commit"
```

GitHub.com এ নতুন repository বানাও, তারপর:

```bash
git remote add origin https://github.com/YOUR_USERNAME/devpath.git
git push -u origin main
```

---

### Step 2 — Render.com এ deploy করো

1. [render.com](https://render.com) এ যাও → Sign up (GitHub দিয়ে)
2. Dashboard এ **"New +"** → **"Web Service"** click করো
3. তোমার GitHub repo connect করো
4. এই settings দাও:
   - **Name:** devpath-roadmap
   - **Environment:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
5. **Environment Variables** section এ:
   - `SECRET_KEY` → যেকোনো random string (যেমন: `mysecretkey123abc`)
   - `DB_PATH` → `/opt/render/project/src/roadmap.db`
6. **"Create Web Service"** click করো
7. ২-৩ মিনিট অপেক্ষা করো → তোমার URL পাবে!

---

## 🖥️ Locally চালানো (optional)

```bash
cd roadmap-app
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

তারপর browser এ যাও: `http://localhost:5000`

---

## ⚠️ Important Note on Data

Render free tier এ **disk persistent নয়**। মানে app restart হলে `roadmap.db` মুছে যেতে পারে।

**Solution (free):** Render এর পরিবর্তে [Railway.app](https://railway.app) use করো — সেখানে persistent disk আছে।

অথবা future এ PostgreSQL add করলে data permanently থাকবে।

---

## Project Structure

```
roadmap-app/
├── app.py              ← Flask backend (auth + progress API)
├── roadmap.db          ← SQLite database (auto-created)
├── requirements.txt    ← Python dependencies
├── Procfile            ← Gunicorn start command
├── render.yaml         ← Render.com config
├── .gitignore
└── templates/
    └── index.html      ← Full frontend (HTML + CSS + JS)
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Flask (Python) |
| Database | SQLite |
| Auth | Email + Password (SHA-256) |
| Frontend | Vanilla HTML + CSS + JS |
| Deploy | Render.com / Railway.app |
