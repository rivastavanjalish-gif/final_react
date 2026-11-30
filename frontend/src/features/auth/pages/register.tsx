import { Link } from "react-router-dom";
import { AccountForm } from "@/features/auth/components/account-form";
import { AuthLayout } from "@/features/auth/components/auth-layout";

export default function Page() {
  return (
    <>
      {" "}
      <title>Create your account | PitchMate</title>
      <AuthLayout
        title="Create your account"
        description="Join PitchMate as a player. Use at least 12 characters for your password."
        footer={
          <>
            <p>
              Already have an account?{" "}
              <Link
                className="font-bold text-brand-dot hover:underline"
                to="/login"
              >
                Log in
              </Link>
            </p>
            <p>
              Manage a cricket facility?{" "}
              <Link
                className="font-bold text-brand-dot hover:underline"
                to="/register-owner"
              >
                Create an owner account
              </Link>
            </p>
          </>
        }
      >
        <AccountForm mode="register" />
      </AuthLayout>
    </>
  );
}
