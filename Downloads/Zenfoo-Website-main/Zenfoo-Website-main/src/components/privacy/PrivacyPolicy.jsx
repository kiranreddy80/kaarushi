import React from 'react';

const PrivacyPolicy = () => {
  return (
    <section className="bg-gray-50 py-10 w-full">
      <div className="w-full px-4 max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-zenfoo-primary">
            Privacy Policy
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Your privacy is important to us. Please read this policy carefully.
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6 text-gray-700 text-sm leading-relaxed">

          <p>
            This Privacy Policy explains how we collect, use, store, and protect
            your personal information when you use our grocery delivery
            platform.
          </p>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Information We Collect
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Name, mobile number, and email address</li>
              <li>Delivery address and location details</li>
              <li>Order history and transaction details</li>
              <li>Device and app usage information</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              How We Use Your Information
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>To process and deliver your orders</li>
              <li>To communicate order updates and offers</li>
              <li>To improve our products and services</li>
              <li>To ensure platform security and prevent fraud</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Data Sharing & Disclosure
            </h3>
            <p>
              We do not sell your personal information. Your data may be shared
              only with trusted partners such as delivery providers and payment
              gateways for order fulfillment.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Data Security
            </h3>
            <p>
              We implement industry-standard security measures to protect your
              personal data from unauthorized access, alteration, or misuse.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Cookies & Tracking Technologies
            </h3>
            <p>
              We may use cookies and similar technologies to enhance user
              experience, analyze usage patterns, and improve our services.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              User Rights
            </h3>
            <p>
              You have the right to access, update, or request deletion of your
              personal data by contacting our support team.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Data Retention
            </h3>
            <p>
              We retain your data only as long as necessary to provide our
              services and comply with legal obligations.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Third-Party Links
            </h3>
            <p>
              Our platform may contain links to third-party websites. We are not
              responsible for the privacy practices of such external sites.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Policy Updates
            </h3>
            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with an updated effective date.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Contact Us
            </h3>
            <p>
              If you have any questions or concerns regarding this Privacy
              Policy, please contact our customer support team.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
