import React, { useEffect, useState } from "react";

export default function PaymentPage() {
  const orderId = window.location.pathname.split("/").pop();
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60); // 24 hrs

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const format = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h}h ${m}m ${s}s`;
  };

  const startPayment = async () => {
    const res = await fetch("http://localhost:4000/api/CBEbirr/initiate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId }),
    });

    const data = await res.json();

    if (data.success) {
      window.location.href = data.redirectUrl;
    } else {
      alert("Payment failed");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 shadow rounded bg-white">
      <h2 className="text-2xl font-bold mb-3">Complete Your Payment</h2>

      <p className="mb-2">
        <strong>Order ID:</strong> {orderId}
      </p>

      <p className="mb-4">
        <strong>Payment expires in:</strong> {format(timeLeft)}
      </p>

      <button
        className="w-full bg-blue-600 text-white py-3 rounded"
        onClick={startPayment}
      >
        Pay Now (CBEbirr)
      </button>
    </div>
  );
}
