import type { Metadata, Viewport } from "next";
import { Miriam_Libre, Rubik } from "next/font/google";
import { AuthProvider } from "@/lib/auth-context";
import "./globals.css";

const miriamLibre = Miriam_Libre({
  variable: "--font-miriam-libre",
  subsets: ["hebrew", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: "Ghost Agent Lab",
  description:
    "פלטפורמת Vision AI לחיבור מצלמות אבטחה לסוכנים חכמים — צ'אט בזמן אמת, הודעות מתוזמנות, ניתוח אוטומטי",
  icons: {
    icon: "/ghost-icon.png",
    apple: "/ghost-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${miriamLibre.variable} ${rubik.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
