# Careloop Release Status

> Historical build log. For the current product view, see [README.md](README.md) and [docs/PRD.md](docs/PRD.md).

## Current Phase
Phase 10: Deck Audit Remediation in Standalone pitch-decks.html (Complete)

## Completed Work
1. **Product Lead Deck Audit Remediation in `pitch-decks.html`**:
   - **Doctors Slide 1**:
     - Verified all unvalidated metric claims ("70% drop off by Day 14" and "3x Renewals / doubles re-enrollment rates") remain replaced by clinical targets and standard medical disclaimers.
     - Cleaned speaker notes: Replaced `"patients abandon them after 10 days because unorganized WhatsApp chats create chaos"` with `"patient adherence frequently drifts without structured daily accountability between appointments"`.
   - **Investors Slide 1 Subtitle**:
     - Removed unvalidated market sizing claim and added explicit assumption disclaimer: Replaced `"Building the Adherence & Habit Infrastructure for India's $250M+ Chronic Care Ecosystem"` with `"Building the Adherence & Habit Infrastructure for Chronic Care Management (Market size is an illustrative assumption - unvalidated)"`.
   - **Investors Slide 2 Citations & Out-of-Pocket Spend**:
     - Added named source citation for Diabetes / Pre-diabetes: `Source: ICMR-INDIAB National Study (The Lancet Diabetes & Endocrinology, 2023)` for 101M+ diabetics and 136M pre-diabetics.
     - Added named source citation for PCOS: `Source: AIIMS published epidemiological data & clinical estimates` for 1 in 5 Indian women of reproductive age.
     - Added explicit assumption disclaimer to consumer spend: `Estimated annual out-of-pocket spend per patient for specialized lifestyle programs. (Illustrative assumption - unvalidated)`.
     - Appended slide-level citations footer.
   - **Investors Slide 3 ARPU, ARR Scenario, and Speaker Notes**:
     - Labeled ARPU yield explicitly: `Target practitioner subscription yield across Starter, Growth, and Scale. (Illustrative target yield - unvalidated)`.
     - Relabeled ARR projection as target scenario without "conservative": `Target scenario based on 2,000 paying clinics at ₹1,500/month average. (Illustrative assumption - not validated)`.
     - Rephrased speaker notes: Labeled retention as unvalidated target hypothesis (`Target hypothesis: practitioner retention is expected to strengthen as clinical patient records accumulate (unvalidated hypothesis)`).
   - **Team Slide 2 Honest WhatsApp Lab Relabeling**:
     - Updated Phase 1 (Done) to state prototype status honestly: Changed `"WhatsApp engine"` to `"simulated WhatsApp lab prototype"`.
     - Updated Team Slide 1 stack description to specify `"simulated Meta Cloud API lab"`.

2. **Self-Serve Doctor Onboarding Experience**:
   - Created `src/components/onboarding/DoctorSelfServeOnboarding.jsx`:
     - Guided ONE-form setup covering (1) Practice & Clinician Profile, (2) Branding Choices (accent color palette, welcome tagline, avatar emoji), (3) Patient Intake Questions (selection + custom question), (4) Starter Protocols selection, and (5) Follow-Up & Adherence Rules (inactivity threshold in days, adherence risk %, morning prompt time, guilt-free rest days policy).
     - Real-Time Live Preview sidebar updating dynamically (Workspace Header, Patient Mobile Checklist, WhatsApp Prompt, and Clinic Desk QR Stand).
     - Strict synchronous validation throwing explicit exceptions on missing/invalid input (minimum lengths, regex email, valid phone, min. 2 intake questions, min. 1 template). Never guesses or defaults silently.
     - Automatic workspace synthesis: Generates isolated workspace record in `dataService`, clones selected starter protocols, and logs doctor in directly to review their workspace and begin patient intake with zero owner intervention.

