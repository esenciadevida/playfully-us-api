# Playfully Us — API

The small serverless backend behind **Playfully Us**, a couples' app that generates daily conversation prompts and challenges.

Single endpoint, single file. The client posts nothing, receives one prompt back:

```
POST /api/spark
→ { "spark": "Take turns naming one thing you appreciated about each other today." }
```

## Why it exists

The prompt generation needs an API key, and API keys shouldn't sit in a browser bundle. This function holds the key server-side, calls the model, and returns only the generated text — the client never sees the credentials.

## How it works

`api/spark.js` is a Vercel serverless function. It sends a single tightly-scoped instruction to the Groq chat completions API (`llama-3.1-8b-instant`) and returns the first choice's content. Generation is capped at 60 tokens with a high temperature, which is deliberate: short prompts, no repetition between refreshes.

The response parser checks several common response shapes before falling back to the raw payload, so an upstream API change degrades to a visible error instead of a silent empty string.

## Setup

```bash
# .env
GROQ_API_KEY=your_key_here
```

```bash
npm i -g vercel
vercel dev          # local
vercel --prod       # deploy
```

## Error behaviour

| Case | Response |
| :--- | :--- |
| Generation succeeded | `200 { "spark": "..." }` |
| Upstream call threw | `500 { "error": "Failed to generate spark." }` |

Failures are logged server-side with the originating error and never leak upstream detail to the client.

## Related

The app itself lives in a separate private repository.

## License

© 2026 Samuel Ogundare. All rights reserved. No permission is granted to copy, modify, redistribute, or deploy this code without written permission.
