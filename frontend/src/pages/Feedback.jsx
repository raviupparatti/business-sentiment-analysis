import React, { useState } from "react";
import { MessageCircle } from "lucide-react";

const API_BASE = "http://127.0.0.1:8000"; // FastAPI backend

export default function Feedback() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) {
      setStatus("Please enter feedback before submitting.");
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      const formData = new FormData();
      formData.append("message", message);

      const res = await fetch(`${API_BASE}/submit-feedback/`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.status === "success") {
        setStatus("✅ Feedback submitted successfully!");
        setMessage("");
      } else {
        setStatus("⚠️ Something went wrong. Try again.");
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      setStatus("❌ Server error. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black text-white">
      <div className="w-full max-w-2xl p-8 bg-[#0f172a] rounded-2xl shadow-lg border border-gray-800">
        <div className="flex items-center gap-3 mb-4">
          <MessageCircle size={28} className="text-blue-400" />
          <h1 className="text-3xl font-bold">Feedback</h1>
        </div>

        <p className="text-[#9aa4b2] mb-6">
          We'd love to hear your thoughts! Please share your feedback, issues, or
          suggestions to help us improve the{" "}
          <strong className="text-white">Sentiment Analyzer</strong>.
        </p>

        <form onSubmit={handleSubmit}>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full h-40 bg-[#111827] border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
            placeholder="Write your feedback here..."
            required
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-md font-semibold text-white hover:opacity-90 transition"
          >
            {loading ? "Sending..." : "Send Feedback"}
          </button>
        </form>

        {status && (
          <p
            className={`mt-4 font-medium ${
              status.includes("✅")
                ? "text-green-400"
                : status.includes("⚠️")
                ? "text-yellow-400"
                : "text-red-400"
            }`}
          >
            {status}
          </p>
        )}
      </div>
    </div>
  );
}
