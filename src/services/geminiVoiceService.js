/**
 * geminiVoiceService.js
 * 
 * PURPOSE:
 * - Handles audio transcription and navigation intent detection using Gemini API
 * - Processes voice commands and extracts navigation intent
 */

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

/**
 * Convert audio file to base64
 */
const audioToBase64 = async (audioUri) => {
  try {
    const response = await fetch(audioUri);
    const blob = await response.blob();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error('Error converting audio to base64:', error);
    throw error;
  }
};

/**
 * Process audio with Gemini and extract navigation intent
 */
export const processVoiceNavigation = async (audioUri) => {
  try {
    if (!GEMINI_API_KEY) {
      console.error('[Gemini] Missing EXPO_PUBLIC_GEMINI_API_KEY; voice navigation skipped');
      return {
        success: false,
        error: 'Missing Gemini API key',
        transcription: null,
        intent: null,
        confidence: 0,
      };
    }

    console.log('[Gemini] Starting voice processing...');
    console.log('[Gemini] Audio URI:', audioUri);

    // Convert audio to base64
    const audioBase64 = await audioToBase64(audioUri);
    console.log('[Gemini] Audio converted to base64, length:', audioBase64.length);

    // Prepare Gemini request
    const requestBody = {
      contents: [{
        parts: [
          {
            text: `You are a navigation assistant for KrishiVarta agriculture app.

TASK: Transcribe the user's voice command and identify which screen they want to navigate to.

COMPLETE LIST OF ALL AVAILABLE SCREENS:

1. DASHBOARD/HOME
   Route: "dashboard" or "home"
   Keywords: home, dashboard, main screen, main page, overview, start

2. ANALYTICS (Farm Data Overview)
   Route: "analytics"
   Keywords: analytics, farm analytics, statistics, data, farm data, insights, reports

3. IRRIGATION ANALYSIS (inside Analytics)
   Route: "irrigation"
   Keywords: irrigation, water, watering, drip irrigation, sprinkler, water management

4. SOIL HEALTH (inside Analytics)
   Route: "soil"
   Keywords: soil, soil health, soil test, nutrients, ph, nitrogen, phosphorus, fertility

5. CROP DISEASE (inside Analytics)
   Route: "crop"
   Keywords: crop, disease, plant disease, leaf disease, pest, plant health, infection

6. AGRI NEWS
   Route: "news"
   Keywords: news, agriculture news, updates, articles, headlines, agri news, latest news

7. AI ASSISTANT
   Route: "ai"
   Keywords: ai, assistant, ai assistant, chat, help, ask question, talk

8. MORE OPTIONS
   Route: "more"
   Keywords: more, more options, settings, menu, options

9. WEATHER INSIGHTS
   Route: "weather"
   Keywords: weather, forecast, temperature, rain, climate, weather report

10. MANDI PRICES
    Route: "mandi"
    Keywords: mandi, market, prices, mandi prices, market prices, rates, crop prices, selling

11. GOVERNMENT SCHEMES
    Route: "schemes"
    Keywords: schemes, government schemes, subsidy, benefits, farmer schemes, government programs

12. PROFILE
    Route: "profile"
    Keywords: profile, my profile, account, user profile, settings

13. HARDWARE INTEGRATION
    Route: "hardware"
    Keywords: hardware, devices, sensors, iot, add device, connect device

14. ADD HARDWARE
    Route: "addhardware"
    Keywords: add hardware, add device, new device, connect new device

15. MARKETPLACE
    Route: "marketplace"
    Keywords: marketplace, market, buy, sell, shop, store, purchase

16. FIELD MAPS
    Route: "fields"
    Keywords: fields, field map, farm map, mapping, my fields, view fields

RESPONSE FORMAT (JSON only, no extra text):
{
  "transcription": "exact words the user said",
  "intent": "route_name_from_list_above",
  "confidence": 0.85,
  "message": "Opening [Screen Name]"
}

If command is unclear:
{
  "transcription": "what user said",
  "intent": null,
  "confidence": 0.0,
  "message": "Could not understand which screen you want to open"
}

IMPORTANT: Match the user's intent to ONE screen from the list above. Be smart about variations like "show me", "open", "go to", "take me to", etc.`
          },
          {
            inlineData: {
              mimeType: 'audio/mp4',
              data: audioBase64
            }
          }
        ]
      }]
    };

    console.log('[Gemini] Sending request to API...');

    // Call Gemini API
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Gemini] API Error:', errorText);
      throw new Error(`Gemini API failed: ${response.status}`);
    }

    const data = await response.json();
    console.log('[Gemini] API Response:', JSON.stringify(data, null, 2));

    // Extract text from response
    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      throw new Error('No response from Gemini');
    }

    console.log('[Gemini] Generated text:', generatedText);

    // Parse JSON response
    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Could not parse Gemini response');
    }

    const result = JSON.parse(jsonMatch[0]);
    console.log('[Gemini] Parsed result:', result);

    return {
      success: true,
      transcription: result.transcription,
      intent: result.intent,
      confidence: result.confidence,
      message: result.message,
    };

  } catch (error) {
    console.error('[Gemini] Processing error:', error);
    return {
      success: false,
      error: error.message || 'Failed to process voice command',
      transcription: null,
      intent: null,
      confidence: 0,
    };
  }
};

