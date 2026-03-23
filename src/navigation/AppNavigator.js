/**
 * AppNavigator.js
 * 
 * PURPOSE:
 * - Main navigation configuration for the entire KrishiVarta app
 * - Handles routing between authentication and main app flows
 * - Manages stack and tab navigation integration
 * 
 * CONTENTS:
 * - AuthStack: Navigation for unauthenticated users (SignIn, SignUp)
 * - MainStack: Navigation for authenticated users (Dashboard, other screens)
 * - Bottom tab navigator for primary app sections
 * - Root navigator that switches between Auth and Main based on auth state
 * 
 * IMPORTANT:
 * - Uses AuthContext to determine if user is authenticated
 * - Conditionally renders Auth or Main stack based on login state
 * - Bottom tabs include Dashboard, AI Assistant, Field Maps, and More
 * - All screen components are lazy loaded for performance
 */

import React, { useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Context
import { AuthContext } from '../context/AuthContext';
import { FarmProvider } from '../context/FarmContext';
import { LanguageContext } from '../context/LanguageContext';

// Screens - Authentication
import SignInScreen from '../screens/authentication/SignInScreen';
import SignUpScreen from '../screens/authentication/SignUpScreen';
import ForgotPasswordScreen from '../screens/authentication/ForgotPasswordScreen';

// Screens - Main App
import DashboardScreen from '../screens/dashboard/DashboardScreen';
import WeatherInsightsScreen from '../screens/weather/WeatherInsightsScreen';
import FieldMappingScreen from '../screens/fieldMapping/FieldMappingScreen';
import FarmAnalyticsScreen from '../screens/analytics/FarmAnalyticsScreen';
import AIAssistantScreen from '../screens/aiAssistant/AIAssistantScreen';
import HardwareIntegrationScreen from '../screens/hardware/HardwareIntegrationScreen';
import AddHardwareScreen from '../screens/hardware/AddHardwareScreen';
import MarketplaceScreen from '../screens/marketplace/MarketplaceScreen';
import GovernmentSchemesScreen from '../screens/schemes/GovernmentSchemesScreen';
import MandiPricesScreen from '../screens/mandi/MandiPricesScreen';
import MoreOptionsScreen from '../screens/more/MoreOptionsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import AgriNewsScreen from '../screens/news/AgriNewsScreen';
import GlobalVoiceAssistant from '../components/common/GlobalVoiceAssistant';

// Constants
import { COLORS, ICON_SIZES } from '../constants/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Authentication Stack Navigator
 * Contains all screens accessible to non-authenticated users
 */
const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: COLORS.BACKGROUND },
      }}
    >
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
};

/**
 * Bottom Tab Navigator
 * Primary navigation for authenticated users
 * Contains main app sections with a prominent AI Assistant button in center
 */
const MainTabs = () => {
  const insets = useSafeAreaInsets();
  const { strings } = React.useContext(LanguageContext);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.BACKGROUND }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarShowLabel: true,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            switch (route.name) {
              case 'Dashboard':
                iconName = 'dashboard';
                break;
              case 'AgriNews':
                iconName = 'article';
                break;
              case 'AIAssistant':
                iconName = 'mic';
                break;
              case 'Analytics':
                iconName = 'analytics';
                break;
              case 'More':
                iconName = 'menu';
                break;
              default:
                iconName = 'help';
            }

            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: COLORS.PRIMARY,
          tabBarInactiveTintColor: COLORS.TEXT_SECONDARY,
          tabBarStyle: {
            position: 'absolute',
            bottom: Math.max(insets.bottom, 20),
            left: 20,
            right: 20,
            elevation: 5, // Reduced elevation to minimize heavy shadow
            backgroundColor: '#ffffff',

            height: 70,
            borderTopWidth: 0,
            shadowColor: '#ffffffff',
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.1, // Softer shadow
            shadowRadius: 4,
            paddingBottom: 10, // Adjust for centering labels
            paddingTop: 10,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            marginBottom: 4,
          },
        })}
      >
        <Tab.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{ tabBarLabel: strings.NAVIGATION.HOME }}
        />

        <Tab.Screen
          name="AgriNews"
          component={AgriNewsScreen}
          options={{ tabBarLabel: strings.NAVIGATION.NEWS }}
        />

        <Tab.Screen
          name="AIAssistant"
          component={AIAssistantScreen}
          options={{
            tabBarButton: () => null,
          }}
        />
        <Tab.Screen
          name="Analytics"
          component={FarmAnalyticsScreen}
          options={{ tabBarLabel: strings.NAVIGATION.ANALYTICS }}
        />
        <Tab.Screen
          name="More"
          component={MoreOptionsScreen}
          options={{ tabBarLabel: strings.NAVIGATION.MORE }}
        />
      </Tab.Navigator>

      {/* 
        Gap Filler for Safe Area 
        This view fills the space between the floating tab bar and the bottom of the screen
        to ensure a consistent look (no transparent gap showing phone wallpaper/system bar).
      */}
      {insets.bottom > 0 && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: insets.bottom,
            backgroundColor: COLORS.BACKGROUND, // Match app background for seamless look
            // zIndex removed to ensure it covers content behind it
          }}
        />
      )}

      {/* Global Voice Assistant - Available on all screens */}
      <GlobalVoiceAssistant />
    </View>
  );
};

/**
 * Main Stack Navigator
 * Contains the tab navigator and modal/detail screens for authenticated users
 */
const MainStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: COLORS.BACKGROUND },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="WeatherInsights" component={WeatherInsightsScreen} />
      <Stack.Screen name="HardwareIntegration" component={HardwareIntegrationScreen} />
      <Stack.Screen name="AddHardware" component={AddHardwareScreen} />
      <Stack.Screen name="Marketplace" component={MarketplaceScreen} />
      <Stack.Screen name="GovernmentSchemes" component={GovernmentSchemesScreen} />
      <Stack.Screen name="MandiPrices" component={MandiPricesScreen} />
      <Stack.Screen name="FieldMaps" component={FieldMappingScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
};

/**
 * Root App Navigator
 * Switches between Auth and Main stacks based on authentication state
 */
const AppNavigator = () => {
  const { user, isLoading } = useContext(AuthContext);

  // Show nothing while checking authentication state
  if (isLoading) {
    return null;
  }

  // Switch between Auth and Main based on user state
  // Wrap Main stack with FarmProvider for authenticated users
  return user ? (
    <FarmProvider>
      <MainStack />
    </FarmProvider>
  ) : (
    <AuthStack />
  );
};

export default AppNavigator;

const styles = StyleSheet.create({
  aiTabButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    top: -20, // Float above the tab bar
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
    borderWidth: 4,
    borderColor: '#ffffff', // Match background color to create a "cutout" effect if needed, or white
  },
  aiTabButtonActive: {
    backgroundColor: COLORS.PRIMARY_DARK,
    transform: [{ scale: 1.05 }],
  },
});
