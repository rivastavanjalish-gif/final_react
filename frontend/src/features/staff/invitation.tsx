import { useState } from "react";
import { Link, useRouteLoaderData } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { requestData } from "@/shared/api/request-data";
import { ActionForm } from "@/shared/components/common/operation-elements";
export function StaffAcceptance() {
  const [accepted, setAccepted] = useState(false);
  return accepted ? (
    <Button asChild>
      <Link to="/owner/calendar">Open assigned venues</Link>
    </Button>
  ) : (
    <ActionForm
      label="Accept invitation"
      submit={async () => {
        const token = location.hash.slice(1);
        if (!token)
          throw new Error(
            "Open the invitation link from your email after signing in.",
          );
        await requestData("/api/staff/invitations/accept", "POST", { token });
        history.replaceState(null, "", location.pathname);
        setAccepted(true);
      }}
    >
      <p>
        Sign in with the email address named in the invitation, then accept
        access to the assigned venues.
      </p>
    </ActionForm>
  );
}

export default function StaffInvitation() {
  const actor = useRouteLoaderData("public");
  return (
    <>
      <title>Staff invitation | PitchMate</title>
      <main
        id="main-content"
        className="mx-auto grid max-w-xl gap-6 p-6 sm:pt-20"
      >
        <h1 className="text-3xl font-bold">Join a PitchMate venue team</h1>
        {actor ? (
          <StaffAcceptance />
        ) : (
          <p>
            <Link to="/login" className="font-bold underline">
              Sign in
            </Link>{" "}
            with the invited email address, then reopen the original invitation
            link.
          </p>
        )}
      </main>
    </>
  );
}
