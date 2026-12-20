import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { baseMetadata, personJsonLd, serializeJsonLd, websiteJsonLd } from "@/lib/seo";

const bodyFont = localFont({
  src: "./fonts/dm-sans-latin-variable.woff2",
  variable: "--font-body",
  display: "swap",
  weight: "100 1000",
});

const editorialFont = localFont({
  src: "./fonts/newsreader-latin-variable.woff2",
  variable: "--font-editorial",
  display: "swap",
  weight: "400 500",
});

export const metadata: Metadata = baseMetadata();

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body
        className={`${bodyFont.variable} ${editorialFont.variable} antialiased`}
      >
        <ThemeProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd([websiteJsonLd(), personJsonLd()]),
            }}
          />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <div className="site-shell">
            <SiteHeader />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
