/**
 * AuthContext.js
 * 
 * PURPOSE:
 * - Global authentication state management using React Context
 * - Handles user login, logout, and authentication persistence
 * - Provides authentication state to all components
 * 
 * CONTENTS:
 * - AuthContext: React Context for auth state
 * - AuthProvider: Provider component wrapping the app
 * - Authentication functions: signIn, signUp, signOut
 * - User state and loading states
 * 
 * IMPORTANT:
 * - Persists authentication using AsyncStorage
 * - Automatically checks for existing session on app start
 * - Manages authentication tokens and user data
 * - All screens requiring auth should use this context
 */

import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services/authenticationService';

// Storage keys
const AUTH_TOKEN_KEY = '@KrishiVarta:authToken';
const USER_DATA_KEY = '@KrishiVarta:userData';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authToken, setAuthToken] = useState(null);

  /**
   * Load saved authentication data on app start
   * Checks AsyncStorage for existing token and user data
   */
  useEffect(() => {
    loadStoredAuth();
  }, []);

  /**
   * Retrieves stored authentication data from AsyncStorage
   * Validates token and restores user session if valid
   */
  const loadStoredAuth = async () => {
    try {
      const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
      const userData = await AsyncStorage.getItem(USER_DATA_KEY);

      if (token && userData) {
        setAuthToken(token);
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error loading authentication:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Signs in a user with email and password
   * @param {string} email - User's email address
   * @param {string} password - User's password
   * @returns {Promise<Object>} - Result object with success status and message
   */
  const signIn = async (email, password) => {
    try {
      const response = await authService.login(email, password);
      
      if (response.success) {
        // Store authentication data
        await AsyncStorage.setItem(AUTH_TOKEN_KEY, response.token);
        await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(response.user));
        
        setAuthToken(response.token);
        setUser(response.user);
        
        return { success: true };
      }
      
      return { success: false, message: response.message };
    } catch (error) {
      console.error('Sign in error:', error);
      return { success: false, message: 'An error occurred during sign in' };
    }
  };

  /**
   * Signs up a new user
   * @param {Object} userData - User registration data (email, password, name, location)
   * @returns {Promise<Object>} - Result object with success status and message
   */
  const signUp = async (userData) => {
    try {
      const response = await authService.register(userData);
      
      if (response.success) {
        // Automatically sign in after successful registration
        await AsyncStorage.setItem(AUTH_TOKEN_KEY, response.token);
        await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(response.user));
        
        setAuthToken(response.token);
        setUser(response.user);
        
        return { success: true };
      }
      
      return { success: false, message: response.message };
    } catch (error) {
      console.error('Sign up error:', error);
      return { success: false, message: 'An error occurred during sign up' };
    }
  };

  /**
   * Signs out the current user
   * Clears all authentication data from state and storage
   */
  const signOut = async () => {
    try {
      await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
      await AsyncStorage.removeItem(USER_DATA_KEY);
      
      setAuthToken(null);
      setUser(null);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  /**
   * Updates user data in context and storage
   * @param {Object} updatedUserData - Updated user information
   */
  const updateUser = async (updatedUserData) => {
    try {
      const newUserData = { ...user, ...updatedUserData };
      await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(newUserData));
      setUser(newUserData);
    } catch (error) {
      console.error('Update user error:', error);
    }
  };

  const value = {
    user,
    authToken,
    isLoading,
    signIn,
    signUp,
    signOut,
    updateUser,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
