/**
 * EmptyState.js
 * 
 * PURPOSE:
 * - Displays empty state message when no data is available
 * - Provides consistent empty state UI across the app
 * 
 * CONTENTS:
 * - Icon representation
 * - Title and description text
 * - Optional action button
 * 
 * PROPS:
 * - icon (string): Material icon name
 * - title (string): Main empty state message
 * - description (string): Additional description text
 * - actionLabel (string): Optional action button text
 * - onAction (function): Action button press handler
 * 
 * IMPORTANT:
 * - Used when lists or data collections are empty
 * - Provides clear guidance to users
 * - Optional action helps users take next step
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import CustomButton from './CustomButton';
import { COLORS, SPACING, FONTS, ICON_SIZES } from '../../constants/theme';

const EmptyState = ({
  icon = 'inbox',
  title = 'No data available',
  description = '',
  actionLabel = '',
  onAction = null,
}) => {
  return (
    <View style={styles.container}>
      <Icon name={icon} size={ICON_SIZES.EXTRA_LARGE * 2} color={COLORS.TEXT_DISABLED} />
      <Text style={styles.title}>{title}</Text>
      {description && <Text style={styles.description}>{description}</Text>}
      {actionLabel && onAction && (
        <CustomButton
          title={actionLabel}
          onPress={onAction}
          variant="primary"
          style={styles.button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.EXTRA_LARGE,
  },
  title: {
    fontSize: FONTS.SIZE.LARGE,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.LARGE,
    textAlign: 'center',
  },
  description: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.SMALL,
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    marginTop: SPACING.LARGE,
  },
});

export default EmptyState;
