/**
 * Event-specific configuration for MACHO ENCERRONA · 09 Jan 2027.
 * Isolated from historical GANGx2 data. Prices are organizer-authorized.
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
    dynamic: 'Alternancia de roles, morbo compartido y fetiches similares; interacción entre activos y versátiles.',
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
        startsAtLocal: '2026-12-23T00:00:00-05:00',
        endsAtLocal: '2026-12-27T23:59:59-05:00',
        publicPrice: false,
      },
      {
        id: 'PREVENTA_2',
        label: 'Preventa 2',
        price: 25,
        startsAtLocal: '2026-12-28T00:00:00-05:00',
        endsAtLocal: '2027-01-03T23:59:59-05:00',
        publicPrice: false,
      },
      {
        id: 'PREVENTA_FINAL',
        label: 'Preventa final',
        price: 30,
        startsAtLocal: '2027-01-04T00:00:00-05:00',
        endsAtLocal: '2027-01-09T22:59:00-05:00',
        publicPrice: false,
      },
    ],
    doorPrice: 35,
    publicFlyerPrice: {
      label: 'ENTRADA EN PUERTA',
      price: 35,
    },
    friendPromotion: {
      enabled: true,
      twoTicketPrices: [
        { stageId: 'PREVENTA_1', price: 40, discount: 0 },
        { stageId: 'PREVENTA_2', price: 45 },
        { stageId: 'PREVENTA_FINAL', price: 55 },
        { stageId: 'DOOR', price: 65 },
      ],
      disclosure: 'Ask whether attending alone or with a friend first. Reveal only the current stage price. Preventa 1 is full price for two, with no discount.',
    },
  },
  flyer: {
    showOnlyDoorPrice: true,
    hidePresalePrices: true,
    hideTwoTicketPrices: true,
    doorPriceText: 'ENTRADA EN PUERTA: S/35',
  },
  funnel: {
    publicChannels: ['X', 'INSTAGRAM_FEED', 'INSTAGRAM_STORIES'],
    groupStage: 'REQUEST_ACCESS_AND_MANUAL_APPROVAL',
    firstDmOpener: 'Vi que te mostraste interesado en ingresar a nuestro grupo de WhatsApp, donde organizamos la próxima MACHO ENCERRONA.',
    dmSequence: [
      'PERSONAL_CONTACT_AND_EVENT_EXPLANATION',
      'ASK_ATTENDING_ALONE_OR_WITH_FRIEND',
      'PERSONALIZED_CURRENT_TICKET_OFFER',
      'OPTIONAL_CONFIGURED_LAWFUL_ADD_ON',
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
