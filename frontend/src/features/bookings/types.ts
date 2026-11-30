export type VenuePitch = {
  id: string;
  name: string;
  pitchType: string;
  surfaceType: string;
  isIndoor: boolean;
  capacity: number;
  lengthInMeters: number;
  widthInMeters: number;
  description: string;
  basePrice: number;
  slotDurationMinutes: number;
  minimumBookingMinutes: number;
  maximumBookingMinutes: number;
  hours: {
    dayOfWeek: number;
    isClosed: boolean;
    openingTime: number | null;
    closingTime: number | null;
  }[];
};
export type Availability = {
  date: string;
  timezone: string;
  today: string;
  maxDate: string;
  checkedAt: number;
  slots: {
    id: string;
    startAt: string;
    endAt: string;
    status: "AVAILABLE" | "HELD" | "BOOKED" | "BLOCKED";
    price: number;
  }[];
};
export type Addon = {
  id: string;
  name: string;
  description: string;
  price: number;
  pricingType: string;
};
export type Quote = {
  fingerprint: string;
  subtotal: number;
  addonTotal: number;
  discountAmount: number;
  platformFee: number;
  taxAmount: number;
  totalAmount: number;
};

export type Policy = {
  name: string;
  description: string;
  rules: { minimumHoursBeforeBooking: number; refundPercentage: number }[];
};
export type BookingView = Omit<Quote, "fingerprint"> & {
  id: string;
  bookingNumber: string;
  venueName: string;
  venueAddress: string;
  pitchName: string;
  timezone: string;
  pitchId: string;
  status: string;
  startAt: string;
  endAt: string;
  durationMinutes: number;
  confirmedAt: string | null;
  holdExpiresAt: string;
  customerName: string;
  customerEmail: string | null;
  customerPhone: string | null;
  customerNotes: string | null;
  playerCount: number;
  settlementDue: number | null;
  termsAcceptedAt: string | null;
  rescheduledFromId: string | null;
  venue: { slug: string; images: { imageUrl: string; altText: string }[] };
  pitch: { capacity: number };
  confirmedPayment: { status: string; providerPaymentId: string | null } | null;
  allocations: { amount: number }[];
  payments: { status: string }[];
  refunds: { id: string; status: string; amount: number; reason: string }[];
  addons: {
    id: string;
    nameSnapshot: string;
    quantity: number;
    totalPrice: number;
  }[];
  items: { originalSlotId: string }[];
  replacements: { id: string; bookingNumber: string }[];
  review: {
    id: string;
    rating: number;
    comment: string | null;
    status: string;
  } | null;
};
