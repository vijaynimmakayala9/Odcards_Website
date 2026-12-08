import AuthForm from "@/components/auth/AuthForm";
export const metadata = { title: "Reset Password" };
export default function Page() {
  return <AuthForm mode="reset-password" />;
}
