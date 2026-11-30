export type UserRole = "CUSTOMER" | "OWNER" | "ADMIN";

export const dashboardPath = {
  CUSTOMER: "/dashboard",
  OWNER: "/owner/dashboard",
  ADMIN: "/admin/dashboard",
} satisfies Record<UserRole, string>;
