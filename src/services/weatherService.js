/**
 * weatherService.js
 * 
 * PURPOSE:
 * - Handles all weather-related API calls and data processing
 * - Fetches current weather, forecasts, and weather-based recommendations
 * 
 * CONTENTS:
 * - getCurrentWeather(): Fetches current weather for user location
 * - getFiveDayForecast(): Retrieves 5-day weather forecast
 * - getWeatherRecommendations(): Gets AI-generated farming recommendations
 * - getWeatherAlerts(): Fetches weather alerts and warnings
 * 
 * IMPORTANT:
 * - Uses mock data for all weather endpoints (no live API calls)
 * - Caches weather data for 30 minutes to reduce processing
 * - Handles location permissions and errors gracefully
 * - Returns weather data in farmer-friendly format with metric units
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

// Cache keys and duration
const WEATHER_CACHE_KEY = '@KrishiVarta:weatherData';
const FORECAST_CACHE_KEY = '@KrishiVarta:forecastData';
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes in milliseconds

// Mock weather data used across the app (no API calls)
const MOCK_WEATHER = {
  temperature: 29,
  humidity: 62,
  windSpeed: 12,
  rainfall: 0,
  condition: 'Sunny',
  description: 'Clear skies with mild breeze',
  icon: 'wb-sunny',
};

const MOCK_FORECAST = [
  { day: 'Mon', temperature: 30, condition: 'Sunny', rainfall: 0, icon: 'wb-sunny' },
  { day: 'Tue', temperature: 31, condition: 'Partly Cloudy', rainfall: 0, icon: 'wb-cloudy' },
  { day: 'Wed', temperature: 28, condition: 'Cloudy', rainfall: 2, icon: 'cloud' },
  { day: 'Thu', temperature: 27, condition: 'Light Rain', rainfall: 6, icon: 'grain' },
  { day: 'Fri', temperature: 29, condition: 'Sunny', rainfall: 0, icon: 'wb-sunny' },
];

const MOCK_RECOMMENDATIONS = {
  irrigation: 'Irrigate in the early morning to reduce evaporation.',
  cropProtection: 'Monitor for pests after cloudy days; apply neem spray if needed.',
  harvesting: 'Good window for harvesting in the next 2 days.',
  general: 'Maintain soil moisture and avoid over-watering during dry afternoons.',
};

const MOCK_ALERTS = [
  { id: 'alert-1', title: 'Heat Advisory', message: 'High temperature expected at noon.', severity: 'Medium' },
];

/**
 * Checks if cached data is still valid
 * @param {number} timestamp - Cache timestamp
 * @returns {boolean} - True if cache is still valid
 */
const isCacheValid = (timestamp) => {
  return Date.now() - timestamp < CACHE_DURATION;
};

/**
 * Fetches current weather conditions for specified location
 * @param {Object} location - Location coordinates
 * @param {number} location.latitude - Latitude
 * @param {number} location.longitude - Longitude
 * @returns {Promise<Object>} - Response with current weather data
 */
const getCurrentWeather = async (location) => {
  try {
    // Try to get from cache first
    const cachedData = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
    if (cachedData) {
      const { data, timestamp } = JSON.parse(cachedData);
      if (isCacheValid(timestamp)) {
        return { success: true, data, fromCache: true };
      }
    }

    // Use mock data (no API call)
    const weatherData = { ...MOCK_WEATHER };

    // Cache the data
    await AsyncStorage.setItem(
      WEATHER_CACHE_KEY,
      JSON.stringify({ data: weatherData, timestamp: Date.now() })
    );

    return {
      success: true,
      data: weatherData,
      fromCache: false,
    };
  } catch (error) {
    console.error('Get current weather error:', error);
    
    // Try to return cached data even if expired
    try {
      const cachedData = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
      if (cachedData) {
        const { data } = JSON.parse(cachedData);
        return { success: true, data, fromCache: true, stale: true };
      }
    } catch (cacheError) {
      console.error('Cache retrieval error:', cacheError);
    }

    return {
      success: false,
      message: 'Failed to fetch weather data',
    };
  }
};

/**
 * Fetches 5-day weather forecast
 * @param {Object} location - Location coordinates
 * @returns {Promise<Object>} - Response with forecast data array
 */
const getFiveDayForecast = async (location) => {
  try {
    // Try to get from cache first
    const cachedData = await AsyncStorage.getItem(FORECAST_CACHE_KEY);
    if (cachedData) {
      const { data, timestamp } = JSON.parse(cachedData);
      if (isCacheValid(timestamp)) {
        return { success: true, data, fromCache: true };
      }
    }

    // Use mock data (no API call)
    const forecastData = [...MOCK_FORECAST];

    // Cache the data
    await AsyncStorage.setItem(
      FORECAST_CACHE_KEY,
      JSON.stringify({ data: forecastData, timestamp: Date.now() })
    );

    return {
      success: true,
      data: forecastData,
      fromCache: false,
    };
  } catch (error) {
    console.error('Get forecast error:', error);
    
    // Try to return cached data even if expired
    try {
      const cachedData = await AsyncStorage.getItem(FORECAST_CACHE_KEY);
      if (cachedData) {
        const { data } = JSON.parse(cachedData);
        return { success: true, data, fromCache: true, stale: true };
      }
    } catch (cacheError) {
      console.error('Cache retrieval error:', cacheError);
    }

    return {
      success: false,
      message: 'Failed to fetch forecast data',
    };
  }
};

/**
 * Fetches AI-generated weather-based farming recommendations
 * @param {Object} weatherData - Current weather data
 * @param {Array} crops - User's current crops
 * @returns {Promise<Object>} - Response with recommendations
 */
const getWeatherRecommendations = async (weatherData, crops) => {
  try {
    return {
      success: true,
      data: { ...MOCK_RECOMMENDATIONS },
    };
  } catch (error) {
    console.error('Get weather recommendations error:', error);
    return {
      success: false,
      message: 'Failed to fetch recommendations',
    };
  }
};

/**
 * Fetches weather alerts and warnings for the area
 * @param {Object} location - Location coordinates
 * @returns {Promise<Object>} - Response with alerts array
 */
const getWeatherAlerts = async (location) => {
  try {
    return {
      success: true,
      data: [...MOCK_ALERTS],
    };
  } catch (error) {
    console.error('Get weather alerts error:', error);
    return {
      success: false,
      message: 'Failed to fetch weather alerts',
    };
  }
};

export const weatherService = {
  getCurrentWeather,
  getFiveDayForecast,
  getWeatherRecommendations,
  getWeatherAlerts,
};
