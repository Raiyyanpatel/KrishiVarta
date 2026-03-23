/**
 * theme.js
 * 
 * PURPOSE:
 * - Centralized theme configuration for consistent styling across the app
 * - All design tokens including colors, spacing, typography, and shadows
 * 
 * CONTENTS:
 * - COLORS: Complete color palette for light theme
 * - SPACING: Consistent spacing values
 * - FONTS: Typography configuration (sizes, weights, families)
 * - SHADOWS: Elevation and shadow styles
 * - BORDER_RADIUS: Standard border radius values
 * 
 * IMPORTANT:
 * - ALL components must use these constants instead of hardcoded values
 * - This ensures consistent design and easy theme updates
 * - Named exports allow importing only what's needed
 */

export const COLORS = {
    // Primary colors for farm/agriculture theme
    PRIMARY: '#2E7D32',        // Green - main brand color
    PRIMARY_DARK: '#1B5E20',   // Darker green for emphasis
    PRIMARY_LIGHT: '#66BB6A',  // Light green for accents

    // Secondary colors
    SECONDARY: '#FF9800',      // Orange - for warnings/attention
    SECONDARY_DARK: '#F57C00', // Dark orange
    SECONDARY_LIGHT: '#FFB74D', // Light orange

    // Status colors
    SUCCESS: '#4CAF50',        // Green for success states
    ERROR: '#F44336',          // Red for errors
    WARNING: '#FFC107',        // Yellow/amber for warnings
    INFO: '#2196F3',           // Blue for information

    // Weather condition colors
    WEATHER_SUNNY: '#FFB300',
    WEATHER_RAINY: '#42A5F5',
    WEATHER_CLOUDY: '#90A4AE',

    // Priority colors for tasks
    PRIORITY_HIGH: '#F44336',
    PRIORITY_MEDIUM: '#FF9800',
    PRIORITY_LOW: '#4CAF50',

    // Field health colors
    HEALTH_EXCELLENT: '#4CAF50',
    HEALTH_GOOD: '#8BC34A',
    HEALTH_FAIR: '#FFC107',
    HEALTH_POOR: '#FF5722',
    HEALTH_NEEDS_ATTENTION: '#F44336',

    // Neutral colors
    BACKGROUND: '#F5F5F5',     // Light gray background
    BACKGROUND_LIGHT: '#FFFFFF', // White
    BACKGROUND_DARK: '#E0E0E0',  // Darker gray

    // Text colors
    TEXT_PRIMARY: '#212121',   // Almost black for main text
    TEXT_SECONDARY: '#757575', // Gray for secondary text
    TEXT_DISABLED: '#BDBDBD',  // Light gray for disabled text
    TEXT_ON_PRIMARY: '#FFFFFF', // White text on primary color

    // Border colors
    BORDER: '#E0E0E0',
    BORDER_DARK: '#BDBDBD',

    // Card and surface colors
    CARD_BACKGROUND: '#FFFFFF',
    CARD_SHADOW: 'rgba(0, 0, 0, 0.1)',

    // Device status colors
    DEVICE_ONLINE: '#4CAF50',
    DEVICE_OFFLINE: '#9E9E9E',

    // Stock status colors
    STOCK_IN: '#4CAF50',
    STOCK_LIMITED: '#FF9800',
    STOCK_OUT: '#F44336',
};

export const SPACING = {
    EXTRA_SMALL: 4,
    SMALL: 8,
    MEDIUM: 16,
    LARGE: 24,
    EXTRA_LARGE: 32,
    EXTRA_LARGE: 32,
    HUGE: 48,
    BOTTOM_NAV: 120, // Height of bottom nav (70) + margin (20) + buffer (30)
};

export const FONTS = {
    SIZE: {
        TINY: 10,
        SMALL: 12,
        MEDIUM: 14,
        REGULAR: 16,
        LARGE: 18,
        EXTRA_LARGE: 20,
        TITLE: 24,
        HEADING: 28,
        DISPLAY: 32,
    },
    WEIGHT: {
        LIGHT: '300',
        REGULAR: '400',
        MEDIUM: '500',
        SEMIBOLD: '600',
        BOLD: '700',
    },
    FAMILY: {
        REGULAR: 'System',
        MEDIUM: 'System',
        BOLD: 'System',
    },
};

export const SHADOWS = {
    SMALL: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    MEDIUM: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
    },
    LARGE: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 6,
    },
};

export const BORDER_RADIUS = {
    SMALL: 4,
    MEDIUM: 8,
    LARGE: 12,
    EXTRA_LARGE: 16,
    ROUND: 999, // For circular elements
};

export const ICON_SIZES = {
    TINY: 16,
    SMALL: 20,
    MEDIUM: 24,
    LARGE: 32,
    EXTRA_LARGE: 48,
};

export const BUTTON_HEIGHTS = {
    SMALL: 32,
    MEDIUM: 40,
    LARGE: 48,
};
