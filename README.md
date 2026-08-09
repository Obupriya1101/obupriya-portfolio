# Obupriya N — Portfolio (React + Node.js + SQL)

A black-and-gold portfolio site rebuilt as a real full-stack app:

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** SQL (SQLite — a real SQL database stored in a single file, no separate
  server to install; the code is plain SQL so it's a quick swap to MySQL/Postgres later)
- **Contact form:** saves every message to the SQL database, then emails it to
  **obupriya1101@gmail.com**

```
portfolio-react/
├── client/     ← React app (Vite)
└── server/     ← Express API + SQLite database
```

## 1. Run the backend

```bash
cd server
npm install
cp .env.example .env
```

Open `.env` and fill in your SMTP details (see "Setting up email delivery" below).
Then start it:

```bash
npm run dev
```

The API runs at `http://localhost:4000`. It creates `server/portfolio.db`
(SQLite) automatically on first run, with a `messages` table.

## 2. Run the frontend

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). The dev server
proxies `/api/*` requests to the backend on port 4000, so the contact form
works out of the box in development.

## 3. Setting up email delivery (Gmail example)

The form always saves messages to the database first, so nothing is lost
even before email is configured. To also get them emailed to
**obupriya1101@gmail.com**:

1. Use (or create) a Gmail account to send *from* — it can be the same
   `obupriya1101@gmail.com` account or a different one.
2. Turn on 2-Step Verification on that Google account.
3. Go to Google Account → Security → App Passwords, and generate an app
   password for "Mail".
4. In `server/.env`, set:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=that-sending-address@gmail.com
   SMTP_PASS=the-16-character-app-password
   CONTACT_TO_EMAIL=obupriya1101@gmail.com
   ```
5. Restart the server (`npm run dev` in `server/`).

Any other SMTP provider (SendGrid, Mailgun, Resend, Outlook, etc.) works the
same way — just change `SMTP_HOST`/`SMTP_PORT` and the credentials.

## 4. Reading saved messages directly from the database

Every message is stored in `server/portfolio.db` regardless of whether email
is configured. To browse them, install the free [DB Browser for
SQLite](https://sqlitebrowser.org/) and open that file, or query it from
Node:

```js
import { getAllMessages } from './db.js';
console.log(getAllMessages());
```

## 5. Building for production

```bash
cd client
npm run build
```

This outputs static files to `client/dist/`, which you can deploy to any
static host (Vercel, Netlify, etc.), while `server/` deploys as a normal
Node.js app (Render, Railway, Fly.io, a VPS, etc.). Point the frontend's
`/api` calls at your deployed backend URL, or keep them on the same domain
behind a reverse proxy.

## What changed from the single-file version

- The **Skills** section no longer lists a Technical Stack (React / Node.js /
  SQL) as content — those are now simply the real technologies the site is
  built with.
- The site is a proper multi-page React app: Home (`/`) and a dedicated
  **Contact page** (`/contact`) with a working message form.
- Messages submitted through the form are stored in a SQL database and
  emailed to `obupriya1101@gmail.com`.
