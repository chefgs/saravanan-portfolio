import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from '@/components/theme-provider';
import { BLOG_URL, PERSON_ID, PROFILE_IMAGE_URL, SITE_NAME, SITE_URL, jsonLdScript } from '@/lib/site';

const openSans = localFont({
  src: [
    { path: './fonts/open-sans-latin-300-normal.woff2', weight: '300', style: 'normal' },
    { path: './fonts/open-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/open-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/open-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/open-sans-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Saravanan Gnanaguru | Sovereign AI Architect & Fractional CTO",
  description: "I build secure, SOC2-compliant Private GPT infrastructure for regulated industries. Fractional CTO and advisor for AI-built app security.",
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
  twitter: { card: "summary_large_image", creator: "@saransid" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    "name": "Saravanan Gnanaguru",
    "url": SITE_URL,
    "image": PROFILE_IMAGE_URL,
    "jobTitle": "Sovereign AI Architect, Fractional CTO & Founder",
    "description": "Cloud Architect specializing in Sovereign AI infrastructure, Private GPT deployments, and SOC2-compliant automation for Fintech and regulated industries.",
    "worksFor": {
      "@type": "Organization",
      "name": "CloudEngine Labs®",
      "url": "https://cloudenginelabs.io"
    },
    "sameAs": [
      "https://linkedin.com/in/saravanan-gnanaguru",
      "https://twitter.com/saransid",
      "https://github.com/chefgs",
      "https://dev.to/chefgs",
      BLOG_URL
    ],
    "knowsAbout": [
      "Sovereign AI Architecture",
      "Private GPT Implementation",
      "AWS Bedrock Security",
      "SOC2 Compliance Automation",
      "Fintech Cloud Infrastructure",
      "Platform Engineering",
      "Terraform & Infrastructure as Code",
      "Cost Optimization",
      "AI & Machine Learning",
      "AI Consulting",
      "AI SDLC Best Practices",
      "Fractional CTO",
      "Technology Advisory",
      "Software System Architecture",
      "AI-Built App Security and Compliance"
    ],
    "award": [
      "HashiCorp Ambassador - 2023-2025",
      "AWS Community Builder - Since 2021",
      "Certified Lovable Expert Partner"
    ],
    "alumniOf": [
      {
        "@type": "Organization",
        "name": "Microsoft Fabric (Consultant)"
      }
    ],
    "brand": {
      "@type": "Brand",
      "name": "The Secure Innovation Sandbox"
    }
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${openSans.variable} font-sans antialiased`}>
        {/* Glowy blurred background */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full bg-purple-500 opacity-30 blur-3xl"></div>
          <div className="absolute right-1/4 bottom-1/4 w-[60vw] h-[60vw] rounded-full bg-pink-400 opacity-20 blur-2xl"></div>
        </div>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
          />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
