/**
 * Event-specific configuration for MACHO ENCERRONA · 09 Jan 2027.
 * Kept separate from the historical GANGx2 campaign so old records and copy remain intact.
 * Ticket prices below are organizer-authorized; flyer output exposes only the door price.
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
    statedVariableCostPerAttendee: 10,
    capacityCountsOnly: 'PAYMENT_VERIFIED_AND_RESERVATION_CONFIRMED',
    stages: [
      {
        id: 'PREVENTA_1',
        label: 'Preventa 1',
        price: 20,
        endsAtLocal: '2026-12-23T23:59:59-05:00',
        publicPrice: false,
        dmDisclosure: 'Reveal only after asking whether the prospect is attending alone or with a friend.',
      },
      {
        id: 'PREVENTA_2',
        label: 'Preventa 2',
        price: 30,
        endsAtLocal: '2027-01-01T23:59:59-05:00',
        publicPrice: false,
      },
      {
        id: 'PREVENTA_FINAL',
        label: 'Preventa final',
        price: 40,
        endsAtLocal: '2027-01-09T22:59:00-05:00',
        publicPrice: false,
      },
    ],
    doorPrice: 50,
    publicFlyerPrice: {
      label: 'ENTRADA EN PUERTA',
      price: 50,
    },
    friendPromotion: {
      enabled: true,
      noDiscountDuring: ['PREVENTA_1'] as const,
      twoTicketPrices: [
        { stageId: 'PREVENTA_1', price: 40, note: '2 × S/20; no discount.' },
        { stageId: 'PREVENTA_2', price: 55 },
        { stageId: 'PREVENTA_FINAL', price: 75 },
        { stageId: 'DOOR', price: 95 },
      ],
      disclosure: 'Reveal only the currently valid two-ticket price after the prospect says they are attending with a friend. Never disclose future stage prices.',
    },
  },
  flyer: {
    showOnlyDoorPrice: true,
    hidePresalePrices: true,
    hideTwoTicketPrices: true,
    doorPriceText: 'ENTRADA EN PUERTA: S/50',
  },
  funnel: {
    publicChannels: ['X', 'INSTAGRAM_FEED', 'INSTAGRAM_STORIES'],
    groupStage: 'REQUEST_ACCESS_AND_MANUAL_APPROVAL',
    firstDmOpener: 'Vi que te mostraste interesado en ingresar a nuestro grupo de WhatsApp, donde organizamos la próxima MACHO ENCERRONA.',
    dmSequence: [
      'PERSONAL_CONTACT_AND_EVENT_EXPLANATION',
      'ASK_ATTENDING_ALONE_OR_WITH_FRIEND',
      'PERSONALIZED_CURRENT_TICKET_OFFER',
      'OPTIONAL_LAWFUL_ADD_ON_IF_CONFIGURED',
      'PAYMENT_INSTRUCTIONS',
      'PAYMENT_VERIFICATION',
      'CONFIRMATION',
    ],
    askAloneOrWithFriendBeforeShowingPrices: true,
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
