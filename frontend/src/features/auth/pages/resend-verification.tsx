import { Link } from "react-router-dom";
import { AccountForm } from "@/features/auth/components/account-form";
import { AuthLayout } from "@/features/auth/components/auth-layout";

export default function Page() {
  return (
    <>
      {" "}
      <title>Resend email verification | PitchMate</title>
      <AuthLayout
        title="Resend email verification"
        description="Enter the email address and password you used to register."
        footer={
          <>
            <p>
              {" "}
              <Link
                className="font-bold text-brand-dot hover:underline"
                to="/login"
              >
                Back to login
              </Link>
            </p>
          </>
        }
      >
        <AccountForm mode="resend-verification" />
      </AuthLayout>
    </>
  );
}
