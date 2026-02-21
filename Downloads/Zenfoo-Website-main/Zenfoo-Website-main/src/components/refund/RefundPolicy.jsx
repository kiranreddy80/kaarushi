import React from 'react';

const RefundPolicy = () => {
  return (
    <section className="bg-gray-50 py-10 w-full">
      <div className="w-full px-4 max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-zenfoo-primary">
            Refund Policy
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Transparent & customer-friendly refund guidelines
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-5 text-gray-700 text-sm leading-relaxed">

          <p>
            We strive to ensure complete customer satisfaction with every order.
            If you are not satisfied with a product, you may be eligible for a
            refund as per the guidelines below.
          </p>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Eligible for Refund
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Damaged or spoiled items at the time of delivery</li>
              <li>Incorrect product delivered</li>
              <li>Expired or near-expiry products</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Non-Refundable Items
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Products damaged after delivery</li>
              <li>Items returned without original packaging</li>
              <li>Refund requests raised after 24 hours of delivery</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Refund Process
            </h3>
            <p>
              Refund requests must be raised within <strong>24 hours</strong> of
              delivery. Once approved, refunds will be processed within{" "}
              <strong>5–7 business days</strong> to the original payment method.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base text-zenfoo-primary mb-1">
              Contact Support
            </h3>
            <p>
              For any refund-related concerns, please contact our support team.
              We are always happy to help.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RefundPolicy;
