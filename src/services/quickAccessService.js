/**
 * quickAccessService.js
 * 
 * PURPOSE:
 * - Centralized mock API for Quick Access screens (Dashboard shortcuts)
 * - Provides farmer-friendly demo data until real APIs are connected
 * 
 * API USAGE:
 * - quickAccessService.getWeatherInsights()
 * - quickAccessService.getIrrigationPlan()
 * - quickAccessService.getCropOverview()
 * - quickAccessService.getAnalyticsSummary()
 * - quickAccessService.getHardwareDevices()
 * - quickAccessService.getMarketplaceItems()
 * - quickAccessService.getAIAssistantTips()
 * 
 * SETUP (when real APIs are available):
 * 1) Configure base URL in src/config/apiConfig.js
 * 2) Replace mock data here with axios/fetch calls
 * 3) Keep the response shape: { success, data, message }
 * 
 * IMPORTANT:
 * - Safe for offline demos (Expo Go)
 * - All methods simulate network latency
 * - Each dataset includes clear descriptions for farmer UX
 */

const simulateApi = (data, message = 'ok') =>
  new Promise((resolve) =>
    setTimeout(() => resolve({ success: true, data, message }), 350)
  );

const mockWeatherInsights = {
  forecast: [
    { day: 'Mon', condition: 'sunny', min: 21, max: 33, rainChance: 5 },
    { day: 'Tue', condition: 'cloudy', min: 22, max: 30, rainChance: 20 },
    { day: 'Wed', condition: 'rainy', min: 20, max: 27, rainChance: 65 },
    { day: 'Thu', condition: 'cloudy', min: 21, max: 29, rainChance: 25 },
    { day: 'Fri', condition: 'sunny', min: 22, max: 32, rainChance: 10 },
  ],
  recommendations: [
    {
      title: 'Irrigate Early Morning',
      description: 'Water between 5–7 AM to reduce evaporation and save water.',
    },
    {
      title: 'Spray Protection Before Rain',
      description: 'Apply pest protection by Tuesday evening; rain likely on Wednesday.',
    },
    {
      title: 'Harvest Dry Crops First',
      description: 'Pick dry crops ahead of mid-week rain to avoid quality loss.',
    },
  ],
  alerts: [
    {
      level: 'warning',
      title: 'Rain Alert',
      description: '65% rain expected on Wednesday. Cover stored grains.',
    },
  ],
};

const mockIrrigationPlan = [
  {
    field: 'North Field',
    crop: 'Wheat',
    nextIrrigation: 'Tomorrow 6:00 AM',
    method: 'Drip',
    waterNeeded: '18,000 L',
    note: 'Moisture is low in top soil (0–10 cm).',
  },
  {
    field: 'South Field',
    crop: 'Mustard',
    nextIrrigation: 'Friday 6:30 AM',
    method: 'Sprinkler',
    waterNeeded: '12,500 L',
    note: 'Reduce duration by 10% due to upcoming rain.',
  },
];

const mockCropOverview = [
  {
    field: 'North Field',
    crop: 'Wheat',
    stage: 'Tillering',
    health: 'Good',
    pestRisk: 'Low',
    note: 'Nitrogen top-dress suggested this week.',
  },
  {
    field: 'South Field',
    crop: 'Mustard',
    stage: 'Flowering',
    health: 'Moderate',
    pestRisk: 'Medium',
    note: 'Scout for aphids near field edges.',
  },
  {
    field: 'East Plot',
    crop: 'Vegetables',
    stage: 'Harvest',
    health: 'Excellent',
    pestRisk: 'Low',
    note: 'Harvest window: next 4–5 days.',
  },
];

const mockAnalyticsSummary = {
  yieldTrend: {
    period: 'Last 6 months',
    change: '+8%',
    bestCrop: 'Wheat',
    worstCrop: 'Vegetables',
  },
  waterUsage: {
    period: 'Last 30 days',
    total: '240,000 L',
    efficiency: 'Good',
    savingTip: 'Use drip on South Field to save 12%.',
  },
  costSummary: {
    period: 'This season',
    inputCost: '₹1,20,000',
    revenue: '₹2,05,000',
    profit: '₹85,000',
  },
};

const mockHardwareDevices = [
  {
    id: 'HW-102',
    name: 'Soil Moisture Sensor',
    location: 'North Field',
    status: 'online',
    battery: 82,
    lastSync: '10 mins ago',
  },
  {
    id: 'HW-221',
    name: 'Weather Station',
    location: 'Main Shed',
    status: 'online',
    battery: 68,
    lastSync: '5 mins ago',
  },
  {
    id: 'HW-044',
    name: 'Pump Controller',
    location: 'South Field',
    status: 'offline',
    battery: 40,
    lastSync: '2 hours ago',
  },
];

const mockMarketplaceItems = [
  {
    id: 'MK-01',
    name: 'Urea 45kg',
    category: 'Fertilizer',
    price: '₹266',
    stock: 'In Stock',
    description: 'High nitrogen content for wheat and rice.',
  },
  {
    id: 'MK-02',
    name: 'Neem Oil 1L',
    category: 'Pesticide',
    price: '₹320',
    stock: 'Limited Stock',
    description: 'Organic pest control for vegetables.',
  },
  {
    id: 'MK-03',
    name: 'Wheat Seed (HD-2967) 40kg',
    category: 'Seed',
    price: '₹1,650',
    stock: 'In Stock',
    description: 'High yield, drought tolerant variety.',
  },
  {
    id: 'MK-04',
    name: 'Drip Kit (1 Acre)',
    category: 'Equipment',
    price: '₹9,500',
    stock: 'In Stock',
    description: 'Saves water and improves efficiency.',
  },
];

const mockAIAssistantTips = [
  {
    title: 'Soil Moisture Check',
    description: 'Measure moisture at 6–8 inch depth before irrigating.',
  },
  {
    title: 'Pest Watch',
    description: 'Inspect underside of leaves twice a week during flowering.',
  },
  {
    title: 'Market Tip',
    description: 'Local mandi rates for wheat are trending up this week.',
  },
];

export const quickAccessService = {
  getWeatherInsights: async () => simulateApi(mockWeatherInsights),
  getIrrigationPlan: async () => simulateApi(mockIrrigationPlan),
  getCropOverview: async () => simulateApi(mockCropOverview),
  getAnalyticsSummary: async () => simulateApi(mockAnalyticsSummary),
  getHardwareDevices: async () => simulateApi(mockHardwareDevices),
  getMarketplaceItems: async () => simulateApi(mockMarketplaceItems),
  getAIAssistantTips: async () => simulateApi(mockAIAssistantTips),
};
