"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Shopify App Store URL
const SHOPIFY_APP_URL = "https://apps.shopify.com/esigned";

// Google Ads conversion label for "Install Click"
const INSTALL_CLICK_LABEL = "install_click";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

export default function LandingPage() {
  const [gclid, setGclid] = useState<string | null>(null);

  useEffect(() => {
    // Get gclid from cookie or localStorage
    const cookies = document.cookie.split(";");
    const gclidCookie = cookies.find((c) => c.trim().startsWith("gclid="));
    if (gclidCookie) {
      setGclid(gclidCookie.split("=")[1]);
    } else {
      const storedGclid = localStorage.getItem("gclid");
      if (storedGclid) setGclid(storedGclid);
    }
  }, []);

  const handleInstallClick = () => {
    // Track click conversion in Google Ads
    if (typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-17972775508/" + INSTALL_CLICK_LABEL,
        event_callback: () => {
          // Redirect after tracking
          redirectToShopify();
        },
      });
      // Fallback redirect if gtag doesn't callback
      setTimeout(redirectToShopify, 500);
    } else {
      redirectToShopify();
    }
  };

  const redirectToShopify = () => {
    // Build URL with gclid if available
    let url = SHOPIFY_APP_URL;
    if (gclid) {
      url += `?gclid=${gclid}`;
    }
    window.location.href = url;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">e</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">esigned</span>
          </div>
          <button
            onClick={handleInstallClick}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Install Free
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-16 pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Collect Customer Signatures
            <span className="text-primary"> Before Purchase</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Protect your business with legally-binding e-signatures. Perfect for
            waivers, liability forms, rental agreements, and terms acceptance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleInstallClick}
              className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-primary/25"
            >
              Install on Shopify — Free Trial
            </button>
            <a
              href="#features"
              className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-4 rounded-xl font-semibold text-lg border border-gray-200 transition-colors"
            >
              Learn More
            </a>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            ⭐ 5.0 rating • Free 14-day trial • No credit card required
          </p>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-white py-12 border-y border-gray-100">
        <div className="container mx-auto px-6">
          <p className="text-center text-gray-500 mb-6">
            Trusted by businesses worldwide
          </p>
          <div className="flex flex-wrap justify-center gap-8 items-center opacity-60">
            <span className="text-2xl font-bold text-gray-400">Rentals</span>
            <span className="text-2xl font-bold text-gray-400">Fitness</span>
            <span className="text-2xl font-bold text-gray-400">Tours</span>
            <span className="text-2xl font-bold text-gray-400">Events</span>
            <span className="text-2xl font-bold text-gray-400">Services</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto px-6 py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Everything You Need for Digital Waivers
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon="📝"
            title="Multiple Trigger Points"
            description="Collect signatures on product pages, at checkout, or via follow-up email. You control when customers sign."
          />
          <FeatureCard
            icon="🎨"
            title="Fully Customizable"
            description="Upload your own PDFs or create documents from scratch. Add your branding, terms, and required fields."
          />
          <FeatureCard
            icon="📱"
            title="Works Everywhere"
            description="Seamless signing experience on desktop, tablet, and mobile devices. Customers can sign with finger or stylus."
          />
          <FeatureCard
            icon="🔒"
            title="Legally Binding"
            description="Every signature includes timestamp, IP address, and audit trail. Keep your business protected and compliant."
          />
          <FeatureCard
            icon="📂"
            title="Automatic Storage"
            description="Signed documents are automatically saved and linked to orders. Easy retrieval when you need them."
          />
          <FeatureCard
            icon="🔔"
            title="Email Notifications"
            description="Get notified when documents are signed. Send customers a copy of their signed waiver automatically."
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Set Up in Minutes
          </h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <Step
              number={1}
              title="Install"
              description="Add esigned to your Shopify store"
            />
            <Step
              number={2}
              title="Create"
              description="Upload or build your waiver document"
            />
            <Step
              number={3}
              title="Link"
              description="Connect to products or your checkout"
            />
            <Step
              number={4}
              title="Collect"
              description="Start collecting legally-binding signatures"
            />
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="container mx-auto px-6 py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Start free, upgrade as you grow
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <PricingCard
            name="Starter"
            price="$9"
            signatures="50"
            features={["Basic documents", "Email support"]}
          />
          <PricingCard
            name="Professional"
            price="$29"
            signatures="250"
            features={["Custom branding", "Priority support"]}
            featured
          />
          <PricingCard
            name="Business"
            price="$79"
            signatures="1,000"
            features={["Unlimited documents", "API access"]}
          />
        </div>
        <p className="text-center text-gray-500 mt-8">
          All plans include a free 14-day trial
        </p>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Protect Your Business?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Join thousands of Shopify merchants collecting digital signatures
          </p>
          <button
            onClick={handleInstallClick}
            className="bg-white hover:bg-gray-100 text-primary px-10 py-4 rounded-xl font-bold text-lg transition-colors"
          >
            Install esigned Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">e</span>
              </div>
              <span className="text-white font-semibold">esigned</span>
            </div>
            <div className="flex gap-6">
              <a href="/privacy-policy" className="hover:text-white transition">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-white transition">
                Terms of Service
              </a>
              <a
                href="mailto:support@tryesigned.com"
                className="hover:text-white transition"
              >
                Contact
              </a>
            </div>
            <p>© 2026 Artygroup. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Components
function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function Step({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
        {number}
      </div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}

function PricingCard({
  name,
  price,
  signatures,
  features,
  featured = false,
}: {
  name: string;
  price: string;
  signatures: string;
  features: string[];
  featured?: boolean;
}) {
  return (
    <div
      className={`p-8 rounded-2xl border-2 ${featured ? "border-primary bg-primary/5" : "border-gray-100 bg-white"}`}
    >
      {featured && (
        <span className="text-primary text-sm font-semibold">Most Popular</span>
      )}
      <h3 className="text-xl font-bold mt-2">{name}</h3>
      <div className="mt-4 mb-6">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-gray-500">/month</span>
      </div>
      <p className="text-gray-600 mb-4">{signatures} signatures/month</p>
      <ul className="space-y-2">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
            <span className="text-green-500">✓</span> {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
