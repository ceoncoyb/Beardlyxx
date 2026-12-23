/**
 * Event-specific configuration for MACHO ENCERRONA · 09 Jan 2027.
 * Kept separate from the historical GANGx2 campaign so old records and copy remain intact.
 * Unknown prices intentionally remain null; never infer or auto-publish them.
 */
export const MACHO_ENCERRONA_2027 = {
  id: 'MACHO_ENCERRONA_2027',
  eventName: 'MACHO ENCERRONA · +18',
  eventDate: '2027-01-09',
  startTimeLocal: '23:00',
  timezone: 'America/Lima',
  areaLabel: 'Lima Norte',
  publicLocationLabel: 'Ubicación reservada',
  capacity: 15,
  whatsappGroupUrl: 'https://chat.whatsapp.com/BjedTwd2aOI03hkcXls5vl',
  whatsappContact: '+51 936 676 863',
  eligibility: {
    acceptedRoles: ['ACTIVO', 'VERSATIL'] as const,
    excludedRoles: ['PASIVO_EXCLUSIVO'] as const,
    profileDescription: ['macho', 'maduro', 'grueso', 'bad boy'],
    dynamic: 'Alternancia de roles, morbo compartido y fetiches similares; penetración entre versátiles y entre activos con versátiles.',
    publicFilterLine: 'Activos y versátiles; no se admiten pasivos exclusivos.',
  },
  ticketing: {
    currency: 'PEN',
    capacityCountsOnly: 'PAYMENT_VERIFIED_AND_RESERVATION_CONFIRMED',
    stages: [
      {
        id: 'PREVENTA_1',
        label: 'Preventa 1',
        price: 20,
        endsAtLocal: '2026-12-23T23:59:59-05:00',
        publicPrice: true,
      },
      {
        id: 'PREVENTA_2',
        label: 'Preventa 2',
        price: null,
        endsAtLocal: '2027-01-01T23:59:59-05:00',
        publicPrice: false,
        priceDisclosure: 'Reveal only when this stage begins and an authorized price is configured.',
      },
      {
        id: 'PREVENTA_FINAL',
        label: 'Preventa final',
        price: null,
        endsAtLocal: '2027-01-09T22:59:00-05:00',
        publicPrice: false,
        priceDisclosure: 'Reveal only when this stage begins and an authorized price is configured.',
      },
    ],
    doorPrice: null,
    friendPromotion: {
      enabled: true,
      price: null,
      note: 'Promotion for attending with a friend; do not quote or calculate until the organizer configures the exact price.',
    },
  },
  funnel: {
    publicChannels: ['X', 'INSTAGRAM_FEED', 'INSTAGRAM_STORIES'],
    groupStage: 'REQUEST_ACCESS_AND_MANUAL_APPROVAL',
    firstDmOpener: 'Vi que te mostraste interesado en ingresar a nuestro grupo de WhatsApp, donde organizamos la próxima MACHO ENCERRONA.',
    dmSequence: ['PERSONAL_CONTACT', 'ROLE_AND_FIT_QUALIFICATION', 'PERSONALIZED_TICKET_OFFER', 'PAYMENT_INSTRUCTIONS', 'PAYMENT_VERIFICATION', 'CONFIRMATION'],
    preapprovalIsReservation: false,
    groupMembershipIsReservation: false,
    publishFullOfferPublicly: false,
  },
  social: {
    xCharacterLimit: 280,
    xHashtagLimit: 2,
    preferredHashtags: ['#MachoEncerrona', '#LimaNorte'],
    handleCandidatesForManualReview: ['@LimaGayPal', '@gayperu_com', '@LimaGayNet', '@relatosgayperu'],
    doNotMassMention: true,
    mentionOnlyWhenRelevantOrPermissioned: true,
  },
} as const;

export type MachoEncerronaRole = typeof MACHO_ENCERRONA_2027.eligibility.acceptedRoles[number];
export type MachoEncerronaLeadStage =
  | 'REQUESTED_ACCESS'
  | 'MANUALLY_REVIEWED'
  | 'DM_CONTACTED'
  | 'OFFER_SENT'
  | 'PAYMENT_PENDING'
  | 'PAYMENT_PROOF_SUBMITTED'
  | 'PAYMENT_VERIFIED'
  | 'RESERVATION_CONFIRMED'
  | 'DECLINED'
  | 'WAITLISTED'
  | 'CANCELLED';

export const countsTowardMachoEncerronaCapacity = (lead: {
  stage: MachoEncerronaLeadStage;
  paymentVerified: boolean;
  reservationConfirmed: boolean;
}): boolean =>
  lead.stage === 'RESERVATION_CONFIRMED' &&
  lead.paymentVerified === true &&
  lead.reservationConfirmed === true;
