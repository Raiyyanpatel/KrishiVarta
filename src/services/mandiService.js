/**
 * mandiService.js
 * 
 * PURPOSE:
 * - Fetch commodity prices from Open Government Data (OGD) Platform India
 * - Provides market price data for various crops across mandis
 * 
 * API DETAILS:
 * - Provider: OGD Platform India
 * - Endpoint: https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070
 * - Authentication: API Key (query parameter)
 * - Response: JSON format with records array
 * 
 * DATA FIELDS:
 * - state, district, market, commodity
 * - modal_price (primary price indicator)
 * - max_price, min_price (price range)
 * - arrival_date
 */

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070';
const CACHE_KEY = '@KrishiVarta:mandiPrices';

// Note: In production, get this from environment variable
// For now using the provided API key
const API_KEY = process.env.EXPO_PUBLIC_MANDI_API_KEY || '579b464db66ec23bdd00000103901e0a66914d7d71be9e351d45fa0d';

/**
 * Fetch mandi prices with optional filters
 * @param {Object} filters - { state, district, market, commodity }
 * @param {Number} limit - Number of records to fetch
 * @param {Number} offset - Pagination offset
 * @returns {Promise} API response with records
 */
export const fetchMandiPrices = async (filters = {}, limit = 50, offset = 0) => {
    try {
        const params = {
            'api-key': API_KEY,
            format: 'json',
            limit: limit,
            offset: offset,
        };

        // Add filters if provided
        if (filters.state) {
            params['filters[state]'] = filters.state;
        }
        if (filters.district) {
            params['filters[district]'] = filters.district;
        }
        if (filters.market) {
            params['filters[market]'] = filters.market;
        }
        if (filters.commodity) {
            params['filters[commodity]'] = filters.commodity;
        }

        const response = await axios.get(BASE_URL, { params });

        // Cache the response for offline access
        if (response.data && response.data.records) {
            await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(response.data));
        }

        return {
            success: true,
            data: response.data.records || [],
            total: response.data.total || 0,
            count: response.data.count || 0,
        };
    } catch (error) {
        console.error('Error fetching mandi prices:', error);

        // Try to load cached data
        try {
            const cachedData = await AsyncStorage.getItem(CACHE_KEY);
            if (cachedData) {
                const parsed = JSON.parse(cachedData);
                return {
                    success: true,
                    data: parsed.records || [],
                    fromCache: true,
                    error: 'Using cached data due to network error',
                };
            }
        } catch (cacheError) {
            console.error('Error loading cached data:', cacheError);
        }

        return {
            success: false,
            error: error.message || 'Failed to fetch mandi prices',
            data: [],
        };
    }
};

/**
 * Get list of unique states from cached data
 * Helps populate filter dropdowns
 */
export const getAvailableStates = async () => {
    try {
        const cachedData = await AsyncStorage.getItem(CACHE_KEY);
        if (cachedData) {
            const parsed = JSON.parse(cachedData);
            const states = [...new Set(parsed.records?.map(r => r.state) || [])];
            return states.filter(Boolean).sort();
        }
        return [];
    } catch (error) {
        console.error('Error getting states:', error);
        return [];
    }
};

/**
 * Get list of unique commodities
 */
export const getAvailableCommodities = async () => {
    try {
        const cachedData = await AsyncStorage.getItem(CACHE_KEY);
        if (cachedData) {
            const parsed = JSON.parse(cachedData);
            const commodities = [...new Set(parsed.records?.map(r => r.commodity) || [])];
            return commodities.filter(Boolean).sort();
        }
        return [];
    } catch (error) {
        console.error('Error getting commodities:', error);
        return [];
    }
};

export default {
    fetchMandiPrices,
    getAvailableStates,
    getAvailableCommodities,
};
