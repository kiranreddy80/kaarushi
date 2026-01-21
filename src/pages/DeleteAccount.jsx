import React, { useState } from "react";

const DeleteAccount = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-lg shadow-md p-6">

        {!submitted ? (
          <>
            <h2 className="text-2xl font-bold text-red-600 mb-2">
              Delete Account
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              This action is permanent and cannot be undone.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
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


              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-md font-semibold"
              >
                Delete My Account
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-10">
            <h3 className="text-green-600 font-semibold text-lg">
              Account Deleted Successfully
            </h3>
            <p className="text-sm text-gray-600 mt-2">
              Your account and all associated data have been permanently removed.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default DeleteAccount;
