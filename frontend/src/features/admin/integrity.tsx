import { useLoaderData } from "react-router-dom";
import { requestData } from "@/shared/api/request-data";
import { Dashboard } from "@/features/dashboard/dashboard";
import { SimpleTable } from "@/shared/components/common/operation-elements";

export default function Page() {
  const { findings: results } = useLoaderData() as Awaited<
    ReturnType<typeof integrityLoader>
  >;
  return (
    <Dashboard
      role="ADMIN"
      section="system"
      pageTitle="Database integrity"
      pageDescription="Read-only inventory and finance checks."
      content={
        <SimpleTable
          columns={["Invariant", "Findings"]}
          rows={results.map((row) => [
            row.check.replaceAll("_", " "),
            row.count,
          ])}
        />
      }
    />
  );
}
export const integrityLoader = () =>
  requestData<{ findings: { check: string; count: number }[] }>(
    "/api/admin/system/integrity",
  );
