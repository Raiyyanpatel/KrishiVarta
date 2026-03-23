/**
 * WeatherInsightsScreen.js
 * 
 * PURPOSE:
 * - Detailed weather forecast and farming recommendations
 * - Shows 5-day weather forecast with icons
 * - Provides AI-generated recommendations for irrigation, crop protection, harvesting
 * 
 * CONTENTS:
 * - Current weather detailed view
 * - 5-day forecast cards with temperature, condition, rain probability
 * - Weather-based recommendations section
 * - Weather alerts and warnings
 * 
 * IMPORTANT:
 * - Fetches data from weatherService
 * - Shows farmer-friendly recommendations
 * - Updates automatically based on location
 * - Color-coded forecast for easy understanding
 * 
 * API USAGE:
 * - quickAccessService.getWeatherInsights()
 * 
 * SETUP:
 * - Replace mock data in quickAccessService with real API
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import { LanguageContext } from '../../context/LanguageContext';
import Card from '../../components/common/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { quickAccessService } from '../../services/quickAccessService';

const WeatherInsightsScreen = ({ navigation }) => {
  const { strings } = React.useContext(LanguageContext);
  const [isLoading, setIsLoading] = useState(true);
  const [forecast, setForecast] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    loadWeatherInsights();
  }, []);

  const loadWeatherInsights = async () => {
    try {
      setIsLoading(true);
      const result = await quickAccessService.getWeatherInsights();
      if (result.success) {
        setForecast(result.data.forecast || []);
        setRecommendations(result.data.recommendations || []);
        setAlerts(result.data.alerts || []);
      }
    } catch (error) {
      console.error('Error loading weather insights:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getWeatherIcon = (condition) => {
    const iconMap = {
      clear: 'wb-sunny',
      sunny: 'wb-sunny',
      cloudy: 'cloud',
      rainy: 'grain',
      rain: 'grain',
      thunderstorm: 'flash-on',
      snow: 'ac-unit',
    };

    return iconMap[condition?.toLowerCase()] || 'wb-sunny';
  };

  const getWeatherColor = (condition) => {
    const colorMap = {
      clear: COLORS.WEATHER_SUNNY,
      sunny: COLORS.WEATHER_SUNNY,
      cloudy: COLORS.WEATHER_CLOUDY,
      rainy: COLORS.WEATHER_RAINY,
      rain: COLORS.WEATHER_RAINY,
      thunderstorm: COLORS.SECONDARY,
      snow: COLORS.INFO,
    };

    return colorMap[condition?.toLowerCase()] || COLORS.PRIMARY;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{strings.WEATHER.FORECAST}</Text>
        <TouchableOpacity>
          <Icon name="refresh" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}
      >
        {isLoading ? (
          <LoadingSpinner message={strings.WEATHER.LOADING} />
        ) : (
          <>
            <Card title={strings.WEATHER.FIVE_DAY_FORECAST}>
              <View style={styles.forecastRow}>
                {forecast.map((day, index) => (
                  <View key={`${day.day}-${index}`} style={styles.forecastCard}>
                    <Text style={styles.forecastDay}>{day.day}</Text>
                    <Icon
                      name={getWeatherIcon(day.condition)}
                      size={28}
                      color={getWeatherColor(day.condition)}
                    />
                    <Text style={styles.forecastTemp}>{day.min}° / {day.max}°</Text>
                    <Text style={styles.forecastRain}>{strings.WEATHER.RAIN} {day.rainChance}%</Text>
                  </View>
                ))}
              </View>
            </Card>

            <Card title={strings.WEATHER.RECOMMENDATIONS}>
              {recommendations.map((item, index) => (
                <View key={`${item.title}-${index}`} style={styles.recoItem}>
                  <View style={styles.recoIcon}>
                    <Icon name="lightbulb" size={18} color={COLORS.SECONDARY} />
                  </View>
                  <View style={styles.recoTextWrap}>
                    <Text style={styles.recoTitle}>{item.title}</Text>
                    <Text style={styles.recoText}>{item.description}</Text>
                  </View>
                </View>
              ))}
            </Card>

            {alerts.length > 0 && (
              <Card title={strings.WEATHER.ALERTS}>
                {alerts.map((alert, index) => (
                  <View key={`${alert.title}-${index}`} style={styles.alertItem}>
                    <Icon name="warning" size={20} color={COLORS.WARNING} />
                    <View style={styles.alertTextWrap}>
                      <Text style={styles.alertTitle}>{alert.title}</Text>
                      <Text style={styles.alertText}>{alert.description}</Text>
                    </View>
                  </View>
                ))}
              </Card>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    backgroundColor: COLORS.BACKGROUND_LIGHT,
  },
  headerTitle: {
    fontSize: FONTS.SIZE.LARGE,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  content: {
    flex: 1,
    padding: SPACING.MEDIUM,
  },
  placeholderText: {
    fontSize: FONTS.SIZE.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    padding: SPACING.LARGE,
  },
  forecastRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.SMALL,
  },
  forecastCard: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
    paddingVertical: SPACING.MEDIUM,
    gap: SPACING.EXTRA_SMALL,
  },
  forecastDay: {
    fontSize: FONTS.SIZE.SMALL,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  forecastTemp: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_PRIMARY,
  },
  forecastRain: {
    fontSize: FONTS.SIZE.TINY,
    color: COLORS.TEXT_SECONDARY,
  },
  recoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: SPACING.SMALL,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  recoIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.SECONDARY_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.SMALL,
  },
  recoTextWrap: {
    flex: 1,
  },
  recoTitle: {
    fontSize: FONTS.SIZE.SMALL,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  recoText: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.EXTRA_SMALL,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: SPACING.SMALL,
    gap: SPACING.SMALL,
  },
  alertTextWrap: {
    flex: 1,
  },
  alertTitle: {
    fontSize: FONTS.SIZE.SMALL,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  alertText: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.EXTRA_SMALL,
  },
});

export default WeatherInsightsScreen;
