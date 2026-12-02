import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CyberCard } from './ui/CyberComponents';
import { AnalysisResult } from '@/lib/mock-logic';
import { cn } from '@/lib/utils';
import { 
  ShieldAlert, ShieldCheck, Shield, Activity, 
  FileSearch, DollarSign, Users, AlertTriangle, 
  CheckCircle, XCircle, TrendingDown, Star, Clock, Flag 
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ZAxis } from 'recharts';

interface Props {
  result: AnalysisResult;
}

export function AnalysisDashboard({ result }: Props) {
  const [displayScore, setDisplayScore] = useState(0);

  // Animate score counter
  useEffect(() => {
    let start = 0;
    const end = result.score;
    if (start === end) return;
    
    const duration = 2000;
    const incrementTime = (duration / end);
    
    const timer = setInterval(() => {
      start += 1;
      setDisplayScore(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);
    
    return () => clearInterval(timer);
  }, [result.score]);

  // Determine colors based on score
  const isDanger = result.score < 40;
  const isWarning = result.score >= 40 && result.score < 70;
  const isSafe = result.score >= 70;
  
  const statusColor = isDanger ? 'var(--destructive)' : isWarning ? 'var(--warning)' : 'var(--success)';
  const statusTextClass = isDanger ? 'text-destructive glow-text-destructive' : isWarning ? 'text-warning' : 'text-success glow-text-success';
  const ShieldIcon = isDanger ? ShieldAlert : isWarning ? Shield : ShieldCheck;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full max-w-6xl mx-auto space-y-6 pb-20"
    >
      {/* RESULT SHIELD HERO */}
      <motion.div variants={itemVariants} className="flex flex-col items-center justify-center py-10 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--background))] via-transparent to-[hsl(var(--background))] z-0" />
        
        {isDanger && (
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-md h-64 bg-destructive/10 blur-[100px] rounded-full pointer-events-none" />
        )}
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.5, duration: 1 }}
            className="relative"
          >
            {isDanger && <div className="absolute inset-0 rounded-full animate-pulse-glow" />}
            <ShieldIcon 
              className={`w-32 h-32 md:w-48 md:h-48 drop-shadow-[0_0_25px_hsl(${statusColor})]`} 
              style={{ color: `hsl(${statusColor})`, strokeWidth: 1 }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
               <span className={`text-4xl md:text-6xl font-display font-bold ${statusTextClass}`}>
                 {displayScore}<span className="text-2xl md:text-3xl opacity-50">%</span>
               </span>
            </div>
          </motion.div>

          <h2 className="mt-8 text-2xl md:text-4xl font-display font-bold tracking-widest text-foreground">
            {isDanger ? 'HIGH COUNTERFEIT RISK' : isWarning ? 'PROCEED WITH CAUTION' : 'AUTHENTICITY VERIFIED'}
          </h2>
          
          {isDanger && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="mt-4 px-6 py-2 bg-destructive/20 border border-destructive/50 rounded-full flex items-center gap-2"
            >
              <AlertTriangle className="text-destructive w-5 h-5" />
              <span className="text-destructive font-bold tracking-wide">DO NOT PURCHASE</span>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* ANALYSIS CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* TEXTUAL ANALYSIS */}
        <motion.div variants={itemVariants} className="col-span-1">
          <CyberCard className="h-full flex flex-col">
            <div className="p-4 border-b border-border bg-black/20 flex items-center gap-3">
              <FileSearch className="text-primary w-5 h-5" />
              <h3 className="font-display font-semibold text-lg">TEXTUAL NLP</h3>
            </div>
            <div className="p-5 flex-1 flex flex-col gap-4">
              <div className="space-y-3">
                {result.textualFlags.map((flag, i) => {
                  const isPositive = flag.includes("sound") || flag.includes("No major");
                  return (
                    <div key={i} className="flex items-start gap-2 bg-black/20 p-3 rounded-md border border-white/5">
                      {isPositive ? (
                        <CheckCircle className="text-success w-4 h-4 mt-0.5 shrink-0" />
                      ) : (
                        <XCircle className="text-warning w-4 h-4 mt-0.5 shrink-0" />
                      )}
                      <p className="text-sm text-muted-foreground">{flag}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </CyberCard>
        </motion.div>

        {/* PRICE SENTINEL */}
        <motion.div variants={itemVariants} className="col-span-1">
          <CyberCard className="h-full flex flex-col">
            <div className="p-4 border-b border-border bg-black/20 flex items-center gap-3">
              <DollarSign className="text-primary w-5 h-5" />
              <h3 className="font-display font-semibold text-lg">PRICE SENTINEL</h3>
            </div>
            <div className="p-5 flex-1 flex flex-col items-center justify-center gap-6">
              
              <div className="text-center space-y-1">
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Market Avg</p>
                <p className="text-2xl font-mono">${result.marketAvg.toFixed(2)}</p>
              </div>

              {/* Gauge Visualization */}
              <div className="w-full max-w-[200px] h-4 bg-secondary rounded-full overflow-hidden relative">
                 {/* Color zones */}
                 <div className="absolute inset-y-0 left-0 w-[40%] bg-destructive/50" />
                 <div className="absolute inset-y-0 left-[40%] w-[30%] bg-warning/50" />
                 <div className="absolute inset-y-0 left-[70%] right-0 bg-success/50" />
                 
                 {/* Indicator dot */}
                 <motion.div 
                   initial={{ left: '100%' }}
                   animate={{ left: `${Math.min(100, result.priceRatio * 100)}%` }}
                   transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                   className="absolute top-1/2 -translate-y-1/2 -ml-2 w-4 h-6 bg-white shadow-[0_0_10px_white] rounded-sm"
                 />
              </div>

              <div className="flex flex-col items-center">
                 <span className={cn(
                   "font-display font-bold uppercase tracking-wider text-center",
                   result.priceStatus === 'Anomaly - Counterfeit Risk' ? "text-destructive" :
                   result.priceStatus === 'Slightly Low' ? "text-warning" : "text-success"
                 )}>
                   {result.priceStatus}
                 </span>
                 {result.priceRatio < 0.5 && (
                   <span className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                     <TrendingDown size={12} /> Price is suspiciously low
                   </span>
                 )}
              </div>

            </div>
          </CyberCard>
        </motion.div>

        {/* SENTIMENT RADAR */}
        <motion.div variants={itemVariants} className="col-span-1">
          <CyberCard className="h-full flex flex-col">
            <div className="p-4 border-b border-border bg-black/20 flex items-center gap-3">
              <Users className="text-primary w-5 h-5" />
              <h3 className="font-display font-semibold text-lg">SENTIMENT RADAR</h3>
            </div>
            <div className="p-5 flex-1 relative h-[200px]">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={[
                       { name: 'Positive/Organic', value: result.sentiment.positive, color: 'hsl(var(--success))' },
                       { name: 'Suspicious/Bot', value: result.sentiment.suspicious, color: 'hsl(var(--destructive))' }
                     ]}
                     cx="50%"
                     cy="50%"
                     innerRadius={60}
                     outerRadius={80}
                     paddingAngle={5}
                     dataKey="value"
                     stroke="none"
                   >
                     {[0,1].map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={index === 0 ? 'hsl(var(--success))' : 'hsl(var(--destructive))'} />
                     ))}
                   </Pie>
                   <RechartsTooltip 
                     contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                     itemStyle={{ color: 'hsl(var(--foreground))' }}
                     formatter={(value: number) => [`${Math.round(value)}%`, '']}
                   />
                 </PieChart>
               </ResponsiveContainer>
               {/* Center text overlay */}
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-display font-bold text-foreground">
                    {Math.round(result.sentiment.positive)}%
                  </span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Organic</span>
               </div>
            </div>
          </CyberCard>
        </motion.div>

      </div>

      {/* BOTTOM ROW: SELLER & CHART */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* SELLER CREDIBILITY */}
        <motion.div variants={itemVariants} className="col-span-1">
           <CyberCard className="h-full">
            <div className="p-4 border-b border-border bg-black/20 flex items-center gap-3">
              <Activity className="text-primary w-5 h-5" />
              <h3 className="font-display font-semibold text-lg">SELLER CREDIBILITY</h3>
            </div>
            <div className="p-5 space-y-6">
               
               <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2 text-muted-foreground">
                   <Star className="w-4 h-4 text-warning" />
                   <span className="text-sm">RATING</span>
                 </div>
                 <span className="font-mono text-lg">{result.seller.rating.toFixed(1)} / 5.0</span>
               </div>

               <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2 text-muted-foreground">
                   <Clock className="w-4 h-4 text-accent" />
                   <span className="text-sm">ACCOUNT AGE</span>
                 </div>
                 <span className="font-mono text-lg">{result.seller.age} Months</span>
               </div>

               <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2 text-muted-foreground">
                   <Flag className="w-4 h-4 text-destructive" />
                   <span className="text-sm">PRIOR FLAGS</span>
                 </div>
                 <span className="font-mono text-lg text-destructive">{result.seller.flags}</span>
               </div>

               <div className="pt-4 border-t border-border">
                 <div className="flex flex-col gap-2">
                   <span className="text-xs text-muted-foreground tracking-widest uppercase">Network Trust Level</span>
                   <div className={cn(
                     "px-4 py-2 rounded border text-center font-display tracking-widest",
                     result.seller.trustLevel === 'Trusted' ? "bg-success/10 border-success/30 text-success" :
                     result.seller.trustLevel === 'Under Review' ? "bg-warning/10 border-warning/30 text-warning" :
                     "bg-destructive/10 border-destructive/30 text-destructive glow-text-destructive"
                   )}>
                     {result.seller.trustLevel}
                   </div>
                 </div>
               </div>

            </div>
           </CyberCard>
        </motion.div>

        {/* SCATTER PLOT */}
        <motion.div variants={itemVariants} className="col-span-1 lg:col-span-2">
          <CyberCard className="h-full flex flex-col">
            <div className="p-4 border-b border-border bg-black/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Activity className="text-primary w-5 h-5" />
                <h3 className="font-display font-semibold text-lg">MARKET TOPOLOGY</h3>
              </div>
              <span className="text-xs text-muted-foreground hidden sm:block">Price vs. Authenticity Probability</span>
            </div>
            <div className="p-5 flex-1 min-h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                 <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                   <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                   <XAxis 
                     type="number" 
                     dataKey="price" 
                     name="Price" 
                     unit="$" 
                     stroke="hsl(var(--muted-foreground))"
                     tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                     tickFormatter={(val) => `$${val}`}
                   />
                   <YAxis 
                     type="number" 
                     dataKey="score" 
                     name="Score" 
                     unit="%" 
                     stroke="hsl(var(--muted-foreground))"
                     tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                     domain={[0, 100]}
                   />
                   <ZAxis type="number" range={[50, 400]} />
                   <RechartsTooltip 
                     cursor={{ strokeDasharray: '3 3' }} 
                     contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                     itemStyle={{ color: 'hsl(var(--foreground))' }}
                   />
                   
                   {/* Normal Data points */}
                   <Scatter 
                     name="Market Data" 
                     data={result.mockScatterData.filter(d => !d.isTarget)} 
                     fill="hsl(var(--secondary-foreground) / 0.3)" 
                   />
                   
                   {/* Target product highlighted */}
                   <Scatter 
                     name="Analyzed Product" 
                     data={result.mockScatterData.filter(d => d.isTarget)} 
                     fill={`hsl(${statusColor})`}
                     shape={(props: any) => {
                        const { cx, cy, fill } = props;
                        return (
                          <g>
                            <circle cx={cx} cy={cy} r={8} fill={fill} />
                            <circle cx={cx} cy={cy} r={16} fill="none" stroke={fill} strokeWidth={2} className="animate-ping" />
                          </g>
                        );
                     }}
                   />
                 </ScatterChart>
               </ResponsiveContainer>
            </div>
          </CyberCard>
        </motion.div>

      </div>
    </motion.div>
  );
}
