import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Providers } from "@/components/providers";
import { OrganizationSchema } from "@/components/seo/organization-schema";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://sahanbyte.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sahanbyte Technologies | Beyond Code. Beyond Limits.",
    template: "%s | Sahanbyte Technologies",
  },
  description:
    "Sahanbyte is a software engineering company building innovative software, web and mobile applications, AI-powered solutions, and scalable digital products for businesses in Somaliland and worldwide.",
  applicationName: "Sahanbyte Technologies",
  keywords: [
    "Sahanbyte Technologies",
    "Software Engineering",
    "Software Development Company",
    "Somaliland Software Company",
    "Custom Software Development",
    "Web and Mobile Applications",
    "AI Solutions",
    "Data Analytics",
    "Digital Transformation",
  ],
  authors: [{ name: "Sahanbyte Technologies" }],
  creator: "Sahanbyte Technologies",
  publisher: "Sahanbyte Technologies",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sahanbyte Technologies | Beyond Code. Beyond Limits.",
    description:
      "Engineering innovative digital solutions for businesses in Somaliland and worldwide.",
    type: "website",
    siteName: "Sahanbyte Technologies",
    images: [
      {
        url: "/logos/long-logo.png",
        width: 1200,
        height: 630,
        alt: "Sahanbyte Technologies — Engineering What's Next.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahanbyte Technologies | Beyond Code. Beyond Limits.",
    description:
      "Engineering innovative software, web & mobile applications, and AI solutions.",
    images: ["/logos/long-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <OrganizationSchema />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
