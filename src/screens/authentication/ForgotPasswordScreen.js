/**
 * ForgotPasswordScreen.js
 * 
 * PURPOSE:
 * - Password recovery screen for users who forgot their password
 * - Sends password reset link to user's email
 * 
 * CONTENTS:
 * - Email input field with validation
 * - Send Reset Link button
 * - Success message display
 * - Back to Sign In navigation
 * 
 * IMPORTANT:
 * - Uses authService to request password reset
 * - Displays success message after sending reset link
 * - Provides clear instructions to users
 * - Returns to Sign In screen after successful submission
 */

import React, { useState, useContext } from 'react';
import { LanguageContext } from '../../context/LanguageContext';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import { authService } from '../../services/authenticationService';
import { validateEmail } from '../../utils/validationHelpers';
import { COLORS, SPACING, FONTS } from '../../constants/theme';

const ForgotPasswordScreen = ({ navigation }) => {
  const { strings } = useContext(LanguageContext);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  /**
   * Handles password reset request
   */
  const handleResetPassword = async () => {
    setError('');
    setSuccessMessage('');

    // Validate email
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      setError(emailValidation.message);
      return;
    }

    try {
      setIsLoading(true);
      const result = await authService.forgotPassword(email);

      if (result.success) {
        setSuccessMessage(result.message);
        // Navigate back to sign in after 3 seconds
        setTimeout(() => {
          navigation.navigate('SignIn');
        }, 3000);
      } else {
        setError(result.message);
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      setError(strings.ERRORS.GENERIC);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header with back button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>

        {/* Content */}
        <View style={styles.content}>
          <Icon name="lock-reset" size={80} color={COLORS.PRIMARY} />

          <Text style={styles.title}>{strings.AUTH.FORGOT_PASSWORD}</Text>
          <Text style={styles.description}>
            {strings.AUTH.FORGOT_PASSWORD_DESC}
          </Text>

          {successMessage && (
            <View style={styles.successContainer}>
              <Icon name="check-circle" size={24} color={COLORS.SUCCESS} />
              <Text style={styles.successText}>{successMessage}</Text>
            </View>
          )}

          <CustomInput
            label={strings.AUTH.EMAIL}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setError('');
            }}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            error={error}
            leftIcon="email"
          />

          <CustomButton
            title={strings.AUTH.SEND_RESET_LINK}
            onPress={handleResetPassword}
            isLoading={isLoading}
            fullWidth
            disabled={!email || !!successMessage}
          />

          <TouchableOpacity
            onPress={() => navigation.navigate('SignIn')}
            style={styles.signInButton}
          >
            <Text style={styles.signInText}>{strings.AUTH.BACK_TO_SIGN_IN}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  scrollContent: {
    flexGrow: 1,
    padding: SPACING.LARGE,
  },
  backButton: {
    marginBottom: SPACING.LARGE,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: FONTS.SIZE.TITLE,
    fontWeight: FONTS.WEIGHT.BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginTop: SPACING.LARGE,
    marginBottom: SPACING.SMALL,
  },
  description: {
    fontSize: FONTS.SIZE.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    marginBottom: SPACING.EXTRA_LARGE,
    lineHeight: 22,
    paddingHorizontal: SPACING.MEDIUM,
  },
  successContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.SUCCESS + '20',
    padding: SPACING.MEDIUM,
    borderRadius: 8,
    marginBottom: SPACING.MEDIUM,
    width: '100%',
  },
  successText: {
    color: COLORS.SUCCESS,
    fontSize: FONTS.SIZE.MEDIUM,
    marginLeft: SPACING.SMALL,
    flex: 1,
  },
  signInButton: {
    marginTop: SPACING.LARGE,
  },
  signInText: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.PRIMARY,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
  },
});

export default ForgotPasswordScreen;
