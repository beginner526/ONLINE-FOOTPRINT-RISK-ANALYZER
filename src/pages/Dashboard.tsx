import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Shield, LayoutDashboard, AlertTriangle, CheckCircle2, TrendingUp, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { RiskAnalysis } from '../services/geminiService';

export const Dashboard = () => {
  const [results, setResults] = useState<RiskAnalysis | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [historyRes, statsRes] = await Promise.all([
          fetch('/api/analysis'),
          fetch('/api/analysis/stats')
        ]);
        
        if (historyRes.ok) {
          const historyData = await historyRes.json();
          setHistory(historyData);
          if (historyData.length > 0) {
            setResults(historyData[0]); // Show latest as primary results
          }
        }
        
        if (statsRes.ok) {
          setStats(await statsRes.json());
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-32 px-6 text-center">
        <Loader2 className="w-10 h-10 animate-spin mx-auto text-accent-green" />
        <p className="mt-4 text-text-secondary">Loading your dashboard...</p>
      </div>
    );
  }

  if (!results && history.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-32 px-6 text-center space-y-6">
        <div className="w-20 h-20 bg-nude-secondary rounded-full flex items-center justify-center mx-auto">
          <LayoutDashboard className="w-10 h-10 text-text-secondary" />
        </div>
        <h1 className="text-3xl font-bold">No Analysis Data Found</h1>
        <p className="text-text-secondary">Please run an analysis first to view your dashboard.</p>
        <Link to="/analyzer" className="inline-block bg-accent-green text-white px-8 py-4 rounded-2xl font-bold card-shadow">
          Start Analysis
        </Link>
      </div>
    );
  }

  const pieData = [
    { name: 'Personal Info', value: 40, color: '#EB5757' },
    { name: 'Contact Info', value: 30, color: '#F2C94C' },
    { name: 'Location Risk', value: 20, color: '#4CAF7D' },
    { name: 'Other', value: 10, color: '#A8D5BA' },
  ];

  const barData = results?.risks.map(r => ({
    name: r.category,
    severity: r.severity === 'high' ? 90 : r.severity === 'medium' ? 60 : 30
  })) || [];

  return (
    <div className="max-w-7xl mx-auto py-20 px-6 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
            <LayoutDashboard className="text-accent-green" />
            Digital Safety Dashboard
          </h1>
          <p className="text-text-secondary">Visual breakdown of your privacy risks and exposure levels.</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl card-shadow border border-black/5 flex items-center gap-3">
          <TrendingUp className="text-accent-green w-5 h-5" />
          <span className="text-sm font-bold">Latest Score: <span className={results && results.score < 50 ? 'text-risk-high' : 'text-risk-safe'}>{results?.score}/100</span></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats Grid */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-3xl card-shadow border border-black/5 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Global Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Total Analyses</span>
                <span className="bg-nude-bg px-3 py-1 rounded-lg font-bold">{stats?.total || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Avg. Safety Score</span>
                <span className="bg-nude-bg px-3 py-1 rounded-lg font-bold">{Math.round(stats?.avgScore || 0)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">High Risk Profiles</span>
                <span className="bg-red-50 text-risk-high px-3 py-1 rounded-lg font-bold">
                  {stats?.highRiskCount || 0}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-accent-green p-8 rounded-3xl card-shadow text-white space-y-4">
            <Shield className="w-10 h-10 opacity-50" />
            <h3 className="text-xl font-bold">Protection Status</h3>
            <p className="text-sm text-white/80 leading-relaxed">
              {results && results.score < 50 
                ? "Your profile is currently vulnerable. Follow the suggestions to improve your safety score."
                : "Your profile looks relatively safe, but always stay vigilant about what you share."}
            </p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl card-shadow border border-black/5 space-y-6">
            <h3 className="font-bold text-lg">Risk Categories</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl card-shadow border border-black/5 space-y-6">
            <h3 className="font-bold text-lg">Latest Severity Breakdown</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                  <Bar dataKey="severity" radius={[10, 10, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.severity > 70 ? '#EB5757' : entry.severity > 40 ? '#F2C94C' : '#4CAF7D'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-[2.5rem] card-shadow border border-black/5 overflow-hidden">
        <div className="p-8 border-b border-black/5 flex justify-between items-center">
          <h3 className="font-bold text-xl">Analysis History</h3>
          <span className="text-xs text-text-secondary font-bold uppercase tracking-widest">{history.length} Total</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-nude-bg">
              <tr>
                <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-text-secondary">Date</th>
                <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-text-secondary">Platform</th>
                <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-text-secondary">Score</th>
                <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-text-secondary">Risks</th>
                <th className="px-8 py-4 text-xs font-bold uppercase tracking-widest text-text-secondary">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {history.map((item, idx) => (
                <tr key={idx} className="hover:bg-nude-bg/50 transition-colors">
                  <td className="px-8 py-6 text-sm text-text-secondary">{new Date(item.created_at).toLocaleDateString()}</td>
                  <td className="px-8 py-6 font-bold text-sm">{item.platform}</td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "font-bold",
                      item.score < 40 ? 'text-risk-high' : item.score < 70 ? 'text-risk-medium' : 'text-risk-safe'
                    )}>
                      {item.score}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex gap-1">
                      {item.risks.slice(0, 3).map((_: any, i: number) => (
                        <div key={i} className="w-2 h-2 rounded-full bg-accent-green" />
                      ))}
                      {item.risks.length > 3 && <span className="text-[10px] text-text-secondary">+{item.risks.length - 3}</span>}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <button 
                      onClick={() => {
                        sessionStorage.setItem('analysisResults', JSON.stringify(item));
                        sessionStorage.setItem('originalContent', item.content);
                        navigate('/results');
                      }}
                      className="text-xs font-bold text-accent-green hover:underline"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
