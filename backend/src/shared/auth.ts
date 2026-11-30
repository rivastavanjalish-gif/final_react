import type { UserRole } from "@/generated/prisma/enums";
import { findProfile } from "@/modules/users/repository";
import { sessionUser } from "@/modules/auth/session";
import { AppError } from "./api";
import { requestContext } from "./http/request-context";
export async function currentUser() {
  const request = requestContext.getStore();
  if (!request) throw new Error("HTTP request context required.");
  return sessionUser(request);
}
export async function requireUser() {
  const user = await currentUser();
  if (!user) throw new AppError(401, "UNAUTHENTICATED", "Sign in to continue.");
  return user;
}

export function assertRole(user: { role: UserRole }, role: UserRole) {
  if (user.role !== role)
    throw new AppError(
      403,
      "FORBIDDEN",
      "You do not have access to this resource.",
    );
}

export function assertOwnership(user: { id: string }, resourceOwnerId: string) {
  if (user.id !== resourceOwnerId)
    throw new AppError(
      403,
      "FORBIDDEN",
      "You do not have access to this resource.",
    );
}

export async function requireApprovedOwner() {
  const user = await requireUser();
  assertRole(user, "OWNER");
  const profile = await findProfile(user.id);
  if (profile?.ownerProfile?.verificationStatus !== "APPROVED") {
    throw new AppError(
      403,
      "OWNER_APPROVAL_REQUIRED",
      "Your owner account must be approved.",
    );
  }
  return user;
}

