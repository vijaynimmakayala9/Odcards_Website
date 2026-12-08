import Guard from "@/components/auth/Guard";
export const metadata = { robots: { index: false, follow: false } };
export default function Layout({ children }) {
  return <Guard>{children}</Guard>;
}
