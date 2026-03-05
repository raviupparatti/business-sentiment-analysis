import React from "react";
import { LifeBuoy, BookOpen, Mail, MessageSquare, HelpCircle } from "lucide-react";

export default function Support() {
  return (
    <div className="min-h-screen px-6 py-10 text-white bg-[#0b0f19]">
      <div className="max-w-5xl mx-auto bg-[#0d111a] rounded-2xl shadow-xl border border-gray-800 p-10">
        <div className="flex items-center gap-3 mb-6">
          <LifeBuoy className="w-8 h-8 text-cyan-400" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Support Center
          </h1>
        </div>

        <p className="text-[#9aa4b2] leading-relaxed mb-8">
          Welcome to the <span className="text-cyan-400 font-semibold">Sentiment Analyzer Support Center</span>.  
          Explore helpful resources below or visit our external links for documentation, FAQs, and community discussions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Documentation */}
          <a
            href="https://sentiment-docs.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0b1220] p-6 rounded-lg border border-gray-800 hover:border-cyan-400 transition block"
          >
            <BookOpen className="w-6 h-6 text-cyan-400 mb-3" />
            <h3 className="font-semibold text-white text-lg mb-2">Documentation</h3>
            <p className="text-[#9aa4b2] text-sm">
              Learn how to use Sentiment Analyzer — from uploading CSVs to generating reports.
            </p>
            <a
  href={`${process.env.PUBLIC_URL}/documentation.html`}
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-400 hover:text-blue-300 font-medium"
>
  
            <span className="inline-block mt-3 text-cyan-400 font-medium hover:underline">
              View Docs →
            </span>
</a>


          </a>

          {/* FAQ */}
          <a
            href="https://sentiment-faq.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0b1220] p-6 rounded-lg border border-gray-800 hover:border-cyan-400 transition block"
          >
            <HelpCircle className="w-6 h-6 text-cyan-400 mb-3" />
            <h3 className="font-semibold text-white text-lg mb-2">FAQs</h3>
            <p className="text-[#9aa4b2] text-sm">
              Get answers to commonly asked questions about analysis, upload, and reports.
            </p>
            {/* FAQs Link */}
<a
  href={`${process.env.PUBLIC_URL}/faq.html`}
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-400 hover:text-blue-300 font-medium"
>
  Go to FAQs →
   <span className="inline-block mt-3 text-cyan-400 font-medium hover:underline">

            </span>
</a>
           
          </a>

          {/* Community Support */}
          <a
            href="https://sentiment-community.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0b1220] p-6 rounded-lg border border-gray-800 hover:border-cyan-400 transition block"
          >
            <MessageSquare className="w-6 h-6 text-cyan-400 mb-3" />
            <h3 className="font-semibold text-white text-lg mb-2">Community Support</h3>
            <p className="text-[#9aa4b2] text-sm">
              Join our community to discuss ideas, report issues, and suggest improvements.
            </p>
            {/* Community Support Link */}
<a
  href={`${process.env.PUBLIC_URL}/community.html`}
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-400 hover:text-blue-300 font-medium"
>
  Join Community →
</a>
            <span className="inline-block mt-3 text-cyan-400 font-medium hover:underline">

            </span>
          </a>

          {/* Email Support */}
          <a
            href="mailto:upparattir@gmail.com"
            className="bg-[#0b1220] p-6 rounded-lg border border-gray-800 hover:border-cyan-400 transition block"
          >
            <Mail className="w-6 h-6 text-cyan-400 mb-3" />
            <h3 className="font-semibold text-white text-lg mb-2">Email Support</h3>
            <p className="text-[#9aa4b2] text-sm">
              Need help? Reach out to our team directly via email.
            </p>
            <a
  href={`${process.env.PUBLIC_URL}/emailsupport.html`}
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-400 hover:text-blue-300 font-medium"
>
  Contact Support →
</a>
            <span className="inline-block mt-3 text-cyan-400 font-medium hover:underline">

            </span>

          </a>
        </div>

        <div className="mt-10 text-center text-[#9aa4b2]">
          Still need help?{" "}
          <a
            href="mailto:upparattir@gmail.com"
            className="text-cyan-400 hover:underline"
          >
            Contact us
          </a>{" "}
          — we’ll respond within 24 hours.
        </div>
      </div>
    </div>
  );
}
