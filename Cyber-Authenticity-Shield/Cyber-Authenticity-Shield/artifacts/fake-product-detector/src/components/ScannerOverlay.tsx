import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan } from 'lucide-react';

interface ScannerOverlayProps {
  isScanning: boolean;
  progress: number;
}

export function ScannerOverlay({ isScanning, progress }: ScannerOverlayProps) {
  return (
    <AnimatePresence>
      {isScanning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm overflow-hidden"
        >
          {/* Hex Grid Background */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
                linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
              animation: 'grid-pan 20s linear infinite'
            }}
          />

          {/* Scanning Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-primary shadow-[0_0_20px_hsl(var(--primary))] animate-scan z-10" />

          {/* Center Element */}
          <div className="relative z-20 flex flex-col items-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="relative w-32 h-32 flex items-center justify-center rounded-full border border-primary/30"
            >
              <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin" style={{ animationDuration: '2s' }} />
              <div className="absolute inset-2 rounded-full border-b-2 border-accent animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
              <Scan className="w-12 h-12 text-primary" />
            </motion.div>

            <h2 className="mt-8 text-2xl font-display text-primary glow-text tracking-[0.2em]">
              ANALYZING PRODUCT
            </h2>
            
            <div className="mt-6 w-64 h-2 bg-secondary rounded-full overflow-hidden border border-border">
              <motion.div 
                className="h-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            
            <div className="mt-2 text-sm font-mono text-muted-foreground flex justify-between w-64">
              <span>SYS.SCAN</span>
              <span>{Math.round(progress)}%</span>
            </div>
            
            {/* Terminal mock text */}
            <div className="mt-12 h-24 w-80 text-xs font-mono text-primary/50 overflow-hidden relative">
               <motion.div 
                 initial={{ y: 0 }}
                 animate={{ y: -100 }}
                 transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                 className="flex flex-col gap-1"
               >
                 <p>&gt; Initializing neural network...</p>
                 <p>&gt; Fetching market baseline vectors...</p>
                 <p>&gt; Parsing textual topography...</p>
                 <p>&gt; Cross-referencing seller footprint...</p>
                 <p>&gt; Calculating anomaly variance...</p>
                 <p>&gt; Sentiment extraction active...</p>
                 <p>&gt; Compiling authenticity matrix...</p>
               </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
