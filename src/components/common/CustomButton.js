/**
 * CustomButton.js
 * 
 * PURPOSE:
 * - Reusable button component with consistent styling
 * - Supports multiple variants and states
 * 
 * CONTENTS:
 * - Primary, secondary, and outline button variants
 * - Loading state with activity indicator
 * - Disabled state
 * - Custom icon support
 * 
 * PROPS:
 * - title (string): Button text
 * - onPress (function): Press handler
 * - variant ('primary'|'secondary'|'outline'): Button style
 * - isLoading (boolean): Show loading indicator
 * - disabled (boolean): Disable button
 * - icon (string): Optional icon name
 * - fullWidth (boolean): Expand to full width
 * 
 * IMPORTANT:
 * - All colors and styles use theme constants
 * - Automatically handles disabled state styling
 * - Loading state prevents multiple taps
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, BORDER_RADIUS, BUTTON_HEIGHTS } from '../../constants/theme';

const CustomButton = ({
  title,
  onPress,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  icon = null,
  fullWidth = false,
  style = {},
}) => {
  const isDisabled = disabled || isLoading;

  // Determine button styles based on variant
  const getButtonStyle = () => {
    const baseStyle = [styles.button];

    if (fullWidth) {
      baseStyle.push(styles.fullWidth);
    }

    if (variant === 'primary') {
      baseStyle.push(styles.primaryButton);
    } else if (variant === 'secondary') {
      baseStyle.push(styles.secondaryButton);
    } else if (variant === 'outline') {
      baseStyle.push(styles.outlineButton);
    }

    if (isDisabled) {
      baseStyle.push(styles.disabledButton);
    }

    baseStyle.push(style);
    return baseStyle;
  };

  // Determine text styles based on variant
  const getTextStyle = () => {
    const baseStyle = [styles.buttonText];

    if (variant === 'outline') {
      baseStyle.push(styles.outlineButtonText);
    }

    if (isDisabled) {
      baseStyle.push(styles.disabledButtonText);
    }

    return baseStyle;
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {isLoading ? (
        <ActivityIndicator
          color={variant === 'outline' ? COLORS.PRIMARY : COLORS.TEXT_ON_PRIMARY}
          size="small"
        />
      ) : (
        <View style={styles.contentContainer}>
          {icon && (
            <Icon
              name={icon}
              size={20}
              color={
                variant === 'outline'
                  ? COLORS.PRIMARY
                  : COLORS.TEXT_ON_PRIMARY
              }
              style={styles.icon}
            />
          )}
          <Text style={getTextStyle()}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: BUTTON_HEIGHTS.LARGE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.LARGE,
  },
  fullWidth: {
    width: '100%',
  },
  primaryButton: {
    backgroundColor: COLORS.PRIMARY,
  },
  secondaryButton: {
    backgroundColor: COLORS.SECONDARY,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.PRIMARY,
  },
  disabledButton: {
    backgroundColor: COLORS.BACKGROUND_DARK,
    borderColor: COLORS.BORDER,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_ON_PRIMARY,
  },
  outlineButtonText: {
    color: COLORS.PRIMARY,
  },
  disabledButtonText: {
    color: COLORS.TEXT_DISABLED,
  },
  icon: {
    marginRight: SPACING.SMALL,
  },
});

export default CustomButton;
