/**
 * WeatherCard.js
 * 
 * PURPOSE:
 * - Displays current weather conditions in an aesthetic, high-contrast card
 * - Shows temperature, humidity, wind speed, and rainfall
 * - Designed for high visibility and clarity (Farmer UX focus)
 * 
 * CONTENTS:
 * - Dynamic background color based on weather
 * - Large, clear typography
 * - Visual "pills" for weather metrics
 * - Decorative background elements for "aesthetic" feel
 * 
 * PROPS:
 * - temperature (number): Current temperature in Celsius
 * - humidity (number): Humidity percentage (0-100)
 * - windSpeed (number): Wind speed in km/h
 * - rainfall (number): Rainfall in mm
 * - condition (string): Weather condition (e.g., 'clear', 'rainy', 'cloudy')
 * - onPress (function): Optional press handler to view detailed weather
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, SHADOWS } from '../../constants/theme';
import { formatTemperature } from '../../utils/formatHelpers';
import { LanguageContext } from '../../context/LanguageContext';

const WeatherCard = ({
  temperature,
  humidity,
  windSpeed,
  rainfall,
  condition = 'clear',
  onPress,
}) => {
  // Get weather configuration (icon & colors)
  const getWeatherConfig = () => {
    const config = {
      clear: { icon: 'wb-sunny', bg: '#FFB300', accent: '#FFD54F' },
      sunny: { icon: 'wb-sunny', bg: '#FFB300', accent: '#FFD54F' },
      cloudy: { icon: 'cloud', bg: '#546E7A', accent: '#78909C' },
      rainy: { icon: 'grain', bg: '#1E88E5', accent: '#42A5F5' },
      rain: { icon: 'grain', bg: '#1E88E5', accent: '#42A5F5' },
      thunderstorm: { icon: 'flash-on', bg: '#3949AB', accent: '#5C6BC0' },
      snow: { icon: 'ac-unit', bg: '#00ACC1', accent: '#26C6DA' },
      default: { icon: 'wb-cloudy', bg: COLORS.PRIMARY, accent: COLORS.PRIMARY_LIGHT }
    };

    return config[condition.toLowerCase()] || config.default;
  };

  const { icon, bg, accent } = getWeatherConfig();
  const { strings } = React.useContext(LanguageContext);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.container, { backgroundColor: bg }]}
    >
      {/* Decorative Circles for Aesthetic */}
      <View style={[styles.decorationCircle, { backgroundColor: accent, top: -50, right: -50, width: 200, height: 200 }]} />
      <View style={[styles.decorationCircle, { backgroundColor: accent, bottom: -30, left: -30, width: 120, height: 120 }]} />

      {/* Content Container */}
      <View style={styles.content}>

        {/* Header Section: Condition & Icon */}
        <View style={styles.header}>
          <View>
            <Text style={styles.label}>{strings.WEATHER.CURRENT_WEATHER}</Text>
            <Text style={styles.conditionText}>{condition}</Text>
          </View>
          <Icon name={icon} size={48} color="white" />
        </View>

        {/* Main Temperature Display */}
        <View style={styles.tempContainer}>
          <Text style={styles.tempText}>{formatTemperature(temperature)}</Text>
        </View>

        {/* Metrics Pills Row */}
        <View style={styles.metricsRow}>
          {/* Humidity Pill */}
          <View style={styles.metricPill}>
            <Icon name="water-drop" size={20} color={bg} />
            <View>
              <Text style={[styles.metricLabel, { color: COLORS.TEXT_SECONDARY }]}>{strings.WEATHER.HUMIDITY}</Text>
              <Text style={[styles.metricValue, { color: bg }]}>{humidity}%</Text>
            </View>
          </View>

          {/* Wind Pill */}
          <View style={styles.metricPill}>
            <Icon name="air" size={20} color={bg} />
            <View>
              <Text style={[styles.metricLabel, { color: COLORS.TEXT_SECONDARY }]}>{strings.WEATHER.WIND}</Text>
              <Text style={[styles.metricValue, { color: bg }]}>{windSpeed} <Text style={{ fontSize: 10 }}>km/h</Text></Text>
            </View>
          </View>

          {/* Rain Pill */}
          <View style={[styles.metricPill, { marginRight: 0 }]}>
            <Icon name="opacity" size={20} color={bg} />
            <View>
              <Text style={[styles.metricLabel, { color: COLORS.TEXT_SECONDARY }]}>{strings.WEATHER.RAIN}</Text>
              <Text style={[styles.metricValue, { color: bg }]}>{rainfall} <Text style={{ fontSize: 10 }}>mm</Text></Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    marginBottom: SPACING.MEDIUM,
    padding: SPACING.LARGE,
    overflow: 'hidden',
    position: 'relative',
    minHeight: 220,
    ...SHADOWS.MEDIUM, // Use theme shadows
    elevation: 8, // Boost Android elevation for "pop"
  },
  decorationCircle: {
    position: 'absolute',
    borderRadius: 999, // Circle
    opacity: 0.3,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    zIndex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  label: {
    fontSize: FONTS.SIZE.SMALL,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  conditionText: {
    fontSize: 32, // Large for readability
    fontWeight: '800', // Extra bold
    color: 'white',
    textTransform: 'capitalize',
  },
  tempContainer: {
    marginVertical: SPACING.MEDIUM,
  },
  tempText: {
    fontSize: 64,
    fontWeight: '900', // Super bold
    color: 'white',
    includeFontPadding: false, // Android fix for vertical alignment
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.SMALL,
  },
  metricPill: {
    flex: 1,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 16,
    gap: 8,
    ...SHADOWS.SMALL,
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WeatherCard;
