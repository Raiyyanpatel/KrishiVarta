/**
 * QuickAccessGrid.js
 * 
 * PURPOSE:
 * - Displays grid of quick access icons for main app features
 * - Provides rapid navigation to key functionalities
 * 
 * CONTENTS:
 * - Grid layout of 4 columns
 * - Icon buttons for each feature
 * - Feature labels below icons
 * - 8 main features: Weather, Irrigation, Crops, Analytics, Maps, AI, Hardware, Resources
 * 
 * PROPS:
 * - onItemPress (function): Handler for item press, receives item key
 * 
 * IMPORTANT:
 * - Icons use Material Icons library
 * - Grid is scrollable horizontally if needed
 * - Each item navigates to corresponding screen
 * - Consistent spacing and sizing from theme
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import Card from '../common/Card';
import { COLORS, SPACING, FONTS, ICON_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { LanguageContext } from '../../context/LanguageContext';

const QuickAccessGrid = ({ onItemPress }) => {
  const { strings } = React.useContext(LanguageContext);

  const quickAccessItems = [
    { key: 'weather', label: strings.QUICK_ACCESS_ITEMS.WEATHER, icon: 'wb-sunny', screen: 'WeatherInsights', desc: strings.QUICK_ACCESS_DESC.WEATHER, tone: COLORS.WEATHER_SUNNY },
    { key: 'irrigation', label: strings.QUICK_ACCESS_ITEMS.IRRIGATION, icon: 'water-drop', screen: 'FieldMaps', desc: strings.QUICK_ACCESS_DESC.IRRIGATION, tone: COLORS.INFO },
    { key: 'crops', label: strings.QUICK_ACCESS_ITEMS.CROP_MANAGEMENT, icon: 'grass', screen: 'FieldMaps', desc: strings.QUICK_ACCESS_DESC.CROP, tone: COLORS.SUCCESS },
    { key: 'analytics', label: strings.QUICK_ACCESS_ITEMS.ANALYTICS, icon: 'analytics', screen: 'Analytics', desc: strings.QUICK_ACCESS_DESC.ANALYTICS, tone: COLORS.SECONDARY },
    { key: 'mandi', label: strings.QUICK_ACCESS_DESC.MANDI_LABEL, icon: 'currency-rupee', screen: 'MandiPrices', desc: strings.QUICK_ACCESS_DESC.MARKET, tone: COLORS.SUCCESS },
    { key: 'ai', label: strings.QUICK_ACCESS_ITEMS.AI_ASSISTANT, icon: 'smart-toy', screen: 'AIAssistant', desc: strings.QUICK_ACCESS_DESC.AI, tone: COLORS.PRIMARY_DARK },
    { key: 'hardware', label: strings.QUICK_ACCESS_ITEMS.HARDWARE, icon: 'settings-remote', screen: 'HardwareIntegration', desc: strings.QUICK_ACCESS_DESC.HARDWARE, tone: COLORS.TEXT_SECONDARY },
    { key: 'resources', label: strings.QUICK_ACCESS_ITEMS.RESOURCES, icon: 'shopping-cart', screen: 'Marketplace', desc: strings.QUICK_ACCESS_DESC.RESOURCES, tone: COLORS.SECONDARY_DARK },
  ];

  return (
    <Card title={strings.DASHBOARD.QUICK_ACCESS}>
      <View style={styles.grid}>
        {quickAccessItems.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={styles.gridItem}
            onPress={() => onItemPress(item)}
            activeOpacity={0.7}
          >
            <View style={styles.miniCard}>
              <View style={[styles.iconContainer, { backgroundColor: item.tone + '15' }]}
              >
                <Icon name={item.icon} size={ICON_SIZES.LARGE} color={item.tone} />
              </View>
              <View style={styles.textWrap}>
                <Text style={styles.label} numberOfLines={1}>
                  {item.label}
                </Text>
                <Text style={styles.subLabel} numberOfLines={1}>
                  {item.desc}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -SPACING.SMALL,
    rowGap: SPACING.SMALL,
  },
  gridItem: {
    width: '50%',
    padding: SPACING.SMALL,
  },
  miniCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.BACKGROUND_LIGHT,
    borderRadius: BORDER_RADIUS.LARGE,
    paddingVertical: SPACING.MEDIUM,
    paddingHorizontal: SPACING.MEDIUM,
    shadowColor: COLORS.CARD_SHADOW,
    shadowOpacity: 0.6,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.SMALL,
  },
  textWrap: {
    flex: 1,
  },
  label: {
    fontSize: FONTS.SIZE.SMALL,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  subLabel: {
    fontSize: FONTS.SIZE.TINY,
    color: COLORS.TEXT_SECONDARY,
    marginTop: 2,
  },
});

export default QuickAccessGrid;
