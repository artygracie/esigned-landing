import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog - esigned",
  description:
    "Learn about e-signatures, liability waivers, and best practices for collecting customer signatures at checkout.",
};

const articles = [
  {
    slug: "shopify-liability-waiver-checkout",
    title: "How to Add a Liability Waiver to Shopify Checkout",
    description:
      "Step-by-step guide to collecting legally-binding liability waivers at Shopify checkout. Protect your business from lawsuits without hurting conversions.",
    category: "Tutorials",
    readTime: "8 min read",
    date: "March 24, 2026",
  },
  {
    slug: "digital-signatures-legally-binding",
    title: "Are Digital Signatures Legally Binding? (E-commerce Guide)",
    description:
      "Understand the legal validity of digital signatures for e-commerce, including ESIGN Act compliance and best practices.",
    category: "Legal",
    readTime: "6 min read",
    date: "March 15, 2026",
  },
  {
    slug: "fitness-equipment-liability-waiver",
    title: "Liability Waivers for Fitness Equipment Stores",
    description:
      "Why fitness equipment retailers need liability waivers and how to implement them without hurting conversions.",
    category: "Industry Guides",
    readTime: "5 min read",
    date: "March 12, 2026",
  },
  {
    slug: "rental-agreement-shopify",
    title: "Rental Agreement Collection for Shopify Stores",
    description:
      "How to collect signed rental agreements at checkout for equipment rental and hire businesses.",
    category: "Tutorials",
    readTime: "6 min read",
    date: "March 10, 2026",
  },
  {
    slug: "custom-order-approval-workflow",
    title: "Custom Order Approval Workflow for Shopify",
    description:
      "Set up a design approval process for custom and made-to-order products with digital signatures.",
    category: "Tutorials",
    readTime: "5 min read",
    date: "March 8, 2026",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            esigned
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/blog" className="text-gray-600 hover:text-gray-900">
              Blog
            </Link>
            <Link
              href="https://apps.shopify.com/esigned"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Install App
            </Link>
          </nav>
        </div>
      </header>

      {/* Blog Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog</h1>
        <p className="text-xl text-gray-600 mb-12">
          Guides, tutorials, and best practices for collecting customer
          signatures at checkout.
        </p>

        <div className="space-y-8">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="block bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border"
            >
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {article.category}
                </span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {article.title}
              </h2>
              <p className="text-gray-600">{article.description}</p>
              <p className="text-sm text-gray-400 mt-3">{article.date}</p>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>© 2026 esigned. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