/**
 * Map Gemini intent to navigation route
 * Routes MUST exactly match screen names defined in AppNavigator.js
 * 
 * Navigator Structure:
 * - MainStack (root stack)
 *   - MainTabs (bottom tab navigator)
 *     - Dashboard, AgriNews, AIAssistant, Analytics, More
 *   - WeatherInsights, HardwareIntegration, AddHardware, Marketplace,
 *     GovernmentSchemes, MandiPrices, FieldMaps, Profile
 */
export const getRouteFromIntent = (intent) => {
  const routeMap = {
    // ===== MAIN TAB SCREENS (Bottom Navigation) =====
    // These are NESTED inside MainTabs navigator
    home: { route: 'Dashboard', params: null, isNestedInTabs: true },
    dashboard: { route: 'Dashboard', params: null, isNestedInTabs: true },

    analytics: { route: 'Analytics', params: null, isNestedInTabs: true },

    news: { route: 'AgriNews', params: null, isNestedInTabs: true },

    ai: { route: 'AIAssistant', params: null, isNestedInTabs: true },

    more: { route: 'More', params: null, isNestedInTabs: true },

    // ===== ANALYTICS SUB-TABS (activeTab parameter) =====
    // These navigate to Analytics tab with specific activeTab
    irrigation: { route: 'Analytics', params: { activeTab: 'irrigation' }, isNestedInTabs: true },
    soil: { route: 'Analytics', params: { activeTab: 'soil' }, isNestedInTabs: true },
    crop: { route: 'Analytics', params: { activeTab: 'crop' }, isNestedInTabs: true },

    // ===== MODAL/DETAIL SCREENS (MainStack screens) =====
    // These are direct children of MainStack, not nested in tabs
    weather: { route: 'WeatherInsights', params: null, isNestedInTabs: false },

    mandi: { route: 'MandiPrices', params: null, isNestedInTabs: false },

    schemes: { route: 'GovernmentSchemes', params: null, isNestedInTabs: false },

    profile: { route: 'Profile', params: null, isNestedInTabs: false },

    hardware: { route: 'HardwareIntegration', params: null, isNestedInTabs: false },

    addhardware: { route: 'AddHardware', params: null, isNestedInTabs: false },

    marketplace: { route: 'Marketplace', params: null, isNestedInTabs: false },

    fields: { route: 'FieldMaps', params: null, isNestedInTabs: false },
  };

  console.log('[Route Map] Looking up intent:', intent);
  const result = routeMap[intent] || null;
  console.log('[Route Map] Result:', result);

  return result;
};
