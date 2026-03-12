import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, AlertTriangle, CheckCircle2, ArrowRight, Info, Lightbulb, Zap, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';
import { RiskAnalysis } from '../services/geminiService';

export const Results = () => {
  const [results, setResults] = useState<RiskAnalysis | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = sessionStorage.getItem('analysisResults');
    if (stored) {
      setResults(JSON.parse(stored));
    } else {
      navigate('/analyzer');
    }
  }, [navigate]);

  if (!results) return null;

  const getScoreColor = (score: number) => {
    if (score > 70) return 'text-risk-safe';
    if (score > 40) return 'text-risk-medium';
    return 'text-risk-high';
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <AlertTriangle className="text-risk-high w-5 h-5" />;
      case 'medium': return <AlertTriangle className="text-risk-medium w-5 h-5" />;
      default: return <CheckCircle2 className="text-risk-safe w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-20 px-6 space-y-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Score Card */}
        <div className="lg:col-span-1 bg-white p-10 rounded-[2.5rem] card-shadow border border-black/5 flex flex-col items-center justify-center text-center space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Privacy Score</h2>
          <div className="relative">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-nude-bg"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={552.92}
                strokeDashoffset={552.92 - (552.92 * results.score) / 100}
                className={getScoreColor(results.score)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={cn("text-6xl font-bold", getScoreColor(results.score))}>{results.score}</span>
              <span className="text-xs font-bold text-text-secondary">/ 100</span>
            </div>
          </div>
          <p className="font-bold text-lg">
            {results.score < 40 ? 'High Risk Detected' : results.score < 70 ? 'Moderate Risk' : 'Safe Profile'}
          </p>
        </div>

        {/* Detected Risks */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Detected Risks</h2>
            <Link to="/explanation" className="text-accent-green text-sm font-bold flex items-center gap-1 hover:underline">
              <Info className="w-4 h-4" />
              What do these mean?
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.risks.map((risk, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-3xl card-shadow border border-black/5 space-y-3"
              >
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-text-primary">{risk.category}</h3>
                  {getSeverityIcon(risk.severity)}
                </div>
                <p className="text-xs text-text-secondary font-medium">Detected: <span className="text-text-primary">{risk.detected}</span></p>
                <p className="text-xs text-text-secondary leading-relaxed">{risk.explanation}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Action Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'AI Risk Explanation', path: '/explanation', icon: Info, color: 'bg-blue-50 text-blue-600' },
          { title: 'Privacy Suggestions', path: '/suggestions', icon: Lightbulb, color: 'bg-amber-50 text-amber-600' },
          { title: 'Safe Content Generator', path: '/safe-content', icon: Zap, color: 'bg-accent-green-tint text-accent-green' },
        ].map((action, idx) => (
          <Link 
            key={idx}
            to={action.path}
            className="bg-white p-8 rounded-3xl card-shadow border border-black/5 flex flex-col items-center text-center space-y-4 hover:scale-105 transition-transform"
          >
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", action.color)}>
              <action.icon className="w-7 h-7" />
            </div>
            <h3 className="font-bold">{action.title}</h3>
            <ArrowRight className="w-5 h-5 text-text-secondary" />
          </Link>
        ))}
      </div>

      <div className="flex justify-center pt-8">
        <Link 
          to="/dashboard" 
          className="bg-accent-green text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform card-shadow"
        >
          <LayoutDashboard className="w-5 h-5" />
          View Full Dashboard
        </Link>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
