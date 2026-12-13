import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import random
import re
import datetime

app = FastAPI(
    title="AgriChain AI & NLP Engine",
    description="Demo AI endpoints for forecasting, matching, and NLP conversational assistant (uses demo estimates, not trained ML models)"
)

allowed_origins_env = os.environ.get("ALLOWED_ORIGINS", "*")
allowed_origins = [origin.strip().rstrip("/") for origin in allowed_origins_env.split(",") if origin.strip()]
if not allowed_origins:
    allowed_origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials="*" not in allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MatchRequest(BaseModel):
    commodity: str
    required_quantity: float
    max_price: float

class PriceForecastRequest(BaseModel):
    commodity: str
    market: str
    state: str
    forecast_days: int = 7

class DemandForecastRequest(BaseModel):
    commodity: str
    region: str
    forecast_days: int = 7

class SimulatorRequest(BaseModel):
    scenario: str # A, B, C, D
    commodity: str
    farmer_price: float

class NLPQueryRequest(BaseModel):
    query: str
    user_role: Optional[str] = "FARMER"
    language: Optional[str] = "en" # "en" or "hi"

# Mock Mandi Database for NLP Lookup
MANDI_KNOWLEDGE = {
    "tomato": {
        "mandi": "Azadpur Mandi (Delhi)",
        "current_rate": "₹28 - ₹32 / kg",
        "trend": "+4.2% (Rising)",
        "optimal_action": "Hold 48 hours. Demand surging in northern metropolitan hubs due to local festival restocking.",
        "best_route": "Nashik -> Azadpur NH-48 Reefer Corridor (Spoilage risk: <1%)"
    },
    "onion": {
        "mandi": "Lasalgaon Mandi (Nashik)",
        "current_rate": "₹34 - ₹38 / kg",
        "trend": "+2.8% (Steady)",
        "optimal_action": "Sell immediate wholesale lot. Export quotas active and price plateau expected next Tuesday.",
        "best_route": "Lasalgaon -> Mumbai Vashi APMC direct freight (5.5 hrs)"
    },
    "wheat": {
        "mandi": "Khanna Mandi (Punjab) / Sehore (MP)",
        "current_rate": "₹3,150 - ₹3,300 / Quintal",
        "trend": "+1.5% (High Grade Premium)",
        "optimal_action": "Sharbati wheat trading at 18% above MSP. Connect directly with institutional mills for direct settlement.",
        "best_route": "Sehore -> Indore Hub -> ITC Agrotech Hub"
    },
    "potato": {
        "mandi": "Agra APMC (UP)",
        "current_rate": "₹20 - ₹24 / kg",
        "trend": "-0.5% (Slight Dip)",
        "optimal_action": "Utilize solar cold storage subsidy at Agra node before dispatching.",
        "best_route": "Agra -> Delhi NCR Cold Chain transit"
    },
    "rice": {
        "mandi": "Karnal Mandi (Haryana)",
        "current_rate": "₹4,600 - ₹5,100 / Quintal",
        "trend": "+5.8% (Bullish Export Demand)",
        "optimal_action": "Direct P2P contracts open for 1121 Basmati. Lock escrow today to lock in high buyer rates.",
        "best_route": "Karnal -> Mundra Port direct containerized rail"
    }
}

@app.get("/")
def read_root():
    return {"status": "ok", "message": "AgriChain AI & NLP Engine Running"}

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "agrichain-ai"}

