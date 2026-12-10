import type { Metadata } from "next";
import { ForgotPasswordForm } from "./ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your Tekvers account password.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
