# BluBee.AI

**Your career, verified.**

BluBee.AI matches your resume against any role, builds a week-by-week plan from your real gaps — and verifies your progress from the code you actually ship.

## Setup

```bash
npm install
cp .env.local.example .env.local
# Add your Groq API key to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js 14 (App Router, JavaScript)
- Tailwind CSS
- Groq API (`llama-3.3-70b-versatile`)
- localStorage for all state

## Environment

| Variable | Description |
|----------|-------------|
| `GROQ_API_KEY` | Groq API key (server-side only) |
