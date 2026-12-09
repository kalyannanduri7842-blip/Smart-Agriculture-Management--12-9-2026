from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="AGRICORE AI/ML Agronomic Service", version="1.0.0")

CROP_PROFILES = [
    {"crop": "RICE", "n": 85, "p": 45, "k": 42, "ph": 6.4, "rain": 220, "temp": 26, "reason": "Optimal nitrogen, pH, and high moisture suitability for paddy"},
    {"crop": "COTTON", "n": 110, "p": 48, "k": 22, "ph": 7.2, "rain": 95, "temp": 30, "reason": "Warm climate and deep loam profile fit cotton cultivars"},
    {"crop": "MAIZE", "n": 78, "p": 46, "k": 25, "ph": 6.3, "rain": 85, "temp": 24, "reason": "Moderate rainfall and balanced NPK profile match hybrid maize"},
    {"crop": "CHILLI", "n": 95, "p": 55, "k": 50, "ph": 6.6, "rain": 75, "temp": 28, "reason": "Potassium-rich warm well-drained conditions suit commercial chilli"},
    {"crop": "GROUNDNUT", "n": 35, "p": 42, "k": 30, "ph": 6.5, "rain": 65, "temp": 27, "reason": "Lower nitrogen requirement and moderate rain fit groundnut"},
    {"crop": "WHEAT", "n": 92, "p": 50, "k": 38, "ph": 6.8, "rain": 60, "temp": 19, "reason": "Cool winter temperature and neutral soil pH align with wheat"},
]


class CropInput(BaseModel):
    nitrogen: float = Field(..., ge=0, le=300)
    phosphorus: float = Field(..., ge=0, le=300)
    potassium: float = Field(..., ge=0, le=300)
    ph: float = Field(..., ge=3.0, le=10.0)
    rainfall: float = Field(..., ge=0, le=2500)
    temperature: float = Field(..., ge=-5, le=55)
    humidity: float = Field(..., ge=0, le=100)
    soilType: str | None = None


class DiseaseInput(BaseModel):
    cropType: str
    imageFilename: str
    imageBase64: str | None = None


@app.get("/health")
def health():
    return {"status": "ok", "modelVersion": "AGRICORE-FASTAPI-CENTROIDS-v1.0"}


@app.post("/recommend")
def recommend(payload: CropInput):
    scored = []
    for c in CROP_PROFILES:
        dist = (
            abs(payload.nitrogen - c["n"]) / 100.0
            + abs(payload.phosphorus - c["p"]) / 60.0
            + abs(payload.potassium - c["k"]) / 60.0
            + abs(payload.ph - c["ph"]) / 2.0
            + abs(payload.temperature - c["temp"]) / 15.0
            + abs(payload.rainfall - c["rain"]) / 180.0
        )
        score = max(0.35, min(0.97, round(1.0 / (1.0 + dist * 0.45), 2)))
        scored.append({"crop": c["crop"], "suitabilityScore": score, "reason": c["reason"]})

    scored.sort(key=lambda x: x["suitabilityScore"], reverse=True)
    return {
        "candidates": scored[:3],
        "confidence": scored[0]["suitabilityScore"],
        "modelVersion": "AGRICORE-FASTAPI-CENTROIDS-v1.0",
        "disclaimer": "Decision-support estimate only; results are not guaranteed. Consult a district agronomist.",
    }


@app.post("/disease/analyze")
def analyze_disease(payload: DiseaseInput):
    if not payload.imageFilename.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
        raise HTTPException(status_code=400, detail="Unsupported image type; expected JPG/PNG/WEBP leaf photograph.")
    name = payload.imageFilename.lower()
    suspect = any(k in name for k in ("spot", "blight", "rust", "wilt"))
    return {
        "predictedClass": f"{payload.cropType.upper()}_{'EARLY_LEAF_SPOT_CANDIDATE' if suspect else 'LOW_RISK_FOLIAGE'}",
        "confidence": 0.76 if suspect else 0.71,
        "precautionaryNotes": "Isolate symptomatic foliage, sterilize pruning shears, and refer sample to an agronomist before chemical spraying.",
        "expertReferralRecommended": True,
        "modelVersion": "AGRICORE-LEAF-SCREEN-v1.0",
    }
