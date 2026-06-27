"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

interface ScoreGaugeProps {
  score: number;
}

export default function ScoreGauge({ score }: ScoreGaugeProps) {
  // Determine color based on score
  const getColor = (s: number) => {
    if (s <= 40) return "text-red-500 stroke-red-500";
    if (s <= 70) return "text-orange-500 stroke-orange-500";
    return "text-emerald-500 stroke-emerald-500";
  };

  const getGradient = (s: number) => {
    if (s <= 40) return ["#ef4444", "#dc2626"];
    if (s <= 70) return ["#f97316", "#ea580c"];
    return ["#10b981", "#059669"];
  };

  const radius = 60;
  const strokeWidth = 12;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const colorClass = getColor(score);
  const [color1, color2] = getGradient(score);

  return (
    <div className="relative flex flex-col items-center justify-center p-6 bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl">
      <h3 className="text-lg font-semibold text-slate-300 mb-4">Match Score</h3>
      
      <div className="relative h-40 w-40 flex items-center justify-center">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90"
        >
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={color1} />
              <stop offset="100%" stopColor={color2} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          <circle
            stroke="#1e293b"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          
          <motion.circle
            stroke="url(#gradient)"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference + " " + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            filter="url(#glow)"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        
        <div className="absolute flex flex-col items-center justify-center">
          <motion.span
            className={clsx("text-4xl font-bold bg-clip-text text-transparent", colorClass.split(' ')[0].replace('text-', 'from-').replace('500', '400') + " bg-gradient-to-br to-white")}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {score}%
          </motion.span>
        </div>
      </div>
      
      <p className="mt-4 text-sm text-slate-400 text-center">
        {score >= 71 ? "Excellent match! You're ready to apply." : score >= 41 ? "Good start, but needs optimization." : "Major improvements needed."}
      </p>
    </div>
  );
}
