# KrishiVarta 🌾

An intelligent, mobile-first agriculture platform built with React Native and Expo. KrishiVarta is designed to empower farmers with advanced AI capabilities, working seamlessly in both online and offline environments to ensure continuous operations anywhere on the field.

## 🚀 Key Features

*   **📱 Modern Agriculture Workflows:** A comprehensive suite of tools for farm management, field mapping, and analytical yield dashboards.
*   **🤖 AI Voice Assistant:** Navigate the app and get contextual help using Gemini-powered natural language processing. Full voice-in and voice-out support (built-in audio playback & mock fallback mode).
*   **📡 Offline AI Inference (ONNX):** Native built-in models for **Crop Disease Detection**, **Soil Health Analysis**, and **Irrigation Optimization**. These computationally efficient algorithms run locally on the device—no internet connection required.
*   **⛅ Real-time Weather & Market Insights:** Hyper-local weather forecasting for informed, daily farming decisions alongside live Mandi prices.
*   **📰 Agri-News & Government Schemes:** Stay up to date with the latest policy updates and market trends directly inside the app.

## 🛠 Architecture & Tech Stack

*   **Core Framework:** React Native / Expo (`v54.0.0`)
*   **Navigation:** React Navigation v7 (Native Stack & Bottom Tabs)
*   **Mapping:** React Native Maps (`v1.20`)
*   **Local ML Pipeline:** Kotlin-based `OnnxInferenceModule` exposing hardware-accelerated predictions to the JS thread. Models include:
    * `crop_disease_quant.onnx`
    * `soil_health.onnx`
    * `irrigation.onnx`

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Raiyyanpatel/KrishiVarta.git
   cd KrishiVarta
   ```

2. **Install dependencies:**
   Because of legacy packages, run the following:
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Environment Configuration:**
   * Create a `.env` file in the root directory (you can copy `.env.example` if it exists).
   * Set your `EXPO_PUBLIC_GEMINI_API_KEY=your_key_here` to enable live voice interactions. (Leaving it blank automatically triggers fallback mock data flows to prevent UI blocking).

4. **Start the Metro Bundler:**
   ```bash
   npx expo start
   ```

5. **Run on Android (Native Build):**
   *(Note: The offline ONNX models require a custom development client / native build)*
   ```bash
   npx expo run:android --device
   ```

## 📁 Source Code Organization

*   **`/src/components/`**: Reusable UI including global Voice UI floating elements, dashboard cards, and mapping overlays.
*   **`/src/screens/`**: Primary app screens separated by domain space (Analytics, Hardware Integration, Weather, Marketplace, Authentication).
*   **`/src/services/`**: Singletons wrapping external APIs, offline DB managers, Gemini integrations, and the offline ML bridges.
*   **`/android_assets/`**: Pre-trained, quantized machine learning model files bundled for Android inference.
*   **`/android/.../inference/`**: Custom Kotlin Native Modules (`OnnxInferenceModule.kt`) establishing the offline AI bridge.

## 🔒 Security Best Practices
* **API Keys:** Never commit the `.env` file containing your real `EXPO_PUBLIC_GEMINI_API_KEY` to GitHub. The `.gitignore` is already configured to prevent this.
* **Offline Execution:** Local inferences keep sensitive crop and soil telemetry exactly where it belongs—on the farmer's device.

---
**Built for the future. Focused on the farmer.** 🌍
