# SyncOra

SyncOra lets a group of people find a time that works for everyone, without the endless back-and-forth.

![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python)
![Flask](https://img.shields.io/badge/Flask-API-black?logo=flask)
![SQLite](https://img.shields.io/badge/SQLite-Local-003B57?logo=sqlite)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss)
![AI Assisted](https://img.shields.io/badge/AI-Assisted-8A2BE2?logo=anthropic)

![SyncOra home page](home.png){: .cover}

---

## The Problem

Finding one time for a whole group usually takes many messages. SyncOra replaces them with one link: no accounts and no emails required.

It was built during **HackaPrompt AI 2026**, held on April 23, 2026 in Povo, Trento. The University of Trento organised the challenge to explore AI-assisted software development.

---

## What I Built

- Events as full-day polls or hourly time slots, created from a date range
- Voting from a shared link or code, with answers that can be changed at any time
- A live grid that shows everyone's availability
- A results tab that ranks the slots and highlights the best one
- A message on the event page once enough people have answered

<p align="center">
  <img src="create_event.png" width="49%" alt="Creating an event" />
  <img src="event.png" width="49%" alt="Event page" />
</p>
<p align="center">
  <img src="vote.png" width="49%" alt="Voting on time slots" />
  <img src="results.png" width="49%" alt="Ranked results" />
</p>

---

## How It Works

Each answer adds points to a slot: available = 2, maybe = 1, unavailable = 0. The slot with the most points is suggested.

| Layer | Technology |
|---|---|
| Backend | Python 3.11 · Flask · SQLAlchemy |
| Database | SQLite locally, PostgreSQL prepared for hosting |
| Frontend | React 18 · Vite · Tailwind CSS |

The frontend uses five API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/events/` | Create a new event |
| GET | `/api/events/:id` | Get event details and all slots |
| POST | `/api/events/:id/join` | Join an event as a participant |
| GET | `/api/events/:id/result` | Get ranked results and the best slot |
| POST | `/api/responses/bulk` | Submit or update several responses |

---

## What I Learned

- AI made development much faster, from the database to the frontend.
- Clear and specific instructions gave more consistent results.
- Human review was needed throughout, to catch small mistakes, make design decisions and keep the project coherent.

---

## Limits and Next Steps

The app runs locally for now. The next steps are a public version, email invites, time zones, shorter or longer slots, automatic closing of votes, and calendar export.

---

## Project Details

**Author:** Mehrab Fajar  
**GitHub Repository:** [SyncOra](https://github.com/mehrabfajar/SyncOra)
