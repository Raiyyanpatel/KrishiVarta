/**
 * strings.js
 * 
 * PURPOSE:
 * - Centralized storage for all app strings and text content
 * - Facilitates easy localization and text management
 * 
 * CONTENTS:
 * - APP: General app strings
 * - AUTH: Authentication related strings
 * - DASHBOARD: Dashboard screen strings
 * - WEATHER: Weather related strings
 * - FIELDS: Field management strings
 * - TASKS: Task management strings
 * - AI_ASSISTANT: AI assistant strings
 * - MARKETPLACE: Marketplace strings
 * - SCHEMES: Government schemes strings
 * - ERRORS: Error messages
 * - VALIDATION: Validation messages
 * 
 * IMPORTANT:
 * - Never hardcode strings in components - always use these constants
 * - This makes localization to regional languages easier
 * - Organized by feature for easy maintenance
 */

export const APP = {
    NAME: 'KrishiVarta',
    TAGLINE: 'Your Smart Farming Assistant',
};

export const AUTH = {
    SIGN_IN: 'Sign In',
    SIGN_UP: 'Sign Up',
    EMAIL: 'Email',
    PASSWORD: 'Password',
    FORGOT_PASSWORD: 'Forgot Password?',
    DONT_HAVE_ACCOUNT: "Don't have an account?",
    ALREADY_HAVE_ACCOUNT: 'Already have an account?',
    SIGN_IN_BUTTON: 'Sign In',
    SIGN_UP_BUTTON: 'Sign Up',
    LOGOUT: 'Logout',
    SEND_RESET_LINK: 'Send Reset Link',
    BACK_TO_SIGN_IN: 'Back to Sign In',
    FORGOT_PASSWORD_DESC: "Enter your email address and we'll send you a link to reset your password.",
};

export const DASHBOARD = {
    WELCOME_BACK: 'Welcome back',
    TODAYS_WEATHER: "Today's Weather",
    QUICK_ACCESS: 'Quick Access',
    YOUR_FIELDS: 'Your Fields',
    AI_INSIGHTS: 'AI Insights',
    UPCOMING_TASKS: 'Upcoming Tasks',
    VIEW_ALL: 'View All',
};

export const QUICK_ACCESS_ITEMS = {
    WEATHER: 'Weather',
    IRRIGATION: 'Irrigation',
    CROP_MANAGEMENT: 'Crop Management',
    ANALYTICS: 'Analytics',
    FIELD_MAPS: 'Field Maps',
    AI_ASSISTANT: 'AI Assistant',
    HARDWARE: 'Hardware',
    RESOURCES: 'Resources',
};

export const WEATHER = {
    TEMPERATURE: 'Temperature',
    HUMIDITY: 'Humidity',
    WIND_SPEED: 'Wind Speed',
    RAINFALL: 'Rainfall',
    FORECAST: 'Weather Forecast',
    FIVE_DAY_FORECAST: '5-Day Forecast',
    RECOMMENDATIONS: 'Recommendations',
    IRRIGATION_RECOMMENDATION: 'Irrigation Recommendation',
    CROP_PROTECTION: 'Crop Protection',
    HARVESTING: 'Harvesting',
    LOADING: "Loading weather insights...",
    RAIN: "Rain",
    ALERTS: "Alerts"
};

export const FIELDS = {
    FIELD_NAME: 'Field Name',
    CROP_TYPE: 'Crop Type',
    FIELD_SIZE: 'Field Size',
    STATUS: 'Status',
    HEALTH: 'Health',
    PLANTING_DATE: 'Planting Date',
    EXPECTED_HARVEST: 'Expected Harvest',
    IRRIGATION_STATUS: 'Irrigation Status',
    LAST_IRRIGATED: 'Last Irrigated',
    FIELD_MAPPING: 'Field Mapping',
};

export const FIELD_STATUS = {
    GOOD: 'Good',
    NEEDS_ATTENTION: 'Needs Attention',
    EXCELLENT: 'Excellent',
    FAIR: 'Fair',
    POOR: 'Poor',
};

export const TASKS = {
    PRIORITY: 'Priority',
    HIGH: 'High',
    MEDIUM: 'Medium',
    LOW: 'Low',
    DUE_DATE: 'Due Date',
    COMPLETED: 'Completed',
    PENDING: 'Pending',
    MARK_COMPLETE: 'Mark as Complete',
    // Task titles
    IRRIGATION_CHECK: 'Irrigation Check',
    APPLY_FERTILIZER: 'Apply Fertilizer',
    PEST_INSPECTION: 'Pest Inspection',
    // Field names
    NORTH_FIELD: 'North Field',
    SOUTH_FIELD: 'South Field',
};

