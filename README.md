# AquaCycle Intelligence

A React dashboard and Express API for monitoring pH, dissolved solids, humidity and temperature.

## Render demo

Deploy render.yaml as a Blueprint. The web service runs with DEMO_MODE=true and serves the built dashboard and read-only simulated sensor history on one origin. AI, device writes, MongoDB, email and WhatsApp are offline in this mode. The readings are illustrative and cannot establish water safety.

## Run locally with Node 24

From the repository root in a POSIX shell, run

```sh
npm ci --prefix IoT-Water-Backend
npm ci --include=dev --prefix Iot-water-Frontend
npm run build --prefix Iot-water-Frontend
DEMO_MODE=true npm start --prefix IoT-Water-Backend
```

Visit http://localhost:5000. For development with the original backend, configure private environment variables in IoT-Water-Backend/.env, including MONGODB_URI and GEMINI_API_KEY. Run node server.js in the backend directory and npm run dev in the frontend directory. The Vite development server proxies /api to port 5000. Keep the original backend private until device writes, AI calls and alert endpoints have access controls.
