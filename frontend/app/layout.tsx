import { Marhey, Noto_Sans_Arabic, Rubik } from "next/font/google";
import type { Metadata, Viewport } from "next";
import Navbar from "./Components/Nav";
import Footer from "./Components/Footer";
import ChatWidget from "./Components/Chatwid";
import CatPop from "./Components/CatPop";
import DiscordAnnouncement from "./Components/DiscordAnnouncement";
import "./globals.css";

const sans = Noto_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-arabic",
  display: "swap",
});

const latin = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
  display: "swap",
});

const display = Marhey({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-marhey",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://unc-fawzy.vercel.app"),
  title: {
    default: "عم فوزي القط",
    template: "%s — عم فوزي القط",
  },
  applicationName: "عم فوزي القط",
  description:
    "أرشيف ملخّصات المواد الدراسية، واختبارات تفاعلية لكل مادة، في مكان واحد.",
  openGraph: {
    title: "عم فوزي القط",
    description:
      "أرشيف ملخّصات المواد الدراسية، واختبارات تفاعلية لكل مادة، في مكان واحد.",
    siteName: "عم فوزي القط",
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "عم فوزي القط",
    description:
      "أرشيف ملخّصات المواد الدراسية، واختبارات تفاعلية لكل مادة، في مكان واحد.",
  },
};

export const viewport: Viewport = {
  themeColor: "#fff8e7",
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
      className={`${sans.variable} ${latin.variable} ${display.variable}`}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <ChatWidget />
        <CatPop />
        <DiscordAnnouncement />
      </body>
    </html>
  );
}
