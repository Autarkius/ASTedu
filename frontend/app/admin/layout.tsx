import type { Metadata } from "next";

// صفحة إدارة شخصية: مش للفهرسة، ومش مربوطة من أي مكان في الموقع.
export const metadata: Metadata = {
  title: "لوحة إدارة الجلسات",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
