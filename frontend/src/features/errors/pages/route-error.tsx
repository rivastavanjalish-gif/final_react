import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { ErrorState } from "@/shared/components/common/states";
import { ApiRequestError } from "@/shared/api/request-data";
import NotFound from "./not-found";

export function RouteError() {
  const error = useRouteError();
  if (
    (isRouteErrorResponse(error) || error instanceof ApiRequestError) &&
    error.status === 404
  )
    return <NotFound />;
  return (
    <ErrorState title="Something went wrong">
      <Button onClick={() => window.location.reload()}>Try again</Button>
    </ErrorState>
  );
}
