export default function Terms() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-gray-500 mb-8">Last updated: March 2026</p>

        <div className="prose prose-gray max-w-none">
          <p>
            By using esigned, you agree to these Terms of Service. Please read them
            carefully.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">1. Use of Service</h2>
          <p>
            esigned provides digital signature collection tools for Shopify
            merchants. You must have a valid Shopify store to use our service.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">2. Account Responsibilities</h2>
          <p>
            You are responsible for maintaining the security of your account and for
            all activities that occur under your account.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">3. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul className="list-disc pl-6 my-4 space-y-2">
            <li>Use the service for any illegal purpose</li>
            <li>Violate any laws in your jurisdiction</li>
            <li>Infringe on intellectual property rights</li>
            <li>Transmit malicious code or interfere with the service</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">4. Payment Terms</h2>
          <p>
            Subscription fees are billed through the Shopify App Store. All fees are
            non-refundable except as required by law.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">5. Limitation of Liability</h2>
          <p>
            esigned is provided &quot;as is&quot; without warranties of any kind. We are not
            liable for any indirect, incidental, or consequential damages.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">6. Contact</h2>
          <p>
            Questions about these Terms? Contact us at{" "}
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
