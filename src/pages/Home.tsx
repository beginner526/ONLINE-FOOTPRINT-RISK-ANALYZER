import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Eye, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-green-tint text-accent-green text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3 h-3" />
              AI-Powered Privacy Protection
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-text-primary leading-[1.1]">
              AI Digital Footprint <span className="text-accent-green">Risk Analyzer</span>
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed max-w-xl">
              Uncover hidden privacy risks in your online presence. Our advanced AI scans your profiles to detect sensitive data exposure before attackers do.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/analyzer" 
                className="bg-accent-green text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform card-shadow"
              >
                Analyze My Profile
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/about" 
                className="bg-white text-text-primary border border-black/5 px-8 py-4 rounded-2xl font-bold hover:bg-nude-bg transition-colors card-shadow"
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-accent-green/10 blur-3xl rounded-full -z-10" />
            <div className="bg-white p-8 rounded-[2rem] card-shadow border border-black/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <Shield className="w-12 h-12 text-accent-green/20" />
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent-green-tint flex items-center justify-center">
                    <Lock className="text-accent-green w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold">Privacy Shield Active</h3>
                    <p className="text-xs text-text-secondary">Scanning for vulnerabilities...</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-2 bg-nude-bg rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.random() * 60 + 20}%` }}
                        transition={{ duration: 1.5, delay: i * 0.2 }}
                        className="h-full bg-accent-green"
                      />
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-black/5 flex justify-between items-center">
                  <span className="text-sm font-medium">Risk Score: <span className="text-risk-high font-bold">High</span></span>
                  <span className="text-xs text-text-secondary italic">Updated 2m ago</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-nude-secondary py-24 px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Why Digital Footprint Matters?</h2>
          <p className="text-text-secondary leading-relaxed text-lg italic">
            "People unknowingly share sensitive information online. This platform helps identify digital risks before attackers exploit them."
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'AI Risk Detection', desc: 'Instant identification of PII leaks across platforms.', icon: Eye },
              { title: 'Privacy Score', desc: 'Quantifiable safety metric for your digital presence.', icon: Shield },
              { title: 'Safety Recommendations', desc: 'Actionable steps to harden your privacy settings.', icon: CheckCircle2 },
              { title: 'Safe Content Generator', desc: 'Rewrite bios and posts without exposing data.', icon: Zap },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl card-shadow border border-black/5 space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-accent-green-tint flex items-center justify-center">
                  <feature.icon className="text-accent-green w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg">{feature.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto bg-accent-green rounded-[3rem] p-12 lg:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight">Ready to secure your digital life?</h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Join thousands of users who have already taken control of their online privacy. Start your free analysis today.
          </p>
          <Link 
            to="/analyzer" 
            className="inline-block bg-white text-accent-green px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-transform card-shadow"
          >
            Start Free Analysis
          </Link>
        </div>
      </section>
    </div>
  );
};
