# Cedrick Mandocdoc

**Senior Applied AI Engineer — Mobile & Web Products**
RAG · Agentic AI · Speech AI · LLM Pipelines · React · React Native · Node.js

Tiaong, Calabarzon, Philippines · Remote · Flexible hours (UTC+8)
cedrickmandocdoc@gmail.com
[linkedin.com/in/cedrick-mandocdoc](https://www.linkedin.com/in/cedrick-mandocdoc-480550107/) · [github.com/cedmandocdoc](https://github.com/cedmandocdoc) · [likhara.com](https://likhara.com)

---

## Summary

Senior applied AI engineer with 9+ years shipping production web and mobile products across fintech, travel, healthcare, and e-commerce for teams in Singapore, Australia, and the US. For the past 2+ years, building LLM features end to end inside the React, React Native, and Node.js products they live in: RAG tutors, document AI, speech-to-speech trainers, guarded agentic assistants, and evaluation pipelines. Founder of the **Likhara** studio, which shipped two AI apps to the App Store and Google Play for an aviation school, and creator of **awesome-skills**, an open-source framework that lets coding agents take a product from PRD to deployment.

---

## Skills

- **AI Engineering:** RAG (pgvector, hybrid vector + full-text retrieval, grounding, citations), agentic tool calling with guarded actions (OpenAI Responses API), structured outputs, streaming, document AI (PDF extraction, vision OCR), speech pipelines (STT → intent → TTS), evaluation (rule-based scoring, LLM-as-judge), multi-agent orchestration, prompt & context engineering
- **AI-Assisted Delivery:** Claude Code, Cursor, Codex, GitHub Copilot · spec-driven agentic workflows from PRD to deployment
- **Mobile:** React Native, Expo (EAS Build/Submit), NativeWind, Reanimated, offline-first (TanStack Query persistence), Sentry
- **Web:** TypeScript, React, Next.js, Vue 3/Nuxt 3, Astro, Vite, TanStack Router/Query/Form, Zod, Zustand, Redux, Apollo GraphQL, Tailwind CSS, shadcn/ui, i18n (next-intl)
- **Backend & Data:** Node.js, Express, NestJS, Deno, Python, REST, GraphQL, Supabase (Postgres, RLS, Auth, Realtime, Storage, Edge Functions, pg_cron, pg_net), PostgreSQL, MySQL, MongoDB
- **Testing & Quality:** Vitest, Jest, Playwright, pgTAP, pytest, axe accessibility checks, TDD
- **Infra & CI/CD:** Cloudflare (Workers, D1), Vercel, AWS (Lambda, EKS), Azure DevOps, GitHub Actions, CircleCI, EAS, pnpm/Turborepo
- **Also:** Stripe, Strapi, Salesforce Commerce Cloud · AI video (HyperFrames, Remotion, ElevenLabs) · Figma Make, Claude Design, Google Stitch

---

## Experience

### Founder & Principal Engineer — Likhara, Philippines — Remote

_Feb 2026 – Present · Independent product studio delivering AI-assisted web and mobile products for clients. Sole engineer on every product below._

#### AVMENTRYX — AI learning app for student pilots · WCC Aviation

_Jun 2026 – Present_ · [App Store](https://apps.apple.com/ph/app/avmentryx/id6785432788) · [Google Play](https://play.google.com/store/apps/details?id=com.likhara.avmentryx)

- Went from PRD to a working MVP in 5 days and live on the App Store and Google Play 4 weeks after kickoff; now on v2.4 across iOS, Android, web, and an admin lesson editor
- Built a Python ingestion pipeline that turns course PDFs into typed, schema-validated content and embeddings (PyMuPDF, pdfplumber, OpenAI vision OCR, JSON Schema, tiktoken, pytest)
- Built a **RAG tutor** (pgvector) that answers only from published lessons, checklists, and syllabus, streams answers over SSE, and re-embeds lessons when the editor publishes them

**Tech:** Expo/React Native, TypeScript, TanStack Query, Zustand, Supabase, pgvector, OpenAI, Python, Sentry

#### SkyComms — AI radio-communications trainer for student pilots · WCC Aviation

_Jul 2026 – Present_ · [App Store](https://apps.apple.com/ph/app/skycomms/id6798611731) · [Google Play](https://play.google.com/store/apps/details?id=com.likhara.skycomms)

- Built a **speech-to-speech training loop** (speech-to-text → intent classification → scenario-governed ATC reply → text-to-speech) and went from kickoff to both app stores in 5 weeks; now on v2.3
- Constrained the LLM with a **deterministic scenario engine** so simulated ATC replies stay phase-correct and never go out of sequence, which free-form LLMs can't guarantee for procedural training
- Combined rule-based scoring (readbacks, required slots, timing) with **LLM-as-judge rubrics** for per-session feedback; every model call runs through Supabase Edge Functions so API keys never ship in the app

**Tech:** Expo/React Native, TypeScript, Supabase Edge Functions, OpenAI (STT, LLM, TTS), pnpm/Turborepo

#### Saho → Paygrade — multi-company payroll and HRIS

_Oct 2026 – Present_ · [saho.likhara.com](https://saho.likhara.com) (live MVP) · [paygrade.likhara.com](https://paygrade.likhara.com) (in progress)

- **Saho:** turns imported time logs into approved payslips, bank payment files, and monthly remittance reports; its payroll engine reproduces a hand-computed Philippine semi-monthly payroll to the centavo, covered by Vitest, pgTAP, and Playwright tests
- **Paygrade**, the next version, adds an **agentic admin assistant** on OpenAI tool calling: it reads company data through read-only tools, builds a plan from whitelisted actions one step at a time, checks every step on a copy, and changes nothing until the admin clicks Run

**Tech:** React, TanStack Router/Form, Zod, Supabase (RLS, pg_cron, pg_net), OpenAI Responses API, Cloudflare Workers

#### DMS — AI document management system · pitch prototype with Softtech PH

_Oct 2026_ · [dms.likhara.com](https://dms.likhara.com)

- Built a permissioned document repository with viewers for PDF, Word, and Excel, and **cited RAG chat** whose citations open the viewer at the exact page, section, or rows
- Implemented **hybrid retrieval** (pgvector semantic search fused with Postgres full-text search) that runs as the signed-in user under row-level security, so chat never surfaces a file the user can't open
- Added **AI auto-filing** that suggests a folder and tags on upload, validated against the real folder tree so a hallucinated folder is never saved

### Senior Software Engineer — MotorOneGroup, Australia — Remote

_Feb 2026 – Present · Aftermarket automotive group; engaged as offshore engineer through outsourcing partner Outsourcey._

- Sole frontend owner of two production React Native apps: an internal inventory management system and a customer-facing repair and maintenance reporting app
- Run the full app lifecycle solo (architecture, features, QA, release), covering scope that usually takes a three-person team, using the **awesome-skills** workflow

### Senior Software Engineer — Moneysmart, Singapore

_Aug 2024 – Feb 2026 · Fintech running financial comparison and insurance platforms in Singapore and Hong Kong._

- Senior frontend engineer on **Bubblegum** (bubblegum.co, iOS, Android) insurance: shipped the app's v2.0 release, offline access to policy certificates, and 13 Playwright end-to-end suites, across 1,400+ commits to the web and mobile apps
- Moved the Bubblegum web app onto the **Moneysmart insurance marketplace**, retiring its Azure config and pipelines, and maintained its Stripe payment flows
- On moneysmart.sg: upgraded the Customer Support app to Nuxt 3 (including its AI support chat), redesigned the SmartPoints rewards storefront, built the referral-code sign-up flow, and extended the Strapi content model
- Shipped features through the company's agent-driven, TDD-focused AI development workflow (Cursor, GitHub Copilot)

**Tech:** React, Next.js, React Native, Vue 3/Nuxt 3, Apollo GraphQL, Stripe, Strapi, Playwright, Azure DevOps, CircleCI, AWS EKS

### Lead Frontend Engineer — Chromedia, Cebu / Denver

_Mar 2022 – Aug 2024 · US-based engineering consultancy; embedded with client CruiseBound._

- Owned frontend architecture and led a distributed team building **CruiseBound** (cruisebound.com), a cruise comparison and booking platform carrying live transactions, as one of its top two contributors (1,300+ commits)
- Drove the move to **Zustand** for booking and purchase state, built the site's translation layer on **next-intl**, and improved load performance with font optimization and lazy-loaded scripts

### Earlier Roles

**Full-Stack Web Developer — Code and Theory, Manila** · _Mar 2019 – Jan 2022_ · Top committer on **codeandtheory.com** (2,600+ commits; React SSR, Apollo GraphQL, Craft CMS) and **partycity.com** (Salesforce Commerce Cloud, Amplience); also som.com and mortonsalt.com
**Full-Stack Web Developer — ISBX, Manila** · _Jul 2017 – Dec 2018_ · Healthcare platform **directderm.com**; NestJS/TypeORM APIs (incl. AWS Lambda), real-time chat for the Skywalker Foundation (socket.io), and Red Bull's Co-Pilot event dashboard

---

## Open Source

### awesome-skills — agent orchestration framework for product delivery

[github.com/cedmandocdoc/awesome-skills](https://github.com/cedmandocdoc/awesome-skills) · MIT · **375+ installs** on the public [skills.sh](https://skills.sh/cedmandocdoc/awesome-skills) registry

- 24 versioned skills and 138 reference recipes covering the full product lifecycle: idea research → specs (PRD/FRD/TRD/UI) → design → React and Expo builds → tests → Cloudflare, Supabase, and EAS deployment → AI-generated promotion
- Adaptive **delivery loop** that plans a goal, fans out bounded task batches to specialized subagents, and re-plans, with durable on-disk task state so multi-day agent work survives context resets
- Proof: a reference app built unattended from specs to production in one day ([sample-app.likhara.com](https://sample-app.likhara.com)); used for every Likhara product and MotorOneGroup's apps

---

## Education

**BS Computer Engineering** — Southern Luzon State University, Philippines · 2012 – 2017 · **English** (professional) · **Filipino** (native)
