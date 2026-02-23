# Kaleshify

Kaleshify is a satire-first AI web app that turns daily mood triggers into playful, meme-style Hinglish kalesh suggestions.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- OpenAI Chat Completions API

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create env file:

```bash
cp .env.example .env.local
```

3. Add your OpenAI key in `.env.local`:

```bash
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini
```

4. Run dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API

- `POST /api/generate`
- Request body:

```json
{
  "event": "Seen zone all day, then one dry reply at night",
  "relationship": "Boyfriend",
  "mood": 4,
  "variant": "default"
}
```

- `variant` options: `default`, `savage`, `light`

## Deploy (Vercel)

1. Push to GitHub.
2. Import repo in Vercel.
3. Add environment variables:
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` (optional, defaults to `gpt-4o-mini`)
4. Deploy.

## Notes

- Output is intentionally humorous and non-toxic.
- Prompt builder and parser live in `lib/` for centralized behavior.
