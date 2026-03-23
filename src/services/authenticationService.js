/**
 * authenticationService.js
 * 
 * PURPOSE:
 * - Handles all authentication-related API calls
 * - Manages user login, registration, and password recovery
 * 
 * CONTENTS:
 * - login(): Authenticates user with email and password
 * - register(): Creates new user account
 * - forgotPassword(): Initiates password reset process
 * - verifyToken(): Validates authentication token
 * 
 * IMPORTANT:
 * - All functions return standardized response format {success, data/message}
 * - Uses axios for HTTP requests with automatic error handling
 * - Stores API base URL in config file
 * - Token management is handled by AuthContext
 */

import axios from 'axios';
import { API_CONFIG } from '../config/apiConfig';

/**
 * Authenticates a user with email and password
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {Promise<Object>} - Response with token and user data
 */
const login = async (email, password) => {
  try {
    // Mock authentication for development
    // TODO: Replace with actual API call in production
    if (email && password.length >= 6) {
      return {
        success: true,
        token: 'mock_token_' + Date.now(),
        user: {
          id: '1',
          name: 'Rajesh Kumar',
          email: email,
          location: 'Punjab, India',
        },
      };
    }

    return {
      success: false,
      message: 'Invalid credentials',
    };

    // Real API call (commented for now)
    // const response = await axios.post(`${API_CONFIG.BASE_URL}/auth/login`, {
    //   email,
    //   password,
    // });
    //
    // return {
    //   success: true,
    //   token: response.data.token,
    //   user: response.data.user,
    // };
  } catch (error) {
    console.error('Login error:', error);
    
    return {
      success: false,
      message: 'Network error. Please check your connection.',
    };
  }
};

/**
 * Registers a new user account
 * @param {Object} userData - User registration data
 * @param {string} userData.name - Full name
 * @param {string} userData.email - Email address
 * @param {string} userData.password - Password
 * @param {string} userData.location - Farm location
 * @returns {Promise<Object>} - Response with token and user data
 */
const register = async (userData) => {
  try {
    // Mock registration for development
    // TODO: Replace with actual API call in production
    if (userData.email && userData.password && userData.name) {
      return {
        success: true,
        token: 'mock_token_' + Date.now(),
        user: {
          id: Date.now().toString(),
          name: userData.name,
          email: userData.email,
          location: userData.location,
        },
      };
    }

    return {
      success: false,
      message: 'Registration failed. Please check your details.',
    };
  } catch (error) {
    console.error('Registration error:', error);
    
    return {
      success: false,
      message: 'Network error. Please check your connection.',
    };
  }
};

/**
 * Initiates password reset process
 * @param {string} email - Email address for password reset
 * @returns {Promise<Object>} - Response with success status
 */
const forgotPassword = async (email) => {
  try {
    // Mock forgot password for development
    // TODO: Replace with actual API call in production
    if (email) {
      return {
        success: true,
        message: 'Password reset link sent to your email',
      };
    }

    return {
      success: false,
      message: 'Failed to send reset link',
    };
  } catch (error) {
    console.error('Forgot password error:', error);
    
    return {
      success: false,
      message: 'Network error. Please check your connection.',
    };
  }
};

/**
 * Verifies if an authentication token is valid
 * @param {string} token - Authentication token
 * @returns {Promise<Object>} - Response with validity status and user data
 */
const verifyToken = async (token) => {
  try {
    const response = await axios.post(
      `${API_CONFIG.BASE_URL}/auth/verify`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return {
      success: true,
      user: response.data.user,
    };
  } catch (error) {
    console.error('Token verification error:', error);
    
    return {
      success: false,
      message: 'Invalid or expired token',
    };
  }
};

export const authService = {
  login,
  register,
  forgotPassword,
  verifyToken,
};
