# Hackdeck Atharva

A React Native / Expo app focused on agriculture workflows with both online and offline intelligence.

## Features
- Chatbot assistant for quick help and navigation.
- WhatsApp chatbot integration (planned hook for conversational support via WhatsApp).
- Offline phone-call assistance (planned: IVR-style guidance when data is unavailable).
- Weather insights with forecasts for farm decisions.
- Agriculture news feed for market and policy updates.
- Online inference pipeline for live model results when connected.
- Offline ONNX inference pipeline for crop/soil/irrigation predictions without network.
- Audio navigation via Gemini (env-based key; mock mode when key is missing).

## Setup
1) Install deps: `npm install --legacy-peer-deps`
2) Copy `.env.example` to `.env` and set `EXPO_PUBLIC_GEMINI_API_KEY` (leave empty to use mock mode).
3) Start Metro: `npx expo start`
4) Run on Android: `npx expo run:android --device`

## Offline models
- ONNX assets live under `android_assets/` and are loaded for crop disease, soil health, and irrigation.
- If models are missing or unavailable, the app returns mock predictions to keep UX unblocked.

## Voice / Gemini
- Uses `EXPO_PUBLIC_GEMINI_API_KEY` from `.env`.
- Missing key triggers mock intents; no keys are hard-coded.

## Code tour
- `src/services/` online/offline services and Gemini voice integration.
- `src/components/` UI components (chatbot, dashboard, analytics tabs).
- `src/screens/` feature screens (analytics, weather, news, etc.).
- `android_assets/` offline ONNX model bundles.

## Testing
- Run JS tests (if configured): `npm test`
- For Android build: `npx expo run:android --device` (ensure Gradle cache is healthy).

## Security
- Do not commit real API keys. `.env` is gitignored; rotate any leaked keys.