export const AI_ASSISTANT = {
    TITLE: 'AI Assistant',
    GREETING: 'Hello! How can I help you today?',
    TYPE_MESSAGE: 'Type your message...',
    SEND: 'Send',
    VOICE_INPUT: 'Voice Input',
    REPORT_FIELD_DATA: 'Report Field Data',
    SOIL_MOISTURE: 'Soil Moisture (%)',
    CROP_HEALTH: 'Crop Health',
    SUBMIT_REPORT: 'Submit Report',
    LISTENING: 'Listening...',
    TAP_TO_SPEAK: 'Tap to Speak',
};

export const CROP_HEALTH_OPTIONS = {
    EXCELLENT: 'Excellent',
    GOOD: 'Good',
    FAIR: 'Fair',
    POOR: 'Poor',
};

export const ANALYTICS = {
    TITLE: 'Farm Analytics',
    YIELD_TRENDS: 'Yield Trends',
    WATER_USAGE: 'Water Usage',
    TIME_PERIOD: 'Time Period',
    SIX_MONTHS: '6 Months',
    ONE_YEAR: '1 Year',
    EXPORT_DATA: 'Export Data',
};

export const HARDWARE = {
    TITLE: 'Hardware Integration',
    CONNECTED_DEVICES: 'Connected Devices',
    DEVICE_NAME: 'Device Name',
    STATUS: 'Status',
    BATTERY_LEVEL: 'Battery Level',
    ONLINE: 'Online',
    OFFLINE: 'Offline',
    ADD_DEVICE: 'Add Device',
    DEVICE_SETTINGS: 'Device Settings',
    LAST_SYNC: 'Last Sync',
    NO_DEVICES: 'No devices connected',
};

export const MARKETPLACE = {
    TITLE: 'Farm Resources',
    SEARCH: 'Search products...',
    CATEGORIES: 'Categories',
    FERTILIZERS: 'Fertilizers',
    SEEDS: 'Seeds',
    PESTICIDES: 'Pesticides',
    EQUIPMENT: 'Equipment',
    IN_STOCK: 'In Stock',
    LIMITED_STOCK: 'Limited Stock',
    OUT_OF_STOCK: 'Out of Stock',
    ADD_TO_CART: 'Add to Cart',
    PRICE: 'Price',
    PRICE: 'Price',
    CART: 'Cart',
    COMING_SOON: 'Marketplace Coming Soon',
};

export const SCHEMES = {
    TITLE: 'Government Schemes',
    ELIGIBILITY: 'Eligibility',
    REQUIRED_DOCUMENTS: 'Required Documents',
    APPLY: 'Apply',
    LEARN_MORE: 'Learn More',
    APPLICATION_STATUS: 'Application Status',
    NATIONAL_SCHEMES: 'National Schemes',
    STATE_SCHEMES: 'State Schemes',
};

export const ERRORS = {
    GENERIC: 'Something went wrong. Please try again.',
    NETWORK: 'Network error. Please check your connection.',
    AUTHENTICATION: 'Authentication failed. Please sign in again.',
    INVALID_CREDENTIALS: 'Invalid email or password.',
    PERMISSION_DENIED: 'Permission denied. Please enable required permissions.',
    LOCATION_UNAVAILABLE: 'Unable to get your location.',
    NO_DATA: 'No data available.',
};

export const VALIDATION = {
    EMAIL_REQUIRED: 'Email is required',
    EMAIL_INVALID: 'Please enter a valid email',
    PASSWORD_REQUIRED: 'Password is required',
    PASSWORD_MIN_LENGTH: 'Password must be at least 6 characters',
    FIELD_REQUIRED: 'This field is required',
};

export const COMMON = {
    LOADING: 'Loading...',
    SAVE: 'Save',
    CANCEL: 'Cancel',
    DELETE: 'Delete',
    EDIT: 'Edit',
    DONE: 'Done',
    BACK: 'Back',
    NEXT: 'Next',
    SUBMIT: 'Submit',
    SEARCH: 'Search',
    FILTER: 'Filter',
    SORT: 'Sort',
    REFRESH: 'Refresh',
    OK: 'OK',
    YES: 'Yes',
    NO: 'No',
};
