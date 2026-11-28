# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Scope

Keep all file operations (create, edit, delete) inside this folder. Ask the user before touching anything outside it.

## Projects

### inner-garden/ – "גן פנימי" landing page

Hebrew RTL landing page for recruiting a founding-members group. The PRD (v1.0) is the source of requirements; MVP is a single landing page with **no database and no auth**.

- Stack: Next.js 16 App Router, TypeScript strict, Tailwind CSS 4, shadcn/ui (Base UI, RTL mode), Motion, Lucide.
- Status: Phases 01–03 done (all 12 landing sections; the lead form is UI-only with submit disabled). Design direction: "meditative wild garden at sunrise" (ADR-015) with meditative elements – breathing moment, a day in the garden, quiet interludes (ADR-016) – and the growth-stem signature (ADR-013). Next: Phase 05 lead integration.
- Typography: Frank Ruhl Libre (headings, `font-heading`) + Assistant (body, weight ≥400). All primary "join" CTAs use the `accent` button variant (deep sunrise).
- Motion: entrances may be slow (1.2s); hover/press feedback stays ~200ms. Every animation needs a reduced-motion path.
- OneDrive: keep sync paused while running the dev server – it locks files (`os error 32`) and causes stale CSS.
- Copy lives in `src/config/content.ts`; sections in `src/components/sections/`.
- Garden photos (ADR-019): original AI images made by the owner, registered in `src/config/images.ts` and prepared with `node scripts/prepare-garden-photo.mjs`. Show them with `<MistPhoto>` (feathered, no frames – frames break the page's flow). Never generate a photo of a person, especially the founder.
- Always import `cn` from `@/lib/utils` (configured for the custom type scale – see ADR-008), never from `"cn"`.
- Architecture decisions: `inner-garden/docs/decisions.md`. Read it before changing tokens, motion or shadcn components.

Commands (run inside `inner-garden/`). `pnpm` is not on PATH and `corepack enable` needs admin, so use `corepack pnpm`:

```bash
corepack pnpm dev         # http://localhost:3000 ; design system preview at /styleguide (dev only)
corepack pnpm build
corepack pnpm lint
corepack pnpm typecheck   # next typegen && tsc --noEmit
```

Conventions:
- Colors only from tokens in `src/app/globals.css`. Light `accent`/`secondary` are never used for text; use `*-strong` or `ink`.
- Logical properties only (`ms/me/ps/pe/start/end`). The one exception is `sheet.tsx`, whose `side` prop is a physical screen edge.
- Placeholder content is marked `draft: true` in `src/config/site.ts` or with `<DraftBadge>`. Never present it as final.
- Lead endpoint env vars are server-only (`LEADS_ENDPOINT_URL`, `LEADS_ENDPOINT_TOKEN`); never `NEXT_PUBLIC_`.
