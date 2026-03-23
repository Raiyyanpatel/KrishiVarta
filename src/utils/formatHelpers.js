/**
 * formatHelpers.js
 * 
 * PURPOSE:
 * - Provides formatting utilities for various data types
 * - Ensures consistent data presentation across the app
 * 
 * CONTENTS:
 * - formatCurrency(): Formats numbers as currency (INR)
 * - formatNumber(): Formats numbers with proper separators
 * - formatPercentage(): Formats values as percentages
 * - formatTemperature(): Formats temperature with unit
 * - formatArea(): Formats land area with appropriate unit
 * - capitalizeFirst(): Capitalizes first letter of string
 * 
 * IMPORTANT:
 * - All currency is displayed in Indian Rupees (₹)
 * - Uses Indian numbering system (lakhs, crores)
 * - Temperature in Celsius for farmers
 * - Area in acres/hectares based on region
 */

/**
 * Formats a number as Indian Rupees currency
 * @param {number} amount - Amount to format
 * @param {boolean} includeSymbol - Whether to include ₹ symbol
 * @returns {string} - Formatted currency string
 */
export const formatCurrency = (amount, includeSymbol = true) => {
  if (amount === null || amount === undefined) return '—';

  const formatted = new Intl.NumberFormat('en-IN', {
    style: includeSymbol ? 'currency' : 'decimal',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  return formatted;
};

/**
 * Formats a number with Indian numbering system
 * @param {number} number - Number to format
 * @returns {string} - Formatted number string
 */
export const formatNumber = (number) => {
  if (number === null || number === undefined) return '—';

  return new Intl.NumberFormat('en-IN').format(number);
};

/**
 * Formats a value as percentage
 * @param {number} value - Value to format (0-100 or 0-1)
 * @param {boolean} isDecimal - If true, treats value as decimal (0-1)
 * @returns {string} - Formatted percentage string
 */
export const formatPercentage = (value, isDecimal = false) => {
  if (value === null || value === undefined) return '—';

  const percentage = isDecimal ? value * 100 : value;
  return `${percentage.toFixed(1)}%`;
};

/**
 * Formats temperature with Celsius unit
 * @param {number} temperature - Temperature value
 * @param {boolean} includeUnit - Whether to include °C
 * @returns {string} - Formatted temperature string
 */
export const formatTemperature = (temperature, includeUnit = true) => {
  if (temperature === null || temperature === undefined) return '—';

  const formatted = Math.round(temperature);
  return includeUnit ? `${formatted}°C` : `${formatted}`;
};

/**
 * Formats land area with appropriate unit
 * @param {number} area - Area in acres
 * @param {string} unit - Unit to display ('acres' or 'hectares')
 * @returns {string} - Formatted area string
 */
export const formatArea = (area, unit = 'acres') => {
  if (area === null || area === undefined) return '—';

  if (unit === 'hectares') {
    // Convert acres to hectares (1 acre = 0.404686 hectares)
    const hectares = (area * 0.404686).toFixed(2);
    return `${hectares} ha`;
  }

  return `${area.toFixed(2)} acres`;
};

/**
 * Formats weight with appropriate unit
 * @param {number} weight - Weight in kg
 * @param {boolean} useQuintals - If true, displays in quintals for large values
 * @returns {string} - Formatted weight string
 */
export const formatWeight = (weight, useQuintals = true) => {
  if (weight === null || weight === undefined) return '—';

  if (useQuintals && weight >= 100) {
    // Convert to quintals (1 quintal = 100 kg)
    const quintals = (weight / 100).toFixed(2);
    return `${quintals} quintals`;
  }

  return `${weight.toFixed(2)} kg`;
};

/**
 * Capitalizes the first letter of a string
 * @param {string} str - String to capitalize
 * @returns {string} - Capitalized string
 */
export const capitalizeFirst = (str) => {
  if (!str || typeof str !== 'string') return '';

  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Truncates text to specified length with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;

  return text.substring(0, maxLength).trim() + '...';
};

/**
 * Formats phone number to standard Indian format
 * @param {string} phone - Phone number (10 digits)
 * @returns {string} - Formatted phone number
 */
export const formatPhoneNumber = (phone) => {
  if (!phone) return '';

  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');

  // Format as: +91 XXXXX XXXXX
  if (cleaned.length === 10) {
    return `+91 ${cleaned.substring(0, 5)} ${cleaned.substring(5)}`;
  }

  return phone;
};
