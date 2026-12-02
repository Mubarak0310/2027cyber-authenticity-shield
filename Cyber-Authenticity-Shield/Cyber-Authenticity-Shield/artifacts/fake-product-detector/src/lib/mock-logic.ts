export interface VerificationInput {
  mode: 'url' | 'manual';
  url?: string;
  brand?: string;
  price?: number;
  sellerName?: string;
  sellerAge?: number; // in months
  previousFlags?: number;
  description?: string;
}

export interface AnalysisResult {
  score: number;
  textualFlags: string[];
  priceStatus: 'Normal Range' | 'Slightly Low' | 'Anomaly - Counterfeit Risk';
  priceRatio: number;
  marketAvg: number;
  sentiment: {
    positive: number;
    suspicious: number;
  };
  seller: {
    rating: number;
    age: number;
    flags: number;
    trustLevel: 'Trusted' | 'Under Review' | 'Flagged';
  };
  mockScatterData: Array<{ price: number; score: number; isTarget?: boolean }>;
}

export function calculateTrustScore(input: VerificationInput): AnalysisResult {
  // If URL mode, mock the extracted data
  let price = input.price;
  let description = input.description || "";
  let sellerAge = input.sellerAge;
  let previousFlags = input.previousFlags;

  if (input.mode === 'url') {
    const url = input.url?.toLowerCase() || "";
    const isReputable = url.includes('apple.com') || url.includes('nike.com') || url.includes('sony.com') || url.includes('samsung.com') || url.includes('levi.com');
    
    if (isReputable) {
      price = 499 + Math.floor(Math.random() * 500);
      description = "Official premium product with full manufacturer warranty and certified quality authentication.";
      sellerAge = 120 + Math.floor(Math.random() * 60);
      previousFlags = 0;
    } else {
      price = Math.floor(Math.random() * 200) + 20;
      description = "Amazing 100% original product with free shipping always!";
      sellerAge = Math.floor(Math.random() * 12);
      previousFlags = Math.floor(Math.random() * 5);
    }
  } else {
    price = price || 0;
    sellerAge = sellerAge || 0;
    previousFlags = previousFlags || 0;
  }

  let score = 100;
  const textualFlags: string[] = [];

  // 1. Textual Analysis (NLP Mock)
  const suspiciousWords = [
    "100% original", "best", "amazing", "guaranteed", 
    "free shipping always", "authentic", "factory direct",
    "replica", "copy"
  ];
  
  const descLower = description.toLowerCase();
  suspiciousWords.forEach(word => {
    if (descLower.includes(word)) {
      score -= 8;
      textualFlags.push(`Detected suspicious claim: "${word}"`);
    }
  });

  if (description.length < 20 && description.length > 0) {
    score -= 10;
    textualFlags.push("Product description is abnormally short");
  }

  if (textualFlags.length === 0) {
    textualFlags.push("Description appears structurally sound");
    textualFlags.push("No major keyword anomalies detected");
  }

  // 2. Price Sentinel
  // Mock market average based on input price to ensure we have a basis, 
  // but heavily skew it if they enter a suspiciously low price manually.
  const mockMarketAvg = price > 0 ? (price * (1.2 + (Math.random() * 1.5))) : 120; 
  const priceRatio = price > 0 ? price / mockMarketAvg : 0;
  
  let priceStatus: AnalysisResult['priceStatus'] = 'Normal Range';
  if (price > 0) {
    if (priceRatio < 0.4) {
      score -= 35;
      priceStatus = 'Anomaly - Counterfeit Risk';
    } else if (priceRatio < 0.7) {
      score -= 15;
      priceStatus = 'Slightly Low';
    } else {
      score += 5; // Bonus for normal price
    }
  }

  // 3. Seller Credibility
  if (sellerAge < 6) score -= 15;
  if (sellerAge > 24) score += 10;
  score -= (previousFlags * 12);

  // Calculate final bounded score
  score = Math.max(5, Math.min(99, score)); // Keep between 5 and 99 for realism

  // Trust Level
  let trustLevel: AnalysisResult['seller']['trustLevel'] = 'Trusted';
  if (previousFlags > 2 || sellerAge < 3) trustLevel = 'Flagged';
  else if (previousFlags > 0 || sellerAge < 12) trustLevel = 'Under Review';

  // Sentiment Mock
  const posSentiment = Math.max(10, score + (Math.random() * 20 - 10));
  const suspSentiment = Math.max(5, 100 - posSentiment);

  // Scatter Plot Mock Data (contextualizing the current result)
  const mockScatterData: AnalysisResult['mockScatterData'] = Array.from({ length: 25 }).map(() => {
    const p = Math.random() * (mockMarketAvg * 1.5) + 10;
    // Correlate score generally with price ratio to make the chart look meaningful
    const ratio = p / mockMarketAvg;
    const baseS = ratio < 0.5 ? Math.random() * 50 : 50 + Math.random() * 50;
    return { price: Math.round(p), score: Math.round(baseS) };
  });

  // Inject our actual data point
  mockScatterData.push({ price: price || 0, score: Math.round(score), isTarget: true });

  return {
    score: Math.round(score),
    textualFlags,
    priceStatus,
    priceRatio,
    marketAvg: Math.round(mockMarketAvg),
    sentiment: {
      positive: posSentiment,
      suspicious: suspSentiment
    },
    seller: {
      rating: Math.max(1, Math.min(5, (score / 20) + (Math.random() * 0.5))),
      age: sellerAge,
      flags: previousFlags,
      trustLevel
    },
    mockScatterData
  };
}