3. **5 Synthetic Clients End-to-End Test Suite**:
   - Created `tests/verify-self-serve-onboarding.js` and added `npm run test:onboarding`:
     - **Failure Path Tests**: Verified explicit exceptions thrown for empty profile, missing email, and invalid input.
     - **Workspace Synthesis**: Successfully synthesized "Arogya Metabolic & Hormonal Clinic" for Dr. Kavita Rao with Clinical Teal theme (`#0F766E`).
     - **Client 1 (Meera Joshi)**: Flawless adherence (100% completions across 3 tasks, streak active, zero risk flags).
     - **Client 2 (Rohan Varma)**: Drop-off test; inactive for 4 days, successfully triggered Dr. Kavita's inactivity alert threshold (≥ 3 days).
     - **Client 3 (Sunita Deshmukh)**: Mid-program Day 11; tested guilt-free SKIP rest days via WhatsApp bot. Maintained streak non-punitively.
     - **Client 4 (Vikram Malhotra)**: Assistance request; WhatsApp "HELP" message triggered urgent clinical alert triage to doctor dashboard (`flaggedAtRisk: true`).
     - **Client 5 (Pooja Hegde)**: Custom intake questionnaire response persisted on patient record.

4. **Zero-Cost CLI Preview Deployment (Local Files Only)**:
   - Deployed current Vite static frontend bundle using Vercel CLI from local files without connecting GitHub:
     - **Preview URL**: `https://rapid-nova-gmxf1rl.tmp.now`
     - **Claim URL**: `https://vercel.com/claim-deployment?code=83c3e005-76da-4dbd-9923-858dda668c5e`
     - Completely ₹0 spend; static SPA only; WhatsApp server disabled from public deployment; no real secrets or tokens; no billing attached.

5. **Visual Proof Manifest (21/21 Verified Unique)**:
   - Diagnosed root causes of identical screenshot captures:
     - `IconMessageSquare` in `Navbar.jsx` was not imported from `./Icons.jsx`, causing a `ReferenceError` that unmounted the React component tree when opening the practitioner workspace.
     - `App.jsx` and `AuthContext.jsx` did not initialize session state from query parameters on fresh browser sessions, defaulting to the marketing landing page.
     - `scripts/capture-all-screenshots.js` previously lacked DOM assertion gates and captured unrendered / stale views.
   - Refactored `scripts/capture-all-screenshots.js` with **strict view assertion gates**:
     - Evaluates and asserts view-specific text strings via CDP before capturing each PNG.
     - Fails loudly with an explicit error and DOM snippet if the intended view text is not rendered.
     - Enforces post-capture SHA-256 hash uniqueness across all 21 files.
   - Recaptured and verified all 21 visual proof screenshots with 100% uniqueness (21 unique SHA-256 hashes, 21 distinct file sizes).

