/**
 * voiceNavigationService.js
 * 
 * PURPOSE:
 * - Handles voice-based navigation throughout the app
 * - Detects user intent from voice input and routes to appropriate screens
 * - Supports all routes and sub-sections
 */

const NAVIGATION_INTENTS = {
  // Dashboard/Home
  home: {
    keywords: ['home', 'dashboard', 'main', 'main screen', 'start', 'beginning'],
    route: 'Dashboard',
    params: null,
  },
  
  // Analytics - Main
  analytics: {
    keywords: ['analytics', 'analysis', 'statistics', 'stats', 'data', 'insights'],
    route: 'Analytics',
    params: { tab: null },
  },
  
  // Analytics - Irrigation
  irrigation: {
    keywords: ['irrigation', 'water', 'watering', 'irrigate', 'water requirement', 'irrigation need'],
    route: 'Analytics',
    params: { tab: 'irrigation' },
  },
  
  // Analytics - Soil Health
  soil: {
    keywords: ['soil', 'soil health', 'soil analysis', 'nutrients', 'soil test', 'ph', 'fertility'],
    route: 'Analytics',
    params: { tab: 'soil' },
  },
  
  // Analytics - Crop Disease
  crop: {
    keywords: ['crop', 'disease', 'crop disease', 'pest', 'plant health', 'leaf', 'infection'],
    route: 'Analytics',
    params: { tab: 'crop' },
  },
  
  // News
  news: {
    keywords: ['news', 'agri news', 'agriculture news', 'updates', 'latest news', 'headlines'],
    route: 'AgriNews',
    params: null,
  },
  
  // AI Assistant
  ai: {
    keywords: ['ai', 'assistant', 'chat', 'help', 'ask', 'question'],
    route: 'AIAssistant',
    params: null,
  },
  
  // More/Settings
  more: {
    keywords: ['more', 'settings', 'options', 'profile', 'account', 'preferences'],
    route: 'More',
    params: null,
  },
  
  // Weather
  weather: {
    keywords: ['weather', 'forecast', 'temperature', 'rain', 'climate'],
    route: 'Weather',
    params: null,
  },
  
  // Market Prices
  market: {
    keywords: ['market', 'price', 'mandi', 'rates', 'selling'],
    route: 'MandiPrices',
    params: null,
  },
  
  // Government Schemes
  schemes: {
    keywords: ['scheme', 'schemes', 'government', 'subsidy', 'benefits', 'pm kisan'],
    route: 'GovernmentSchemes',
    params: null,
  },
};

/**
 * Detect navigation intent from user input
 */
export const detectNavigationIntent = (userInput) => {
  if (!userInput || typeof userInput !== 'string') {
    return null;
  }

  const input = userInput.toLowerCase().trim();
  
  // Check for each intent
  for (const [intentName, intentData] of Object.entries(NAVIGATION_INTENTS)) {
    for (const keyword of intentData.keywords) {
      if (input.includes(keyword)) {
        return {
          intent: intentName,
          route: intentData.route,
          params: intentData.params,
          confidence: calculateConfidence(input, keyword),
        };
      }
    }
  }
  
  return null;
};

/**
 * Calculate confidence score for intent detection
 */
const calculateConfidence = (input, keyword) => {
  // Exact match = high confidence
  if (input === keyword) return 1.0;
  
  // Starts with keyword = good confidence
  if (input.startsWith(keyword)) return 0.9;
  
  // Contains keyword = moderate confidence
  if (input.includes(keyword)) return 0.7;
  
  return 0.5;
};

/**
 * Parse action commands (like "show", "open", "go to")
 */
export const parseVoiceCommand = (userInput) => {
  if (!userInput) return null;
  
  const input = userInput.toLowerCase().trim();
  
  // Common navigation phrases
  const navigationPhrases = [
    'show me',
    'take me to',
    'go to',
    'open',
    'navigate to',
    'switch to',
    'display',
    'i want to see',
    'show',
  ];
  
  // Remove navigation phrases to extract intent
  let cleanedInput = input;
  for (const phrase of navigationPhrases) {
    cleanedInput = cleanedInput.replace(phrase, '').trim();
  }
  
  // Detect intent from cleaned input
  return detectNavigationIntent(cleanedInput);
};

/**
 * Get navigation action from user message
 */
export const getNavigationAction = (userMessage) => {
  // First try to parse as command
  let intent = parseVoiceCommand(userMessage);
  
  // If no command detected, try direct intent detection
  if (!intent) {
    intent = detectNavigationIntent(userMessage);
  }
  
  return intent;
};

/**
 * Generate navigation response message
 */
export const generateNavigationResponse = (intent) => {
  const responses = {
    home: 'Taking you to the home dashboard.',
    analytics: 'Opening analytics section.',
    irrigation: 'Showing irrigation analysis.',
    soil: 'Opening soil health analysis.',
    crop: 'Taking you to crop disease detection.',
    news: 'Opening agriculture news.',
    ai: 'Starting AI assistant.',
    more: 'Opening settings and options.',
    weather: 'Showing weather forecast.',
    market: 'Opening market prices.',
    schemes: 'Showing government schemes.',
  };
  
  return responses[intent] || 'Navigating to the requested page.';
};

/**
 * Check if message contains navigation intent
 */
export const hasNavigationIntent = (message) => {
  const action = getNavigationAction(message);
  return action !== null && action.confidence >= 0.5;
};
