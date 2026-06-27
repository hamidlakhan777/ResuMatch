"use client";

import { CheckCircle2, AlertCircle, Copy, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface ResultsPanelProps {
  keywords: string[];
  critique: string;
  suggestions: string[];
}

export default function ResultsPanel({ keywords, critique, suggestions }: ResultsPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = `Critique:\n${critique}\n\nMissing Keywords:\n${keywords.join(', ')}\n\nSuggestions:\n${suggestions.map(s => `- ${s}`).join('\n')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="space-y-6"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Missing Keywords */}
      <motion.div variants={item} className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-5 h-5 text-orange-400" />
          <h3 className="text-lg font-semibold text-slate-200">Missing Keywords</h3>
        </div>
        {keywords.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {keywords.map((keyword, i) => (
              <span 
                key={i} 
                className="px-3 py-1 text-sm font-medium rounded-full bg-slate-800/80 text-orange-300 border border-orange-500/20 shadow-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400">Great job! No major keywords missing.</p>
        )}
      </motion.div>

      {/* ATS Critique */}
      <motion.div variants={item} className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
        <h3 className="text-lg font-semibold text-slate-200 mb-3">ATS Critique</h3>
        <p className="text-slate-300 leading-relaxed text-sm">
          {critique}
        </p>
      </motion.div>

      {/* Suggestions */}
      <motion.div variants={item} className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-lg relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-200">Actionable Tips</h3>
          </div>
          <button 
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-lg transition-colors border border-slate-700"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <ul className="space-y-3">
          {suggestions.map((suggestion, i) => (
            <li key={i} className="flex gap-3 text-sm text-slate-300 bg-slate-800/30 p-3 rounded-lg border border-slate-800/50">
              <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 font-bold text-xs mt-0.5">
                {i + 1}
              </span>
              <span className="leading-relaxed">{suggestion}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
