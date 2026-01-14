import "./globals.css";
import Header from "../src/components/Header";
import Footer from "../src/components/Footer";
import Providers from "./providers";

export const metadata = {
  title: "ITAcademy – Professional IT Training",
  description: "Premium IT training and development programs",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-gray-900 antialiased">
  <Providers>
    <Header />
    {children}
    <Footer />
  </Providers>
</body>
    </html>
  );
}
