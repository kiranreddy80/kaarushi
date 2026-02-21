import React, { useState } from "react";
import LegalModal from "../LegalModal";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const [openModal, setOpenModal] = useState(null);
const navigate = useNavigate();

  return (
    <>
      {/* ================= MODALS ================= */}

      {/* TERMS MODAL */}
      <LegalModal
        open={openModal === "terms"}
        onClose={() => setOpenModal(null)}
        title="Terms & Conditions"
      >
        <p>
          By using ZenFoo QuickMart, you agree to follow our platform’s rules and
          guidelines. Please read these terms carefully.
        </p>
        <ul className="list-disc ml-6 mt-3 space-y-1">
          <li>Prices & product availability may change anytime.</li>
          <li>Orders cannot be modified after dispatch.</li>
          <li>Users are responsible for protecting their account credentials.</li>
          <li>ZenFoo may cancel suspicious or fraudulent orders.</li>
          <li>Delivery times may vary due to traffic or weather.</li>
        </ul>
      </LegalModal>

      {/* PRIVACY MODAL */}
      <LegalModal
        open={openModal === "privacy"}
        onClose={() => setOpenModal(null)}
        title="Privacy Policy"
      >
        <p>
          ZenFoo respects and protects your privacy. Your personal data is secure
          and never shared without permission.
        </p>
        <ul className="list-disc ml-6 mt-3 space-y-1">
          <li>We collect minimal necessary information to deliver orders.</li>
          <li>Your data is never sold or shared with third parties.</li>
          <li>Payment details are fully encrypted.</li>
          <li>You may request account deletion anytime.</li>
          <li>We follow industry-standard security protocols.</li>
        </ul>
      </LegalModal>

      {/* DELETE ACCOUNT MODAL */}
      <LegalModal
        open={openModal === "delete"}
        onClose={() => setOpenModal(null)}
        title="Delete Account"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setOpenModal("deleted");
          }}
          className="space-y-4"
        >
          <p className="text-sm text-gray-600">
            This action is permanent and cannot be undone.
          </p>

          <input
            type="email"
            required
            placeholder="Email address"
            className="w-full border rounded-md px-3 py-2 text-sm"
          />

          <input
            type="tel"
            required
            placeholder="Phone number"
            className="w-full border rounded-md px-3 py-2 text-sm"
          />

          <textarea
            required
            placeholder="Reason for deleting account"
            rows="3"
            className="w-full border rounded-md px-3 py-2 text-sm"
          />

        <button
  onClick={() => navigate("/delete")}
  className="text-red-500 hover:text-red-600 text-sm font-semibold"
>
  Delete Account
</button>

        </form>
      </LegalModal>

      {/* SUCCESS MODAL */}
      <LegalModal
        open={openModal === "deleted"}
        onClose={() => setOpenModal(null)}
        title="Success"
      >
        <div className="text-center space-y-2">
          <h3 className="text-green-600 font-semibold text-lg">
            Account Deleted Successfully
          </h3>
          <p className="text-sm text-gray-600">
            Your account and all associated data have been permanently removed.
          </p>
        </div>
      </LegalModal>

      {/* ================= FOOTER ================= */}

      <footer className="bg-zenfoo-dark text-white">
        <div className="w-full px-4 py-12">
          <div className="max-w-7xl mx-auto">

            {/* TOP SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8 border-b border-zenfoo-muted/30">

              {/* BRAND */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-zenfoo-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">Z</span>
                  </div>
                  <h2 className="text-2xl font-bold">ZenFoo</h2>
                </div>

                <p className="text-zenfoo-muted text-lg max-w-md">
                  Groceries and daily essentials delivered to your doorstep in just
                  10 minutes. Fresh, fast, and reliable.
                </p>

                {/* APP BUTTONS */}
                <div className="flex flex-wrap gap-3 pt-4">
                  <button className="bg-black hover:bg-gray-800 px-4 sm:px-6 py-3 rounded-lg">
                    App Store
                  </button>
                  <button className="bg-black hover:bg-gray-800 px-4 sm:px-6 py-3 rounded-lg">
                    Google Play
                  </button>
                </div>
              </div>

              {/* LINKS */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

                {/* COMPANY */}
                <div>
                  <h3 className="font-semibold text-lg mb-4">Company</h3>
                  <ul className="space-y-2 text-zenfoo-muted">
                    <li>About Us</li>
                    <li>Careers</li>
                    <li>Blog</li>
                    <li>Press</li>
                  </ul>
                </div>

                {/* CONTACT */}
                <div>
                  <h3 className="font-semibold text-lg mb-4">Contact</h3>
                  <ul className="space-y-2 text-zenfoo-muted">
                    <li>Help & Support</li>
                    <li>Partner with us</li>
                    <li>Ride with us</li>
                    <li>FAQs</li>
                  </ul>
                </div>

                {/* LEGAL */}
                <div>
                  <h3 className="font-semibold text-lg mb-4">Legal</h3>
                  <ul className="space-y-2 text-zenfoo-muted">
                    <li>
                      <button onClick={() => setOpenModal("terms")} className="hover:text-white">
                        Terms & Conditions
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setOpenModal("privacy")} className="hover:text-white">
                        Privacy Policy
                      </button>
                    </li>
                  </ul>
                </div>

                {/* QUICK LINKS */}
                <div>
                  <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
                  <ul className="space-y-2 text-zenfoo-muted">
                    <li>Fruits & Vegetables</li>
                    <li>Dairy & Eggs</li>
                    <li>Snacks & Drinks</li>
                    <li>Personal Care</li>
                  </ul>
                </div>

              </div>
            </div>

            {/* BOTTOM */}
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 space-y-4 md:space-y-0">
              <div className="text-zenfoo-muted text-sm">
                © 2026 ZenFoo. All rights reserved.
              </div>

              <button
                onClick={() => navigate("/delete")}
                className="text-red-500 hover:text-red-600 text-sm font-semibold"
              >
                Delete Account
              </button>
            </div>

          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
