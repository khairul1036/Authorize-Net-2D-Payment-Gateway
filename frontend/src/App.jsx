/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import axios from "axios";

const App = () => {
  const [form, setForm] = useState({
    cardNumber: "",
    expMonth: "",
    expYear: "",
    cvv: "",
    amount: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/payment/create",
        form,
      );

      if (res.data.success) {
        setMessage(
          `✅ Payment Success | Transaction ID: ${res.data.transactionId}`,
        );
      } else {
        setMessage("❌ Payment Failed");
      }
    } catch (err) {
      setMessage("⚠️ Server Error");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Secure Payment</h2>

        <form onSubmit={handlePayment} className="space-y-4">
          {/* Card Number */}
          <div>
            <label className="text-sm font-medium">Card Number</label>
            <input
              type="text"
              name="cardNumber"
              placeholder="4111 1111 1111 1111"
              value={form.cardNumber}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Expiry */}
          <div className="flex gap-3">
            <div className="w-1/2">
              <label className="text-sm font-medium">Exp Month</label>
              <input
                type="text"
                name="expMonth"
                placeholder="MM"
                value={form.expMonth}
                onChange={handleChange}
                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="w-1/2">
              <label className="text-sm font-medium">Exp Year</label>
              <input
                type="text"
                name="expYear"
                placeholder="YYYY"
                value={form.expYear}
                onChange={handleChange}
                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* CVV */}
          <div>
            <label className="text-sm font-medium">CVV</label>
            <input
              type="text"
              name="cvv"
              placeholder="123"
              value={form.cvv}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Amount */}
          <div>
            <label className="text-sm font-medium">Amount ($)</label>
            <input
              type="number"
              name="amount"
              placeholder="10"
              value={form.amount}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? "Processing..." : "Pay Now"}
          </button>
        </form>

        {/* Message */}
        {message && (
          <div className="mt-5 text-center text-sm font-medium">{message}</div>
        )}
      </div>
    </div>
  );
};

export default App;
