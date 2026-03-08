/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  Mail, 
  Users, 
  FileText, 
  Calendar, 
  Clock,
  ChevronRight, 
  Sparkles, 
  Send,
  Loader2,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  LayoutDashboard,
  Lightbulb,
  TrendingUp,
  ShieldCheck,
  MousePointer2,
  Copy,
  Save
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Strategy {
  id: string;
  title: string;
  icon: React.ReactNode;
  timeSaved: string;
  description: string;
  details: string[];
  color: string;
}

const STRATEGIES: Strategy[] = [
  {
    id: 'email',
    title: 'Email & Slack Copilot',
    icon: <Mail className="w-6 h-6" />,
    timeSaved: '45m',
    color: 'bg-blue-500',
    description: 'Automate routine drafting and summarize threads.',
    details: [
      'Auto-draft responses for common inquiries',
      'Summarize long Slack/Teams threads',
      'Smart categorization of urgent vs routine'
    ]
  },
  {
    id: 'meetings',
    title: 'Meeting Intelligence',
    icon: <Users className="w-6 h-6" />,
    timeSaved: '30m',
    color: 'bg-purple-500',
    description: 'Auto-transcription and action item extraction.',
    details: [
      'Instant meeting summaries',
      'Automated action item tracking',
      'Searchable transcript database'
    ]
  },
  {
    id: 'docs',
    title: 'Document Automation',
    icon: <FileText className="w-6 h-6" />,
    timeSaved: '20m',
    color: 'bg-emerald-500',
    description: 'Extract data from invoices and reports automatically.',
    details: [
      'OCR for invoice processing',
      'Automated data entry to ERP/CRM',
      'Report generation from raw data'
    ]
  },
  {
    id: 'calendar',
    title: 'Smart Scheduling',
    icon: <Calendar className="w-6 h-6" />,
    timeSaved: '15m',
    color: 'bg-orange-500',
    description: 'Optimize focus time and prioritize deep work.',
    details: [
      'Auto-block deep work sessions',
      'Suggest optimal meeting times',
      'Automated conflict resolution'
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'strategies' | 'optimizer'>('strategies');
  const [taskInput, setTaskInput] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleOptimize = async () => {
    if (!taskInput.trim()) return;
    
    setIsOptimizing(true);
    setOptimizationResult(null);
    setActiveTab('optimizer');

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a world-class productivity consultant. 
        The user has a mundane office task: "${taskInput}".
        
        Provide a 3-part optimization strategy:
        1. **The Automation Plan**: How to use existing tools (Zapier, Excel, AI, etc.) to automate this.
        2. **The AI Draft**: If applicable, provide a template or draft they can use immediately.
        3. **Time Saved Estimate**: Estimate how many minutes this saves per day/week.
        
        Keep it professional, concise, and technical. Use Markdown formatting.`,
      });

      setOptimizationResult(response.text || "Failed to generate optimization strategy.");
    } catch (error) {
      console.error("Optimization error:", error);
      setOptimizationResult("An error occurred while generating the strategy. Please try again.");
    } finally {
      setIsOptimizing(false);
    }
  };

  useEffect(() => {
    if (optimizationResult && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [optimizationResult]);

  return (
    <div className="min-h-screen font-sans">
      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-4 z-50 mx-auto max-w-4xl px-4">
        <div className="glass rounded-2xl px-6 py-3 flex items-center justify-between border border-slate-200/50">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg shadow-lg shadow-primary/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">Copilot</span>
          </div>
          
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('strategies')}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'strategies' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-900"
              )}
            >
              Strategies
            </button>
            <button 
              onClick={() => setActiveTab('optimizer')}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'optimizer' ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-900"
              )}
            >
              Optimizer
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-400">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            Live
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'strategies' ? (
            <motion.div 
              key="strategies"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-16"
            >
              <div className="max-w-4xl mx-auto">
                <div className="glass p-8 sm:p-12 rounded-[3rem] border-primary/10 bg-primary/[0.02] relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                    <Clock className="w-32 h-32" />
                  </div>
                  <div className="relative z-10 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest">
                      <Lightbulb className="w-3 h-3" /> The "Hidden Workday"
                    </div>
                    <p className="text-2xl sm:text-3xl font-display font-medium text-slate-900 leading-tight">
                      "It’s 4:30 PM on a Friday. You have a mountain of feedback to summarize and a dozen routine emails to draft before you can even <span className="italic">start</span> the creative work you were hired for."
                    </p>
                    <p className="text-lg text-slate-500 leading-relaxed">
                      Most professionals spend up to 60% of their time on "work about work"—the administrative overhead that fragments our focus and drains our energy. We built this copilot to help you bridge that gap.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center space-y-4 max-w-3xl mx-auto">
                <h2 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight text-slate-900">
                  Reclaim your <span className="text-primary">workday.</span>
                </h2>
                <div className="text-xl text-slate-500 leading-relaxed space-y-4">
                  <p>Stop losing hours to "work about work".</p>
                  <p>We provide the blueprint to automate repetitive administrative tasks, summarize complex information streams, and reclaim your mental energy for the high-impact creative and analytical work that truly defines your career.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                {STRATEGIES.map((strategy) => (
                  <div key={strategy.id} className="glass p-8 sm:p-10 rounded-[2.5rem] card-hover group flex flex-col h-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
                      <div className={cn("w-16 h-16 rounded-3xl flex items-center justify-center text-white shadow-xl shrink-0", strategy.color)}>
                        {strategy.icon}
                      </div>
                      <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-900 rounded-2xl border border-slate-200/50 shadow-sm self-start sm:self-center">
                        <Clock className="w-5 h-5 text-primary" />
                        <span className="text-base font-bold tracking-tight">
                          Save {strategy.timeSaved} / day
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-4 mb-8">
                      <h3 className="font-display font-bold text-3xl leading-tight text-slate-900">{strategy.title}</h3>
                      <p className="text-base sm:text-lg text-slate-500 leading-relaxed">{strategy.description}</p>
                    </div>

                    <div className="mt-auto pt-8 border-t border-slate-100">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Key Automations</h4>
                      <ul className="grid grid-cols-1 gap-4">
                        {strategy.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-4 text-sm text-slate-600 font-medium group/item">
                            <div className="mt-0.5 bg-emerald-100 p-1 rounded-full group-hover/item:bg-emerald-500 group-hover/item:text-white transition-colors">
                              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 group-hover/item:text-inherit" />
                            </div>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* New Deep Work Section */}
              <div className="py-16 space-y-16">
                <div className="space-y-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest">
                    <Sparkles className="w-3 h-3" /> The Philosophy
                  </div>
                  <h3 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-slate-900 leading-tight max-w-3xl">
                    Reclaim your focus for what <span className="text-primary italic">actually</span> matters.
                  </h3>
                  <p className="text-xl text-slate-600 leading-relaxed max-w-4xl">
                    In an age of constant connectivity, the ability to perform "Deep Work" has become a superpower. By automating the shallow, administrative tasks that fragment your day, you unlock the mental bandwidth required for high-level problem solving and creative breakthroughs.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <h4 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        The Cost of Context Switching
                      </h4>
                      <p className="text-slate-600 leading-relaxed">
                        Every time you stop a deep task to check an email or respond to a Slack message, you pay a "switching cost." Research indicates it takes an average of <span className="font-bold text-slate-900">23 minutes and 15 seconds</span> to return to your original level of focus after an interruption.
                      </p>
                      <a 
                        href="https://ics.uci.edu/~gmark/Home_page/Research_files/CHI%2008%20Mark.pdf" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline uppercase tracking-wider"
                      >
                        Source: UC Irvine Study <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                        The Productivity Paradox
                      </h4>
                      <p className="text-slate-600 leading-relaxed">
                        While we feel busy multitasking, we are actually losing efficiency. Attempting to manage multiple streams of work simultaneously can reduce overall productivity by up to <span className="font-bold text-slate-900">40%</span>, effectively shrinking your workday.
                      </p>
                      <a 
                        href="https://www.apa.org/topics/research/multitasking" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline uppercase tracking-wider"
                      >
                        Source: American Psychological Association <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="glass p-10 rounded-[3rem] bg-slate-50/50 flex flex-col justify-center space-y-8 border-slate-200">
                    <div className="space-y-4">
                      <h4 className="text-xl font-bold text-slate-900">The Deep Work Equation</h4>
                      <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                        <div className="text-3xl font-display font-bold text-primary mb-2">High-Quality Work Produced =</div>
                        <div className="text-2xl font-display text-slate-400 italic">(Time Spent) x (Intensity of Focus)</div>
                      </div>
                    </div>
                    <p className="text-slate-500 italic leading-relaxed">
                      "To produce at your peak level you need to work for extended periods with full concentration on a single task free from distraction. It is the type of work that optimizes your performance."
                    </p>
                    <div className="flex items-center gap-4 pt-4">
                      <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden shrink-0">
                        <img src="https://picsum.photos/seed/author/100/100" alt="Author" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">Cal Newport</div>
                        <div className="text-xs text-slate-400 uppercase tracking-widest">Author of Deep Work</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden bg-slate-900 rounded-[2.5rem] p-8 sm:p-16 text-white">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent pointer-events-none" />
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                  <div className="space-y-6 max-w-xl text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-bold tracking-wider uppercase text-white mx-auto lg:mx-0">
                      <TrendingUp className="w-3 h-3" /> Efficiency Boost
                    </div>
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight">
                      Ready to build your custom automation?
                    </h3>
                    <p className="text-base sm:text-lg text-slate-400">
                      Tell us about a specific task that drains your energy, and we'll generate a tailored optimization strategy in seconds.
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('optimizer')}
                    className="w-full sm:w-auto group bg-primary hover:bg-primary-hover text-white px-8 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-primary/25 active:scale-95"
                  >
                    Launch Optimizer <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="optimizer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto space-y-12"
            >
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest">
                  <Sparkles className="w-4 h-4" /> AI Task Optimizer
                </div>
                <h2 className="text-5xl font-display font-extrabold tracking-tight">What's draining your <span className="text-primary">time?</span></h2>
                <p className="text-slate-500 max-w-xl mx-auto text-lg">
                  Describe a repetitive task and let Gemini architect a solution.
                </p>
              </div>

              <div className="glass p-6 sm:p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200">
                <div className="relative">
                  <textarea 
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                    placeholder="e.g., 'I spend 2 hours every Friday summarizing client feedback into a spreadsheet...'"
                    className="w-full h-64 sm:h-48 bg-slate-50/50 border-2 border-slate-100 rounded-3xl p-6 sm:p-8 text-base sm:text-lg focus:outline-none focus:border-primary/30 focus:ring-4 focus:ring-primary/5 transition-all resize-none placeholder:text-slate-300"
                  />
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-4">
                    <span className="hidden sm:block text-xs font-medium text-slate-400 italic">
                      Press <kbd className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 not-italic">Enter</kbd> to optimize
                    </span>
                    <button 
                      onClick={handleOptimize}
                      disabled={isOptimizing || !taskInput.trim()}
                      className="w-full sm:w-auto bg-primary hover:bg-primary-hover disabled:bg-slate-300 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-primary/20 active:scale-95"
                    >
                      {isOptimizing ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                        </>
                      ) : (
                        <>
                          Optimize <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {optimizationResult && (
                <motion.div 
                  ref={resultRef}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass p-10 rounded-[2.5rem] space-y-10 border-2 border-primary/10"
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="bg-emerald-500 text-white p-3 rounded-2xl shadow-lg shadow-emerald-200">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-2xl text-slate-900">Strategy Ready</h3>
                        <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">Optimization ID: {Math.random().toString(36).substring(7).toUpperCase()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors">
                        <Copy className="w-5 h-5" />
                      </button>
                      <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors">
                        <Save className="w-4 h-4" /> Save Strategy
                      </button>
                    </div>
                  </div>

                  <div className="prose prose-slate max-w-none 
                    prose-headings:font-display prose-headings:font-bold prose-headings:text-slate-900
                    prose-p:text-slate-600 prose-p:leading-relaxed
                    prose-strong:text-primary prose-strong:font-bold
                    prose-code:bg-slate-100 prose-code:text-primary prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
                    prose-ul:list-disc prose-li:text-slate-600">
                    <ReactMarkdown>{optimizationResult}</ReactMarkdown>
                  </div>

                  <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 flex items-center gap-4">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Lightbulb className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-sm text-primary font-medium">
                      Pro Tip: You can integrate this strategy directly with your existing tools using our API.
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-slate-100 py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-primary" />
              <span className="font-display font-bold text-2xl tracking-tight">Copilot</span>
            </div>
            <p className="text-slate-500 max-w-md leading-relaxed">
              The ultimate productivity companion for modern professionals. We use advanced AI to identify and eliminate the friction in your workday.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary/10 transition-all cursor-pointer">
                <MousePointer2 className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary/10 transition-all cursor-pointer">
                <LayoutDashboard className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Platform</h4>
            <ul className="space-y-4 text-sm font-medium text-slate-600">
              <li><button onClick={() => setActiveTab('strategies')} className="hover:text-primary transition-colors">Strategies</button></li>
              <li><button onClick={() => setActiveTab('optimizer')} className="hover:text-primary transition-colors">Task Optimizer</button></li>
              <li><a href="#" className="hover:text-primary transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">API Docs</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Support</h4>
            <ul className="space-y-4 text-sm font-medium text-slate-600">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 pt-12 mt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
          <span>© 2026 Productivity Copilot. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              System Operational
            </span>
            <span>v2.4.0-stable</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
