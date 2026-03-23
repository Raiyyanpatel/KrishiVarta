/**
 * SignInScreen.js
 * 
 * PURPOSE:
 * - User authentication screen for existing users
 * - Handles email/password login
 * - Provides navigation to sign up and forgot password
 * 
 * CONTENTS:
 * - Email and password input fields with validation
 * - Sign In button with loading state
 * - Forgot Password link
 * - Sign Up navigation link
 * - Error message display
 * 
 * IMPORTANT:
 * - Uses AuthContext for authentication
 * - Validates inputs before submission
 * - Displays user-friendly error messages
 * - Automatically navigates to Dashboard on successful login
 */

import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import { AuthContext } from '../../context/AuthContext';
import { LanguageContext } from '../../context/LanguageContext';
import LanguageSelector from '../../components/common/LanguageSelector';
import { validateEmail, validatePassword } from '../../utils/validationHelpers';
import { COLORS, SPACING, FONTS } from '../../constants/theme';

const SignInScreen = ({ navigation }) => {
  const { signIn } = useContext(AuthContext);
  const { strings } = useContext(LanguageContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  /**
   * Validates form inputs
   * @returns {boolean} - True if all validations pass
   */
  const validateForm = () => {
    const newErrors = {};

    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      newErrors.email = emailValidation.message;
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      newErrors.password = passwordValidation.message;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handles sign in button press
   */
  const handleSignIn = async () => {
    // Clear previous error
    setErrorMessage('');

    // Validate form
    if (!validateForm()) {
      return;
    }

    try {
      setIsLoading(true);
      const result = await signIn(email, password);

      if (!result.success) {
        setErrorMessage(result.message || 'Sign in failed. Please try again.');
      }
      // If successful, navigation happens automatically via AuthContext
    } catch (error) {
      console.error('Sign in error:', error);
      setErrorMessage('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={{ position: 'absolute', top: -20, right: 0 }}>
              <LanguageSelector />
            </View>
            <Text style={styles.appName}>{strings.APP.NAME}</Text>
            <Text style={styles.tagline}>{strings.APP.TAGLINE}</Text>
          </View>

          {/* Sign In Form */}
          <View style={styles.formContainer}>
            <Text style={styles.title}>{strings.AUTH.SIGN_IN}</Text>

            {errorMessage && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            )}

            <CustomInput
              label={strings.AUTH.EMAIL}
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setErrors({ ...errors, email: '' });
              }}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
              leftIcon="email"
            />

            <CustomInput
              label={strings.AUTH.PASSWORD}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setErrors({ ...errors, password: '' });
              }}
              placeholder="Enter your password"
              secureTextEntry
              error={errors.password}
              leftIcon="lock"
            />

            <TouchableOpacity
              onPress={() => navigation.navigate('ForgotPassword')}
              style={styles.forgotPassword}
            >
              <Text style={styles.forgotPasswordText}>
                {strings.AUTH.FORGOT_PASSWORD}
              </Text>
            </TouchableOpacity>

            <CustomButton
              title={strings.AUTH.SIGN_IN_BUTTON}
              onPress={handleSignIn}
              isLoading={isLoading}
              fullWidth
              style={styles.signInButton}
            />

            <View style={styles.signUpContainer}>
              <Text style={styles.signUpText}>
                {strings.AUTH.DONT_HAVE_ACCOUNT}{' '}
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text style={styles.signUpLink}>{strings.AUTH.SIGN_UP}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.LARGE,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.EXTRA_LARGE,
  },
  appName: {
    fontSize: FONTS.SIZE.DISPLAY,
    fontWeight: FONTS.WEIGHT.BOLD,
    color: COLORS.PRIMARY,
    marginBottom: SPACING.SMALL,
  },
  tagline: {
    fontSize: FONTS.SIZE.REGULAR,
    color: COLORS.TEXT_SECONDARY,
  },
  formContainer: {
    backgroundColor: COLORS.BACKGROUND_LIGHT,
    borderRadius: 16,
    padding: SPACING.LARGE,
  },
  title: {
    fontSize: FONTS.SIZE.TITLE,
    fontWeight: FONTS.WEIGHT.BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.LARGE,
    textAlign: 'center',
  },
  errorContainer: {
    backgroundColor: COLORS.ERROR + '20',
    padding: SPACING.MEDIUM,
    borderRadius: 8,
    marginBottom: SPACING.MEDIUM,
  },
  errorText: {
    color: COLORS.ERROR,
    fontSize: FONTS.SIZE.MEDIUM,
    textAlign: 'center',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: SPACING.LARGE,
  },
  forgotPasswordText: {
    color: COLORS.PRIMARY,
    fontSize: FONTS.SIZE.MEDIUM,
    fontWeight: FONTS.WEIGHT.MEDIUM,
  },
  signInButton: {
    marginBottom: SPACING.MEDIUM,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.TEXT_SECONDARY,
  },
  signUpLink: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.PRIMARY,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
  },
});

export default SignInScreen;
