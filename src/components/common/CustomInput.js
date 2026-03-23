/**
 * CustomInput.js
 * 
 * PURPOSE:
 * - Reusable text input component with consistent styling
 * - Handles validation and error display
 * 
 * CONTENTS:
 * - Standard text input with label
 * - Error message display
 * - Secure text entry for passwords
 * - Icon support (left and right)
 * - Multiline support
 * 
 * PROPS:
 * - label (string): Input label text
 * - value (string): Input value
 * - onChangeText (function): Text change handler
 * - placeholder (string): Placeholder text
 * - error (string): Error message to display
 * - secureTextEntry (boolean): Password field
 * - leftIcon (string): Left icon name
 * - rightIcon (string): Right icon name
 * - multiline (boolean): Allow multiple lines
 * - keyboardType (string): Keyboard type
 * 
 * IMPORTANT:
 * - Displays error message below input when provided
 * - Red border when error is present
 * - Supports all TextInput props via spread
 */

import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';

const CustomInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  leftIcon,
  rightIcon,
  onRightIconPress,
  multiline = false,
  keyboardType = 'default',
  style = {},
  ...otherProps
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  // Toggle password visibility
  const toggleSecureEntry = () => {
    setIsSecure(!isSecure);
  };

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputContainerFocused,
          error && styles.inputContainerError,
          multiline && styles.inputContainerMultiline,
        ]}
      >
        {leftIcon && (
          <Icon
            name={leftIcon}
            size={20}
            color={error ? COLORS.ERROR : COLORS.TEXT_SECONDARY}
            style={styles.leftIcon}
          />
        )}

        <TextInput
          style={[
            styles.input,
            leftIcon && styles.inputWithLeftIcon,
            (rightIcon || secureTextEntry) && styles.inputWithRightIcon,
            multiline && styles.inputMultiline,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.TEXT_DISABLED}
          secureTextEntry={isSecure}
          keyboardType={keyboardType}
          multiline={multiline}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...otherProps}
        />

        {secureTextEntry && (
          <TouchableOpacity
            onPress={toggleSecureEntry}
            style={styles.rightIcon}
          >
            <Icon
              name={isSecure ? 'visibility-off' : 'visibility'}
              size={20}
              color={COLORS.TEXT_SECONDARY}
            />
          </TouchableOpacity>
        )}

        {rightIcon && !secureTextEntry && (
          <TouchableOpacity
            onPress={onRightIconPress}
            style={styles.rightIcon}
          >
            <Icon
              name={rightIcon}
              size={20}
              color={COLORS.TEXT_SECONDARY}
            />
          </TouchableOpacity>
        )}
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.MEDIUM,
  },
  label: {
    fontSize: FONTS.SIZE.MEDIUM,
    fontWeight: FONTS.WEIGHT.MEDIUM,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.SMALL,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.BACKGROUND_LIGHT,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingHorizontal: SPACING.MEDIUM,
  },
  inputContainerFocused: {
    borderColor: COLORS.PRIMARY,
  },
  inputContainerError: {
    borderColor: COLORS.ERROR,
  },
  inputContainerMultiline: {
    alignItems: 'flex-start',
    paddingVertical: SPACING.SMALL,
  },
  input: {
    flex: 1,
    fontSize: FONTS.SIZE.REGULAR,
    color: COLORS.TEXT_PRIMARY,
    paddingVertical: SPACING.MEDIUM,
  },
  inputWithLeftIcon: {
    marginLeft: SPACING.SMALL,
  },
  inputWithRightIcon: {
    marginRight: SPACING.SMALL,
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  leftIcon: {
    marginRight: SPACING.SMALL,
  },
  rightIcon: {
    padding: SPACING.SMALL,
  },
  errorText: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.ERROR,
    marginTop: SPACING.EXTRA_SMALL,
    marginLeft: SPACING.SMALL,
  },
});

export default CustomInput;
