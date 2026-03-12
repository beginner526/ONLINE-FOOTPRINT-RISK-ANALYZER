import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Copy, RefreshCw, ArrowLeft, Check, ShieldCheck, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { generateSafeContent } from '../services/geminiService';

export const SafeContent = () => {
  const [original, setOriginal] = useState('');
  const [safe, setSafe] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('originalContent');
    if (stored) setOriginal(stored);
  }, []);

  const handleGenerate = async () => {
    if (!original.trim()) return;
    setLoading(true);
    try {
      const result = await generateSafeContent(original);
      setSafe(result);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(safe);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto py-20 px-6 space-y-12">
      <div className="flex items-center gap-4">
        <Link to="/results" className="p-2 rounded-xl hover:bg-nude-secondary transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-4xl font-bold tracking-tight">Safe Content Generator</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Original Content */}
        <div className="space-y-4">
          <label className="text-sm font-bold uppercase tracking-wider text-text-secondary">Original Content</label>
          <div className="bg-white p-6 rounded-[2rem] card-shadow border border-black/5 h-64 relative">
            <textarea 
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
              className="w-full h-full bg-transparent border-none focus:ring-0 resize-none text-text-primary leading-relaxed"
              placeholder="Paste your risky content here..."
            />
          </div>
          <button 
            onClick={handleGenerate}
            disabled={loading || !original.trim()}
            className="w-full bg-accent-green text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-all disabled:opacity-50 card-shadow"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
            Generate Safe Version
          </button>
        </div>

        {/* AI Generated Content */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold uppercase tracking-wider text-text-secondary">AI Generated Safer Version</label>
            {safe && !loading && (
              <button 
                onClick={handleGenerate}
                className="text-xs text-accent-green font-bold flex items-center gap-1 hover:underline"
              >
                <RefreshCw className="w-3 h-3" />
                Try Another Version
              </button>
            )}
          </div>
          <div className="bg-accent-green-tint p-8 rounded-[2rem] card-shadow border border-accent-green-light min-h-[16rem] relative flex flex-col">
            {loading ? (
              <div className="flex-1 flex flex-col items-center justify-center text-accent-green space-y-4">
                <div className="relative">
                  <Loader2 className="w-10 h-10 animate-spin" />
                  <ShieldCheck className="w-5 h-5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <p className="text-sm font-bold animate-pulse">AI is crafting a safer version...</p>
              </div>
            ) : safe ? (
              <div className="flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-accent-green">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-widest">Privacy Optimized</span>
                  </div>
                  <p className="text-lg text-text-primary leading-relaxed font-medium">
                    {safe.replace(/^"|"$/g, '')}
                  </p>
                </div>
                <div className="flex justify-end">
                  <button 
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-accent-green font-bold hover:bg-accent-green hover:text-white transition-all card-shadow border border-accent-green/10"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy to Clipboard
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-text-secondary/30 space-y-4">
                <ShieldCheck className="w-16 h-16" />
                <p className="text-sm font-medium">Click generate to see the safe version</p>
              </div>
            )}
          </div>
          <Link 
            to="/analyzer"
            className="w-full bg-white text-text-primary border border-black/5 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-nude-bg transition-all card-shadow"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Analyzer
          </Link>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl card-shadow border border-black/5 max-w-2xl mx-auto text-center space-y-4">
        <h3 className="font-bold text-lg">Why use this?</h3>
        <p className="text-sm text-text-secondary leading-relaxed">
          Our AI analyzes your content for PII (Personally Identifiable Information) and rewrites it to maintain the same intent while removing specific details that could be exploited by malicious actors.
        </p>
      </div>
    </div>
  );
};
