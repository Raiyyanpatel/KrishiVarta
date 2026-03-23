/**
 * SignUpScreen.js
 * 
 * PURPOSE:
 * - User registration screen for new users
 * - Collects user information and creates new account
 * 
 * CONTENTS:
 * - Name, email, password, and location input fields
 * - Form validation before submission
 * - Sign Up button with loading state
 * - Navigation to Sign In for existing users
 * - Error and success message display
 * 
 * IMPORTANT:
 * - Uses AuthContext for registration
 * - Validates all inputs before submission
 * - Automatically logs in user after successful registration
 * - Navigates to Dashboard on success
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
import { MaterialIcons as Icon } from '@expo/vector-icons';
import CustomInput from '../../components/common/CustomInput';
import CustomButton from '../../components/common/CustomButton';
import { AuthContext } from '../../context/AuthContext';
import { LanguageContext } from '../../context/LanguageContext';
import { validateEmail, validatePassword, validateRequired } from '../../utils/validationHelpers';
import { COLORS, SPACING, FONTS } from '../../constants/theme';

const SignUpScreen = ({ navigation }) => {
  const { signUp } = useContext(AuthContext);
  const { strings } = useContext(LanguageContext);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    location: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  /**
   * Updates form field value
   */
  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  /**
   * Validates all form inputs
   * @returns {boolean} - True if all validations pass
   */
  const validateForm = () => {
    const newErrors = {};

    const nameValidation = validateRequired(formData.name);
    if (!nameValidation.valid) {
      newErrors.name = strings.VALIDATION.FIELD_REQUIRED;
    }

    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.valid) {
      newErrors.email = emailValidation.message;
    }

    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.valid) {
      newErrors.password = passwordValidation.message;
    }

    const locationValidation = validateRequired(formData.location);
    if (!locationValidation.valid) {
      newErrors.location = strings.VALIDATION.FIELD_REQUIRED;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handles sign up button press
   */
  const handleSignUp = async () => {
    setErrorMessage('');

    if (!validateForm()) {
      return;
    }

    try {
      setIsLoading(true);
      const result = await signUp(formData);

      if (!result.success) {
        setErrorMessage(result.message || strings.ERRORS.GENERIC);
      }
      // If successful, navigation happens automatically via AuthContext
    } catch (error) {
      console.error('Sign up error:', error);
      setErrorMessage(strings.ERRORS.GENERIC);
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
          {/* Header with back button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.appName}>{strings.APP.NAME}</Text>
            <Text style={styles.tagline}>{strings.APP.TAGLINE}</Text>
          </View>

          {/* Sign Up Form */}
          <View style={styles.formContainer}>
            <Text style={styles.title}>{strings.AUTH.SIGN_UP}</Text>

            {errorMessage && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            )}

            <CustomInput
              label={strings.PROFILE.NAME}
              value={formData.name}
              onChangeText={(text) => updateField('name', text)}
              placeholder="Enter your full name"
              error={errors.name}
              leftIcon="person"
            />

            <CustomInput
              label={strings.AUTH.EMAIL}
              value={formData.email}
              onChangeText={(text) => updateField('email', text)}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
              leftIcon="email"
            />

            <CustomInput
              label={strings.AUTH.PASSWORD}
              value={formData.password}
              onChangeText={(text) => updateField('password', text)}
              placeholder="Create a password (min 6 characters)"
              secureTextEntry
              error={errors.password}
              leftIcon="lock"
            />

            <CustomInput
              label={strings.PROFILE.LOCATION}
              value={formData.location}
              onChangeText={(text) => updateField('location', text)}
              placeholder="Enter your village/city"
              error={errors.location}
              leftIcon="location-on"
            />

            <CustomButton
              title={strings.AUTH.SIGN_UP_BUTTON}
              onPress={handleSignUp}
              isLoading={isLoading}
              fullWidth
              style={styles.signUpButton}
            />

            <View style={styles.signInContainer}>
              <Text style={styles.signInText}>
                {strings.AUTH.ALREADY_HAVE_ACCOUNT}{' '}
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
                <Text style={styles.signInLink}>{strings.AUTH.SIGN_IN}</Text>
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
    padding: SPACING.LARGE,
  },
  backButton: {
    marginBottom: SPACING.MEDIUM,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.LARGE,
  },
  appName: {
    fontSize: FONTS.SIZE.HEADING,
    fontWeight: FONTS.WEIGHT.BOLD,
    color: COLORS.PRIMARY,
    marginBottom: SPACING.SMALL,
  },
  tagline: {
    fontSize: FONTS.SIZE.MEDIUM,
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
  signUpButton: {
    marginTop: SPACING.MEDIUM,
    marginBottom: SPACING.MEDIUM,
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInText: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.TEXT_SECONDARY,
  },
  signInLink: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.PRIMARY,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
  },
});

export default SignUpScreen;
