# 🛡️ CYBERSHIELD: AI Forensic Product Verification

**CyberShield** is a premium, AI-driven web application designed to detect counterfeit products and fraudulent e-commerce listings. Using a combination of Neural NLP, Price Sentinel analysis, and Seller Topology mapping, CyberShield provides users with a comprehensive "Authenticity Score" to protect their digital purchases.

![CyberShield Banner](https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200)

## 🚀 Key Features

- **Forensic Scan Core**: Analyze product URLs or manual entries with our advanced verification engine.
- **Neural NLP Extraction**: Automatically identifies suspicious marketing claims and semantic anomalies in product descriptions.
- **Price Sentinel**: Real-time comparison against global market averages to flag "too good to be true" pricing.
- **Sentiment Radar**: Analyzes buyer reviews and feedback patterns to distinguish between organic and bot-generated sentiment.
- **Seller Topology**: Deep verification of shop age, historical behavior, and network credibility.
- **Cyber Aesthetic UI**: A high-performance, dark-themed interface built with glassmorphism and smooth motion ergonomics.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Animations**: Framer Motion, Lucide React
- **Charts**: Recharts (Market Topology & Sentiment Analysis)
- **Runtime**: Node.js
- **Package Manager**: pnpm (Monorepo Workspace)

## 📥 Installation

Ensure you have [Node.js](https://nodejs.org/) (v18+) and [pnpm](https://pnpm.io/) installed.

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd Cyber-Authenticity-Shield
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

## 🏃 How to Run

To launch the development environment:

```bash
# Set required environment variables and start the frontend
$env:PORT=5000; $env:BASE_PATH='/'; pnpm --filter @workspace/fake-product-detector dev
```

The application will be available at **`http://localhost:5000`**.

## 🧪 Testing with Mock Data

To experience the forensic engine, scroll to the **"Mock Test Repositories"** section on the landing page. You can click "Select" on any of the provided links to automatically populate the scanner:

- **Authentic Domains (Safe)**: `apple.com`, `nike.com`, `sony.com`, etc.
- **Suspicious Domains (Danger)**: `scam-site.biz`, `fake-luxury.cc`, etc.

## 📁 Project Structure

```text
├── artifacts/
│   ├── fake-product-detector/   # Main React Frontend
│   │   ├── src/
│   │   │   ├── components/      # UI & Dashboard components
│   │   │   ├── lib/             # Forensic logic & utilities
│   │   │   └── pages/           # Landing page
│   └── api-server/              # Backend service (for production expansion)
├── pnpm-workspace.yaml          # Workspace configuration
└── package.json                 # Root dependencies
```

## ⚖️ License

CyberShield © 2025. Secure Uplink Established.
