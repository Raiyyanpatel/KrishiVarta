/**
 * App.js
 * 
 * PURPOSE:
 * - Main application entry point for KrishiVarta app
 * - Sets up navigation and global context providers
 * 
 * CONTENTS:
 * - Navigation container with stack and tab navigation
 * - Global context providers (Auth, Farm)
 * - App-wide configuration and initialization
 * 
 * IMPORTANT:
 * - This is the root component that wraps the entire application
 * - All context providers must be included here
 * - Navigation configuration is initialized here
 */

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import { LanguageProvider } from './src/context/LanguageContext';

// Navigation
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    <AuthProvider>
      <LanguageProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <AppNavigator />
        </NavigationContainer>
      </LanguageProvider>
    </AuthProvider>
  );
};

export default App;
