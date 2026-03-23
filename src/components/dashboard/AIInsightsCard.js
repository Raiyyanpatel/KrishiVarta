/**
 * AIInsightsCard.js
 * 
 * PURPOSE:
 * - Displays AI-generated insights and notifications
 * - Shows time-sensitive recommendations and alerts
 * 
 * CONTENTS:
 * - List of AI insights/notifications
 * - Icon indicators for insight type
 * - Title and description for each insight
 * - Timestamp for each notification
 * 
 * PROPS:
 * - insights (Array): Array of insight objects with type, title, description, time
 * - onInsightPress (function): Handler for insight selection
 * 
 * IMPORTANT:
 * - Different icons for different insight types (irrigation, market, weather, etc.)
 * - Color-coded by urgency or type
 * - Shows most recent 3 insights on dashboard
 * - Tapping navigates to AI Assistant with context
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import Card from '../common/Card';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import { getRelativeTime } from '../../utils/dateHelpers';
import { LanguageContext } from '../../context/LanguageContext';

const AIInsightsCard = ({ insights, onInsightPress }) => {
  const { strings } = React.useContext(LanguageContext);

  // Get icon and color based on insight type
  const getInsightIcon = (type) => {
    const iconMap = {
      irrigation: 'water-drop',
      weather: 'wb-sunny',
      market: 'trending-up',
      pest: 'bug-report',
      harvest: 'agriculture',
      general: 'lightbulb',
    };

    return iconMap[type] || 'notifications';
  };

  const getInsightColor = (type) => {
    const colorMap = {
      irrigation: COLORS.INFO,
      weather: COLORS.WEATHER_SUNNY,
      market: COLORS.SUCCESS,
      pest: COLORS.WARNING,
      harvest: COLORS.PRIMARY,
      general: COLORS.SECONDARY,
    };

    return colorMap[type] || COLORS.PRIMARY;
  };

  const renderInsightItem = ({ item }) => (
    <TouchableOpacity
      style={styles.insightItem}
      onPress={() => onInsightPress(item)}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: getInsightColor(item.type) + '20' },
        ]}
      >
        <Icon
          name={getInsightIcon(item.type)}
          size={24}
          color={getInsightColor(item.type)}
        />
      </View>

      <View style={styles.insightContent}>
        <Text style={styles.insightTitle}>{item.title}</Text>
        <Text style={styles.insightDescription} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.insightTime}>{getRelativeTime(item.timestamp)}</Text>
      </View>

      <Icon name="chevron-right" size={20} color={COLORS.TEXT_DISABLED} />
    </TouchableOpacity>
  );

  return (
    <Card title={strings.DASHBOARD.AI_INSIGHTS}>
      {insights.length > 0 ? (
        <FlatList
          data={insights}
          renderItem={renderInsightItem}
          keyExtractor={(item, index) => index.toString()}
          scrollEnabled={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Icon name="smart-toy" size={48} color={COLORS.TEXT_DISABLED} />
          <Text style={styles.emptyText}>{strings.DASHBOARD.NO_INSIGHTS}</Text>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  insightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.MEDIUM,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MEDIUM,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.EXTRA_SMALL,
  },
  insightDescription: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    lineHeight: 18,
    marginBottom: SPACING.EXTRA_SMALL,
  },
  insightTime: {
    fontSize: FONTS.SIZE.TINY,
    color: COLORS.TEXT_DISABLED,
  },
  emptyState: {
    alignItems: 'center',
    padding: SPACING.LARGE,
  },
  emptyText: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.SMALL,
  },
});

export default AIInsightsCard;
