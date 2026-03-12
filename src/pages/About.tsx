import React from 'react';
import { Shield, Info, Heart, Code, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="max-w-4xl mx-auto py-20 px-6 space-y-20">
      <div className="text-center space-y-6">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-accent-green rounded-[2rem] flex items-center justify-center mx-auto card-shadow"
        >
          <Shield className="text-white w-12 h-12" />
        </motion.div>
        <h1 className="text-5xl font-bold tracking-tight">About Footprint Guard</h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
          We believe that privacy is a fundamental human right, even in the age of oversharing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-accent-green">
            <Zap className="w-6 h-6" />
            <h2 className="text-2xl font-bold">Our Mission</h2>
          </div>
          <p className="text-text-secondary leading-relaxed">
            The AI Digital Footprint Risk Analyzer helps users understand the risks associated with publicly shared online information. By using artificial intelligence, it detects sensitive data exposure and suggests safer alternatives.
          </p>
          <p className="text-text-secondary leading-relaxed">
            In a world where data is the new currency, we provide the tools to help you protect your most valuable asset: your identity.
          </p>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] card-shadow border border-black/5 space-y-6">
          <div className="flex items-center gap-3 text-accent-green">
            <Code className="w-6 h-6" />
            <h2 className="text-xl font-bold">How it Works</h2>
          </div>
          <ul className="space-y-4">
            {[
              { title: 'AI Analysis', desc: 'Gemini AI models scan your input for PII patterns.' },
              { title: 'Risk Scoring', desc: 'Complex algorithms calculate your safety index.' },
              { title: 'Privacy Hardening', desc: 'Actionable suggestions generated specifically for you.' }
            ].map((step, i) => (
              <li key={i} className="space-y-1">
                <p className="font-bold text-sm">{step.title}</p>
                <p className="text-xs text-text-secondary">{step.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-20 border-t border-black/5 text-center space-y-4">
        <div className="flex items-center justify-center gap-2 text-text-secondary">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-risk-high fill-risk-high" />
          <span>for the Webathon 2026</span>
        </div>
        <p className="text-xs text-text-secondary/60">
          Built using React, Tailwind CSS, and Google Gemini AI.
        </p>
      </div>
    </div>
  );
};
