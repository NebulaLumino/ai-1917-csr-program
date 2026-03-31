"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ companyName: "", industry: "", employeeCount: "", csrBudget: "", focusAreas: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.companyName || !form.focusAreas) { setError("Please fill in required fields."); return; }
    setError(""); setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "csr-program", ...form }) });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch { setError("Failed to generate. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(135deg, 70%, 45%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI CSR Program Designer</h1>
          <p className="text-gray-400 mt-1">Build a comprehensive corporate social responsibility program aligned with your business goals</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Company Name *</label>
              <input name="companyName" value={form.companyName} onChange={handleChange} placeholder="e.g. TechCorp Industries" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-teal-600 transition" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Industry</label>
              <input name="industry" value={form.industry} onChange={handleChange} placeholder="e.g. Technology, Healthcare, Retail" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-teal-600 transition" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Employee Count</label>
              <select name="employeeCount" value={form.employeeCount} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-teal-600 transition">
                <option value="">Select size...</option>
                <option>1-50 employees</option>
                <option>51-200 employees</option>
                <option>201-1,000 employees</option>
                <option>1,001-5,000 employees</option>
                <option>5,000+ employees</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Annual CSR Budget</label>
              <select name="csrBudget" value={form.csrBudget} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-teal-600 transition">
                <option value="">Select budget...</option>
                <option>Under $25,000</option>
                <option>$25,000 – $100,000</option>
                <option>$100,000 – $500,000</option>
                <option>$500,000 – $2M</option>
                <option>Over $2M</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">CSR Focus Areas *</label>
            <textarea name="focusAreas" value={form.focusAreas} onChange={handleChange} rows={3} placeholder="What causes does the company want to support? (e.g. environmental sustainability, STEM education, racial equity, local community development, employee wellness)" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-teal-600 transition resize-none" />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ background: "hsl(135deg, 70%, 45%)" }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Designing Program..." : "Design CSR Program"}
          </button>
        </div>
        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(135deg, 70%, 45%)" }}>CSR Program Design</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
