import React from "react";
import { Mail, Users } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen px-6 py-10 text-white bg-[#0b0f19]">
      <div className="max-w-4xl mx-auto bg-[#0d111a] rounded-2xl shadow-xl border border-gray-800 p-10">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-6 flex items-center gap-2">
          <Users size={30} /> Contact Us
        </h1>

        <p className="text-[#9aa4b2] mb-8 leading-relaxed">
          Have questions, feedback, or collaboration ideas? We’d love to hear from you!
          You can reach out to any of our team members below:
        </p>

        <div className="space-y-5">
          <div className="flex items-center justify-between bg-[#0b1220] border border-gray-800 p-4 rounded-xl hover:border-cyan-400 transition">
            <span className="font-medium">Ravi Upparatti</span>
            <a
              href="mailto:upparattir@gmail.com"
              className="flex items-center gap-2 text-cyan-400 hover:text-white"
            >
              <Mail size={18} /> upparattir@gmail.com
            </a>
          </div>

          <div className="flex items-center justify-between bg-[#0b1220] border border-gray-800 p-4 rounded-xl hover:border-cyan-400 transition">
            <span className="font-medium">Mohan Masthiholi</span>
            <a
              href="mailto:mastiholimohan2004@gmail.com"
              className="flex items-center gap-2 text-cyan-400 hover:text-white"
            >
              <Mail size={18} /> mastiholimohan2004@gmail.com
            </a>
          </div>

          <div className="flex items-center justify-between bg-[#0b1220] border border-gray-800 p-4 rounded-xl hover:border-cyan-400 transition">
            <span className="font-medium">Siddharth Karekar</span>
            <a
              href="mailto:siddharthkarekar625@gmail.com"
              className="flex items-center gap-2 text-cyan-400 hover:text-white"
            >
              <Mail size={18} /> siddharthkarekar625@gmail.com
            </a>
          </div>

          <div className="flex items-center justify-between bg-[#0b1220] border border-gray-800 p-4 rounded-xl hover:border-cyan-400 transition">
            <span className="font-medium">Suraj Chougule</span>
            <a
              href="mailto:"
              className="flex items-center gap-2 text-cyan-400 hover:text-white"
            >
              <Mail size={18} /> SurajChougule@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-10 text-center text-[#9aa4b2]">
          <p>📧 For general inquiries: <a href="mailto:team.sentiment@gmail.com" className="text-cyan-400 hover:text-white">team.sentiment@gmail.com</a></p>
          <p className="mt-2">© {new Date().getFullYear()} Sentiment Analyzer Team</p>
        </div>
      </div>
    </div>
  );
}
