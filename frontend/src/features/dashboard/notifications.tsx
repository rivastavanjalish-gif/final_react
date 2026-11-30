import { useLoaderData, type LoaderFunctionArgs } from "react-router-dom";
import { requestData } from "@/shared/api/request-data";
import { pageNumber } from "./loader";

import { Dashboard } from "@/features/dashboard/dashboard";
import {
  Notifications,
  type Notice,
} from "@/features/bookings/notification-list";
import { Pagination } from "@/features/venues/components/pagination";
export async function notificationsLoader({ request }: LoaderFunctionArgs) {
  const page = pageNumber(request);
  return {
    ...(await requestData<{ items: Notice[]; unread: number; total: number }>(
      "/api/customer-dashboard/notifications?page=" + page,
    )),
    page,
  };
}
export default function NotificationsPage() {
  const { items, unread, total, page } = useLoaderData() as Awaited<
    ReturnType<typeof notificationsLoader>
  >;
  return (
    <>
      <title>Notifications | PitchMate</title>
      <Dashboard
        role="CUSTOMER"
        section="notifications"
        pageDescription="Booking, payment, and refund updates."
        content={
          <>
            <Notifications items={items} unread={unread} />
            <Pagination
              href="/dashboard/notifications"
              params=""
              page={page}
              pages={Math.ceil(total / 25)}
            />
          </>
        }
      />
    </>
  );
}
