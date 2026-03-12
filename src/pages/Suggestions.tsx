import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lightbulb, CheckCircle2, ArrowLeft, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { RiskAnalysis } from '../services/geminiService';

export const Suggestions = () => {
  const [results, setResults] = useState<RiskAnalysis | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('analysisResults');
    if (stored) setResults(JSON.parse(stored));
  }, []);

  if (!results) return null;

  const improvedScore = Math.min(100, results.score + 35);

  return (
    <div className="max-w-4xl mx-auto py-20 px-6 space-y-12">
      <div className="flex items-center gap-4">
        <Link to="/results" className="p-2 rounded-xl hover:bg-nude-secondary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-4xl font-bold tracking-tight">Privacy Improvement Suggestions</h1>
      </div>

      {/* Score Comparison */}
      <div className="bg-white p-8 rounded-[2.5rem] card-shadow border border-black/5">
        <div className="flex flex-col md:flex-row items-center justify-around gap-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">Current Score</p>
            <p className="text-5xl font-bold text-risk-high">{results.score}</p>
          </div>
          <div className="flex-1 h-2 bg-nude-bg rounded-full relative overflow-hidden max-w-xs">
            <div className="absolute inset-0 bg-accent-green/20" style={{ width: `${improvedScore}%` }} />
            <div className="absolute inset-0 bg-risk-high" style={{ width: `${results.score}%` }} />
          </div>
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">Potential Score</p>
            <p className="text-5xl font-bold text-risk-safe">{improvedScore}</p>
          </div>
        </div>
        <p className="text-center mt-8 text-sm text-text-secondary">
          By following these suggestions, you can significantly harden your digital privacy.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {results.suggestions.map((suggestion, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-2xl card-shadow border border-black/5 flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-accent-green-tint flex items-center justify-center shrink-0">
              <CheckCircle2 className="text-accent-green w-5 h-5" />
            </div>
            <p className="text-text-primary font-medium pt-2">{suggestion}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
        <div className="bg-white p-8 rounded-3xl card-shadow border border-black/5 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center">
            <Lightbulb className="text-amber-600 w-6 h-6" />
          </div>
          <h3 className="font-bold text-lg">Pro Tip</h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            Always enable Two-Factor Authentication (2FA) on all your social accounts to prevent unauthorized access even if your data is leaked.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl card-shadow border border-black/5 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-accent-green-tint flex items-center justify-center">
            <Zap className="text-accent-green w-6 h-6" />
          </div>
          <h3 className="font-bold text-lg">Next Step</h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            Use our AI Safe Content Generator to rewrite your bio and posts without exposing sensitive details.
          </p>
          <Link to="/safe-content" className="inline-flex items-center gap-2 text-accent-green font-bold hover:underline">
            Go to Generator
            <ShieldCheck className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
