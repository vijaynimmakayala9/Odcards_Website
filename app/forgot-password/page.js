import AuthForm from "@/components/auth/AuthForm";
export const metadata = { title: "Forgot Password" };
export default function Page() {
  return <AuthForm mode="forgot-password" />;
}
