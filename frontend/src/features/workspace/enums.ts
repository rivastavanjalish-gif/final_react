export const AddonPricingType = {
  PER_BOOKING: "PER_BOOKING",
  PER_HOUR: "PER_HOUR",
  PER_QUANTITY: "PER_QUANTITY",
} as const;

export type AddonPricingType =
  (typeof AddonPricingType)[keyof typeof AddonPricingType];
export const BookingSource = {
  ONLINE: "ONLINE",
  WALK_IN: "WALK_IN",
  PHONE: "PHONE",
  OWNER_MANUAL: "OWNER_MANUAL",
  ADMIN_MANUAL: "ADMIN_MANUAL",
} as const;

export type BookingSource = (typeof BookingSource)[keyof typeof BookingSource];
export const BookingStatus = {
  PENDING_PAYMENT: "PENDING_PAYMENT",
  CONFIRMED: "CONFIRMED",
  EXPIRED: "EXPIRED",
  CANCELLED: "CANCELLED",
  COMPLETED: "COMPLETED",
  CHECKED_IN: "CHECKED_IN",
  NO_SHOW: "NO_SHOW",
  RESCHEDULED: "RESCHEDULED",
} as const;

export type BookingStatus = (typeof BookingStatus)[keyof typeof BookingStatus];
export const PaymentStatus = {
  CREATED: "CREATED",
  PENDING: "PENDING",
  AUTHORIZED: "AUTHORIZED",
  CAPTURED: "CAPTURED",
  FAILED: "FAILED",
  REFUND_PENDING: "REFUND_PENDING",
  PARTIALLY_REFUNDED: "PARTIALLY_REFUNDED",
  REFUNDED: "REFUNDED",
} as const;

export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
export const PitchType = {
  BOX_CRICKET: "BOX_CRICKET",
  NET_PRACTICE: "NET_PRACTICE",
  FULL_GROUND: "FULL_GROUND",
  INDOOR_CRICKET: "INDOOR_CRICKET",
  OUTDOOR_CRICKET: "OUTDOOR_CRICKET",
} as const;

export type PitchType = (typeof PitchType)[keyof typeof PitchType];
export const PricingRuleType = {
  WEEKDAY: "WEEKDAY",
  WEEKEND: "WEEKEND",
  PEAK_HOUR: "PEAK_HOUR",
  OFF_PEAK: "OFF_PEAK",
  HOLIDAY: "HOLIDAY",
  SPECIAL_EVENT: "SPECIAL_EVENT",
} as const;

export type PricingRuleType =
  (typeof PricingRuleType)[keyof typeof PricingRuleType];
export const SlotStatus = {
  AVAILABLE: "AVAILABLE",
  BLOCKED: "BLOCKED",
  HELD: "HELD",
  BOOKED: "BOOKED",
} as const;

export type SlotStatus = (typeof SlotStatus)[keyof typeof SlotStatus];
export const StaffRole = {
  MANAGER: "MANAGER",
  RECEPTIONIST: "RECEPTIONIST",
  ACCOUNTANT: "ACCOUNTANT",
  GROUND_STAFF: "GROUND_STAFF",
} as const;

export type StaffRole = (typeof StaffRole)[keyof typeof StaffRole];
export const SurfaceType = {
  ARTIFICIAL_TURF: "ARTIFICIAL_TURF",
  NATURAL_GRASS: "NATURAL_GRASS",
  CEMENT: "CEMENT",
  MATTING: "MATTING",
  OTHER: "OTHER",
} as const;

export type SurfaceType = (typeof SurfaceType)[keyof typeof SurfaceType];
export const VenueStatus = {
  DRAFT: "DRAFT",
  PENDING_APPROVAL: "PENDING_APPROVAL",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
  SUSPENDED: "SUSPENDED",
  ARCHIVED: "ARCHIVED",
} as const;

export type VenueStatus = (typeof VenueStatus)[keyof typeof VenueStatus];
