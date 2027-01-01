# CareLoop

> **Helps dietitians, trainers and physiotherapists see who is slipping on their plan, before they drop off.**
>
> Product by [Heet Sanghvi](https://github.com/heetsanghvvii), Product Manager · **Status:** working prototype, not yet launched

**[Try the live demo](https://heetsanghvvii.github.io/careloop/)** · **[Read the PRD](docs/PRD.md)** · **[Business plan](docs/Business_Plan.pdf)**

![CareLoop home page](screenshots/01_marketing_hero.png)

## The product thinking

| | |
|---|---|
| **Problem** | Practitioners send plans over chat apps, then can't see who is following them until the client has already gone quiet. |
| **User** | Dietitians, personal trainers and physiotherapists running programs for many clients at once. |
| **Solution** | One loop: create a program, assign daily actions, track completion, review progress, follow up. |
| **Key decision** | Flag a client automatically when adherence falls below 60% or they've been inactive for 3+ days, so follow-up goes where it matters. |
| **Trade-off** | Missing data is never treated as failure. Skips are logged as normal life, so the tool supports people instead of guilting them. |
| **Business model** | Practitioners pay by active clients: ₹499 (25), ₹1,499 (100) or ₹2,999 (300) a month. Clients use it free. |
| **Unit economics** | About ₹874 average revenue and ₹622 (71%) contribution a month per practitioner. Target acquisition cost is ₹3,450 or less. *All assumptions, not results.* |
| **AI** | The flag is a plain rule, not AI, on purpose: a practitioner must see why someone was flagged. Later, AI can draft a follow-up message that the practitioner edits and sends. Never medical advice. |
| **When I'd stop** | If fewer than 40% of flagged clients get a follow-up within 48 hours in a pilot, the core idea needs rethinking. |
| **What's simulated** | The WhatsApp flow runs in a built-in simulator. It isn't connected to live WhatsApp yet. Demo data is synthetic. |

## What you can try

Open the demo and choose **Explore the demo**. No sign-up.

- **Follow-up queue:** open David Miller to see exactly why this client is flagged.
- **Client view:** mark a daily action done or skipped and add a note.
- **Programs:** build one, or copy a sample template.
- **Reminders and message lab:** preview a message and simulate a reply. Nothing is sent.
- **Plans:** switch plan to see how the client limit works.

![Why a client is flagged](screenshots/why_flagged.png)

<details>
<summary><b>What is built, simulated and planned</b></summary>

| Area | Status |
|---|---|
| Programs, assigning, daily checklist, notes, follow-up flag, progress page, CSV export | Built, runs in the browser |
| Plan limits (25 / 100 / 300 active clients) | Built, no payments connected |
| Gym sessions with sets, reps and weights | Built, saved in the browser |
| Reminders, WhatsApp chat, follow-up booking | Simulated |
| Firebase login, storage and access rules | Code is in the repo, not connected in the demo. Rules are checked by a local script, not in a live deployment |
| Live WhatsApp, payments, AI drafts | Planned |

</details>

<details>
<summary><b>Run it locally</b></summary>

```bash
npm ci
npm run dev        # development server on port 3000
npm run build      # production build
npm run preview    # preview the build
npm run test:all   # all automated checks
```

Firebase is optional. Without it, data stays in the browser. See `.env.example`.

</details>

**Built with:** React, Vite, Tailwind CSS, and optional Firebase.

CareLoop tracks self-reported completion. It gives no medical advice and has had no security or compliance review, so please don't enter real client data.
