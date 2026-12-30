# Card Forge

Chat-based character card builder extension (Spindle) for [Lumiverse](https://github.com/decimal968/Lumiverse). Plain ESM with zero build step.

## Features

- **Collaborative Interview & Planning**: Brainstorm a character in chat with smart suggestions and progress tracking, generate a concise approval plan, pick a voice sample, and produce a complete character card (plus optional lorebook entries).
- **Character References**: Pin up to 5 reference characters per draft to guide new cards without polluting chat history:
  - Sources: Lumiverse library characters (multi-select picker with role selector & avatars), uploaded PNG/JSON/`.charx` files (with extracted PNG thumbnails), other drafts, or pasted notes.
  - Roles: `blend` (remix vibes/traits), `style` (format/cadence only), `world` (shared setting/cast), and `contrast` (rival/foil).
  - Aspects: toggle `looks`, `psychology`, `voice`, `scenario`, `structure`, and `world` per reference.
  - Optional lorebook inclusion (off by default to save tokens; skips disabled entries).
  - Optional one-shot **Distill DNA** summaries with inline view/edit support.
  - Selective prompt injection across Interview, Plan, Voices, two-step Finalize, and per-field Rewrite — never injected into Test chat or Stress tests.
  - Zero-token deterministic leak scan flagging copied names and 5-gram verbatim overlap on non-`world` references during Finalize and Quality Check.
- **Library Character Avatars**: Thumbnails appear in the character picker, reference cards, chat dock reference strip, header badge, and as a fallback hero background while revising an existing character (with automatic fallback to initial-letter badges if an image fails to load).
- **Revise, Import & History**: Revise existing library characters (also accessible directly from Lumiverse's native character editor via **Improve with Card Forge** and **Use as reference**), import PNG/JSON/`.charx`/text cards, and restore automatic backups.
- **NPC Generator & Chat Review**: Generate side characters (or extract them from real chats), save them to lorebooks, spin any NPC into its own draft with the main character auto-attached as a `world` reference, and review real chats for character drift.
- **Portraits & Testing**: Upload or generate portraits, run live Test chats and Stress tests, inspect per-field token counts, and run single-field or batch fixes.

## Files

- `spindle.json` — Extension manifest (`version`, `permissions`, entry points).
- `backend.js` — Backend message router, draft/reference/portrait storage, pagination, prompt assembly, and leak scanning.
- `frontend.js` — Shadow DOM UI registered as a Lumiverse drawer tab (with floating panel fallback) plus a character editor tab.

## Permissions

Declared in `spindle.json`: `generation`, `characters`, `world_books`, `presets`, `chats`, `chat_mutation`, `image_gen`, `images`.

## Development

No build step is required. Verify syntax with:

```bash
node --check backend.js && node --check frontend.js
```
