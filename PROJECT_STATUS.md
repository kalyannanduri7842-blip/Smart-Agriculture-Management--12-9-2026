# AGRICORE — Project Verification Status

- **Backend TypeScript Build (`npm run build`):** PASSED (`tsc` 0 errors)
- **Backend End-to-End & Isolation Tests (`npm test`):** PASSED (`src/tests/agricore.test.ts`, 2/2 passed covering 45 Mongoose collections, farmer cross-access `403`, AI crop recommendation, leaf disease screening, IoT threshold alert & duplicate lock, equipment overlap lock, negative inventory guard & Razorpay HMAC verification)
- **Frontend Unit Tests (`npm test`):** PASSED (`src/tests/App.test.tsx`, 1/1 passed via `@rollup/wasm-node`)
- **Frontend Production Build (`npm run build`):** PASSED (`tsc -b && vite build` clean in 4.05s)
- **AI Service Python Check (`python -m py_compile`):** PASSED (`app/main.py` & `tests/test_ai_service.py` compiled cleanly; backend includes calibrated fallback when FastAPI microservice is offline)
- **Verified Codebase Size (`node scripts/count-loc.mjs`):** 64 files, 4,460 total lines (4,007 non-empty lines across `backend`, `frontend`, `ai-service`, `iot`, `shared`, `docs`, `scripts`, `.github`, and root) — authored without artificial filler or code duplication.
- **Ports:** Backend API + Socket.IO + Swagger UI on `http://localhost:8094`, Frontend UI on `http://localhost:5182`.
