import { NativeModules } from 'react-native';

const { OnnxInference } = NativeModules;

export const offlineInferenceService = {
    /**
     * Initialize models (load from assets)
     * @returns {Promise<{success: boolean, error?: string}>}
     */
    initModels: async () => {
        try {
            if (!OnnxInference) {
                console.warn('OnnxInference native module not found');
                return { success: false, error: 'Native module not available' };
            }
            await OnnxInference.initModels();
            return { success: true };
        } catch (error) {
            console.error('Failed to init offline models:', error);
            return { success: false, error: error?.message || String(error) };
        }
    },

    /**
     * Predict Irrigation Need
     * @param {Object} inputs { soil_moisture, temperature, humidity, rainfall }
     */
    predictIrrigation: async (inputs) => {
        try {
            return await OnnxInference.predictIrrigation(inputs);
        } catch (error) {
            console.error('Offline irrigation inference failed:', error);
            return null;
        }
    },

    /**
     * Predict Soil Health
     * @param {Object} inputs { N, P, K, pH, etc... }
     */
    predictSoilHealth: async (inputs) => {
        try {
            return await OnnxInference.predictSoilHealth(inputs);
        } catch (error) {
            console.error('Offline soil inference failed:', error);
            return null;
        }
    },

    /**
     * Predict Crop Disease
     * @param {string} imageUri 
     */
    predictCropDisease: async (imageUri) => {
        try {
            return await OnnxInference.predictCropDisease(imageUri);
        } catch (error) {
            console.error('Offline crop inference failed:', error);
            return null;
        }
    }
};
