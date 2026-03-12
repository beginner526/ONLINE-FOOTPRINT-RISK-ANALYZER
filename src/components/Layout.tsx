import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, Search, Info, BookOpen } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Shield },
    { name: 'Analyze', path: '/analyzer', icon: Search },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Safety Tips', path: '/tips', icon: BookOpen },
    { name: 'About', path: '/about', icon: Info },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full glass-morphism border-b border-black/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-accent-green p-2 rounded-xl group-hover:scale-110 transition-transform">
            <Shield className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight text-text-primary">Footprint Guard</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-accent-green flex items-center gap-1.5",
                location.pathname === item.path ? "text-accent-green" : "text-text-secondary"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          ))}
        </div>

        <Link
          to="/analyzer"
          className="bg-accent-green text-white px-5 py-2.5 rounded-2xl text-sm font-semibold hover:bg-opacity-90 transition-all card-shadow"
        >
          Analyze Now
        </Link>
      </div>
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-nude-secondary border-t border-black/5 py-12 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="text-accent-green w-6 h-6" />
          <span className="font-bold text-lg tracking-tight">Footprint Guard</span>
        </div>
        <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
          Empowering users to navigate the digital world safely with AI-driven privacy analysis and protection.
        </p>
      </div>
      
      <div>
        <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-text-secondary">Quick Links</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/" className="text-text-primary hover:text-accent-green transition-colors">Home</Link></li>
          <li><Link to="/analyzer" className="text-text-primary hover:text-accent-green transition-colors">Analyze Profile</Link></li>
          <li><Link to="/tips" className="text-text-primary hover:text-accent-green transition-colors">Safety Tips</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-text-secondary">Contact</h4>
        <p className="text-sm text-text-secondary">support@footprintguard.ai</p>
        <p className="text-sm text-text-secondary mt-2">Built for Webathon 2026</p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-black/5 text-center text-xs text-text-secondary">
      © 2026 Footprint Guard. All rights reserved.
    </div>
  </footer>
);
