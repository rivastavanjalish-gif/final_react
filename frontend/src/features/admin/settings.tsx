import { useLoaderData } from "react-router-dom";
import { requestData } from "@/shared/api/request-data";
import { Dashboard } from "@/features/dashboard/dashboard";
import { FeeSettings } from "./admin-actions";
export default function Page() {
  const { fee } = useLoaderData() as Awaited<ReturnType<typeof settingsLoader>>;
  return (
    <Dashboard
      role="ADMIN"
      section="settings"
      pageTitle="Platform settings"
      pageDescription="Changes apply to future quotes and require an audit reason."
      content={<FeeSettings amount={fee} />}
    />
  );
}
export const settingsLoader = () =>
  requestData<{ fee: number }>("/api/admin/settings");
