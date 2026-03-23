/**
 * Card.js
 * 
 * PURPOSE:
 * - Reusable card container component
 * - Provides consistent card styling throughout the app
 * 
 * CONTENTS:
 * - Container with shadow and border radius
 * - Optional header with title and action button
 * - Customizable padding
 * - Touchable variant for clickable cards
 * 
 * PROPS:
 * - title (string): Optional card title
 * - children (ReactNode): Card content
 * - onPress (function): Optional press handler (makes card touchable)
 * - headerRight (ReactNode): Optional right-side header content
 * - style (object): Additional styles
 * - noPadding (boolean): Remove default padding
 * 
 * IMPORTANT:
 * - Uses consistent shadow from theme
 * - White background with border radius
 * - Automatically becomes touchable when onPress provided
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { COLORS, SPACING, FONTS, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const Card = ({
  title,
  children,
  onPress,
  headerRight,
  style = {},
  noPadding = false,
}) => {
  const CardContainer = onPress ? TouchableOpacity : View;

  return (
    <CardContainer
      style={[styles.card, style]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      {title && (
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          {headerRight}
        </View>
      )}
      
      <View style={[!noPadding && styles.content, title && styles.contentWithTitle]}>
        {children}
      </View>
    </CardContainer>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    borderRadius: BORDER_RADIUS.LARGE,
    marginBottom: SPACING.MEDIUM,
    ...SHADOWS.MEDIUM,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.MEDIUM,
    paddingTop: SPACING.MEDIUM,
    paddingBottom: SPACING.SMALL,
  },
  title: {
    fontSize: FONTS.SIZE.LARGE,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  content: {
    padding: SPACING.MEDIUM,
  },
  contentWithTitle: {
    paddingTop: 0,
  },
});

export default Card;
