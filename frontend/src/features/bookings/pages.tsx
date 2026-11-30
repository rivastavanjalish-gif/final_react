import {
  redirect,
  useLoaderData,
  type LoaderFunctionArgs,
} from "react-router-dom";
import { PublicNav } from "@/features/auth/components/public-nav";
import { Breadcrumbs } from "@/shared/components/common/breadcrumbs";
import { BookingSummary } from "./booking-summary";
import { CheckoutForm } from "./checkout-form";
import { BookingResult } from "./booking-result";
import { CustomerBookingActions } from "./customer-booking";
import { requestData, ApiRequestError } from "@/shared/api/request-data";
import { getSessionUser } from "@/features/auth/api";
import type { BookingView, Policy } from "./types";
type PageData = {
  booking: BookingView;
  policy: Policy;
  startedAt: number;
  ready: boolean;
};
export async function bookingLoader({ params, request }: LoaderFunctionArgs) {
  const user = await getSessionUser();
  if (!user) return redirect("/login");
  if (user.role !== "CUSTOMER")
    return redirect(
      user.role === "OWNER" ? "/owner/dashboard" : "/admin/dashboard",
    );
  try {
    const result = await requestData<PageData>(
      "/api/booking-pages/" + encodeURIComponent(params.bookingId ?? ""),
    );
    if (
      new URL(request.url).pathname.startsWith("/checkout/") &&
      result.booking.status !== "PENDING_PAYMENT"
    )
      return redirect(`/bookings/${result.booking.id}/confirmation`);
    return result;
  } catch (error) {
    if (error instanceof ApiRequestError && [404, 422].includes(error.status))
      throw new Response(null, { status: 404 });
    throw error;
  }
}
export function BookingPage({
  confirmation = false,
}: {
  confirmation?: boolean;
}) {
  const { booking, policy } = useLoaderData() as PageData;
  return (
    <>
      <title>
        {confirmation ? "Booking confirmation" : "Booking details"} | PitchMate
      </title>
      <BookingResult booking={booking} confirmation={confirmation} />
      {!confirmation && (
        <CustomerBookingActions booking={booking} policy={policy} />
      )}
    </>
  );
}
export function CheckoutPage() {
  const { booking, policy, startedAt, ready } = useLoaderData() as PageData;
  return (
    <>
      <title>Checkout | PitchMate</title>
      <PublicNav />
      <main id="main-content" className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <Breadcrumbs
          items={[
            { label: "My Bookings", href: "/dashboard/bookings" },
            { label: "Checkout" },
          ]}
        />
        <h1 className="mb-6 text-4xl font-extrabold tracking-[-.05em] sm:text-5xl">
          Checkout
        </h1>
        <div className="grid items-start gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="lg:order-2 lg:sticky lg:top-4">
            <BookingSummary booking={booking} compact />
          </div>
          <CheckoutForm
            booking={booking}
            startedAt={startedAt}
            ready={ready}
            policy={policy}
          />
        </div>
      </main>
    </>
  );
}
