# AGRICORE — System Architecture, AI/ML & IoT Design

## 1. Platform Topology
- **Frontend (`frontend/`, port `5182`):** React 18, TypeScript, Vite, Tailwind CSS (`Forest Green`, `Leaf Green`, `Earth Brown`), Redux Toolkit, React Query, Recharts, Socket.IO Client.
- **Backend (`backend/`, port `8094`):** Node.js, Express, TypeScript, Mongoose (45 collections), JWT RBAC, Helmet, Rate Limiting, Swagger UI (`/api-docs`), Socket.IO real-time farm/sensor alerts.
- **AI / ML Service (`ai-service/`, port `8001`):** Python FastAPI microservice implementing:
  - `/recommend`: Feature-validated NPK + pH + Climate crop scoring model with explainable factors, suitability scores, and uncertainty disclaimer (with backend calibrated fallback when offline).
  - `/disease/analyze`: Leaf image quality/type check + visual spot analysis returning candidate classes, confidence, preventive notes, and agronomist referral guidance.
- **IoT Adapter & Simulator (`iot/`):** MQTT topic parser + duplicate reading deduplication (`deviceId + timestamp`) + moisture threshold evaluator (`isSimulated: true` explicitly flagged in simulator mode; never claims live physical hardware unless MQTT telemetry arrives).

## 2. Role Matrix (8 Portals)
1. `SUPER_ADMIN` (`/super-admin`): Platform organizations, farmer directory, telemetry oversight & audit logs.
2. `ORG_ADMIN` (`/org-admin`): FPO/cooperative analytics, farmers, crop programs & revenue oversight.
3. `FARMER` (`/farmer`): Farms (`Acres`/`Hectares`), plots, soil tests, crop planning, AI crop/disease analysis, IoT irrigation monitor, rentals, harvest & marketplace listings, P&L ledger & Govt Schemes.
4. `AGRONOMIST` (`/agronomist`): Assigned farmers inspection queue, crop health & disease referrals, fertilizer guidance.
5. `INVENTORY_MANAGER` (`/inventory`): Seeds, fertilizers & pesticides warehouse stock, expiry/low-stock tracking, POs & GRN updates.
6. `EQUIPMENT_MANAGER` (`/equipment`): Tractor/harvester/drone fleet availability, overlap-free rental approvals & maintenance.
7. `BUYER` (`/buyer`): Agricultural marketplace search, order placement, HMAC Razorpay verification, delivery confirmation & ratings.
8. `FIELD_WORKER` (`/worker`): Farm tasks, daily attendance & wages, field issue reporting.
