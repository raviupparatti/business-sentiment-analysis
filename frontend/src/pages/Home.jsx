
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, FileText, TrendingUp, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export default function Home(){
  const nav = useNavigate();
  const features = [
    { icon: BarChart3, title: 'Live Dashboards', desc: 'Interactive sentiment charts and counts.' },
    { icon: FileText, title: 'CSV Import', desc: 'Bulk upload feedback with a single click.' },
    { icon: TrendingUp, title: 'Business Insights', desc: 'Actions and KPI-style metrics for teams.' },
    { icon: ShieldCheck, title: 'Local Processing', desc: 'All analysis runs in the browser.' },
    { icon: Zap, title: 'Fast & Lightweight', desc: 'Instant results on small/medium datasets.' },
    { icon: Sparkles, title: 'Download Report', desc: 'Designed for externally downloading the CSV file.' },
  ];

  return (
    <div className="min-h-screen px-6 py-10">
      <section className="hero-glow max-w-7xl mx-auto card p-6">
        <div className="flex flex-col md:flex-row items-start gap-8">
          <div className="flex-1">
            <h1 className="text-4xl font-extrabold mb-4">Sentiment Analyzer</h1>
            <p className="text-[#9aa4b2] mb-6 max-w-xl">The Sentiment Analyzer is an intelligent, web-based platform built to analyze and visualize customer feedback in real time. It processes textual data uploaded through CSV files or entered manually and identifies whether the sentiment is Positive, Negative, or Neutral using natural language processing logic.</p>
            <div className="flex gap-3">
              <button onClick={() => nav('/analyzer')} className="btn-accent px-5 py-3 rounded-md font-semibold">Start Analysis →</button>
              <button onClick={() => nav('/about')} className="btn-ghost px-5 py-3 rounded-md">Learn More</button>
            </div>
          </div>

          <div className="w-full md:w-1/3 p-4 bg-[#06111a] rounded-lg border border-white/5">
            <div className="text-sm text-[#9aa4b2] mb-2">Project</div>
            <div className="text-white font-bold text-lg">Real-time Sentiment</div>
            <div className="mt-3 text-[#94a3b8] text-sm">Built using React.js, Recharts, and Tailwind CSS, the platform features a modern, dark-themed interface that’s fully responsive and scalable ready for integration with APIs or machine learning models for advanced analysis.</div>
            <div className="mt-4 text-sm text-[#9aa4b2]"><strong>Author:</strong> Ravi Upparatti <strong>USN: </strong> 2BU22CS116</div>
            <div className="mt-4 text-sm text-[#9aa4b2]"><strong>Author:</strong> Mohan Masthiholi <strong>USN: </strong> 2BU22CS080</div>
            <div className="mt-4 text-sm text-[#9aa4b2]"><strong>Author:</strong> Siddharth Karekar <strong>USN: </strong> 2BU22CS414 </div>
            <div className="mt-4 text-sm text-[#9aa4b2]"><strong>Author:</strong> Suraj Chougule <strong>USN: </strong> 2BU22CS166</div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, idx) => {
          const Icon = f.icon;
          return (
            <div key={idx} className="p-5 bg-[#07111a] rounded-xl border border-white/5 hover:scale-105 transform transition">
              <div className="p-2 rounded-md bg-gradient-to-r from-[#4f46e5]/20 to-[#06b6d4]/10 w-fit">
                <Icon size={20} className="text-[#60a5fa]" />
              </div>
              <h4 className="text-white font-semibold mt-3 mb-1">{f.title}</h4>
              <p className="text-[#9aa4b2] text-sm">{f.desc}</p>
            </div>
          );
        })}
      </section>
    </div>
    
  );
}

  
