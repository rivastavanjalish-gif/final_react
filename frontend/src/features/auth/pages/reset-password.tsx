import { Link } from "react-router-dom";
import { AccountForm } from "@/features/auth/components/account-form";
import { AuthLayout } from "@/features/auth/components/auth-layout";

export default function Page() {
  return (
    <>
      {" "}
      <title>Reset your password | PitchMate</title>
      <AuthLayout
        title="Reset your password"
        description="Choose a new password with at least 12 characters."
        footer={
          <>
            <p>
              {" "}
              <Link
                className="font-bold text-brand-dot hover:underline"
                to="/forgot-password"
              >
                Request another reset link
              </Link>
            </p>
          </>
        }
      >
        <AccountForm mode="reset-password" />
      </AuthLayout>
    </>
  );
}
