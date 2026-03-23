/**
 * LoadingSpinner.js
 * 
 * PURPOSE:
 * - Reusable loading indicator component
 * - Shows activity indicator with optional message
 * 
 * CONTENTS:
 * - Centered activity indicator
 * - Optional loading message text
 * - Full-screen overlay variant
 * 
 * PROPS:
 * - message (string): Optional loading message
 * - overlay (boolean): Show as full-screen overlay
 * - size ('small'|'large'): Spinner size
 * 
 * IMPORTANT:
 * - Overlay variant blocks interaction with background
 * - Uses primary color from theme
 * - Can be used inline or as full-screen loading state
 */

import React from 'react';
import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
  Modal,
} from 'react-native';
import { COLORS, SPACING, FONTS } from '../../constants/theme';

const LoadingSpinner = ({
  message = '',
  overlay = false,
  size = 'large',
}) => {
  const content = (
    <View style={[styles.container, overlay && styles.overlayContainer]}>
      <ActivityIndicator size={size} color={COLORS.PRIMARY} />
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );

  if (overlay) {
    return (
      <Modal transparent visible animationType="fade">
        <View style={styles.modalBackground}>{content}</View>
      </Modal>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    padding: SPACING.LARGE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayContainer: {
    backgroundColor: COLORS.BACKGROUND_LIGHT,
    borderRadius: 12,
    padding: SPACING.EXTRA_LARGE,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    marginTop: SPACING.MEDIUM,
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
  },
});

export default LoadingSpinner;
