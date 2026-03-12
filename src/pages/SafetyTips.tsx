import React from 'react';
import { BookOpen, ShieldCheck, Lock, EyeOff, Smartphone, Globe, UserCheck, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const SafetyTips = () => {
  const tips = [
    {
      title: 'Oversharing Personal Info',
      desc: 'Avoid posting full names, birth dates, or home addresses. This data is gold for identity thieves.',
      icon: Lock,
      category: 'Privacy'
    },
    {
      title: 'Real-time Location Sharing',
      desc: 'Wait until you leave a location before posting photos. Real-time check-ins can lead to physical tracking.',
      icon: Globe,
      category: 'Safety'
    },
    {
      title: 'Contact Details in Bios',
      desc: 'Never put your phone number or personal email in your social media bio. Use platform-specific contact buttons.',
      icon: Smartphone,
      category: 'Security'
    },
    {
      title: 'Enable Two-Factor (2FA)',
      desc: 'Use an authenticator app instead of SMS for 2FA to prevent SIM swapping attacks.',
      icon: ShieldCheck,
      category: 'Security'
    },
    {
      title: 'Audit App Permissions',
      desc: 'Regularly check which apps have access to your social profiles and revoke access to unused ones.',
      icon: UserCheck,
      category: 'Privacy'
    },
    {
      title: 'Private Profile Settings',
      desc: 'Keep your profiles private and only accept requests from people you know in real life.',
      icon: EyeOff,
      category: 'Privacy'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-20 px-6 space-y-16">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight">Digital Safety Tips</h1>
        <p className="text-text-secondary">Essential practices to keep your online presence secure and private.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tips.map((tip, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl card-shadow border border-black/5 space-y-6"
          >
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-2xl bg-accent-green-tint flex items-center justify-center">
                <tip.icon className="text-accent-green w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest bg-nude-bg px-2 py-1 rounded-md text-text-secondary">
                {tip.category}
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-lg">{tip.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{tip.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-nude-secondary p-10 rounded-[3rem] flex flex-col lg:flex-row items-center gap-10">
        <div className="lg:w-1/2 space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Common Online Risks</h2>
          <div className="space-y-4">
            {[
              'Phishing attacks via exposed contact info',
              'Physical stalking through location tags',
              'Identity theft using personal details',
              'Social engineering based on shared interests'
            ].map((risk, i) => (
              <div key={i} className="flex items-center gap-3">
                <AlertCircle className="text-risk-high w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">{risk}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 bg-white p-8 rounded-[2rem] card-shadow border border-black/5">
          <h3 className="font-bold mb-4">Quick Checklist</h3>
          <ul className="space-y-3">
            {[
              'Is my profile private?',
              'Did I remove my phone number from my bio?',
              'Is 2FA enabled on this account?',
              'Am I sharing my real-time location?'
            ].map((q, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 rounded-full border-2 border-accent-green-light flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-accent-green" />
                </div>
                {q}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
