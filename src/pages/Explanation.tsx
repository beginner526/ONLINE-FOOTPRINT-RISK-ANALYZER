import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, ShieldAlert, ShieldCheck, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { RiskAnalysis } from '../services/geminiService';

export const Explanation = () => {
  const [results, setResults] = useState<RiskAnalysis | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('analysisResults');
    if (stored) setResults(JSON.parse(stored));
  }, []);

  if (!results) return null;

  return (
    <div className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      <div className="flex items-center gap-4">
        <Link to="/results" className="p-2 rounded-xl hover:bg-nude-secondary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-4xl font-bold tracking-tight">AI Risk Explanation</h1>
      </div>

      <div className="space-y-8">
        {results.risks.map((risk, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-8 lg:p-10 rounded-[2rem] card-shadow border border-black/5 space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center",
                risk.severity === 'high' ? 'bg-red-50 text-risk-high' : 'bg-amber-50 text-risk-medium'
              )}>
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{risk.category}</h2>
                <span className={cn(
                  "text-xs font-bold uppercase tracking-widest",
                  risk.severity === 'high' ? 'text-risk-high' : 'text-risk-medium'
                )}>
                  {risk.severity} Severity
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-nude-bg p-4 rounded-xl">
                <p className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-1">Detected Data</p>
                <p className="font-mono text-text-primary">{risk.detected}</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-bold text-text-secondary uppercase tracking-wider">Why is this a risk?</p>
                <p className="text-text-primary leading-relaxed">
                  {risk.explanation}
                </p>
              </div>

              <div className="pt-4 border-t border-black/5">
                <div className="flex items-start gap-3 text-sm text-text-secondary">
                  <Info className="w-5 h-5 shrink-0 text-accent-green" />
                  <p>Attackers can use this information for targeted phishing, identity theft, or physical tracking depending on the exposure level.</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-accent-green-tint p-8 rounded-3xl border border-accent-green-light flex items-center justify-between">
        <div className="flex items-center gap-4">
          <ShieldCheck className="text-accent-green w-8 h-8" />
          <div>
            <p className="font-bold">Ready to fix these?</p>
            <p className="text-sm text-text-secondary">Explore our AI-generated privacy suggestions.</p>
          </div>
        </div>
        <Link to="/suggestions" className="bg-accent-green text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform">
          View Suggestions
        </Link>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
