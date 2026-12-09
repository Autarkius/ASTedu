import { Amiri, Noto_Sans_Arabic } from "next/font/google";
import type { Metadata, Viewport } from "next";
import Navbar from "./Components/Nav";
import Footer from "./Components/Footer";
import ChatWidget from "./Components/Chatwid";
import "./globals.css";

const sans = Noto_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-arabic",
  display: "swap",
});

const display = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ASTedu — أرشيف الملخّصات الجامعية",
    template: "%s — ASTedu",
  },
  description:
    "أرشيف أنيق لملخّصات المواد الجامعية: تصفّح المواد، عاين الملفات، وحمّلها بسهولة.",
};

export const viewport: Viewport = {
  themeColor: "#f6f1e7",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${sans.variable} ${display.variable}`}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
