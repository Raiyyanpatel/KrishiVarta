/**
 * apiConfig.js
 * 
 * PURPOSE:
 * - Centralized API configuration for the entire application
 * - Stores API endpoints, timeouts, and API keys
 * 
 * CONTENTS:
 * - BASE_URL: Main API server URL
 * - TIMEOUT: Request timeout duration
 * - API_KEYS: Third-party API keys (weather, maps, etc.)
 * - ENDPOINTS: All API endpoint paths
 * 
 * IMPORTANT:
 * - Change BASE_URL for production deployment
 * - Never commit real API keys to version control
 * - Use environment variables for sensitive data in production
 * - All services should import config from this file
 */

// API Base URLs
const API_BASE_URL = __DEV__
  ? 'http://10.0.2.2:3000/api' // Android emulator localhost
  : 'https://api.krishivarta.com/api'; // Production URL

export const API_CONFIG = {
  // Main API server
  BASE_URL: API_BASE_URL,
  
  // Request timeout (30 seconds)
  TIMEOUT: 30000,
  
  // API Keys for third-party services
  API_KEYS: {
    WEATHER: 'your_openweathermap_api_key_here',
    MAPS: 'your_google_maps_api_key_here',
  },
  
  // Endpoint paths
  ENDPOINTS: {
    // Authentication
    AUTH: {
      LOGIN: '/auth/login',
      REGISTER: '/auth/register',
      LOGOUT: '/auth/logout',
      FORGOT_PASSWORD: '/auth/forgot-password',
      VERIFY_TOKEN: '/auth/verify',
    },
    
    // Farm data
    FARM: {
      FIELDS: '/fields',
      FIELD_DETAIL: (id) => `/fields/${id}`,
      TASKS: '/tasks',
      TASK_DETAIL: (id) => `/tasks/${id}`,
    },
    
    // Weather
    WEATHER: {
      CURRENT: '/weather/current',
      FORECAST: '/weather/forecast',
      RECOMMENDATIONS: '/weather/recommendations',
      ALERTS: '/weather/alerts',
    },
    
    // AI Assistant
    AI: {
      CHAT: '/ai/chat',
      VOICE: '/ai/voice',
      FIELD_REPORT: '/ai/field-report',
      HISTORY: '/ai/history',
    },
    
    // Analytics
    ANALYTICS: {
      YIELD: '/analytics/yield',
      WATER_USAGE: '/analytics/water',
      TRENDS: '/analytics/trends',
    },
    
    // Hardware
    HARDWARE: {
      DEVICES: '/hardware/devices',
      DEVICE_DETAIL: (id) => `/hardware/devices/${id}`,
      DEVICE_STATUS: (id) => `/hardware/devices/${id}/status`,
    },
    
    // Marketplace
    MARKETPLACE: {
      PRODUCTS: '/marketplace/products',
      CATEGORIES: '/marketplace/categories',
      CART: '/marketplace/cart',
    },
    
    // Government Schemes
    SCHEMES: {
      LIST: '/schemes',
      DETAIL: (id) => `/schemes/${id}`,
      APPLY: '/schemes/apply',
    },
  },
};
