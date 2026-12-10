# Invicto website and AI room studio: architecture

## What's in the demo

| Route | What it is |
|---|---|
| `/` | New homepage. Content comes from the live site (`lib/site.ts`). Add `?style=a\|b\|c` to switch direction. |
| `/styles` | The three style directions side by side, with live previews. |
| `/studio` | AI room studio: upload a photo, pick a room and style, see a before/after. |
| `lib/kontext.ts` | Calls FLUX.1 Kontext [dev] (open weights) on the free public Hugging Face Space straight from the visitor's browser. No server, no key, no cost; each visitor uses their own free daily GPU time. |

## System diagram

```mermaid
flowchart LR
  V[Visitor's phone or laptop] -->|pages| N[Next.js on Vercel]
  V -->|photo downscaled to 1024px on device| H[(Free Hugging Face Space:<br/>FLUX.1 Kontext dev)]
  H -->|4 edited photos, one at a time| V
  V -->|"Get a quote"| L[Lead form] -->|phase 2| S[(Sheet / CRM + WhatsApp alert)]
```

## The AI model

- **Model:** FLUX.1 Kontext [dev] by Black Forest Labs (open weights). It edits the uploaded photo from an instruction, keeping the walls, windows and camera angle. The prompt is built from the room, the room questions, the mood and the notes (`buildPrompt` in `lib/presets.ts`).
- **Where it runs:** the free public Space `black-forest-labs/FLUX.1-Kontext-Dev`, called from the browser (`lib/kontext.ts`). Cost to Invicto: ₹0. Each visitor gets a few free designs a day; when their GPU time runs out the studio says so and offers a home visit.
- **Limits of free:** the Space can queue at busy times or change without notice. The free daily GPU time is small, about one try of 4 designs per visitor.
- **Licence (confirm before launch):** the Kontext [dev] weights are under a non-commercial licence. BFL lets you use the images commercially, but a business running the model for customers is a grey area. The fully commercial-safe open alternative is Qwen-Image-Edit (Apache 2.0), which can be swapped into `lib/kontext.ts`.

## Guardrails (built in)

- File type checked on the device and on the server (JPG, PNG or WebP data URL only); size capped at about 1.1 MB after downscaling.
- Room and style must match the allowlist; free-text notes are length-capped and sanitised.
- 5 designs per IP per day, with a clear message once the limit is reached.
- The API token is only read on the server, from environment variables (`.env.local` locally, Vercel env vars in production). `.env*` is gitignored.
- Demo mode runs automatically when no token is set, so the demo can't create a bill.

## Before public launch (phase 2)

1. Confirm the model licence (see above), or swap to Qwen-Image-Edit.
2. Lead capture: send the form and "Get a quote" to a Google Sheet or CRM, plus a WhatsApp/email alert to the studio. Ask for the phone number after the first free design.
3. Replace stock photos with real Invicto projects and real before/after pairs. Confirm the figures (homes, years, delivery days, guarantee terms).
4. Drop in the Google Flow videos (see `FLOW_PROMPTS.md` for names and places). Each still image shows until its video loads, and for visitors with reduced motion turned on.

## Run it

```
npm install
npm run dev
```
