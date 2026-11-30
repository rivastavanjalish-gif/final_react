import { useSearchParams } from "react-router-dom";
import { Dashboard } from "./dashboard";
export default function CustomerOverview() {
  const [params] = useSearchParams();
  return (
    <>
      <title>Player dashboard | PitchMate</title>
      <Dashboard role="CUSTOMER" section={params.get("section") ?? undefined} />
    </>
  );
}
