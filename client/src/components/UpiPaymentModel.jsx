import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import api from "../utils/axios";

export default function UpiPaymentModel({ event, seatsBooked = 1, onClose, onSuccess }) {
  const [utrNumber, setUtrNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const totalAmount = event.ticketPrice * seatsBooked;
//   const upiId = import.meta.env.VITE_UPI_ID;
//   const upiName = import.meta.env.VITE_UPI_NAME || "Eventra";
const upiId = import.meta.env.VITE_UPI_ID || "eventra@upi";
const upiName = import.meta.env.VITE_UPI_NAME || "Eventra";
const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&am=${totalAmount}&cu=INR`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // try {
    //   const token = localStorage.getItem("token");
    //   const res = await fetch("http://localhost:5000/api/bookings/upi", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: `Bearer ${token}`,
    //     },
    //     body: JSON.stringify({
    //       eventId: event._id,
    //       seatsBooked,
    //       utrNumber: utrNumber.trim(),
    //     }),
    //   });

    //   const data = await res.json();
    //   if (!res.ok) return setError(data.message || "Failed to submit");

    //   onSuccess(data.booking);
    // } catch {
    //   setError("Network error. Is your backend running?");
    // } finally {
    //   setLoading(false);
    // }
    try {
      const { data } = await api.post("/bookings/upi", {
        eventId: event._id,
        seatsBooked,
        utrNumber: utrNumber.trim(),
      });
      onSuccess(data.booking);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit payment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full p-6 text-gray-900">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Pay ₹{totalAmount} via UPI</h2>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>

        <div className="flex flex-col items-center bg-gray-50 p-4 rounded-lg mb-4">
          <QRCodeCanvas value={upiLink} size={180} />
          <p className="text-sm font-medium mt-3">UPI ID: {upiId}</p>
          <p className="text-xs text-gray-500 mt-1">Demo mode: enter any 12-digit UTR</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            maxLength={12}
            value={utrNumber}
            onChange={(e) => setUtrNumber(e.target.value.replace(/\D/g, ""))}
            placeholder="Enter 12-digit UTR number"
            className="w-full border rounded-lg px-3 py-2 text-sm"
            required
          />
          {error && <p className="text-red-600 text-xs">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-900 text-white py-2 rounded-lg text-sm font-medium"
          >
            {loading ? "Submitting..." : "Submit for Verification"}
          </button>
        </form>
      </div>
    </div>
  );
}