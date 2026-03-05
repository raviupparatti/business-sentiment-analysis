import React, { useState } from 'react';
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import {
  Upload, FileText, BarChart3, Download, TrendingUp
} from 'lucide-react';

// ✅ Backend base URL
const API_BASE = "http://127.0.0.1:8000";

export default function SentimentAnalyzer() {
  const [currentPage, setCurrentPage] = useState('input');
  const [inputText, setInputText] = useState('');
  const [csvData, setCsvData] = useState([]);
  const [analyzedData, setAnalyzedData] = useState([]);
  const [loading, setLoading] = useState(false);

  const navItems = [
    { id: 'input', label: 'Input Options', icon: Upload },
    { id: 'analysis', label: 'Sentiment Analysis', icon: BarChart3 },
    { id: 'visualization', label: 'Visualization Dashboard', icon: BarChart3 },
    { id: 'insights', label: 'Business Insights', icon: TrendingUp },
    { id: 'report', label: 'Report Generation', icon: Download }
  ];

  // 🔹 Analyze manual text
  const analyzeTextBackend = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("text", inputText);

      const res = await fetch(`${API_BASE}/analyze-text/`, {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      setAnalyzedData([{
        id: 1,
        original: inputText,
        sentiment: result.sentiment,
        confidence: Math.round(Math.abs(result.polarity) * 100),
        polarity: result.polarity,
      }]);
      setCurrentPage('analysis');
    } catch (err) {
      alert("Error connecting to backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Analyze uploaded CSV
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(`${API_BASE}/analyze-csv/`, {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (result.error) {
        alert(result.error);
      } else {
        setAnalyzedData(result.data.map((row, idx) => ({
          id: idx + 1,
          original: row.Comment || "No comment",
          sentiment: row.Sentiment || "Neutral",
          confidence: Math.min(100, Math.round(Math.abs(row.Polarity || 0) * 100)),
        })));

        setCsvData(result.data || []);
        console.log("✅ Analyzed Data:", result.data);
        setCurrentPage('analysis');
      }
    } catch (err) {
      alert("Error uploading file.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Stats
  const getSentimentStats = () => {
    if (!analyzedData.length)
      return { total: 0, positive: 0, negative: 0, neutral: 0 };

    const total = analyzedData.length;
    const positive = analyzedData.filter(d => d.sentiment === 'Positive').length;
    const negative = analyzedData.filter(d => d.sentiment === 'Negative').length;
    const neutral = analyzedData.filter(d => d.sentiment === 'Neutral').length;

    return { total, positive, negative, neutral };
  };

  const COLORS = ['#06b6d4', '#ef4444', '#94a3b8'];

  // 🔹 Export to CSV
  const exportToCSV = () => {
    const headers = ['ID', 'Original Feedback', 'Sentiment', 'Confidence'];
    const rows = analyzedData.map(d => [d.id, `"${d.original}"`, d.sentiment, d.confidence]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sentiment_analysis_results.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // 🔹 Visualization Page (Pie + Bar)
  const renderVisualization = () => {
    const stats = getSentimentStats();
    const pieData = [
      { name: 'Positive', value: stats.positive },
      { name: 'Negative', value: stats.negative },
      { name: 'Neutral', value: stats.neutral },
    ];

    const barData = [
      { sentiment: 'Positive', count: stats.positive },
      { sentiment: 'Negative', count: stats.negative },
      { sentiment: 'Neutral', count: stats.neutral },
    ];

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Visualization Dashboard</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-5">
            <h4 className="font-semibold mb-2 text-white">Sentiment Breakdown</h4>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} dataKey="value" label>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="card p-5">
            <h4 className="font-semibold mb-2 text-white">Sentiment Count Bar</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="sentiment" stroke="#9aa4b2" />
                <YAxis stroke="#9aa4b2" />
                <Tooltip />
                <Bar dataKey="count">
                  {barData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  // 🔹 Page rendering logic
  const renderPage = () => {
    switch (currentPage) {
      case 'input':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Input Options</h2>

            <div className="card p-5">
              <h3 className="font-semibold mb-2 text-white">Upload CSV</h3>
              <input type="file" accept=".csv"
                onChange={handleFileUpload}
                className="w-full text-white bg-transparent border border-gray-700 rounded-md p-2" />
            </div>

            <div className="card p-5">
              <h3 className="font-semibold mb-2 text-white">Manual Input</h3>
              <textarea value={inputText}
                onChange={e => setInputText(e.target.value)}
                rows={6}
                className="w-full bg-transparent text-white border border-gray-700 rounded-md p-3"
                placeholder="Enter feedback text here..." />
              <button
                onClick={analyzeTextBackend}
                disabled={loading}
                className="mt-3 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-md font-semibold text-white hover:opacity-90 transition">
                {loading ? 'Analyzing...' : 'Analyze Now'}
              </button>
            </div>
          </div>
        );

      case 'analysis':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Sentiment Analysis</h2>
            <div className="card p-5 overflow-x-auto">
              <h4 className="font-semibold mb-2 text-white">Analyzed Comments</h4>
              {analyzedData.length > 0 ? (
                <table className="min-w-full text-left text-sm text-[#9aa4b2] border border-gray-700">
                  <thead className="bg-[#111827] text-white">
                    <tr>
                      <th className="p-2">#</th>
                      <th className="p-2">Comment</th>
                      <th className="p-2">Sentiment</th>
                      <th className="p-2">Confidence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analyzedData.map((item) => (
                      <tr key={item.id} className="border-t border-gray-700">
                        <td className="p-2">{item.id}</td>
                        <td className="p-2">{item.original}</td>
                        <td
                          className={`p-2 font-semibold ${
                            item.sentiment === 'Positive'
                              ? 'text-cyan-400'
                              : item.sentiment === 'Negative'
                              ? 'text-red-400'
                              : 'text-gray-400'
                          }`}
                        >
                          {item.sentiment}
                        </td>
                        <td className="p-2">{item.confidence}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-gray-400">No data analyzed yet. Upload a file or enter text to start analysis.</p>
              )}
            </div>
          </div>
        );

      case 'visualization':
        return renderVisualization();

      case 'insights':
        const s = getSentimentStats();
        const total = s.total || 1;
        const positivePercent = ((s.positive / total) * 100).toFixed(1);
        const negativePercent = ((s.negative / total) * 100).toFixed(1);
        const neutralPercent = ((s.neutral / total) * 100).toFixed(1);

        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Business Insights</h2>
            <div className="card p-6 text-[#9aa4b2]">
              <p>Positive Feedback: <strong className="text-[#06b6d4]">{positivePercent}%</strong></p>
              <p>Negative Feedback: <strong className="text-[#ef4444]">{negativePercent}%</strong></p>
              <p>Neutral Feedback: <strong className="text-[#94a3b8]">{neutralPercent}%</strong></p>
              <p className="mt-4">
                {s.positive > s.negative
                  ? "Overall sentiment is positive! Users are satisfied."
                  : "Negative feedback dominates — consider product improvements."}
              </p>
            </div>
          </div>
        );

      case 'report':
        return (
          <div className="space-y-6 text-center">
            <h2 className="text-2xl font-bold text-white">Report Generation</h2>
            <p className="text-[#9aa4b2] mb-4">Download your analyzed sentiment report.</p>
            <button
              onClick={exportToCSV}
              disabled={!analyzedData.length}
              className="px-5 py-3 rounded-md bg-gradient-to-r from-blue-500 to-cyan-400 font-semibold text-white hover:opacity-90 transition">
              Download Report
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen text-white w-full">
      <div className="flex flex-wrap gap-3 mb-6 justify-center">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md border transition-all duration-300 ${
                currentPage === item.id
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg scale-105'
                  : 'border-gray-700 text-[#9aa4b2] hover:text-white hover:border-cyan-400'
              }`}>
              <Icon size={16} /> {item.label}
            </button>
          );
        })}
      </div>
      <div className="px-4">{renderPage()}</div>
    </div>
  );
}