@app.post("/api/ai/nlp-assistant")
def nlp_assistant(request: NLPQueryRequest):
    q = request.query.lower().strip()
    
    # NLP Intent Classification
    intent = "GENERAL_INQUIRY"
    detected_commodity = None
    
    for crop in MANDI_KNOWLEDGE.keys():
        if crop in q or (crop == "tomato" and ("tamatar" in q or "टमाटर" in q)) or \
           (crop == "onion" and ("pyaz" in q or "कांदा" in q or "प्याज" in q)) or \
           (crop == "wheat" and ("gehun" in q or "गेहूं" in q)) or \
           (crop == "potato" and ("aloo" in q or "आलू" in q)) or \
           (crop == "rice" and ("chawal" in q or "चावल" in q)):
            detected_commodity = crop
            break

    # Determine intent
    if any(w in q for w in ["price", "rate", "bhav", "cost", "dam", "भाव", "कीमत"]):
        intent = "PRICE_FORECAST"
    elif any(w in q for w in ["buyer", "match", "sell", "kharid", "ग्राहक", "खरीददार", "बेचना"]):
        intent = "BUYER_MATCHING"
    elif any(w in q for w in ["transport", "logistics", "truck", "distance", "route", "वाहन", "रास्ता"]):
        intent = "LOGISTICS_OPTIMIZATION"
    elif any(w in q for w in ["simulate", "what if", "scenario", "fuel", "loss", "disruption", "सिमुलेशन"]):
        intent = "SCENARIO_SIMULATION"
    elif any(w in q for w in ["help", "kisan", "app", "download", "mobile", "फोन"]):
        intent = "APP_ASSISTANCE"

    # Produce contextual NLP response
    if detected_commodity:
        crop_info = MANDI_KNOWLEDGE[detected_commodity]
        crop_title = detected_commodity.capitalize()
        
        if intent == "PRICE_FORECAST":
            response_text = (
                f"📊 Current APMC rate for {crop_title} at {crop_info['mandi']} is {crop_info['current_rate']} "
                f"({crop_info['trend']}). Our AI model recommends: {crop_info['optimal_action']}"
            )
            action_link = "/forecast"
            action_label = f"View {crop_title} Forecast Chart"
        elif intent == "BUYER_MATCHING":
            response_text = (
                f"🤝 Found 3 verified corporate buyers looking for {crop_title} with AI match scores above 88%. "
                f"Average buyer offer is ₹{random.randint(28, 36)}/kg with instant escrow settlement."
            )
            action_link = "/marketplace"
            action_label = f"Match {crop_title} Buyers"
        elif intent == "LOGISTICS_OPTIMIZATION":
            response_text = (
                f"🚛 Recommended transit for {crop_title}: {crop_info['best_route']}. "
                f"Estimated transit loss minimized from 14% to 1.2% with active cold-chain geofencing."
            )
            action_link = "/logistics"
            action_label = "Calculate Optimal Route"
        else:
            response_text = (
                f"🌾 {crop_title} Intelligence: Market rate {crop_info['current_rate']}. "
                f"Recommendation: {crop_info['optimal_action']}"
            )
            action_link = "/intelligence"
            action_label = "Open Market Intelligence"
    else:
        # Generic NLP queries
        if intent == "LOGISTICS_OPTIMIZATION":
            response_text = (
                "🚛 Our AI Logistics Engine optimizes routes across NH corridors, saving 28% in transit costs "
                "and cutting perishability with refrigerated telemetry."
            )
            action_link = "/logistics"
            action_label = "Open Route Optimizer"
        elif intent == "BUYER_MATCHING":
            response_text = (
                "🤝 AgriChain connects 120+ institutional buyers directly with farmers, eliminating 3-4 middlemen "
                "layers to increase farmer price realization by up to 34%."
            )
            action_link = "/marketplace"
            action_label = "Explore Matching Matrix"
        elif intent == "SCENARIO_SIMULATION":
            response_text = (
                "⚡ You can simulate macro disruptions like fuel hikes (+25%) or localized yield drops (-19%) "
                "to see real-time price spread adjustments across supply models."
            )
            action_link = "/supply-chain"
            action_label = "Run Scenario Sim"
        elif intent == "APP_ASSISTANCE":
            response_text = (
                "📱 You can install AgriChain as a Native PWA or download the Android APK directly onto your device "
                "for offline mandi rate alerts and SMS contract signing."
            )
            action_link = "/"
            action_label = "Download Mobile App"
        else:
            response_text = (
                f"🤖 AgriChain Kisan AI is online! Ask me anything about crop mandi rates (Tomato, Onion, Wheat), "
                f"finding instant buyers, optimizing freight routes, or running what-if disruption simulations."
            )
            action_link = "/marketplace"
            action_label = "View Market Matrix"

    return {
        "success": True,
        "query": request.query,
        "intent": intent,
        "detected_commodity": detected_commodity,
        "response": response_text,
        "action": {
            "link": action_link,
            "label": action_label
        },
        "confidence": round(random.uniform(0.92, 0.98), 2),
        "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat().replace("+00:00", "Z")
    }

