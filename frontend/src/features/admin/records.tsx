import { Dashboard } from "@/features/dashboard/dashboard";
import { AdminData } from "./admin-data";
import { requestData } from "@/shared/api/request-data";
type Section = "users" | "owners" | "audit";
export const recordsLoader = (section: Section) => () =>
  requestData("/api/admin/dashboard/" + section);
export default function AdminRecords({ section }: { section: Section }) {
  return (
    <Dashboard
      role="ADMIN"
      section={section}
      pageDescription="Showing up to 25 recent records."
      content={<AdminData section={section} />}
    />
  );
}
