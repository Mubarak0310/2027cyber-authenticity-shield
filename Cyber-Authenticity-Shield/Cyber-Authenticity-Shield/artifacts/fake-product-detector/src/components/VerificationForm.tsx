import React, { useState } from 'react';
import { CyberCard, CyberInput, CyberTextarea, CyberButton } from './ui/CyberComponents';
import { Link, Type, DollarSign, User, FileText, Search } from 'lucide-react';
import { VerificationInput } from '@/lib/mock-logic';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onSubmit: (data: VerificationInput) => void;
  disabled: boolean;
}

export function VerificationForm({ onSubmit, disabled }: Props) {
  const [mode, setMode] = useState<'url' | 'manual'>('url');
  const [url, setUrl] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [sellerName, setSellerName] = useState('');
  const [sellerAge, setSellerAge] = useState('');
  const [previousFlags, setPreviousFlags] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'url' && !url) return;
    
    onSubmit({
      mode,
      url,
      brand,
      price: price ? parseFloat(price) : undefined,
      sellerName,
      sellerAge: sellerAge ? parseInt(sellerAge) : undefined,
      previousFlags: previousFlags ? parseInt(previousFlags) : undefined,
      description
    });
  };

  return (
    <CyberCard className="p-6 md:p-8 w-full max-w-3xl mx-auto z-10 relative">
      <div className="flex items-center justify-center mb-8">
        <div className="flex bg-secondary p-1 rounded-lg border border-border">
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`px-6 py-2 rounded-md font-display text-sm tracking-widest transition-all ${
              mode === 'url' 
                ? 'bg-primary text-primary-foreground shadow-[0_0_10px_rgba(168,85,247,0.4)]' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            URL SCAN
          </button>
          <button
            type="button"
            onClick={() => setMode('manual')}
            className={`px-6 py-2 rounded-md font-display text-sm tracking-widest transition-all ${
              mode === 'manual' 
                ? 'bg-primary text-primary-foreground shadow-[0_0_10px_rgba(168,85,247,0.4)]' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            MANUAL ENTRY
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <AnimatePresence mode="wait">
          {mode === 'url' ? (
            <motion.div
              key="url-mode"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <label className="text-sm text-primary font-display tracking-widest">PRODUCT URL</label>
                <CyberInput 
                  placeholder="https://ecommerce.com/product/..." 
                  icon={<Link size={18} />}
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                  disabled={disabled}
                />
              </div>
              <p className="text-xs text-muted-foreground text-center pt-2">
                Our AI will extract description, price, and seller data automatically.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="manual-mode"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-primary font-display tracking-widest">BRAND NAME</label>
                  <CyberInput 
                    placeholder="e.g. Nike, Apple" 
                    icon={<Type size={18} />}
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    disabled={disabled}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-primary font-display tracking-widest">LISTED PRICE ($)</label>
                  <CyberInput 
                    type="number"
                    step="0.01"
                    placeholder="0.00" 
                    icon={<DollarSign size={18} />}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    disabled={disabled}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-primary font-display tracking-widest">SELLER NAME</label>
                  <CyberInput 
                    placeholder="Store name" 
                    icon={<User size={18} />}
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    disabled={disabled}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-primary font-display tracking-widest">SELLER AGE (MONTHS)</label>
                  <CyberInput 
                    type="number"
                    placeholder="e.g. 12" 
                    value={sellerAge}
                    onChange={(e) => setSellerAge(e.target.value)}
                    disabled={disabled}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm text-primary font-display tracking-widest">PRODUCT DESCRIPTION</label>
                <CyberTextarea 
                  placeholder="Paste the full product description here..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={disabled}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pt-4 flex justify-center">
          <CyberButton 
            type="submit" 
            disabled={disabled || (mode === 'url' && !url)}
            className="w-full md:w-auto md:min-w-[250px]"
          >
            <Search size={20} className={disabled ? "animate-spin" : ""} />
            {disabled ? "INITIATING SCAN..." : "VERIFY AUTHENTICITY"}
          </CyberButton>
        </div>
      </form>
    </CyberCard>
  );
}
