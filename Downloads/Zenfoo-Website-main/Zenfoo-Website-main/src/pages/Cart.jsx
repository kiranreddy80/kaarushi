import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getProductDescription } from "../utils/productDescriptions";

const Cart = () => {
  const {
    cartItems,
    subtotal,
    deliveryFee,
    total,
    incrementItem,
    decrementItem,
    clearCart,
  } = useCart();

  const [step, setStep] = useState("cart");
  const [orderId, setOrderId] = useState("");
  const [formError, setFormError] = useState("");
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    line1: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [payment, setPayment] = useState({
    method: "card",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    upiId: "",
  });
 
  const estimatedDate = useMemo(() => {
    const future = new Date();
    future.setDate(future.getDate() + 2);
    return future.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "2-digit",
      month: "short",
    });
  }, []);

  const goToCheckout = () => {
    setStep("checkout");
  };

  const placeOrder = () => {
    setFormError("");
    const missingAddress =
      !address.fullName ||
      !address.phone ||
      !address.line1 ||
      !address.city ||
      !address.state ||
      !address.pincode;

    if (missingAddress) {
      setFormError("Please fill all delivery address fields.");
      return;
    }

    if (payment.method === "card") {
      if (!payment.cardName || !payment.cardNumber || !payment.expiry || !payment.cvv) {
        setFormError("Please fill all card details.");
        return;
      }
    }

    if (payment.method === "upi" && !payment.upiId) {
      setFormError("Please enter your UPI ID.");
      return;
    }

    setOrderId(`ZEN${Date.now().toString().slice(-6)}`);
    clearCart();
    setStep("confirmed");
  };

  const renderEmpty = () => (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="p-8 text-center">
        <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
          <svg className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-600 mb-6">Add products from any section and they will appear here.</p>
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700"
        >
          Start Shopping
        </Link>
      </div>
    </div>
  );

  const renderCartItems = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
      <div className="lg:col-span-2 bg-white rounded-xl shadow p-3 sm:p-4 space-y-4">
        {cartItems.map((item) => (
          <div key={item.productKey} className="flex items-start sm:items-center gap-3 sm:gap-4 border-b pb-4 last:border-b-0">
            <img src={item.image} alt={item.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover bg-gray-100 shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{item.name}</h3>
              <p className="text-xs sm:text-sm text-gray-500 line-clamp-2">
                {item.description || getProductDescription(item.name, item.unit)}
              </p>
              <p className="text-sm text-gray-500">{item.unit}</p>
              <p className="text-sm font-bold text-gray-900 mt-1">Rs {item.price}</p>
            </div>
            <div className="flex items-center gap-2 bg-green-600 text-white px-2 py-1 rounded-lg shrink-0">
              <button onClick={() => decrementItem(item.productKey)}>{item.quantity === 1 ? "x" : "-"}</button>
              <span>{item.quantity}</span>
              <button onClick={() => incrementItem(item.productKey)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow p-3 sm:p-4 h-fit">
        <h3 className="font-semibold text-lg text-gray-900 mb-4">Bill Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>Rs {subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? "Free" : `Rs ${deliveryFee}`}</span>
          </div>
          <div className="flex justify-between border-t pt-2 text-base font-bold">
            <span>Total</span>
            <span>Rs {total}</span>
          </div>
        </div>
        <button onClick={goToCheckout} className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );

  const renderCheckout = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
      <div className="lg:col-span-2 bg-white rounded-xl shadow p-4 sm:p-5 space-y-6">
        <section>
          <h3 className="text-lg font-semibold mb-3">Delivery Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input className="border rounded-lg p-2" placeholder="Full Name" value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} />
            <input className="border rounded-lg p-2" placeholder="Phone Number" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} />
            <input className="border rounded-lg p-2 md:col-span-2" placeholder="Address Line" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} />
            <input className="border rounded-lg p-2" placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
            <input className="border rounded-lg p-2" placeholder="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
            <input className="border rounded-lg p-2 md:col-span-2" placeholder="Pincode" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} />
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-3">Payment Details</h3>
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-3">
            {["card", "upi", "cod"].map((method) => (
              <button
                key={method}
                onClick={() => setPayment({ ...payment, method })}
                className={`px-3 py-2 rounded-lg border ${payment.method === method ? "bg-green-600 text-white border-green-600" : "bg-white text-gray-700"}`}
              >
                {method.toUpperCase()}
              </button>
            ))}
          </div>

          {payment.method === "card" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input className="border rounded-lg p-2 md:col-span-2" placeholder="Name on Card" value={payment.cardName} onChange={(e) => setPayment({ ...payment, cardName: e.target.value })} />
              <input className="border rounded-lg p-2 md:col-span-2" placeholder="Card Number" value={payment.cardNumber} onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })} />
              <input className="border rounded-lg p-2" placeholder="MM/YY" value={payment.expiry} onChange={(e) => setPayment({ ...payment, expiry: e.target.value })} />
              <input className="border rounded-lg p-2" placeholder="CVV" value={payment.cvv} onChange={(e) => setPayment({ ...payment, cvv: e.target.value })} />
            </div>
          )}

          {payment.method === "upi" && (
            <input className="border rounded-lg p-2 w-full" placeholder="UPI ID (example@bank)" value={payment.upiId} onChange={(e) => setPayment({ ...payment, upiId: e.target.value })} />
          )}

          {payment.method === "cod" && <p className="text-sm text-gray-600">Cash on Delivery selected.</p>}
        </section>

        {formError && <p className="text-red-600 text-sm">{formError}</p>}
      </div>

      <div className="bg-white rounded-xl shadow p-3 sm:p-4 h-fit">
        <h3 className="font-semibold text-lg text-gray-900 mb-4">Order Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>Rs {subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? "Free" : `Rs ${deliveryFee}`}</span>
          </div>
          <div className="flex justify-between border-t pt-2 text-base font-bold">
            <span>Total</span>
            <span>Rs {total}</span>
          </div>
        </div>
        <button onClick={placeOrder} className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700">
          Confirm Order
        </button>
        <button onClick={() => setStep("cart")} className="w-full mt-2 border py-3 rounded-lg font-semibold text-gray-700">
          Back to Cart
        </button> 
      </div>
    </div>
  );

  const renderConfirmed = () => (
    <div className="bg-white rounded-xl shadow p-5 sm:p-8 text-center max-w-2xl mx-auto">
      <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center text-green-700 text-2xl mb-4">
        OK
      </div>
      <h2 className="text-2xl font-bold text-gray-900">Order Confirmed</h2>
      <p className="text-gray-600 mt-2">Your order has been placed successfully.</p>
      <p className="mt-4 text-sm text-gray-700">Order ID: <span className="font-semibold">{orderId}</span></p>
      <p className="text-sm text-gray-700">Expected Delivery: <span className="font-semibold">{estimatedDate}</span></p>
      <div className="mt-6">
        <Link to="/" className="inline-flex items-center px-6 py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700">
          Continue Shopping
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Shopping Cart & Checkout</h1>

        {step !== "confirmed" && cartItems.length === 0 ? renderEmpty() : null}
        {step === "cart" && cartItems.length > 0 ? renderCartItems() : null}
        {step === "checkout" && cartItems.length > 0 ? renderCheckout() : null}
        {step === "confirmed" ? renderConfirmed() : null}
      </div>
    </div>                      
  );
};

export default Cart;