2. **Visual Proof Manifest (21/21 Verified Unique)**:
   | # | File Name | View Type | Byte Size | SHA-256 Hash | Assertion Gate Verified |
   |---|---|---|---|---|---|
   | 01 | `01_marketing_hero.png` | Marketing Hero | 324,369 bytes | `d3f7fba8b58752bf...` | "Your program doesn't end when you send the plan." |
   | 02 | `02_pricing_section.png` | Pricing Section | 337,158 bytes | `ee4dedea31a9e8e6...` | "Plans that grow with your program." & "₹1,499" |
   | 03 | `03_practitioner_dashboard.png` | Practitioner Workspace | 674,270 bytes | `4503608079fe909e...` | "Welcome back," & "Active Participants" |
   | 04 | `04_whatsapp_lab_simulator.png` | WhatsApp Lab Simulator | 393,607 bytes | `2be429c83a2b2eab...` | "WhatsApp Bot (simulated demo...)" & "Participant Under Test" |
   | 05 | `05_participant_portal_mobile.png` | Participant Portal (390px) | 301,972 bytes | `6ca5ef3d15c7f123...` | "Participant Portal" & "streak" |
   | 06 | `deck1_doctors_slide1_overview.png` | Doctor Deck Slide 1 | 381,488 bytes | `08d8a29bd71a4fe8...` | "Careloop: The Adherence Platform" |
   | 07 | `deck1_doctors_slide2_problem.png` | Doctor Deck Slide 2 | 367,938 bytes | `e8b7ba084978b0da...` | "The Silent Drop-Off in Lifestyle Programs" |
   | 08 | `deck1_doctors_slide3_solution.png` | Doctor Deck Slide 3 | 395,454 bytes | `12b720edd4a5e5d8...` | "Careloop: The Adherence Operating System" |
   | 09 | `deck1_doctors_slide4_whatsapp.png` | Doctor Deck Slide 4 | 392,212 bytes | `4e9c8d5babcdcf74...` | "The WhatsApp Strategy: Staged & Safe" |
   | 10 | `deck1_doctors_slide5_pricing.png` | Doctor Deck Slide 5 | 360,401 bytes | `56609f3ecbf5aed3...` | "Predictable Monthly Subscription Tiers" |
   | 11 | `deck1_doctors_slide6_pilot.png` | Doctor Deck Slide 6 | 349,872 bytes | `e78676d75665b626...` | "Join the Pioneer Practitioner Cohort" |
   | 12 | `deck2_investors_slide1_thesis.png` | Investor Deck Slide 1 | 360,073 bytes | `5ac2a594b792e37c...` | "Careloop: B2B Vertical SaaS for Chronic Care" |
   | 13 | `deck2_investors_slide2_market.png` | Investor Deck Slide 2 | 351,203 bytes | `a9829f6f35f2b4a9...` | "India: The Metabolic Health Capital" |
   | 14 | `deck2_investors_slide3_economics.png` | Investor Deck Slide 3 | 352,422 bytes | `73fc196227d79162...` | "High-Margin Subscription Economics" |
   | 15 | `deck2_investors_slide4_positioning.png` | Investor Deck Slide 4 | 361,541 bytes | `5592eeaadb576477...` | "Defensible Vertical Focus" |
   | 16 | `deck2_investors_slide5_scalability.png` | Investor Deck Slide 5 | 349,034 bytes | `c33621ba316459e8...` | "Architecture & Privacy Governance" |
   | 17 | `deck2_investors_slide6_ask.png` | Investor Deck Slide 6 | 383,969 bytes | `daf638c38e6199c2...` | "Proposed Pre-Seed Round: ₹1.5 Cr ($180K)" |
   | 18 | `deck3_team_slide1_culture.png` | Team Deck Slide 1 | 377,186 bytes | `feabbe38ae3e29db...` | "Join Careloop: Building Adherence Infrastructure" |
   | 19 | `deck3_team_slide2_roadmap.png` | Team Deck Slide 2 | 364,999 bytes | `7ac2dc314eac85e3...` | "Our 3-Phase Execution Roadmap" |
   | 20 | `deck3_team_slide3_ethics.png` | Team Deck Slide 3 | 346,538 bytes | `3ecd25f80f2963b5...` | "Responsible Health Tech Architecture" |
   | 21 | `deck3_team_slide4_join.png` | Team Deck Slide 4 | 343,021 bytes | `2ca54a36a35f8a80...` | "Building from Day Zero" |

3. **Repository & Multi-Tenant Authorization Hardening**:
   - Hardened `firestore.rules`:
     - Added `isWorkspaceParticipant(workspaceId)` helper preventing cross-tenant completion writes.
     - Enforced that only enrolled participants or clinic practitioners can record check-ins.
     - Permitted program task reads for enrolled workspace participants.
     - Added public ingress for `/early_access_leads/{leadId}` with strict denial of public reads/modifications.
     - Preserved role non-elevation policies in `/users/{userId}`.
