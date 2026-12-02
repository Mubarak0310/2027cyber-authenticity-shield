import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Zap, Globe, Gauge, Database, ArrowRight, Clipboard, CheckCircle, AlertTriangle } from 'lucide-react';
import { VerificationForm } from '@/components/VerificationForm';
import { ScannerOverlay } from '@/components/ScannerOverlay';
import { AnalysisDashboard } from '@/components/AnalysisDashboard';
import { calculateTrustScore, VerificationInput, AnalysisResult } from '@/lib/mock-logic';
import { CyberCard, CyberButton } from '@/components/ui/CyberComponents';

export default function Home() {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  
  const scannerRef = useRef<HTMLDivElement>(null);

  const scrollToScanner = () => {
    scannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleVerificationSubmit = (data: VerificationInput) => {
    setIsScanning(true);
    setProgress(0);
    setResult(null);

    const scanDuration = 3500;
    const interval = 50;
    const steps = scanDuration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = (currentStep / steps) * 100;
      setProgress(currentProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        const analysisData = calculateTrustScore(data);
        setIsScanning(false);
        setResult(analysisData);
        // Scroll to results automatically after a short delay
        setTimeout(() => {
           window.scrollTo({ top: scannerRef.current?.offsetTop! + 200, behavior: 'smooth' });
        }, 100);
      }
    }, interval);
  };

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: "Neural Extraction",
      description: "Proprietary AI filters product metadata to identify semantic inconsistencies in seller claims."
    },
    {
      icon: <Globe className="w-6 h-6 text-accent" />,
      title: "Market Sentinel",
      description: "Real-time global price indexing prevents falling for 'too good to be true' price anomalies."
    },
    {
      icon: <Gauge className="w-6 h-6 text-success" />,
      title: "Trust Topology",
      description: "Historical seller behavior mapping and shop age verification for deep credibility scores."
    }
  ];

  const sampleLinks = [
    { title: "Real: iPhone 15 Pro", url: "https://www.apple.com/iphone-15-pro", type: "real" },
    { title: "Fake: Ultra-Durable 99% Off Watch", url: "https://scam-site.biz/product/ultra-99-off", type: "fake" },
    { title: "Real: Nike Air Max", url: "https://www.nike.com/t/air-max-270", type: "real" },
    { title: "Fake: 'Factory Direct' Louis Bag", url: "https://fake-luxury.cc/dist/lv-direct", type: "fake" },
    { title: "Real: Sony PS5 Console", url: "https://www.sony.com/electronics/ps5", type: "real" }
  ];

  const copyToScanner = (url: string) => {
    scrollToScanner();
    // In a real app we'd trigger the form update via state/ref
    // For now, let's just alert that it's "Selected"
    const input = document.querySelector('input[placeholder*="ecommerce.com"]') as HTMLInputElement;
    if (input) {
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
      nativeInputValueSetter?.call(input, url);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-primary/40">
      {/* BACKGROUND DECORATION */}
      <div className="fixed inset-0 grid-pan opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(168,85,247,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      <div className="fixed top-[-100px] left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-primary/20 blur-[180px] pointer-events-none -z-10 rounded-full" />
      
      {/* HEADER */}
      <header className="relative z-50 border-b border-white/5 bg-background/40 backdrop-blur-xl transition-all duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/50 blur-xl group-hover:bg-primary/80 transition-all" />
              <div className="relative bg-background border border-primary/50 p-2 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <h1 className="text-2xl font-display font-black tracking-tighter glow-text">
              CYBER<span className="text-white/60">SHIELD</span>
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[10px] font-mono tracking-[0.3em] uppercase opacity-60">
            <span className="flex items-center gap-2">
              <div className="w-1 h-1 bg-success animate-pulse rounded-full" />
              Neural Uplink: Active
            </span>
            <span className="flex items-center gap-2">
              <div className="w-1 h-1 bg-primary animate-pulse rounded-full" />
              Latency: 14ms
            </span>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <motion.div
           style={{ y: y1, opacity }}
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono mb-8 backdrop-blur-md">
            <Zap className="w-3 h-3" />
            <span>v2.0 Neural Sentinel Activated</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-display font-black mb-8 leading-[1.1] tracking-tight text-white glow-text">
            TRUST IS NO LONGER <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-[shimmer_5s_linear_infinite]">SUBJECTIVE.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-body max-w-2xl mx-auto mb-10 leading-relaxed">
            Eliminate counterfeit risk with industry-leading AI forensic analysis. We correlate global market data, seller topology, and semantic signatures to protect your digital identity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CyberButton onClick={scrollToScanner} className="w-full sm:w-auto px-10 h-14 text-sm">
              Initialize Scan Protocol <ArrowRight className="ml-2 w-4 h-4" />
            </CyberButton>
            <button className="px-10 py-3 text-xs font-mono uppercase tracking-[0.2em] hover:text-primary transition-colors">
              Read Documentation
            </button>
          </div>
        </motion.div>
      </section>

      {/* FEATURES GRID */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <CyberCard className="p-8 h-full flex flex-col items-center text-center group hover:border-primary/50 transition-all">
                 <div className="mb-6 bg-white/5 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                   {feature.icon}
                 </div>
                 <h3 className="text-lg font-display mb-4 tracking-wider">{feature.title}</h3>
                 <p className="text-sm text-muted-foreground leading-relaxed">
                   {feature.description}
                 </p>
              </CyberCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SCANNER INTERFACE SECTION */}
      <section 
        ref={scannerRef} 
        className="relative z-10 py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex flex-col items-center"
      >
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary/50" />
            <span className="text-xs font-mono uppercase tracking-widest text-primary">Verification Core</span>
            <div className="h-px w-12 bg-primary/50" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">START FORENSIC SCAN</h2>
        </motion.div>

        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="w-full"
        >
          <VerificationForm 
            onSubmit={handleVerificationSubmit} 
            disabled={isScanning} 
          />
        </motion.div>

        {/* RESULTS SECTION */}
        {result && !isScanning && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full mt-24 pb-24 border-t border-white/5 pt-24"
          >
            <div className="text-center mb-16">
              <h3 className="text-3xl font-display mb-2">NEURAL SCAN COMPLETE</h3>
              <p className="text-muted-foreground font-mono text-xs">HASH: {Math.random().toString(36).substring(7).toUpperCase()} // COMPLETED IN 3.5s</p>
            </div>
            <AnalysisDashboard result={result} />
          </motion.div>
        )}
      </section>

      {/* SAMPLE DATA SECTION */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/5">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-display mb-4">MOCK TEST REPOSITORIES</h3>
          <p className="text-sm text-muted-foreground font-body">Use these simulated product links to test the Neural Scan integrity levels.</p>
        </div>
        
        <div className="space-y-3">
          {sampleLinks.map((link, idx) => (
            <div 
              key={idx} 
              className="flex items-center justify-between p-4 glass-panel rounded-xl group hover:border-primary/40 transition-all cursor-pointer"
              onClick={() => copyToScanner(link.url)}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${link.type === 'real' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                  {link.type === 'real' ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
                </div>
                <div>
                  <h4 className="text-sm font-display tracking-widest group-hover:text-primary transition-colors">{link.title}</h4>
                  <p className="text-[10px] font-mono opacity-50 truncate max-w-[200px] sm:max-w-md">{link.url}</p>
                </div>
              </div>
              <CyberButton variant="outline" className="h-8 py-0 px-4 text-[10px] sm:flex hidden">
                <Clipboard size={12} className="mr-2" /> Select
              </CyberButton>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5 py-12 text-center text-muted-foreground font-mono text-xs tracking-widest bg-black/20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <p>CYBERSHIELD NEURAL NET © 2025 // SECURE UPLINK ESTABLISHED</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-primary cursor-pointer transition-colors">Nodes</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Manifesto</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Legal</span>
          </div>
        </div>
      </footer>

      {/* FULL SCREEN SCANNER OVERLAY */}
      <ScannerOverlay isScanning={isScanning} progress={progress} />
    </div>
  );
}

