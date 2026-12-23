# AI Studio implementation brief — MACHO ENCERRONA · 09 January 2027

## Scope and preservation
Implement as a separate event profile in HOTEL ENCERRONA / Beardly Studio. Preserve historical GANGx2 data, CRM, payments, copy and analytics. Isolate by event ID and storage namespace. Source of truth: `src/machoEncerronaCampaign.ts`; components must import this config rather than duplicate values.

## Event
- MACHO ENCERRONA · +18
- Saturday 09 January 2027, 11:00 PM, America/Lima.
- Lima Norte; exact hotel location is private and shared only with confirmed attendees.
- Capacity: 15 confirmed reservations.
- Eligibility: ACTIVO and VERSÁTIL only; exclude PASIVO EXCLUSIVO. Theme: masculine social gathering with role alternation, shared preferences and compatible fetishes.
- Contact: +51 936 676 863.
- Pre-registration group: https://chat.whatsapp.com/BjedTwd2aOI03hkcXls5vl

## Authorized ticket prices (PEN)
- Preventa 1: S/20 through 27 Dec 2026, 11:59 PM Lima time.
- Preventa 2: S/25 from 28 Dec 2026 through 03 Jan 2027, 11:59 PM.
- Preventa final: S/30 from 04 Jan through 09 Jan 2027, 10:59 PM.
- Door: S/35.
- Two-person price: Preventa 1 = S/40 total (no discount); Preventa 2 = S/45 total; Preventa final = S/55 total; door = S/65 total.
- Do not offer a couple discount during Preventa 1. The two-person amount is a total for two tickets, not a per-person price.
- The organizer's stated direct variable cost is S/10 per attendee. Do not discount Preventa 1.
- Flyer rule: show only “ENTRADA EN PUERTA: S/35”. Hide all presale and two-person prices from public flyers. Reveal only the currently valid stage price in DM; do not reveal future stage prices early.
- Never invent or alter prices. The above schedule supersedes earlier draft pricing.

## Capacity and reservation logic
1. Capacity is 15.
2. A group join request, group membership, manual profile review, DM, offer, unpaid lead or unverified payment proof does not consume a seat.
3. Count a seat only after payment is manually verified and the reservation explicitly confirmed.
4. Enforce an atomic capacity guard; confirmed reservations must never exceed 15. Prevent duplicate confirmations and overselling.
5. At capacity, close confirmation and mark additional eligible prospects WAITLISTED. A recorded cancellation releases exactly one seat.
6. Keep separate counts for access requests, reviewed prospects, contacted prospects, offers, pending proofs, verified payments, confirmed reservations and waitlist.
7. CRM role options: ACTIVO and VERSÁTIL only. Do not inherit PAS/PASIVO inventory from GANGx2.
8. Group membership is not proof of eligibility; organizer review remains manual.

## Funnel and copy
- X: short discovery hook, event identity/date, compact filter and one CTA. Max 280 characters; 0–2 hashtags. No private location or full commercial menu.
- Instagram feed: proposition, visual identity, filter/date and CTA; no full price list.
- Stories: distinct sequence for curiosity, deadline and access request; do not repeat the feed caption verbatim.
- Flyer price field: only “ENTRADA EN PUERTA: S/35”.
- WhatsApp pre-registration group: practical facts, filter, current first-stage price and manual approval notice. It is not the reservation list.
- First DM: personal opener; explain the event theme briefly; ask whether attending alone or with a friend before showing prices.
- Offer DM: disclose only the current stage's individual or two-person price. Do not show future prices. During Preventa 1, two people pay S/40 total, without discount.
- Payment instructions must come from organizer-configured details. Verify payment manually before confirming.
- Confirmation and private location details only after verified payment and explicit reservation confirmation.
- Add-ons: do not invent or expose an unconfigured add-on catalogue. Any add-on must be lawful and separately configured.

## Integrity
- Keep one distinct message per funnel stage; avoid repeating all event facts.
- Derive remaining capacity from 15 minus confirmed reservations. Never claim “last spots” or sold out without live evidence.
- No invented testimonials, attendance, engagement or follower metrics.
- No unsolicited bulk DMs, bulk mentions or mass tagging. Respect opt-outs.
- Validate X character count and URL accounting before export.
- Preferred hashtags: #MachoEncerrona #LimaNorte. Social handles are manual-review candidates only; never auto-tag.