2. **Data Layer Fail-Fast Architecture**:
   - Hardened `src/firebase/dataService.js`:
     - Created `CloudSyncError` class to fail fast with descriptive errors during live Firebase sync failures, preventing deceptive silent fallbacks to localStorage in cloud mode.
     - Ensured `recordTaskCompletion` carries `workspaceId`, `participantUid`, and `participantEmail` for rules verification.
     - Preserved full offline/demo capability in Demo Sandbox mode.
3. **WhatsApp Engine & Server Security**:
   - Hardened `server/whatsappBotEngine.js` & `server/whatsappServer.js`:
     - Aligned environment variable naming (`META_*` and `WHATSAPP_*`).
     - Removed default verification secret in production mode (`NODE_ENV === 'production'`).
     - Implemented Meta webhook HMAC SHA-256 signature verification (`X-Hub-Signature-256`).
     - Enforced strict `simulateOnly: true` guardrail ensuring `/api/bot/simulate` can never trigger real Meta API calls.
     - Implemented 64KB maximum payload limit to guard against memory exhaustion.
     - Tightened CORS headers to restrict access to trusted origins (`http://localhost:3000`, `https://heetsanghvvii.github.io`, `https://careloop-health.web.app`) and eliminated open wildcard access.
     - Sanitized Port 4000 gateway landing page to remove plain text tokens.
4. **Clinical & Health Claim Honesty Pass**:
   - Replaced all unverified "evidence-based" and "clinically proven" marketing language across templates and components.
   - Added explicit disclaimers confirming starter protocols are illustrative examples for practitioner customization, not individualized medical advice.
5. **Environment Variable Template**:
   - Created clean `.env.example` containing only placeholders for Firebase client config and Meta webhook credentials with zero private secrets.
6. **Founder Command Center & Hyper-Personalized Pitch Generator**:
   - Implemented Founder Persona (`role: 'founder'`) with multi-clinic management (4 clinics), lead pipeline, and instant 7-slide doctor pitch deck generator with live WhatsApp simulation.
7. **Persona Ecosystem Separation**:
   - All 4 operational personas implemented and toggleable:
     - 👑 **Founder & Operator**: Master business HQ, lead pipeline, pitch generator.
     - 🩺 **Doctor / Clinic Lead**: Dr. Trisha Sen / Dr. Arjun Patel clinic workspace, protocol builder, at-risk alerts.
     - 📋 **Clinic Care Coordinator**: Front-desk assistant (Pooja Nair) managing patient intake and printing clinic QR stands.
     - 📱 **Patient / Customer**: Mobile daily checklist (Ananya Rao / Sarah Chen), streak counter, Click-to-WhatsApp logging.

## Commands Executed
- `npm install`
- `npm ci`
- `npm run build`
- `npm run test:all` (Ran 6 test suites)
- `node scripts/capture-dr-trisha.js`
- `node scripts/capture-founder-pitch.js`
- `git status`, `git add .`, `git commit`, `git push origin main`

## Test Results
- `npm run test:all`: **6/6 Suites Passed (100% Success)**:
  1. `tests/verify-careloop.js`: 7/7 core SaaS logic tests passed.
  2. `tests/verify-whatsapp-bot.js`: 8/8 WhatsApp tests passed (including HMAC SHA-256 & simulation lock).
  3. `tests/verify-marketing-website.js`: 3/3 marketing website tests passed.
  4. `tests/verify-firestore-rules-auth.js`: 8/8 authorization boundaries passed in deterministic Node.js evaluator.
  5. `tests/verify-dr-trisha-workflow.js`: 6/6 clinical workflow phases passed.
  6. `tests/verify-founder-pitch-engine.js`: 5/5 founder persona & pitch engine tests passed.
- **Outstanding Test**: Live execution of Firebase Local Emulator Suite binaries is OUTSTANDING pending Java Runtime Environment (JRE 11+) installation.

