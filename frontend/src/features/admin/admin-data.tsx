import { AdminAccountAction } from "./admin-actions";
import type { ReactNode } from "react";
import { Card } from "@/shared/components/ui/card";
import { EmptyState } from "@/shared/components/common/states";
import { useLoaderData } from "react-router-dom";

type TableData = {
  columns: string[];
  rows: { key: string; values: ReactNode[] }[];
};

function RecentTable({ columns, rows }: TableData) {
  if (!rows.length)
    return (
      <EmptyState
        title="No records yet"
        description="New records will appear here."
      />
    );
  return (
    <Card className="overflow-x-auto">
      <table className="w-full min-w-[35rem] border-collapse text-left text-sm">
        <caption className="sr-only">Most recent records</caption>
        <thead className="bg-highlight">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="p-3 font-bold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ key, values }) => (
            <tr className="border-t border-border" key={key}>
              {values.map((value, index) => (
                <td key={columns[index]} className="p-3 break-all">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export function AdminData({
  section,
}: {
  section: "users" | "owners" | "audit";
}) {
  if (section === "users") {
    const { users: records } = useLoaderData() as {
      users: {
        id: string;
        name: string;
        email: string;
        role: string;
        status: string;
      }[];
    };
    return (
      <RecentTable
        columns={["Name", "Email", "Role", "Status", "Actions"]}
        rows={records.map((user) => ({
          key: user.id,
          values: [
            user.name,
            user.email,
            user.role,
            user.status,
            user.role === "ADMIN" ? (
              "—"
            ) : (
              <AdminAccountAction
                mode="users"
                id={user.id}
                current={user.status}
              />
            ),
          ],
        }))}
      />
    );
  }
  if (section === "owners") {
    const { owners: records } = useLoaderData() as {
      owners: {
        id: string;
        businessName: string;
        verificationStatus: string;
        user: { email: string };
      }[];
    };
    return (
      <RecentTable
        columns={["Business", "Account", "Verification", "Actions"]}
        rows={records.map((owner) => ({
          key: owner.id,
          values: [
            owner.businessName,
            owner.user.email,
            owner.verificationStatus,
            <AdminAccountAction
              key={owner.id}
              mode="owners"
              id={owner.id}
              current={owner.verificationStatus}
            />,
          ],
        }))}
      />
    );
  }
  const { audit: records } = useLoaderData() as {
    audit: {
      id: string;
      action: string;
      entityType: string;
      createdAt: string;
    }[];
  };
  const time = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  });
  return (
    <RecentTable
      columns={["Event", "Resource", "Time (UTC)"]}
      rows={records.map((event) => ({
        key: event.id,
        values: [
          event.action,
          event.entityType,
          time.format(new Date(event.createdAt)),
        ],
      }))}
    />
  );
}
