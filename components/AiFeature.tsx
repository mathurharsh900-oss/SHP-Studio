import React, { useState } from 'react';
import { Sparkles, Loader2, Copy } from 'lucide-react';
import { generateMarketingHook } from '../services/geminiService';
import { MarketingHookResponse } from '../types';

const AiFeature: React.FC = () => {
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState('');
  const [tone, setTone] = useState('professional');
  const [result, setResult] = useState<MarketingHookResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !industry) {
        setError('Please fill in all fields');
        return;
    }
    setError('');
    setLoading(true);
    setResult(null);

    try {
      const data = await generateMarketingHook(businessName, industry, tone);
      if (data) {
        setResult(data);
      } else {
        setError("Failed to generate content. Please check your API key.");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-demo" className="py-24 bg-gradient-to-b from-dark to-slate-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Pitch */}
          <div>
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Experience Our Tech</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Experience the Power of <br />
              <span className="text-secondary">AI-Driven Strategy</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              At SHP Studio, we don't just guess. We use advanced AI models (like Gemini 2.5) to analyze markets and generate high-converting copy instantly. 
              <br /><br />
              Try our <strong>Instant Hook Generator</strong> to see how we can speed up your workflow.
            </p>
            
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span>Instant Turnaround</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span>Data-Backed Copywriting</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span>Optimized for Engagement</span>
              </li>
            </ul>
          </div>

          {/* Right Side: Tool */}
          <div className="bg-card border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              Instant Hook Generator
            </h3>

            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Business Name</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="e.g. SHP Studio"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Industry</label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Digital Marketing"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Tone</label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                >
                  <option value="professional">Professional</option>
                  <option value="playful">Playful & Witty</option>
                  <option value="urgent">Urgent & Salesy</option>
                  <option value="luxury">Luxury & Elegant</option>
                </select>
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Generate Magic'}
              </button>
            </form>

            {/* Result Display */}
            {result && (
              <div className="mt-8 bg-white/5 rounded-xl p-4 border border-white/10 animate-fade-in">
                <div className="mb-4">
                  <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Headline</span>
                  <p className="text-lg font-bold text-white mt-1">{result.headline}</p>
                </div>
                <div className="mb-4">
                  <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Subheadline</span>
                  <p className="text-sm text-gray-300 mt-1">{result.subheadline}</p>
                </div>
                <div>
                  <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Suggested CTAs</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {result.ctas.map((cta, idx) => (
                      <span key={idx} className="bg-primary/20 text-primary text-xs px-2 py-1 rounded border border-primary/30">
                        {cta}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AiFeature;