## Files Changed
- `.env.example` (Created environment configuration template)
- `.github/workflows/deploy-pages.yml` (Created zero-cost GitHub Pages CI/CD workflow)
- `RELEASE_STATUS.md` (Updated release tracker)
- `firestore.rules` (Hardened multi-tenant isolation, program access, and lead capture)
- `package.json` (Added build post-processing, test:rules, test:founder, and test:all expansion)
- `server/whatsappBotEngine.js` (Added HMAC SHA-256, META_* env vars, simulation lock)
- `server/whatsappServer.js` (Added 64KB body limit, restricted CORS, signature check, sanitized UI)
- `src/App.jsx` (Integrated FounderDashboard, multi-clinic workspace selection, persona routing)
- `src/components/Navbar.jsx` (Added 4-persona dropdown switcher and Founder HQ badge)
- `src/components/founder/DoctorPitchModal.jsx` (Created doctor pitch configuration modal)
- `src/components/founder/DoctorPitchPresentation.jsx` (Created 7-slide interactive pitch deck)
- `src/components/founder/FounderDashboard.jsx` (Created Founder Command Center)
- `src/components/practitioner/ProgramList.jsx` (Removed unverified claims)
- `src/components/website/PricingSection.jsx` (Honesty updates)
- `src/components/website/ProductShowcase.jsx` (Honesty updates)
- `src/components/website/WebsiteFooter.jsx` (Honesty updates)
- `src/components/website/WebsiteHero.jsx` (Honesty updates)
- `src/components/website/WhoItsFor.jsx` (Honesty updates)
- `src/components/website/SignInModal.jsx` (Added 1-click Founder Persona launcher)
- `src/context/AuthContext.jsx` (Added `signInAsFounder`, `signInAsCoordinator`, multi-role switching)
- `src/data/programTemplates.js` (Added disclaimers and sanitized claims)
- `src/firebase/dataService.js` (Added CloudSyncError and completion identity fields)
- `tests/verify-firestore-rules-auth.js` (Created rules authorization suite)
- `tests/verify-founder-pitch-engine.js` (Created founder test suite)
- `tests/verify-whatsapp-bot.js` (Added signature & simulation tests)
- `vite.config.js` (Configured base: './' for universal SPA hosting)

## Deployment Status
- **Remote Push Lock**: **ACTIVE (PARKED)** per standing directive from owner's product lead. All future commits will remain strictly local; zero pushes to GitHub or any public remote until owner confirms via WhatsApp.
- **Firebase Hosting Public Deployment**: **BLOCKED** as instructed (Condition 9) pending user confirmation of `careloop-health` project ID, interactive `firebase login`, and verification of no-cost Spark plan limits.
- **GitHub Pages Deployment**: **ACTIVE & VERIFIED LIVE** at `https://heetsanghvvii.github.io/careloop/` (HTTP 200, strictly ₹0 spend under standard public repository features).
- **Local Preview**: `http://localhost:3000/` (Vite client) and `http://localhost:4000/` (WhatsApp simulation server).

## Unresolved Risks
1. **Firebase Spark Plan Quotas**: Cloud Firestore free tier allows 50,000 reads/day, 20,000 writes/day, and 1 GiB stored data. If cohort size exceeds ~250 daily active participants, write quotas must be monitored to avoid temporary throttles.
2. **Meta Cloud API Webhook in Production**: Real Meta WhatsApp messages require a verified Meta Business Account, phone number registration, and valid access token. Currently operating safely in simulated demo mode.
3. **JRE Missing for Emulator**: Firebase CLI local emulator testing requires Java (JRE 11+). Evaluated via Node.js authorization test suite in the interim.

## Next Action
1. User to run `firebase login` locally to authorize Firebase CLI if they wish to deploy to Firebase Hosting (`firebase deploy --only hosting`).
2. Confirm whether `careloop-health` is the intended Spark project before initiating any Firebase CLI commands.
