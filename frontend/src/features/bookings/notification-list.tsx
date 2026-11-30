"use client";
import { Link } from "react-router-dom";
import { useRevalidator } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import { requestData } from "@/shared/api/request-data";

export type Notice = {
  id: string;
  bookingId: string;
  title: string;
  message: string;
  readAt: string | null;
  createdAt: string;
};
export function Notifications({
  items,
  unread,
}: {
  items: Notice[];
  unread: number;
}) {
  const { revalidate } = useRevalidator();
  async function read(id?: string) {
    try {
      await requestData(
        id ? `/api/notifications/${id}/read` : "/api/notifications/read-all",
        "PATCH",
      );
      void revalidate();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not update notifications.",
      );
    }
  }
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-bold">{unread} unread</p>
        <Button
          variant="outline"
          disabled={!unread}
          onClick={() => void read()}
        >
          Mark all as read
        </Button>
      </div>
      {items.length ? (
        <ul className="grid gap-3">
          {items.map((item) => (
            <li
              key={item.id}
              className={`rounded-xl border border-border p-4 ${item.readAt ? "bg-surface" : "bg-highlight"}`}
            >
              <h2 className="font-extrabold">{item.title}</h2>
              <p className="mt-1 text-sm text-muted">{item.message}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Button asChild variant="outline">
                  <Link to={`/bookings/${item.bookingId}`}>View booking</Link>
                </Button>
                {!item.readAt && (
                  <Button variant="ghost" onClick={() => void read(item.id)}>
                    Mark as read
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-border bg-surface p-5 text-muted">
          Booking and payment updates will appear here.
        </p>
      )}
    </div>
  );
}