@app.get("/api/ai/live-ticker")
def get_live_ticker():
    items = [
        {"crop": "🍅 Tomato (Hybrid)", "mandi": "Azadpur", "price": "₹32/kg", "change": "+4.2%", "up": True},
        {"crop": "🧅 Onion (Nashik Red)", "mandi": "Lasalgaon", "price": "₹36/kg", "change": "+1.8%", "up": True},
        {"crop": "🌾 Wheat (Sharbati)", "mandi": "Sehore", "price": "₹3,180/Q", "change": "+2.1%", "up": True},
        {"crop": "🥔 Potato (Kufri)", "mandi": "Agra", "price": "₹22/kg", "change": "-0.5%", "up": False},
        {"crop": "🍚 Basmati 1121", "mandi": "Karnal", "price": "₹4,950/Q", "change": "+5.4%", "up": True},
        {"crop": "🚛 Active Fleets", "mandi": "India Corridors", "price": "148 En Route", "change": "98.8% on-time", "up": True},
        {"crop": "🔒 Smart Escrow", "mandi": "Settled Today", "price": "₹14.8M", "change": "Zero Default", "up": True}
    ]
    return {"success": True, "ticker": items}

@app.post("/api/ai/match")
def match_farmers(request: MatchRequest):
    matches = []
    names = ["Ramesh Singh", "Suresh Patil", "Anand Kumar", "Priya Sharma"]
    for i in range(3):
        score = random.randint(75, 98)
        matches.append({
            "farmer_name": names[i],
            "commodity": request.commodity,
            "match_score": score,
            "price": round(request.max_price * (1 - random.uniform(0.05, 0.2)), 2),
            "match_reasons": f"Strong match: Quantity available. Price is {100-score}% below your maximum."
        })
    matches.sort(key=lambda x: x["match_score"], reverse=True)
    return {"success": True, "matches": matches}

@app.post("/api/ai/price-forecast")
def price_forecast(request: PriceForecastRequest):
    base_price = random.uniform(20.0, 60.0)
    trend_factor = random.uniform(0.9, 1.15)
    predicted_price = base_price * trend_factor
    expected_change = predicted_price - base_price
    trend_str = "UP" if expected_change > 0 else "DOWN"
    return {
        "success": True,
        "commodity": request.commodity,
        "current_price": round(base_price, 2),
        "predicted_price": round(predicted_price, 2),
        "expected_change": round(expected_change, 2),
        "trend": trend_str,
        "confidence_range": [round(predicted_price * 0.9, 2), round(predicted_price * 1.1, 2)]
    }

@app.post("/api/ai/demand-forecast")
def demand_forecast(request: DemandForecastRequest):
    current_demand = random.randint(5000, 20000)
    demand_change = random.uniform(-0.1, 0.3)
    predicted_demand = int(current_demand * (1 + demand_change))
    return {
        "success": True,
        "commodity": request.commodity,
        "region": request.region,
        "current_demand_kg": current_demand,
        "predicted_demand_kg": predicted_demand,
        "change_percentage": round(demand_change * 100, 1),
        "level": "HIGH" if demand_change > 0.1 else ("LOW" if demand_change < -0.05 else "STABLE")
    }

@app.post("/api/simulator/compare")
def simulate_supply_chain(request: SimulatorRequest):
    fp = request.farmer_price
    if request.scenario == "A":
        consumer_price = fp * 2.5
        waste = 15.0
        time = 5
    elif request.scenario == "B":
        consumer_price = fp * 2.0
        waste = 10.0
        time = 3
    elif request.scenario == "C":
        consumer_price = fp * 1.8
        waste = 5.0
        time = 2
    else: # D
        consumer_price = fp * 1.5
        waste = 2.0
        time = 1
        
    return {
        "scenario": request.scenario,
        "farmer_price": round(fp, 2),
        "consumer_price": round(consumer_price, 2),
        "farmer_share_percentage": round((fp / consumer_price) * 100, 1),
        "estimated_waste_percentage": waste,
        "delivery_time_days": time,
        "logistics_cost": round(consumer_price * 0.1, 2)
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
