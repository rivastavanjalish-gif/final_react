export type CalendarData = EmptyCalendar | OccupiedCalendar;
export type OperationVenuesData = Array<WorkspaceVenue>;
export type ReservationDetailData = ReservationDetail;
export type ReservationListData = ReservationPage;
export type AnalyticsData = AnalyticsResponse;
export type ListRefundsData = Array<RefundEntry>;
export type ListCouponsData = Array<CouponEntry>;
export type StaffListData = StaffDirectory;
export type VenueAddonsData = Array<VenueAddon>;
export type ListManagedVenuesData = ManagedVenuesPage;
export type ManagedVenueData = ManagedVenue;
export type OwnerSlotsData = OwnerSlotPage;
export type VenueReviewData = VenueReviewResponse;
export type ListAmenitiesData = Array<Amenity>;

type EmptyCalendar = {
  venue: null;
  slots: Array<never>;
  bookings: Array<never>;
  addons: Array<never>;
};
type OccupiedCalendar = {
  venue: CalendarVenue;
  slots: Array<CalendarSlot>;
  bookings: Array<ReservationSummary>;
  addons: Array<CalendarAddon>;
};
type CalendarVenue = { id: string; name: string; timezone: string };
type CalendarSlot = {
  pitchId: string;
  status: "AVAILABLE" | "BLOCKED" | "HELD" | "BOOKED";
  pitch: CalendarPitch;
  id: string;
  startAt: string;
  endAt: string;
  price: number;
  blockReason: null | string;
  activeBookingId: null | string;
};
type CalendarPitch = { name: string };
type ReservationSummary = {
  venueId: string;
  pitchId: string;
  status:
    | "PENDING_PAYMENT"
    | "CONFIRMED"
    | "EXPIRED"
    | "CANCELLED"
    | "COMPLETED"
    | "CHECKED_IN"
    | "NO_SHOW"
    | "RESCHEDULED";
  id: string;
  timezone: string;
  _count: AllocationCount;
  startAt: string;
  endAt: string;
  bookingNumber: string;
  bookingSource:
    "ONLINE" | "WALK_IN" | "PHONE" | "OWNER_MANUAL" | "ADMIN_MANUAL";
  venueName: string;
  pitchName: string;
  durationMinutes: number;
  totalAmount: number;
  customerName: string;
  confirmedPayment: null | ReservationPayment;
};
type AllocationCount = { allocations: number };
type ReservationPayment = {
  status:
    | "CREATED"
    | "PENDING"
    | "AUTHORIZED"
    | "CAPTURED"
    | "FAILED"
    | "REFUND_PENDING"
    | "PARTIALLY_REFUNDED"
    | "REFUNDED";
  paymentMethod: null | string;
};
type CalendarAddon = {
  id: string;
  name: string;
  price: number;
  pricingType: "PER_BOOKING" | "PER_HOUR" | "PER_QUANTITY";
};
type WorkspaceVenue = {
  id: string;
  name: string;
  timezone: string;
  pitches: Array<WorkspacePitch>;
};
type WorkspacePitch = {
  id: string;
  name: string;
  capacity: number;
  isActive: boolean;
};
type ReservationDetail = {
  venueId: string;
  pitchId: string;
  status:
    | "PENDING_PAYMENT"
    | "CONFIRMED"
    | "EXPIRED"
    | "CANCELLED"
    | "COMPLETED"
    | "CHECKED_IN"
    | "NO_SHOW"
    | "RESCHEDULED";
  id: string;
  timezone: string;
  addons: Array<ReservationAddon>;
  _count: AllocationCount;
  startAt: string;
  endAt: string;
  bookingNumber: string;
  bookingSource:
    "ONLINE" | "WALK_IN" | "PHONE" | "OWNER_MANUAL" | "ADMIN_MANUAL";
  venueName: string;
  pitchName: string;
  durationMinutes: number;
  totalAmount: number;
  customerName: string;
  confirmedPayment: null | ReservationPayment;
  items: Array<ReservedSlot>;
  receipt: null | ReceiptReference;
};
type ReservationAddon = {
  nameSnapshot: string;
  quantity: number;
  totalPrice: number;
};
type ReservedSlot = {
  startAt: string;
  endAt: string;
  originalSlotId: string;
  unitPrice: number;
};
type ReceiptReference = { reference: string };
type ReservationPage = {
  bookings: Array<ReservationSummary>;
  total: number;
  page: number;
  size: number;
};
type AnalyticsResponse = { venues: Array<VenueAnalytics> };
type VenueAnalytics = {
  id: string;
  name: string;
  timezone: string;
  range: DateRange;
  todayBookings: number;
  upcomingBookings: number;
  pendingPayments: number;
  pendingRefunds: number;
  pendingRefundPaise: number;
  outstanding: number;
  grossBookingValue: number;
  todayCollected: number;
  monthCollected: number;
  netCollected: number;
  revenues: RevenueTotals;
  groups: Array<BookingGroup>;
  recent: Array<RecentBooking>;
  bookedMinutes: number;
  sellableMinutes: number;
  reviews: Array<VenueReviewEntry>;
  latest: Array<LatestBooking>;
  repeatCustomerRate: number;
  bookingDays: Array<DailyBookings>;
  hourly: Array<HourlyOccupancy>;
  pitchMoney: Array<PitchCollection>;
  availableSlots: number;
  occupancy: number;
  pitches: Array<PitchOccupancy>;
  timeline: Array<LedgerPoint>;
};
type DateRange = { from: string; to: string; fromDay: string; toDay: string };
type RevenueTotals = Record<string, number>;
type BookingGroup = {
  status:
    | "PENDING_PAYMENT"
    | "CONFIRMED"
    | "EXPIRED"
    | "CANCELLED"
    | "COMPLETED"
    | "CHECKED_IN"
    | "NO_SHOW"
    | "RESCHEDULED";
  bookingSource:
    "ONLINE" | "WALK_IN" | "PHONE" | "OWNER_MANUAL" | "ADMIN_MANUAL";
  _count: number;
  _avg: BookingAverage;
};
type BookingAverage = {
  durationMinutes: null | number;
  totalAmount: null | number;
};
type RecentBooking = {
  status:
    | "PENDING_PAYMENT"
    | "CONFIRMED"
    | "EXPIRED"
    | "CANCELLED"
    | "COMPLETED"
    | "CHECKED_IN"
    | "NO_SHOW"
    | "RESCHEDULED";
  id: string;
  startAt: string;
  endAt: string;
  bookingNumber: string;
  pitchName: string;
  customerName: string;
};
type VenueReviewEntry = {
  id: string;
  createdAt: string;
  rating: number;
  comment: null | string;
};
type LatestBooking = {
  status:
    | "PENDING_PAYMENT"
    | "CONFIRMED"
    | "EXPIRED"
    | "CANCELLED"
    | "COMPLETED"
    | "CHECKED_IN"
    | "NO_SHOW"
    | "RESCHEDULED";
  id: string;
  startAt: string;
  bookingNumber: string;
  pitchName: string;
  customerName: string;
};
type DailyBookings = { count: number; day: string; status: string };
type HourlyOccupancy = {
  book: number;
  sell: number;
  rate: number;
  hour: number;
  weekday: number;
};
type PitchCollection = { amount: number; id: string; name: string };
type PitchOccupancy = {
  id: string;
  name: string;
  booked: number;
  sellable: number;
  rate: number;
};
type LedgerPoint = { amount: number; day: string; type: string };
type RefundEntry = {
  payment: RefundPayment;
  booking: RefundBooking;
  status: "PENDING" | "FAILED" | "PROCESSING" | "PROCESSED";
  id: string;
  createdAt: string;
  updatedAt: string;
  bookingId: string;
  amount: number;
  paymentId: string;
  sourceKey: null | string;
  providerRefundId: null | string;
  reason: string;
  processedAt: null | string;
};
type RefundPayment = {
  provider: "RAZORPAY" | "OFFLINE";
  amount: number;
  paymentMethod: null | string;
};
type RefundBooking = {
  timezone: string;
  bookingNumber: string;
  venueName: string;
  customerName: string;
};
type CouponEntry = {
  _count: CouponCount;
  venueId: null | string;
  id: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  createdById: string;
  code: string;
  discountType: "FIXED" | "PERCENTAGE";
  discountValue: number;
  maximumDiscount: null | number;
  minimumBookingAmount: number;
  usageLimit: null | number;
  usageLimitPerCustomer: null | number;
  startsAt: string;
  expiresAt: string;
};
type CouponCount = { redemptions: number };
type StaffDirectory = {
  staff: Array<StaffEntry>;
  invitations: Array<StaffInvitation>;
};
type StaffEntry = {
  user: StaffAccount;
  assignments: Array<StaffAssignment>;
  status: "SUSPENDED" | "ACTIVE" | "REMOVED";
  id: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  invitedById: string;
  role: "MANAGER" | "RECEPTIONIST" | "ACCOUNTANT" | "GROUND_STAFF";
  joinedAt: string;
};
type StaffAccount = { email: string; name: string };
type StaffAssignment = {
  venue: AssignedVenue;
  venueId: string;
  id: string;
  createdAt: string;
  staffMemberId: string;
};
type AssignedVenue = { name: string };
type StaffInvitation = {
  email: string;
  id: string;
  expiresAt: string;
  role: "MANAGER" | "RECEPTIONIST" | "ACCOUNTANT" | "GROUND_STAFF";
  acceptedAt: null | string;
};
type VenueAddon = {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  price: number;
  pricingType: "PER_BOOKING" | "PER_HOUR" | "PER_QUANTITY";
};
type ManagedVenuesPage = {
  venues: Array<VenueListEntry>;
  pagination: Pagination;
};
type VenueListEntry = {
  status:
    | "DRAFT"
    | "PENDING_APPROVAL"
    | "APPROVED"
    | "REJECTED"
    | "SUSPENDED"
    | "ARCHIVED";
  id: string;
  name: string;
  slug: string;
  locality: string;
  city: string;
  publishedAt: null | string;
  updatedAt: string;
  owner: VenueListOwner;
  _count: PitchCount;
};
type VenueListOwner = {
  status: "SUSPENDED" | "ACTIVE" | "INACTIVE";
  email: string;
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  role: "CUSTOMER" | "OWNER" | "ADMIN";
  passwordHash: null | string;
  phone: null | string;
  image: null | string;
  emailVerified: null | string;
  sessionVersion: number;
};
type PitchCount = { pitches: number };
type Pagination = { page: number; size: number; total: number; pages: number };
type ManagedVenue = {
  pitches: Array<ManagedPitch>;
  images: Array<VenueImage>;
  amenities: Array<VenueAmenity>;
  status:
    | "DRAFT"
    | "PENDING_APPROVAL"
    | "APPROVED"
    | "REJECTED"
    | "SUSPENDED"
    | "ARCHIVED";
  id: string;
  ownerId: string;
  name: string;
  slug: string;
  description: string;
  address: string;
  locality: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  latitude: null | number;
  longitude: null | number;
  contactPhone: string;
  contactEmail: string;
  timezone: string;
  rejectionReason: null | string;
  publishedAt: null | string;
  createdAt: string;
  updatedAt: string;
  deletedAt: null | string;
};
type ManagedPitch = {
  hours: Array<OperatingHours>;
  exceptions: Array<OperatingException>;
  pricingRules: Array<PricingRule>;
  venueId: string;
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  pitchType:
    | "BOX_CRICKET"
    | "NET_PRACTICE"
    | "FULL_GROUND"
    | "INDOOR_CRICKET"
    | "OUTDOOR_CRICKET";
  surfaceType:
    "ARTIFICIAL_TURF" | "NATURAL_GRASS" | "CEMENT" | "MATTING" | "OTHER";
  isIndoor: boolean;
  capacity: number;
  lengthInMeters: number;
  widthInMeters: number;
  basePrice: number;
  slotDurationMinutes: number;
  minimumBookingMinutes: number;
  maximumBookingMinutes: number;
  isActive: boolean;
};
type OperatingHours = {
  pitchId: string;
  id: string;
  createdAt: string;
  updatedAt: string;
  openingTime: null | number;
  dayOfWeek: number;
  closingTime: null | number;
  isClosed: boolean;
};
type OperatingException = {
  pitchId: string;
  date: string;
  id: string;
  createdAt: string;
  updatedAt: string;
  reason: string;
  openingTime: null | number;
  closingTime: null | number;
  isClosed: boolean;
};
type PricingRule = {
  pitchId: string;
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  priority: number;
  ruleType:
    | "WEEKDAY"
    | "WEEKEND"
    | "PEAK_HOUR"
    | "OFF_PEAK"
    | "HOLIDAY"
    | "SPECIAL_EVENT";
  daysOfWeek: Array<number>;
  startTime: null | number;
  endTime: null | number;
  pricePerHour: number;
  effectiveFrom: null | string;
  effectiveUntil: null | string;
};
type VenueImage = {
  id: string;
  imageUrl: string;
  altText: string;
  isCover: boolean;
  sortOrder: number;
};
type VenueAmenity = { amenity: Amenity };
type Amenity = {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  icon: string;
};
type OwnerSlotPage = {
  date: string;
  timezone: string;
  slots: Array<OwnerSlot>;
  now: number;
};
type OwnerSlot = {
  status: "AVAILABLE" | "BLOCKED" | "HELD" | "BOOKED";
  id: string;
  startAt: string;
  endAt: string;
  price: number;
  hourlyPrice: number;
  currency: string;
};
type VenueReviewResponse = {
  venue: ReviewedVenue;
  audit: Array<VenueAuditEntry>;
};
type ReviewedVenue = {
  owner: VenueOwner;
  pitches: Array<ReviewedPitch>;
  images: Array<ReviewedImage>;
  amenities: Array<ReviewedAmenity>;
  status:
    | "DRAFT"
    | "PENDING_APPROVAL"
    | "APPROVED"
    | "REJECTED"
    | "SUSPENDED"
    | "ARCHIVED";
  id: string;
  ownerId: string;
  name: string;
  slug: string;
  description: string;
  address: string;
  locality: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  latitude: null | number;
  longitude: null | number;
  contactPhone: string;
  contactEmail: string;
  timezone: string;
  rejectionReason: null | string;
  publishedAt: null | string;
  createdAt: string;
  updatedAt: string;
  deletedAt: null | string;
};
type VenueOwner = {
  status: "SUSPENDED" | "ACTIVE" | "INACTIVE";
  ownerProfile: null | OwnerVerification;
  email: string;
  id: string;
  name: string;
};
type OwnerVerification = {
  businessName: string;
  verificationStatus: "PENDING" | "APPROVED" | "REJECTED";
};
type ReviewedPitch = {
  hours: Array<OperatingHours>;
  exceptions: Array<OperatingException>;
  pricingRules: Array<PricingRule>;
  venueId: string;
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  pitchType:
    | "BOX_CRICKET"
    | "NET_PRACTICE"
    | "FULL_GROUND"
    | "INDOOR_CRICKET"
    | "OUTDOOR_CRICKET";
  surfaceType:
    "ARTIFICIAL_TURF" | "NATURAL_GRASS" | "CEMENT" | "MATTING" | "OTHER";
  isIndoor: boolean;
  capacity: number;
  lengthInMeters: number;
  widthInMeters: number;
  basePrice: number;
  slotDurationMinutes: number;
  minimumBookingMinutes: number;
  maximumBookingMinutes: number;
  isActive: boolean;
};
type ReviewedImage = {
  id: string;
  imageUrl: string;
  altText: string;
  isCover: boolean;
  sortOrder: number;
};
type ReviewedAmenity = { amenity: Amenity };
type VenueAuditEntry = {
  id: string;
  createdAt: string;
  action: string;
  metadata: unknown;
  actor: null | AuditActor;
};
type AuditActor = { name: string };
