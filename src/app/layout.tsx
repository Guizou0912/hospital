import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth.tsx";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MediCare HMS - Hospital Management System",
  description: "Complete hospital management system for modern healthcare providers. Streamline operations, enhance patient care, and boost efficiency.",
  keywords: ["Hospital Management", "Healthcare", "EMR", "Electronic Medical Records", "Patient Management", "Appointment Scheduling"],
  authors: [{ name: "MediCare HMS Team" }],
  openGraph: {
    title: "MediCare HMS - Hospital Management System",
    description: "Complete hospital management system for modern healthcare providers",
    url: "https://medicare-hms.com",
    siteName: "MediCare HMS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MediCare HMS - Hospital Management System",
    description: "Complete hospital management system for modern healthcare providers",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
