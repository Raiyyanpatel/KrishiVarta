import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TRANSLATIONS } from '../constants/translations';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    // Default to English
    const [language, setLanguage] = useState('en');
    const [strings, setStrings] = useState(TRANSLATIONS.en);

    useEffect(() => {
        // Load saved language preference
        loadLanguage();
    }, []);

    const loadLanguage = async () => {
        try {
            const savedLanguage = await AsyncStorage.getItem('userLanguage');
            if (savedLanguage && TRANSLATIONS[savedLanguage]) {
                setLanguage(savedLanguage);
                setStrings(TRANSLATIONS[savedLanguage]);
            }
        } catch (error) {
            console.error('Failed to load language', error);
        }
    };

    const changeLanguage = async (langCode) => {
        if (TRANSLATIONS[langCode]) {
            setLanguage(langCode);
            setStrings(TRANSLATIONS[langCode]);
            try {
                await AsyncStorage.setItem('userLanguage', langCode);
            } catch (error) {
                console.error('Failed to save language', error);
            }
        }
    };

    return (
        <LanguageContext.Provider value={{ language, strings, changeLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};
