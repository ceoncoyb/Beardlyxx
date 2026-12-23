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

## Ticket price stages
- Preventa 1: S/20 through 23 Dec 2026 (Peru local time).
- Preventa 2: through 01 Jan 2027. Price is unknown until its stage begins; store null and do not invent, estimate, or display a placeholder as a price.
- Preventa final: through 09 Jan 2027 at 10:59 PM. Price is unknown until its stage begins.
- Door price: not configured; show only that it may be higher, not a fabricated amount.
- Friend promotion: exists, but exact price is not configured. Never calculate a discount or quote a price until the organizer enters it.
- Do not carry over any GANGx2 price, discount, Yape/Plin holder, or prior payment data.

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
- WhatsApp pre-registration group: practical event facts, filter, first presale price, next stages described as announced on their start date, and manual-approval notice. It is a pre-registration channel, not the reservation list.
- First DM: conversational opener exactly along the lines of “Vi que te mostraste interesado en ingresar a nuestro grupo de WhatsApp, donde organizamos la próxima MACHO ENCERRONA.” Do not say “preaprobado” or “aprobado” at first contact. Then qualify role/profile and ask if attending alone or with a friend.
- Offer DM: only after qualification, disclose the currently valid ticket price and configured friend promotion. Any add-on must be a lawful, non-controlled product; do not build sales/catalog flows for drug-coded or controlled substances.
- Close DM: provide organizer-configured payment instructions, verify payment manually, then confirm reservation and decrement capacity.
- Confirmation DM: only after verified payment and reservation confirmation; communicate private location/logistics separately.

## Copywriting and data integrity
- Maintain a distinct message per funnel stage; do not repeat all event facts in every message.
- Do not use “15 cupos” as artificial scarcity after confirmed count changes; derive remaining spots from 15 minus confirmed reservations.
- Show “15 cupos” only before reservations or show the live remaining count thereafter.
- Do not invent testimonials, attendance, engagement metrics, follower counts, prices, or sold-out claims.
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
