import BrandLoader from "@/components/layout/BrandLoader";
import "./globals.css";
import { StoreProvider } from "@/context/Store";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
export const metadata = {
  title: { default: "OD Cards | Premium printing", template: "%s | OD Cards" },
  description:
    "Discover beautifully crafted cards and premium printing solutions.",
  openGraph: {
    title: "OD Cards",
    description: "Every card tells a story.",
    type: "website",
  },
};
export default function Layout({ children }) {

  return (

    <html lang="en" className="scroll-smooth">
      <body className="bg-[#F7F5F0] text-[#202A32] font-sans antialiased">
        <StoreProvider>
          <BrandLoader />
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
    
  );
}
