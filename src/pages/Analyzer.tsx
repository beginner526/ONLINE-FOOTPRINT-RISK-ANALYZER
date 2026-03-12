import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Upload, AlertCircle, Loader2, FileImage, X } from 'lucide-react';
import { motion } from 'motion/react';
import { analyzeFootprint, analyzeImage } from '../services/geminiService';

export const Analyzer = () => {
  const [platform, setPlatform] = useState('Instagram');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !selectedFile) return;

    setLoading(true);
    try {
      let results;
      if (selectedFile && previewUrl) {
        const base64Data = previewUrl.split(',')[1];
        results = await analyzeImage(platform, base64Data, selectedFile.type);
      } else {
        results = await analyzeFootprint(platform, content);
      }
      
      // Save to backend
      await fetch('/api/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform,
          content: content || `Image Upload: ${selectedFile?.name}`,
          score: results.score,
          risks: results.risks,
          suggestions: results.suggestions
        })
      });

      // Store results in session storage for the results page
      sessionStorage.setItem('analysisResults', JSON.stringify(results));
      sessionStorage.setItem('originalContent', content || `Analysis of uploaded image: ${selectedFile?.name}`);
      navigate('/results');
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const dummyExample = `Name: Rahul Sharma
College: ABC Engineering College
Phone: 9876543210
Email: rahul123@gmail.com
Currently traveling in Goa!`;

  return (
    <div className="max-w-4xl mx-auto py-20 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Analyze Your Digital Footprint</h1>
          <p className="text-text-secondary">Enter your profile details or upload a screenshot to detect privacy risks.</p>
        </div>

        <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] card-shadow border border-black/5">
          <form onSubmit={handleAnalyze} className="space-y-8">
            <div className="space-y-3">
              <label className="text-sm font-bold uppercase tracking-wider text-text-secondary">Select Platform</label>
              <select 
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-nude-bg border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent-green transition-all"
              >
                <option>Instagram</option>
                <option>LinkedIn</option>
                <option>Twitter</option>
                <option>Facebook</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <label className="text-sm font-bold uppercase tracking-wider text-text-secondary">Profile Content / Bio / Post</label>
                <button 
                  type="button"
                  onClick={() => setContent(dummyExample)}
                  className="text-xs text-accent-green font-bold hover:underline"
                >
                  Use Example
                </button>
              </div>
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste your bio or recent posts here..."
                className="w-full bg-nude-bg border-none rounded-2xl px-6 py-4 h-48 focus:ring-2 focus:ring-accent-green transition-all resize-none"
                disabled={!!selectedFile}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div 
                onClick={() => !loading && fileInputRef.current?.click()}
                className={cn(
                  "p-6 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all cursor-pointer relative overflow-hidden",
                  selectedFile ? "border-accent-green bg-accent-green-tint" : "border-accent-green-light hover:bg-accent-green-tint text-text-secondary"
                )}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />
                
                {previewUrl ? (
                  <div className="w-full h-full flex flex-col items-center gap-2">
                    <img src={previewUrl} alt="Preview" className="h-20 w-auto rounded-lg object-cover card-shadow" />
                    <span className="text-xs font-bold text-accent-green truncate max-w-[150px]">{selectedFile?.name}</span>
                    <button 
                      type="button"
                      onClick={(e) => { e.stopPropagation(); removeFile(); }}
                      className="absolute top-2 right-2 p-1 bg-white rounded-full text-risk-high shadow-sm hover:scale-110 transition-transform"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-accent-green" />
                    <span className="text-sm font-medium">Upload Profile Screenshot</span>
                    <span className="text-xs opacity-60">(Optional)</span>
                  </>
                )}
              </div>
              
              <div className="p-6 rounded-2xl bg-nude-bg flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-accent-green shrink-0" />
                <p className="text-xs text-text-secondary leading-relaxed">
                  {selectedFile 
                    ? "Image uploaded. AI will scan the screenshot for sensitive text and patterns."
                    : "We don't store your personal data. The analysis is performed in real-time and results are discarded after your session ends."}
                </p>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading || (!content.trim() && !selectedFile)}
              className="w-full bg-accent-green text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100 card-shadow"
            >
              {loading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Analyzing Footprint...
                </>
              ) : (
                <>
                  <Search className="w-6 h-6" />
                  Analyze Digital Footprint
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
