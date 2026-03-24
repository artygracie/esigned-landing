import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";

// Article metadata for SEO and display
const articleMeta: Record<
  string,
  {
    title: string;
    description: string;
    category: string;
    readTime: string;
    date: string;
    keywords: string[];
  }
> = {
  "shopify-liability-waiver-checkout": {
    title: "How to Add a Liability Waiver to Shopify Checkout",
    description:
      "Step-by-step guide to collecting legally-binding liability waivers at Shopify checkout. Protect your business from lawsuits without hurting conversions.",
    category: "Tutorials",
    readTime: "8 min read",
    date: "March 24, 2026",
    keywords: [
      "shopify liability waiver checkout",
      "shopify waiver app",
      "liability waiver shopify",
      "checkout signature",
      "e-signature shopify",
    ],
  },
  "digital-signatures-legally-binding": {
    title: "Are Digital Signatures Legally Binding? (E-commerce Guide)",
    description:
      "Understand the legal validity of digital signatures for e-commerce, including ESIGN Act compliance and best practices.",
    category: "Legal",
    readTime: "6 min read",
    date: "March 15, 2026",
    keywords: [
      "digital signatures legal",
      "esign act",
      "electronic signature law",
    ],
  },
  "fitness-equipment-liability-waiver": {
    title: "Liability Waivers for Fitness Equipment Stores",
    description:
      "Why fitness equipment retailers need liability waivers and how to implement them without hurting conversions.",
    category: "Industry Guides",
    readTime: "5 min read",
    date: "March 12, 2026",
    keywords: [
      "fitness equipment waiver",
      "gym equipment liability",
      "exercise equipment waiver",
    ],
  },
  "rental-agreement-shopify": {
    title: "Rental Agreement Collection for Shopify Stores",
    description:
      "How to collect signed rental agreements at checkout for equipment rental and hire businesses.",
    category: "Tutorials",
    readTime: "6 min read",
    date: "March 10, 2026",
    keywords: [
      "shopify rental agreement",
      "equipment rental waiver",
      "rental signature",
    ],
  },
  "custom-order-approval-workflow": {
    title: "Custom Order Approval Workflow for Shopify",
    description:
      "Set up a design approval process for custom and made-to-order products with digital signatures.",
    category: "Tutorials",
    readTime: "5 min read",
    date: "March 8, 2026",
    keywords: [
      "shopify custom order approval",
      "design approval shopify",
      "made to order approval",
    ],
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = articleMeta[slug];

  if (!meta) {
    return { title: "Article Not Found - esigned" };
  }

  return {
    title: `${meta.title} - esigned`,
    description: meta.description,
    keywords: meta.keywords,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "article",
      url: `https://tryesigned.com/blog/${slug}`,
    },
  };
}

// Simple markdown to HTML converter
function markdownToHtml(markdown: string): string {
  let html = markdown
    // Headers
    .replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold text-gray-900 mt-8 mb-4">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-gray-900 mt-10 mb-4">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-gray-900 mb-6">$1</h1>')
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 hover:underline">$1</a>')
    // Horizontal rules
    .replace(/^---$/gim, '<hr class="my-8 border-gray-200" />')
    // Lists
    .replace(/^\- (.*$)/gim, '<li class="ml-4">$1</li>')
    // Paragraphs
    .replace(/\n\n/g, '</p><p class="text-gray-700 leading-relaxed mb-4">');

  // Wrap list items
  html = html.replace(/(<li[^>]*>.*<\/li>)(\s*<li)/g, '$1$2');
  html = html.replace(/(<li class="ml-4">)/g, '<ul class="list-disc list-inside space-y-2 mb-4 text-gray-700"><li class="ml-4">');
  html = html.replace(/(<\/li>)(?!\s*<li)/g, '</li></ul>');

  // Wrap in paragraph
  html = `<p class="text-gray-700 leading-relaxed mb-4">${html}</p>`;

  return html;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const meta = articleMeta[slug];

  if (!meta) {
    notFound();
  }

  // Try to load markdown content
  let content = "";
  try {
    const contentPath = path.join(
      process.cwd(),
      "content",
      "blog",
      `${slug}.md`
    );
    content = fs.readFileSync(contentPath, "utf-8");
  } catch {
    // If no markdown file, show placeholder
    content = `# ${meta.title}\n\nContent coming soon.`;
  }

  const htmlContent = markdownToHtml(content);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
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

      {/* Article */}
      <article className="max-w-3xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/blog" className="hover:text-gray-700">
            Blog
          </Link>
          <span className="mx-2">→</span>
          <span>{meta.category}</span>
        </nav>

        {/* Meta */}
        <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
            {meta.category}
          </span>
          <span>{meta.readTime}</span>
          <span>•</span>
          <span>{meta.date}</span>
        </div>

        {/* Content */}
        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />

        {/* CTA */}
        <div className="mt-12 p-8 bg-blue-50 rounded-xl text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Ready to collect signatures at checkout?
          </h3>
          <p className="text-gray-600 mb-6">
            Install esigned and start protecting your business today.
          </p>
          <Link
            href="https://apps.shopify.com/esigned"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Try esigned Free →
          </Link>
          <p className="text-sm text-gray-500 mt-3">
            No credit card required. Install in minutes.
          </p>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>© 2026 esigned. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export async function generateStaticParams() {
  return Object.keys(articleMeta).map((slug) => ({ slug }));
}
