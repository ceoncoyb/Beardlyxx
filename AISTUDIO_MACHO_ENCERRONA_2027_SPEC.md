# AI Studio implementation brief — MACHO ENCERRONA · 09 January 2027

## Scope and preservation
Implement this as a **new event profile** in the existing HOTEL ENCERRONA / Beardly Studio app. Do not overwrite or reinterpret the historical GANGx2 (19–20 Dec 2026) data, CRM exports, payment records, copy, or analytics. Keep campaign state isolated by event ID and storage namespace.

Source of truth: `src/machoEncerronaCampaign.ts`. Do not duplicate dates, prices, links, capacity, role rules, or contact details in components. Import and bind to this config.

## Event facts
- Name: MACHO ENCERRONA · +18
- Date/time: Saturday 09 January 2027, 11:00 PM (America/Lima)
- Area: Lima Norte; exact hotel/location is private and only shared with confirmed attendees.
- Maximum capacity: 15 confirmed reservations.
- Entry filter: ACTIVO and VERSÁTIL only. Exclude PASIVO EXCLUSIVO. Dynamic: alternation of roles and compatible preferences; penetration between versatiles and between active participants with versatiles.
- WhatsApp pre-registration group: https://chat.whatsapp.com/BjedTwd2aOI03hkcXls5vl
- Contact: +51 936 676 863

## Ticket pricing — authorized schedule
- Preventa 1: S/20 through 23 Dec 2026, 11:59 PM Lima time.
- Preventa 2: S/30 through 01 Jan 2027, 11:59 PM Lima time.
- Preventa final: S/40 through 09 Jan 2027, 10:59 PM Lima time.
- Door: S/50.
- Two-person offer: no discount during Preventa 1 (2 × current individual price = S/40). From Preventa 2 onward, offer S/55 for two tickets; during Preventa final, S/75 for two; at the door, S/95 for two. Do not apply this offer to Preventa 1.
- Flyer disclosure rule: public flyers show **only** “ENTRADA EN PUERTA: S/50”. Do not print the three presale prices or two-person prices on public flyers. Reveal the currently valid presale price in individual DM conversations; never advertise a future stage's price early.
- Prices are in PEN and are authoritative. Do not infer or change them in components.
- The organizer's stated direct variable cost is S/10 per attendee. Do not discount Preventa 1; its S/20 price yields S/10 contribution per attendee before fixed costs. Keep two-person pricing above the S/20-per-person floor.

## Capacity and reservation logic
1. Capacity is 15.
2. A group join request, group membership, manually approved profile, DM sent, offer sent, unpaid lead, or payment proof awaiting verification does **not** consume a seat.
3. Decrement available capacity only when payment is manually verified AND the reservation is explicitly confirmed.
4. Enforce an atomic capacity guard before confirmation: confirmedCount must remain <= 15. Prevent duplicate confirmations and overselling.
5. When 15 are confirmed, close ticket confirmation and move additional eligible prospects to WAITLISTED. If a confirmed reservation is cancelled and cancellation is recorded, release exactly one seat.
6. Keep a separate count for access requests, manually reviewed prospects, contacted prospects, unpaid offers, pending payment proofs, verified payments, confirmed reservations, and waitlist.
7. CRM role options must be ACTIVO and VERSÁTIL only; do not offer PAS/PASIVO or inherit PAS inventory/availability from GANGx2.
8. Do not assume a person is eligible based solely on their group join request. Organizer reviews manually and contacts the person by DM.

## True funnel — no repeated copy
- X: short discovery hook, event identity/date, compact filter, one CTA to request access. Maximum 280 characters including URL handling; keep hashtags to 0–2. Do not publish ticket add-ons, full commercial menu, private location, or long operational detail.
- Instagram feed: visual identity and event proposition; filter and date; CTA to bio/link. No full price list.
- Stories: sequence with distinct jobs: (1) curiosity, (2) scarcity/first presale deadline, (3) request access. Avoid reposting the full feed caption verbatim.
- Public flyer price field: display only “ENTRADA EN PUERTA: S/50”; do not show presale or two-person prices.
- WhatsApp pre-registration group: practical event facts, filter, current first presale price, next stages described as announced on their start date, and manual-approval notice. It is a pre-registration channel, not the reservation list.
- First DM: conversational opener exactly along the lines of “Vi que te mostraste interesado en ingresar a nuestro grupo de WhatsApp, donde organizamos la próxima MACHO ENCERRONA.” Then give a concise event/theme explanation, ask whether the prospect is coming alone or with a friend, and only then send the relevant current ticket offer.
- Offer DM: reveal only the current stage's authorized price. Do not offer a two-person discount in Preventa 1. From Preventa 2 onward, use the configured two-person price. Do not dump all future prices into one message.
- Close DM: provide organizer-configured payment instructions, verify payment manually, then confirm reservation and decrement capacity.
- Confirmation DM: only after verified payment and reservation confirmation; communicate private location/logistics separately.

## Copywriting and data integrity
- Maintain a distinct message per funnel stage; do not repeat all event facts in every message.
- Do not use “15 cupos” as artificial scarcity after confirmed count changes; derive remaining spots from 15 minus confirmed reservations.
- Show “15 cupos” only before reservations or show the live remaining count thereafter.
- Do not invent testimonials, attendance, engagement metrics, follower counts, or sold-out claims.
- No automated unsolicited mass DMs, bulk mentions, or mass tagging. Respect opt-outs and platform policies.
- X output must be validated against the 280-character limit before copy/export; URL character accounting should follow X's t.co behavior or conservatively count full URL as 23 characters.
- Use no more than two relevant hashtags on X. Preferred: #MachoEncerrona #LimaNorte.

## Social account candidates — manual review only
Public search surfaced these potentially relevant accounts:
- @LimaGayPal — referenced in posts promoting Lima gay meetups; verify current activity and whether promotional mentions are welcome.
- @gayperu_com — Peru gay portal; third-party index reports ~6.6K followers, but this is not a live X analytics measurement.
- @LimaGayNet — Lima gay media/community account; third-party index reports ~9.3K followers, freshness and engagement need verification.
- @relatosgayperu — adult gay storytelling account; potentially adjacent audience, but check relevance and brand fit.
These are research candidates, not endorsement or permission to tag. Do not mass-mention. @BateClubPeru was not independently verified in this research pass; do not add it as a confirmed handle.
