import { Link } from "react-router-dom";
import { AccountForm } from "@/features/auth/components/account-form";
import { AuthLayout } from "@/features/auth/components/auth-layout";

export default function Page() {
  return (
    <>
      {" "}
      <title>Forgot your password? | PitchMate</title>
      <AuthLayout
        title="Forgot your password?"
        description="Enter the email address you use for PitchMate."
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
        <AccountForm mode="forgot-password" />
      </AuthLayout>
    </>
  );
}
