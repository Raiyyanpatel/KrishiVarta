/**
 * validationHelpers.js
 * 
 * PURPOSE:
 * - Provides validation functions for user inputs
 * - Ensures data integrity before API submissions
 * 
 * CONTENTS:
 * - Email validation
 * - Password validation
 * - Phone number validation
 * - Required field validation
 * - Numeric range validation
 * 
 * IMPORTANT:
 * - All validation functions return { valid: boolean, message: string }
 * - Use these helpers in all forms before submission
 * - Validation messages come from strings constants
 * - Client-side validation only - server must also validate
 */

import { VALIDATION } from '../constants/strings';

/**
 * Validates email format using regex
 * @param {string} email - Email address to validate
 * @returns {Object} - { valid: boolean, message: string }
 */
export const validateEmail = (email) => {
  if (!email || email.trim() === '') {
    return {
      valid: false,
      message: VALIDATION.EMAIL_REQUIRED,
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return {
      valid: false,
      message: VALIDATION.EMAIL_INVALID,
    };
  }

  return {
    valid: true,
    message: '',
  };
};

/**
 * Validates password strength
 * @param {string} password - Password to validate
 * @returns {Object} - { valid: boolean, message: string }
 */
export const validatePassword = (password) => {
  if (!password || password.trim() === '') {
    return {
      valid: false,
      message: VALIDATION.PASSWORD_REQUIRED,
    };
  }

  if (password.length < 6) {
    return {
      valid: false,
      message: VALIDATION.PASSWORD_MIN_LENGTH,
    };
  }

  return {
    valid: true,
    message: '',
  };
};

/**
 * Validates if a field has a value
 * @param {any} value - Value to check
 * @param {string} fieldName - Name of the field for error message
 * @returns {Object} - { valid: boolean, message: string }
 */
export const validateRequired = (value, fieldName = 'This field') => {
  if (value === null || value === undefined || value === '') {
    return {
      valid: false,
      message: VALIDATION.FIELD_REQUIRED,
    };
  }

  if (typeof value === 'string' && value.trim() === '') {
    return {
      valid: false,
      message: VALIDATION.FIELD_REQUIRED,
    };
  }

  return {
    valid: true,
    message: '',
  };
};

/**
 * Validates phone number format (Indian format)
 * @param {string} phone - Phone number to validate
 * @returns {Object} - { valid: boolean, message: string }
 */
export const validatePhone = (phone) => {
  if (!phone || phone.trim() === '') {
    return {
      valid: false,
      message: 'Phone number is required',
    };
  }

  // Indian phone number: 10 digits
  const phoneRegex = /^[6-9]\d{9}$/;
  
  if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
    return {
      valid: false,
      message: 'Please enter a valid 10-digit phone number',
    };
  }

  return {
    valid: true,
    message: '',
  };
};

/**
 * Validates numeric value within a range
 * @param {number} value - Numeric value to validate
 * @param {number} min - Minimum allowed value
 * @param {number} max - Maximum allowed value
 * @returns {Object} - { valid: boolean, message: string }
 */
export const validateNumericRange = (value, min, max) => {
  const numValue = Number(value);

  if (isNaN(numValue)) {
    return {
      valid: false,
      message: 'Please enter a valid number',
    };
  }

  if (numValue < min || numValue > max) {
    return {
      valid: false,
      message: `Value must be between ${min} and ${max}`,
    };
  }

  return {
    valid: true,
    message: '',
  };
};

/**
 * Validates multiple fields and returns combined result
 * @param {Array<Object>} validations - Array of validation results
 * @returns {Object} - { valid: boolean, errors: Array }
 */
export const validateMultiple = (validations) => {
  const errors = validations.filter(v => !v.valid);
  
  return {
    valid: errors.length === 0,
    errors: errors.map(e => e.message),
  };
};
