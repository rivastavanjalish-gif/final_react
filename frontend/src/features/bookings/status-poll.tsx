"use client";
import { useEffect } from "react";
import { useRevalidator } from "react-router-dom";
import { requestData } from "@/shared/api/request-data";

export function StatusPoll({
  id,
  status,
  refunds,
  paymentStatus,
}: {
  id: string;
  status: string;
  refunds: string;
  paymentStatus: string | null;
}) {
  const { revalidate } = useRevalidator();
  useEffect(() => {
    const timer = setInterval(() => {
      void requestData<{
        status: string;
        paymentStatus: string | null;
        refunds: { status: string }[];
      }>(`/api/bookings/${id}/status`)
        .then((result) => {
          if (
            result.status !== status ||
            result.paymentStatus !== paymentStatus ||
            result.refunds.map((item) => item.status).join(",") !== refunds
          )
            void revalidate();
        })
        .catch(() => {});
    }, 6000);
    return () => clearInterval(timer);
  }, [id, status, paymentStatus, refunds, revalidate]);
  return (
    <p role="status" className="text-sm text-muted">
      Checking for status updates.
    </p>
  );
}
