"use client";

import { useState } from "react";

interface AnalysisResult {
  match_percentage: number;
  missing_keywords: string[];
  summary_critique: string;
  suggestions: string[];
}

export default function Home() {
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, jdText }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");

      setResult(data);
    } catch (err: any) {
      setError(err.message || "Failed to analyze resume");
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score <= 40) return "text-red-500 border-red-500";
    if (score <= 70) return "text-amber-500 border-amber-500";
    return "text-emerald-500 border-emerald-500";
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 font-sans">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400 mb-2">
          ResuMatch AI
        </h1>
        <p className="text-slate-400 text-sm">Optimize your resume against Job Descriptions and beat the ATS</p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column: Inputs */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2 text-indigo-300">Paste Your Resume Text</label>
            <textarea
              className="w-full h-48 p-3 bg-slate-950 border border-slate-700 rounded-lg focus:outline-none focus:border-indigo-500 text-sm text-slate-300 resize-none"
              placeholder="Experience, Skills, Projects, Education..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-indigo-300">Paste Target Job Description (JD)</label>
            <textarea
              className="w-full h-48 p-3 bg-slate-950 border border-slate-700 rounded-lg focus:outline-none focus:border-indigo-500 text-sm text-slate-300 resize-none"
              placeholder="Requirements, Responsibilities, Tools looked for..."
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || !resumeText || !jdText}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 to-emerald-500 hover:from-indigo-600 hover:to-emerald-600 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed font-bold rounded-lg transition-all shadow-lg text-slate-950"
          >
            {loading ? "Analyzing Engine Running..." : "Analyze Match Score"}
          </button>

          {error && <div className="text-red-400 text-sm bg-red-950/50 p-3 rounded-lg border border-red-900">{error}</div>}
        </div>

        {/* Right Column: Results */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl flex flex-col justify-center min-h-[400px]">
          {!result && !loading && (
            <div className="text-center text-slate-500">
              <p className="text-lg">No Analysis Done Yet</p>
              <p className="text-xs mt-1">Fill the boxes on the left and hit analyze to see ATS feedback.</p>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm text-slate-400">Grok is scanning keywords and matching frameworks...</p>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-fadeIn">
              {/* Score Display */}
              <div className="flex items-center space-x-6 bg-slate-950/40 p-4 rounded-lg border border-slate-700/60">
                <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center font-black text-2xl ${getScoreColor(result.match_percentage)}`}>
                  {result.match_percentage}%
                </div>
                <div>
                  <h3 className="font-bold text-lg">ATS Match Score</h3>
                  <p className="text-xs text-slate-400">Target score for high interview shortlisting is 70%+</p>
                </div>
              </div>

              {/* Missing Keywords */}
              <div>
                <h4 className="text-sm font-semibold mb-2 text-emerald-400">Critical Missing Keywords</h4>
                <div className="flex flex-wrap gap-2">
                  {result.missing_keywords.length > 0 ? (
                    result.missing_keywords.map((kw, idx) => (
                      <span key={idx} className="bg-red-950/40 text-red-300 border border-red-900/60 px-2.5 py-1 rounded text-xs font-mono">
                        {kw}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-emerald-400">Perfect! No major keywords missing.</span>
                  )}
                </div>
              </div>

              {/* Summary */}
              <div>
                <h4 className="text-sm font-semibold mb-1 text-indigo-400">ATS Critique Summary</h4>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/30 p-3 rounded border border-slate-700/50">
                  {result.summary_critique}
                </p>
              </div>

              {/* Actionable Suggestions */}
              <div>
                <h4 className="text-sm font-semibold mb-2 text-indigo-400">Actionable Optimization Tips</h4>
                <ul className="list-disc list-inside text-xs text-slate-300 space-y-2 bg-slate-950/30 p-3 rounded border border-slate-700/50">
                  {result.suggestions.map((tip, idx) => (
                    <li key={idx} className="leading-relaxed">{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}