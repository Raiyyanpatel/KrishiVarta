/**
 * DashboardScreen.js
 * 
 * PURPOSE:
 * - Main dashboard screen after user authentication
 * - Serves as the primary hub for all farm management activities
 * - Displays overview of weather, fields, tasks, and AI insights
 * 
 * CONTENTS:
 * - Header with user welcome message, location, and notifications
 * - WeatherCard showing current weather conditions
 * - QuickAccessGrid for navigation to main features
 * - FieldsList displaying all farm plots and their status
 * - AIInsightsCard with time-sensitive notifications
 * - TasksList showing upcoming tasks checklist
 * 
 * IMPORTANT:
 * - This screen fetches data from multiple APIs on mount
 * - Requires authentication - redirects to SignIn if not authenticated
 * - Uses FarmContext for field data and AuthContext for user data
 * - Implements pull-to-refresh for data updates
 * - All sub-components are interactive and navigate to detail screens
 */

import React, { useState, useEffect, useContext, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';

// Context
import { AuthContext } from '../../context/AuthContext';
import { FarmContext } from '../../context/FarmContext';
import { LanguageContext } from '../../context/LanguageContext';

// Components
import AIWelcomeBanner from '../../components/dashboard/AIWelcomeBanner';
import QuickAccessGrid from '../../components/dashboard/QuickAccessGrid';
import FieldsList from '../../components/dashboard/FieldsList';
import Card from '../../components/common/Card';
import TasksList from '../../components/dashboard/TasksList';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import LanguageSelector from '../../components/common/LanguageSelector';

// Services
import { weatherService } from '../../services/weatherService';

// Constants
import { COLORS, SPACING, FONTS } from '../../constants/theme';

const DashboardScreen = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const { fields, tasks, loadFarmData, isLoadingFields } = useContext(FarmContext);
  const { strings } = useContext(LanguageContext);

  const [weatherData, setWeatherData] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Loads all dashboard data on mount
   */
  useEffect(() => {
    loadDashboardData();
  }, []);

  /**
   * Fetches all data for the dashboard
   */
  const loadDashboardData = async () => {
    try {
      setIsLoading(true);

      // Load farm data from context
      await loadFarmData();

      // Load weather data
      await loadWeatherData();

      // Load static farming schemes (no fetch required)
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Loads current weather data
   */
  const loadWeatherData = async () => {
    try {
      // Mock location - in production, use actual user location
      const location = { latitude: 28.6139, longitude: 77.2090 }; // Delhi
      const result = await weatherService.getCurrentWeather(location);

      if (result.success) {
        setWeatherData(result.data);
      }
    } catch (error) {
      console.error('Error loading weather:', error);
    }
  };

  // Farming schemes from translations - supports all 4 languages
  const farmingSchemes = [
    {
      headline: strings.SCHEMES.PM_KISAN_TITLE,
      desc: strings.SCHEMES.PM_KISAN_DESC,
    },
    {
      headline: strings.SCHEMES.DIGITAL_MISSION_TITLE,
      desc: strings.SCHEMES.DIGITAL_MISSION_DESC,
    },
    {
      headline: strings.SCHEMES.PM_KUSUM_TITLE,
      desc: strings.SCHEMES.PM_KUSUM_DESC,
    },
    {
      headline: strings.SCHEMES.SEEDS_BILL_TITLE,
      desc: strings.SCHEMES.SEEDS_BILL_DESC,
    },
    {
      headline: strings.SCHEMES.PMFBY_TITLE,
      desc: strings.SCHEMES.PMFBY_DESC,
    },
  ];

  /**
   * Handle pull-to-refresh
   */
  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await loadDashboardData();
    setIsRefreshing(false);
  }, []);

  /**
   * Handle quick access item press
   */
  const handleQuickAccessPress = (item) => {
    if (item.screen === 'FieldMaps') {
      navigation.navigate(item.screen, { focus: item.key });
      return;
    }

    navigation.navigate(item.screen);
  };

  /**
   * Handle field press
   */
  const handleFieldPress = (field) => {
    navigation.navigate('FieldMaps');
  };


  /**
   * Handle task press
   */
  const handleTaskPress = (task) => {
    // Navigate to task details or edit
    console.log('Task pressed:', task);
  };

  /**
   * Handle task completion
   */
  const handleTaskComplete = async (taskId) => {
    // Complete task via context
    console.log('Complete task:', taskId);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner message="Loading dashboard..." />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>
            {strings.DASHBOARD.WELCOME_BACK}, {user?.name?.split(' ')[0] || 'User'}
          </Text>
          <View style={styles.locationContainer}>
            <Icon name="location-on" size={16} color={COLORS.TEXT_SECONDARY} />
            <Text style={styles.locationText}>{user?.location || 'Location'}</Text>
          </View>
        </View>

        <LanguageSelector />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.PRIMARY}
          />
        }
      >
        {/* AI Assistant Banner */}
        <AIWelcomeBanner onPress={() => navigation.navigate('AIAssistant')} />

        {/* Quick Access */}
        <QuickAccessGrid onItemPress={handleQuickAccessPress} />

        {/* Fields List */}
        <FieldsList
          fields={fields}
          onFieldPress={handleFieldPress}
          onViewAll={() => navigation.navigate('FieldMaps')}
        />

        {/* Farming Schemes */}
        <Card title={strings.DASHBOARD.SCROLL_SCHEMES_TITLE}>
          {farmingSchemes.map((scheme, index) => (
            <View
              key={`${scheme.headline}-${index}`}
              style={[
                styles.schemeItem,
                index === farmingSchemes.length - 1 && styles.schemeItemLast,
              ]}
            >
              <Text style={styles.schemeHeadline}>{scheme.headline}</Text>
              <Text style={styles.schemeDesc}>{scheme.desc}</Text>
            </View>
          ))}
        </Card>

        {/* Tasks List */}
        <TasksList
          tasks={tasks.filter(t => !t.completed).slice(0, 5)}
          onTaskPress={handleTaskPress}
          onTaskComplete={handleTaskComplete}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    backgroundColor: COLORS.BACKGROUND_LIGHT,
  },
  schemeItem: {
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  schemeItemLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  schemeHeadline: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.EXTRA_SMALL,
  },
  schemeDesc: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    lineHeight: 18,
  },
  welcomeText: {
    fontSize: FONTS.SIZE.LARGE,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.EXTRA_SMALL,
  },
  locationText: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginLeft: 4,
  },
  notificationButton: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.ERROR,
  },
  content: {
    flex: 1,
    padding: SPACING.MEDIUM,
  },
});

export default DashboardScreen;
