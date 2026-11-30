import { Link } from "react-router-dom";
import { AccountForm } from "@/features/auth/components/account-form";
import { AuthLayout } from "@/features/auth/components/auth-layout";

export default function Page() {
  return (
    <>
      {" "}
      <title>Register as a turf owner | PitchMate</title>
      <AuthLayout
        title="Register as a turf owner"
        description="Submit your business details to start owner verification. Use at least 12 characters for your password."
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
              Here to play?{" "}
              <Link
                className="font-bold text-brand-dot hover:underline"
                to="/register"
              >
                Create a player account
              </Link>
            </p>
          </>
        }
      >
        <AccountForm mode="register-owner" />
      </AuthLayout>
    </>
  );
}
