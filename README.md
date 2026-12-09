# AGRICORE — Enterprise Smart Agriculture, AI & IoT ERP

Full-stack Smart Agriculture platform spanning **React + TypeScript + Tailwind CSS + Vite**, **Node.js + Express + MongoDB (Mongoose, 45 Domain Collections) + Socket.IO**, **Python FastAPI AI/ML Service**, and **IoT MQTT/Simulator Adapters**.

## Key Enterprise Capabilities
- **8 Independent Role Dashboards:** `SUPER_ADMIN`, `ORG_ADMIN`, `FARMER`, `AGRONOMIST`, `INVENTORY_MANAGER`, `EQUIPMENT_MANAGER`, `BUYER`, and `FIELD_WORKER`
- **Farmer Privacy & Multi-Tenant Isolation:** Farmers only access their own private farms (`403` guard verified on cross-farmer requests)
- **AI Crop Recommendation & Leaf Disease Screening (`ai-service/` + backend fallback):** Soil NPK/pH/Rainfall scoring with explainable candidates, uncertainty disclaimers, MIME/extension checks, and mandatory agronomist confirmation guidance
- **IoT Soil & Irrigation Architecture (`iot/`):** ESP32 MQTT message parser + simulated sensor feed (`isSimulated: true`), duplicate timestamp rejection (`409`), and threshold water-shortage alerts without false pump activation
- **Zero-Negative Input Warehouse & Overlap-Free Machinery Rentals:** Atomic seed/fertilizer stock guard (`400`), overlapping equipment date conflict check (`409`), and marketplace HMAC-SHA256 payment verification
- **Swagger / OpenAPI:** `http://localhost:8094/api-docs/`

## Quick Start
1. Backend (`http://localhost:8094`): `cd backend && npm install && npm run dev`
2. Frontend (`http://localhost:5182`): `cd frontend && npm install && npm run dev`
3. Python AI Microservice (`http://localhost:8001`, optional with backend fallback): `cd ai-service && pip install -r requirements.txt && uvicorn app.main:app --port 8001`

## Seeded Demo Credentials
- **Super Admin:** `superadmin@agricore.com` / `SuperAdmin@123`
- **Org Admin:** `orgadmin@agricore.com` / `OrgAdmin@123`
- **Farmer 1:** `farmer@agricore.com` / `Farmer@123`
- **Farmer 2 (Isolation Check):** `farmer2@agricore.com` / `Farmer@123`
- **Agronomist:** `agronomist@agricore.com` / `Agronomist@123`
- **Inventory Manager:** `inventory@agricore.com` / `Inventory@123`
- **Equipment Manager:** `equipment@agricore.com` / `Equipment@123`
- **Buyer:** `buyer@agricore.com` / `Buyer@123`
- **Field Worker:** `worker@agricore.com` / `Worker@123`
