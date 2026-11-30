import { Link } from "react-router-dom";
import { AccountForm } from "@/features/auth/components/account-form";
import { AuthLayout } from "@/features/auth/components/auth-layout";

export default function Page() {
  return (
    <>
      {" "}
      <title>Verify your email | PitchMate</title>
      <AuthLayout
        title="Verify your email"
        description="Confirm the password you chose when you registered to activate your PitchMate account."
        footer={
          <>
            <p>
              {" "}
              <Link
                className="font-bold text-brand-dot hover:underline"
                to="/resend-verification"
              >
                Request another verification link
              </Link>
            </p>
          </>
        }
      >
        <AccountForm mode="verify-email" />
      </AuthLayout>
    </>
  );
}
