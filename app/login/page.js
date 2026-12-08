import AuthForm from "@/components/auth/AuthForm";
export const metadata = { title: "Login" };
export default function Page() {
  return <AuthForm mode="login" />;
}
