import { useLoaderData, type LoaderFunctionArgs } from "react-router-dom";
import { requestData } from "@/shared/api/request-data";
import type { BookingView } from "@/features/bookings/types";
import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import { Dashboard } from "@/features/dashboard/dashboard";
import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/common/states";
import { Pagination } from "@/features/venues/components/pagination";
import {
  BookingActions,
  BookingSummary,
} from "@/features/bookings/booking-summary";
import { human } from "@/features/venues/components/format";
const tabs = {
  CONFIRMED: "Upcoming",
  PAST_CONFIRMED: "Past confirmed",
  COMPLETED: "Completed",
  CHECKED_IN: "Checked in",
  RESCHEDULED: "Rescheduled",
  NO_SHOW: "No-show",
  PENDING_PAYMENT: "Pending payment",
  EXPIRED: "Expired",
  CANCELLED: "Cancelled",
} as const;
export function bookingsLoader({ request }: LoaderFunctionArgs) {
  return requestData<{
    bookings: BookingView[];
    pagination: { pages: number };
    status: string;
    page: number;
  }>("/api/customer-dashboard/bookings" + new URL(request.url).search);
}
export default function BookingHistory() {
  const { bookings, pagination, status, page } = useLoaderData() as Awaited<
    ReturnType<typeof bookingsLoader>
  >;
  return (
    <>
      <title>My Bookings | PitchMate</title>
      <Dashboard
        role="CUSTOMER"
        section="bookings"
        pageDescription="Review reservations, resume payment, and download receipts."
        content={
          <div className="grid gap-4">
            <nav aria-label="Booking status" className="flex flex-wrap gap-2">
              {Object.entries(tabs).map(([key, label]) => (
                <Button
                  key={key}
                  variant={key === status ? "default" : "outline"}
                  asChild
                >
                  <Link
                    aria-current={key === status ? "page" : undefined}
                    to={`/dashboard/bookings?status=${key}`}
                  >
                    {label}
                  </Link>
                </Button>
              ))}
            </nav>
            {bookings.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {bookings.map((item) => (
                  <article key={item.id} className="grid content-start gap-2">
                    <BookingSummary booking={item} />
                    <p className="text-sm font-bold">
                      Payment ·{" "}
                      {item.confirmedPayment?.status || item.payments[0]?.status
                        ? human(
                            item.confirmedPayment?.status ??
                              item.payments[0].status,
                          )
                        : "Awaiting payment"}
                    </p>
                    <BookingActions booking={item} details />
                  </article>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No bookings in this view"
                description="Explore cricket turfs and reserve a pitch to see it here."
                icon={CalendarDays}
              />
            )}
            <Pagination
              href="/dashboard/bookings"
              params={`status=${status}`}
              page={page}
              pages={pagination.pages}
            />
          </div>
        }
      />
    </>
  );
}
