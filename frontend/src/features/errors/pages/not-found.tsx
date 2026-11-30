import { Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { ErrorState } from "@/shared/components/common/states";

export default function NotFound() {
  return (
    <ErrorState title="Page not found">
      <Button asChild>
        <Link to="/">Back to PitchMate</Link>
      </Button>
    </ErrorState>
  );
}
