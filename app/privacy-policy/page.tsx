export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-gray-500 mb-8">Last updated: March 2026</p>

        <div className="prose prose-gray max-w-none">
          <p>
            Artygroup (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates the esigned
            application. This page informs you of our policies regarding the
            collection, use, and disclosure of personal data when you use our
            Service.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as when you
            create documents, configure settings, or contact us for support. This
            may include names, email addresses, and business information.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 my-4 space-y-2">
            <li>Provide, maintain, and improve our services</li>
            <li>Process transactions and send related information</li>
            <li>Send technical notices and support messages</li>
            <li>Respond to your comments and questions</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal
            information. All signed documents are encrypted and stored securely.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us
            at{" "}
            <a href="mailto:support@tryesigned.com" className="text-primary">
              support@tryesigned.com
            </a>
            .
          </p>
        </div>

        <div className="mt-12">
          <a href="/" className="text-primary hover:underline">
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
