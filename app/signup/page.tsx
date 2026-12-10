import type { Metadata } from "next";
import { SignupForm } from "./SignupForm";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create your Tekvers account.",
};

export default function SignupPage() {
  return <SignupForm />;
}
