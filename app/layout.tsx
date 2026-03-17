import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

// Google Ads Conversion ID
const GA_CONVERSION_ID = "AW-17972775508";

export const metadata: Metadata = {
  title: "esigned - Collect Customer Signatures on Waivers | Shopify App",
  description:
    "Collect legally-binding e-signatures from your customers before purchase. Perfect for waivers, liability forms, rental agreements, and terms acceptance.",
  keywords: [
    "shopify waiver app",
    "e-signature shopify",
    "liability waiver",
    "customer signatures",
    "digital signatures shopify",
  ],
  openGraph: {
    title: "esigned - Collect Customer Signatures on Waivers",
    description:
      "Collect legally-binding e-signatures from your customers before purchase.",
    type: "website",
    url: "https://www.tryesigned.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Ads gtag.js */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_CONVERSION_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_CONVERSION_ID}');
            
            // Capture and store gclid from URL
            (function() {
              const urlParams = new URLSearchParams(window.location.search);
              const gclid = urlParams.get('gclid');
              if (gclid) {
                // Store in cookie for 90 days
                const expires = new Date();
                expires.setDate(expires.getDate() + 90);
                document.cookie = 'gclid=' + gclid + ';expires=' + expires.toUTCString() + ';path=/;SameSite=Lax';
                // Also store in localStorage as backup
                localStorage.setItem('gclid', gclid);
                localStorage.setItem('gclid_timestamp', Date.now().toString());
              }
            })();
          `}
        </Script>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
