import { useLoaderData, type LoaderFunctionArgs } from "react-router-dom";
import { requestData } from "@/shared/api/request-data";
import { Dashboard } from "@/features/dashboard/dashboard";

export function adminOverviewLoader({ request }: LoaderFunctionArgs) {
  const section = new URL(request.url).searchParams.get("section");
  return section && section !== "overview"
    ? { section, summary: null }
    : requestData<{ totals: Totals; admins: number }>(
        "/api/admin/dashboard/summary",
      ).then((summary) => ({ section: null, summary }));
}
type Totals = Record<
  | "customers"
  | "owners"
  | "active"
  | "pending"
  | "confirmed"
  | "gross"
  | "captured"
  | "offline"
  | "platformFee"
  | "refunds"
  | "cancellationRate",
  number
>;
export default function Page() {
  const { section, summary } = useLoaderData() as Awaited<
    ReturnType<typeof adminOverviewLoader>
  >;
  if (section && section !== "overview")
    return <Dashboard role="ADMIN" section={section} />;
  return (
    <Dashboard
      role="ADMIN"
      pageTitle="Platform overview"
      pageDescription="Venue approvals, booking activity and financial totals."
      content={summary && <PlatformOverview {...summary} />}
    />
  );
}

function PlatformOverview({
  totals,
  admins,
}: {
  totals: Totals;
  admins: number;
}) {
  const inr = (paise: number) =>
    new Intl.NumberFormat("en-IN", {
      currency: "INR",
      style: "currency",
    }).format(paise / 100);
  const cards = [
    ["Registered accounts", totals.customers + totals.owners + admins],
    ["Registered customers", totals.customers],
    ["Owners", totals.owners],
    ["Active venues", totals.active],
    ["Venue approvals pending", totals.pending],
    ["Confirmed booking records", totals.confirmed],
    ["Gross booking value", inr(totals.gross)],
    ["Captured online", inr(totals.captured)],
    ["Recorded offline", inr(totals.offline)],
    ["Platform fees", inr(totals.platformFee)],
    ["Processed refunds", inr(totals.refunds)],
    ["Cancellation rate", totals.cancellationRate.toFixed(2) + "%"],
  ];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map(([label, value]) => (
        <div
          key={label}
          className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5"
        >
          <p className="text-sm text-muted">{label}</p>
          <p className="mt-2 text-xl font-extrabold tabular-nums sm:text-2xl">
            {value}
          </p>
        </div>
      ))}
    </div>
  );
}
