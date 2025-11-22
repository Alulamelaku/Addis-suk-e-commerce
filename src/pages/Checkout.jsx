import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();

  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("CBEbirr");

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createOrder = async () => {
    try {
      const res = await axios.post("http://localhost:4000/api/orders", {
        user_id: user ? user.id : null,
        items: cart,
        total_amount: totalAmount,
        shipping_address: { line: form.address },
        payment_info: {
          method: paymentMethod,
          status: "pending_payment",
        },
      });

      return res.data.orderId; 
    } catch (err) {
      alert("Order creation failed: " + (err.response?.data?.error || err.message));
      return null;
    }
  };


  const handleCreateOrderAndPay = async () => {
    if (!form.fullName || !form.phone) {
      return alert("Full Name and Phone Number are required!");
    }

    setLoading(true);

 
    const orderId = await createOrder();
    if (!orderId) {
      setLoading(false);
      return;
    }
    localStorage.setItem("pending_order_id", orderId);

    navigate(`/payment/${orderId}`);

    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      <div className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Billing Information</h2>

          <div className="grid gap-4">
            <input type="text" name="fullName" placeholder="Full Name" className="border p-2 rounded w-full" onChange={handleChange}/>
            <input type="email" name="email" placeholder="Email" className="border p-2 rounded w-full" onChange={handleChange}/>
            <input type="text" name="phone" placeholder="Phone Number" className="border p-2 rounded w-full" onChange={handleChange}/>
            <input type="text" name="address" placeholder="Shipping Address" className="border p-2 rounded w-full" onChange={handleChange}/>
          </div>

          <h2 className="text-xl font-semibold mt-6 mb-2">Payment Method</h2>

          <label className="flex items-center gap-2">
            <input type="radio" checked={paymentMethod === "CBEbirr"} onChange={() => setPaymentMethod("CBEbirr")} />
            CBEbirr Payment
          </label>

          <button
            onClick={handleCreateOrderAndPay}
            disabled={loading}
            className="mt-6 w-full bg-yellow-500 text-black py-3 rounded-lg font-semibold"
          >
            {loading ? "Processing..." : "Place Order & Continue to Payment"}
          </button>
        </div>

        <div className="bg-white shadow p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <p className="flex justify-between mb-2">
            <span>Number of Items:</span>
            <span>{cart.length}</span>
          </p>

          <p className="flex justify-between mb-2">
            <span>Subtotal:</span>
            <span>ETB {totalAmount}</span>
          </p>

          <p className="flex justify-between text-lg font-bold">
            <span>Total:</span>
            <span>ETB {totalAmount}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
