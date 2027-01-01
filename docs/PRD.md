# PRD: CareLoop

**Owner:** Heet Sanghvi (Product) · **Status:** Working prototype, not launched · **Link:** [Live demo](https://heetsanghvvii.github.io/careloop/)

> Every price, cost, churn and conversion figure here is an **assumption**. CareLoop has no customers, no revenue and no pilot results yet. All demo data is made up.

## 1. Problem

Dietitians, trainers and physiotherapists hand over a plan, then lose sight of it. The plan sits in a chat or a PDF, and the client does it alone. The practitioner can't easily see:

- who is doing the daily actions,
- who has started to slip,
- who to contact first today.

Silence is often the only signal, and it arrives late.

## 2. Users

| Persona | Job to be done |
|---|---|
| **Solo practitioner** (pays) | "I have 20 to 30 active clients. Tell me who needs a message today." |
| **Busy practice** (pays) | "We run many programs at once. Show us who is slipping without opening every chat." |
| **Client** (free) | "Tell me what to do today, and let me say I skipped it without feeling judged." |

## 3. Key insight

Practitioners don't need more data about clients. They need a **short list of who to contact today, and the reason why**. So the product is built around one follow-up queue, not around charts.

This is a hypothesis. It has not been tested with practitioners.

## 4. Solution (v1 scope)

| Step | What happens |
|---|---|
| **Create** | Build a program from daily actions, or copy a sample template |
| **Assign** | Give it to a client, within the plan's active-client limit |
| **Track** | The client marks each action done or skipped and can add a note |
| **Flag** | A client below 60% adherence, or with 3+ days of inactivity, joins the follow-up queue with the reason shown |
| **Follow up** | The practitioner opens the record, sees why, and decides what to do |

**Built today:** all five steps in the browser, plus simulated reminders and a simulated WhatsApp chat.
**Not connected:** live WhatsApp, payments, and a production login and database.

## 5. Out of scope (and why)

| Cut | Reason |
|---|---|
| Live WhatsApp | Adds cost, approval and consent work before we know the flag is useful |
| AI-written plans or advice | The practitioner is responsible for the plan; software should not prescribe |
| Food and calorie logging | More effort for the client, and a crowded market |
| Wearable data | Interesting, but it doesn't answer "who do I contact today?" |
| Native app | A web page works on every phone with nothing to install |

## 6. Business model

The practitioner pays and clients use it free. Price follows active clients because that is what grows with the value and the messaging cost.

| Plan | Price a month | Active clients | Assumed mix |
|---|---|---|---|
| Starter | ₹499 | 25 | 70% |
| Growth | ₹1,499 | 100 | 25% |
| Scale | ₹2,999 | 300 | 5% |

**Unit economics per practitioner (all assumptions)**

| Item | Assumption |
|---|---|
| Average revenue | about ₹874 a month |
| WhatsApp: 30 clients, one message a day, ₹0.15 each | ₹135 |
| Payment fee, 2% | ₹17 |
| Hosting and support | ₹100 |
| **Variable cost** | **about ₹252 a month** |
| **Contribution** | **about ₹622 a month (71%)** |
| Monthly churn | 6%, so about 17 months |
| Lifetime contribution | about ₹10,400 |
| Target acquisition cost | at or below about ₹3,450, one third of lifetime contribution |

**What this tells us**

- At ₹3,450 to win a practitioner, payback is about 5.5 months. That favours referrals and communities over paid sales.
- Messaging is the largest variable cost. A Scale account with 300 clients messaged daily would cost about ₹1,350 in messages alone, so daily messages need a limit or a separate charge.
- Churn matters most. At 10% a month, lifetime contribution falls to about ₹6,200.

## 7. AI lens

**The follow-up flag is a plain rule, not AI, on purpose.** A practitioner must be able to see why someone was flagged. "42% adherence, no check-in for 4 days" can be checked and explained. A risk score can't, and there is no real data to train one on.

**Where AI fits later:** drafting a follow-up message from the client's own notes.

| Question | Decision |
|---|---|
| What does it do? | Drafts one short message |
| Who is in control? | The practitioner edits it and sends it. Nothing is sent automatically |
| What must it never do? | Give medical advice, change a plan, or interpret symptoms |
| What if a note mentions pain or a symptom? | No draft. Show the note to the practitioner |
| How do we know it helps? | Share of drafts sent with light edits, and time from flag to follow-up |
| When do we build it? | Only after the plain flag is shown to change behaviour |

## 8. Success metrics

Nothing has been measured yet. These are the metrics to read in a first pilot.

| Type | Metric |
|---|---|
| **North star** | Flagged clients followed up within 48 hours, per week |
| Activation | % of practitioners who assign a program to 3+ clients in week one |
| Client engagement | % of active clients who check in on 4+ days a week |
| Outcome of the flag | % of flagged clients who check in again within 7 days of a follow-up |
| Monetisation | % of pilot practitioners who pay after the trial |
| Guardrail | Clients who opt out of reminders |

**Kill criterion:** if fewer than 40% of flagged clients get a follow-up from their practitioner within 48 hours in a pilot, the flag is not changing behaviour and the core idea needs rethinking.

## 9. Risks

| Risk | Response |
|---|---|
| **Health data privacy.** Notes can contain sensitive details | Sample data only today. Before any real client: consent, minimum data, deletion on request, access control, and a legal review under India's data protection law |
| **Taken as medical advice** | It tracks a practitioner's plan and gives no medical advice. A flag means "check in", not a health assessment |
| **Self-reported data is wrong** | Labelled as self-reported everywhere, and never presented as a health outcome |
| **Too many flags get ignored** | Watch flags per practitioner per day, and adjust the thresholds with them |
| **Clients feel policed** | Skips are logged without blame, and missing data is not called failure |
| **WhatsApp price or policy changes** | Keep the web check-in working without WhatsApp |
| **Free chat apps are good enough** | The pilot has to show faster follow-up than a practitioner's current habit |

## 10. Roadmap

1. **Learn:** talk to practitioners, then test the flag in a small pilot with consent and a legal review.
2. **Make it real:** production login, data storage and access control.
3. **Remind:** live WhatsApp with opt-in, a message limit and easy opt-out.
4. **Charge:** test the three prices with pilot practitioners.
5. **Assist:** AI-drafted follow-up messages, edited and sent by the practitioner.

Each step depends on the one before it. If the kill criterion is hit in step 1, steps 2 to 5 stop.

## 11. Open questions

- Are 60% and 3 days the right thresholds, and should they differ for a dietitian and a physiotherapist?
- A skip lowers the adherence rate today. Should a planned rest day count differently?
- Will practitioners pay monthly, or only per program?
- Do clients keep checking in after the first two weeks?
- Which of the three professions feels this problem most, and should v1 serve only that one?
