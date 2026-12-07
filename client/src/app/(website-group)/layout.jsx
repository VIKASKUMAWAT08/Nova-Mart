import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Header from "@/components/website/Header";
import Footer from "@/components/website/Footer";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "NovaMart | Shop Online",
  description: "Explore products and shop online at NovaMart.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {""}
      <body className="flex min-h-full flex-col">
        {""}
        <CartProvider>
          {""}
          <Header />
          {children} <Footer />{""}
        </CartProvider>{""}
      </body>{""}
    </html>
  );
}
