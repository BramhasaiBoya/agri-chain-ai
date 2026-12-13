# AgriChain AI 🌾

**AI-Powered Farm-to-Consumer Supply Chain Intelligence & Direct Market Linkage**

AgriChain AI is an intelligent agriculture supply-chain platform designed to eliminate unnecessary intermediaries, maximize farmer revenue, and improve price transparency across the agricultural ecosystem.

## Problem Statement
Traditional agricultural supply chains are plagued by high intermediary margins (often 40-60%), resulting in low price realization for farmers and high prices for consumers. Additionally, lack of market intelligence leads to regional oversupply, spoilage, and inefficient logistics.

## Solution
AgriChain AI directly connects farmers to buyers (retailers, FPOs, direct consumers) while providing AI-driven intelligence:
- **Smart Matching**: Connects farmers and buyers based on price, quality, location, and reliability.
- **Price Forecast**: Predicts commodity prices up to 30 days out.
- **Demand Intelligence**: Forecasts regional demand to prevent oversupply.
- **Logistics Optimization**: Recommends the best routes and vehicles.
- **Supply Chain Simulator**: Visually compares traditional models vs. direct-market routes.

## Features
- **Role-based Dashboards** for Farmers, Buyers, and Logistics.
- **B2B Marketplace** for fresh produce.
- **AI What-If Simulator** for supply chain comparison.
- **Price Spread Analytics** to track margins at every stage.

## Architecture
- **Frontend**: React, Vite, Tailwind CSS, Recharts
- **Backend**: Node.js, Express, SQLite, Prisma, JWT
- **AI Service**: Python, FastAPI

## Running the Application
Ensure you have Node.js and Python installed.

### 1. Database Setup
```bash
cd server
npm install
npx prisma generate
npx prisma db push
```

### 2. Run Backend (Node.js)
```bash
cd server
npm install
npm run dev
```

### 3. Run AI Service (Python)
```bash
cd ai-service
python -m venv venv
# Windows PowerShell:
.\venv\Scripts\Activate.ps1
# macOS/Linux:
# source venv/bin/activate
pip install fastapi uvicorn
python main.py
```

### 4. Run Frontend (React)
```bash
cd client
npm install
npm run dev
```

## Demo Flow
1. Open the landing page and explore the features.
2. Visit the Supply Chain Simulator to see AI recommendations.
3. Access the Marketplace to view listings.
4. Login as a Farmer/Buyer to see dedicated dashboards.

*(Note: Data is seeded for hackathon demonstration purposes).*

### AI Service Limitations
The current AI endpoints are demo implementations with fixed lookup responses and generated sample values. They are not backed by a trained machine-learning model or live mandi data, so forecasts and recommendations should not be used for real trading decisions.
