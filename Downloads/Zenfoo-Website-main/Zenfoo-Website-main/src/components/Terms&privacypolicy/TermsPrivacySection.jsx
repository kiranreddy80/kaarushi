import React from 'react';

const TermsAndConditions = () => {
  return (
    <section className="bg-gray-50 py-10 w-full">
      <div className="w-full px-4 max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-zenfoo-primary">
            Terms & Conditions
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Please read these terms carefully before using our services
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6 text-gray-700 text-sm leading-relaxed">

          <p>
            By accessing or using our grocery delivery platform, you agree to be
            bound by the following terms and conditions. These terms apply to all
            users of the app and website.
          </p>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Eligibility
            </h3>
            <p>
              Users must be at least <strong>18 years of age</strong> or have
              permission from a parent or legal guardian to place orders on the
              platform.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Account Responsibility
            </h3>
            <p>
              You are responsible for maintaining the confidentiality of your
              account details and for all activities that occur under your
              account.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Product Information
            </h3>
            <p>
              We strive to display accurate product descriptions, prices, and
              images. However, slight variations may occur due to availability,
              packaging changes, or seasonal factors.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Pricing & Payments
            </h3>
            <p>
              All prices listed are inclusive of applicable taxes unless stated
              otherwise. Payments must be completed using available payment
              methods at checkout.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Order Acceptance & Cancellation
            </h3>
            <p>
              Orders may be cancelled before dispatch. Once dispatched, orders
              cannot be cancelled and will be subject to our Refund Policy.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Delivery
            </h3>
            <p>
              Delivery timelines are estimates and may vary due to traffic,
              weather conditions, or unforeseen circumstances.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Prohibited Activities
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Misuse of the app or services</li>
              <li>Providing false or misleading information</li>
              <li>Attempting to disrupt platform functionality</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Limitation of Liability
            </h3>
            <p>
              We are not liable for indirect, incidental, or consequential
              damages arising from the use of our services.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Changes to Terms
            </h3>
            <p>
              We reserve the right to update or modify these terms at any time.
              Continued use of the platform constitutes acceptance of the
              revised terms.
              
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Governing Law
            </h3>
            <p>
              These terms shall be governed by and interpreted in accordance
              with the laws of India.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TermsAndConditions;
