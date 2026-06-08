import type { Metadata } from "next";
import { Syne, Manrope, Kalam } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { WhatsAppButton } from "@/components/integrations/WhatsAppButton";
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://aowl.in"),
  title: "AOWL | Ad Or What Labs | We See Things You Miss",
  description: "Marketing, branding and growth strategies for businesses tired of boring ideas. Stop overpaying agencies and ghosting freelancers. Enter the Lab.",
  keywords: ["Creative Marketing Agency India", "Branding Agency Odisha", "Digital Marketing Agency Bhubaneswar", "Startup Marketing Agency India", "Brand Strategy Agency", "Social Media Marketing Agency Odisha"],
  openGraph: {
    title: "AOWL | Ad Or What Labs",
    description: "Marketing, branding and growth strategies for businesses tired of boring ideas.",
    url: "https://adorwhat.com", // To be updated
    siteName: "AOWL",
    images: [
      {
        url: "/Social_media_template_black_yellow_202606081931.jpeg",
        width: 1200,
        height: 630,
        alt: "AOWL Social Media Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AOWL | Ad Or What Labs",
    description: "Marketing, branding and growth strategies for businesses tired of boring ideas.",
    images: ["/Social_media_template_black_yellow_202606081931.jpeg"],
  },
  icons: {
    icon: "/aowl_logo.png", // Temporarily using logo, later a proper favicon
    apple: "/aowl_logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${manrope.variable} ${kalam.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col bg-brand-white text-brand-black selection:bg-brand-yellow selection:text-brand-black">
        <Navbar />
        <PageWrapper>
          {children}
        </PageWrapper>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
