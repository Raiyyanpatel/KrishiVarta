import { offlineInferenceService } from './offlineInferenceService';

// OFFLINE-ONLY MODE: All predictions run on local ONNX models

let modelsInitialized = false;

const ensureModelsInitialized = async () => {
  if (!modelsInitialized) {
    const result = await offlineInferenceService.initModels();
    modelsInitialized = result?.success || false;
    if (modelsInitialized) {
      console.log('✅ ONNX models ready for offline inference');
    } else {
      console.error('❌ Failed to initialize ONNX models:', result?.error);
    }
  }
  return modelsInitialized;
};

export const predictIrrigation = async (payload) => {
  await ensureModelsInitialized();
  
  console.log('🌾 Running offline irrigation prediction...');
  const offlineResult = await offlineInferenceService.predictIrrigation(payload);

  if (offlineResult) {
    console.log('✅ Irrigation prediction result:', offlineResult);
    return { success: true, data: offlineResult };
  }

  return { success: false, error: 'Failed to predict irrigation using offline model.' };
};

export const predictSoilHealth = async (payload) => {
  await ensureModelsInitialized();
  
  console.log('🌱 Running offline soil health prediction...');
  const offlineResult = await offlineInferenceService.predictSoilHealth(payload);

  if (offlineResult) {
    console.log('✅ Soil health prediction result:', offlineResult);
    return { success: true, data: offlineResult };
  }

  return { success: false, error: 'Failed to analyze soil health using offline model.' };
};

export const predictCropDisease = async (imageUri) => {
  await ensureModelsInitialized();
  
  console.log('🌿 Running offline crop disease prediction...');
  const offlineResult = await offlineInferenceService.predictCropDisease(imageUri);

  if (offlineResult) {
    console.log('✅ Crop disease prediction result:', offlineResult);
    return { success: true, data: offlineResult };
  }

  return { success: false, error: 'Failed to detect crop disease using offline model.' };
};
