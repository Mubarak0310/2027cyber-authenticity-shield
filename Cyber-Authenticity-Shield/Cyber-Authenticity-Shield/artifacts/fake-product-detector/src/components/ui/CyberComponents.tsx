import React, { InputHTMLAttributes, TextareaHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

// Reusable themed UI components to keep files clean

export const CyberCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-xl border border-primary/20 bg-card/60 backdrop-blur-md shadow-lg",
        "before:absolute before:inset-0 before:bg-gradient-to-b before:from-primary/5 before:to-transparent before:pointer-events-none",
        className
      )}
      {...props}
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      {children}
    </div>
  )
);
CyberCard.displayName = "CyberCard";

export const CyberInput = React.forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { icon?: React.ReactNode }>(
  ({ className, icon, ...props }, ref) => (
    <div className="relative group">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/70 group-focus-within:text-primary transition-colors">
          {icon}
        </div>
      )}
      <input
        ref={ref}
        className={cn(
          "w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground",
          "focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all",
          "hover:border-primary/50",
          icon && "pl-10",
          className
        )}
        {...props}
      />
    </div>
  )
);
CyberInput.displayName = "CyberInput";

export const CyberTextarea = React.forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground",
        "focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all resize-y min-h-[100px]",
        "hover:border-primary/50",
        className
      )}
      {...props}
    />
  )
);
CyberTextarea.displayName = "CyberTextarea";

export const CyberButton = React.forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    
    const variants = {
      primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] border border-primary/50",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border",
      outline: "bg-transparent text-primary border border-primary/50 hover:bg-primary/10",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "relative px-6 py-3 rounded-lg font-display font-semibold uppercase tracking-wider transition-all duration-300 overflow-hidden flex items-center justify-center gap-2",
          variants[variant],
          className
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        {variant === 'primary' && (
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />
        )}
      </motion.button>
    );
  }
);
CyberButton.displayName = "CyberButton";
