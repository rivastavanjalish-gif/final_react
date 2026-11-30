import { Link, useSearchParams, useLoaderData } from "react-router-dom";
import { AccountForm } from "../components/account-form";
import { AuthLayout } from "../components/auth-layout";
import { turfReturnPath } from "../return-path";
import { apiRequest } from "@/shared/api/client";
export async function loginLoader() {
  const response = await apiRequest("/api/auth/providers");
  if (!response.ok) throw new Error("Unable to load authentication providers");
  return Boolean((await response.json()).google);
}
export default function LoginPage() {
  const [params] = useSearchParams();
  const error = params.get("error"),
    next = params.get("next");
  const google = useLoaderData() as boolean;
  return (
    <>
      <title>Log in | PitchMate</title>
      <AuthLayout
        title="Welcome back"
        description="Log in to your PitchMate account."
        footer={
          <>
            <p>
              New to PitchMate?{" "}
              <Link
                className="font-bold text-brand-dot hover:underline"
                to="/register"
              >
                Create an account
              </Link>
            </p>
            <Link
              className="font-bold text-brand-dot hover:underline"
              to="/resend-verification"
            >
              Resend email verification
            </Link>
          </>
        }
      >
        <AccountForm
          mode="login"
          google={Boolean(google)}
          oauthError={Boolean(error)}
          returnPath={turfReturnPath(next)}
        />
      </AuthLayout>
    </>
  );
}
