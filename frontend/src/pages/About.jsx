import React from "react";
import { BarChart3, FileText, Upload, PieChart, TrendingUp, Download, Monitor } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen px-6 py-10 text-white bg-[#0b0f19]">
      <div className="max-w-5xl mx-auto bg-[#0d111a] rounded-2xl shadow-xl border border-gray-800 p-10">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-6">
          About Sentiment Analyzer
        </h1>

        <p className="text-[#9aa4b2] leading-relaxed mb-6">
          The <strong>Sentiment Analyzer</strong> is an intelligent, web-based platform built to
          analyze and visualize customer feedback in real time. It processes textual data — uploaded
          through CSV files or entered manually — and identifies whether the sentiment is
          <span className="text-cyan-400"> Positive</span>,{" "}
          <span className="text-red-400">Negative</span>, or{" "}
          <span className="text-gray-400">Neutral</span> using natural language processing logic.
        </p>

        <p className="text-[#9aa4b2] leading-relaxed mb-6">
          The system performs <strong>automatic preprocessing</strong>,{" "}
          <strong>sentiment classification</strong>, and generates{" "}
          <strong>interactive visualizations</strong> like pie charts, bar graphs, and trend reports.
          It empowers organizations to understand audience emotions, improve services, and enhance
          customer satisfaction efficiently.
        </p>

        <p className="text-[#9aa4b2] leading-relaxed mb-10">
          Built using <strong>React.js</strong>, <strong>Recharts</strong>, and{" "}
          <strong>Tailwind CSS</strong>, the platform features a modern, dark-themed interface that
         ’s fully responsive and scalable — ready for integration with APIs or machine learning
          models for advanced analysis.
        </p>

        {/* 🔹 Key Features Section */}
        <div className="bg-[#0b1220] p-6 rounded-xl border border-gray-800 shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            💡 Key Features
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#cbd5e1]">
            <li className="flex items-center gap-2">
              <Upload size={18} className="text-cyan-400" /> Upload CSV or enter manual text input
            </li>
            <li className="flex items-center gap-2">
              <FileText size={18} className="text-cyan-400" /> Automatic text preprocessing and sentiment analysis
            </li>
            <li className="flex items-center gap-2">
              <PieChart size={18} className="text-cyan-400" /> Visualization dashboard with interactive charts
            </li>
            <li className="flex items-center gap-2">
              <TrendingUp size={18} className="text-cyan-400" /> Business insights highlighting sentiment trends
            </li>
            <li className="flex items-center gap-2">
              <Download size={18} className="text-cyan-400" /> Export analyzed data as CSV reports
            </li>
            <li className="flex items-center gap-2">
              <Monitor size={18} className="text-cyan-400" /> Fully responsive dark-themed UI
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
