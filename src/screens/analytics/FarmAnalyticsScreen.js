/**
 * FarmAnalyticsScreen.js
 * 
 * PURPOSE:
 * - Visual analytics dashboard for farm performance
 * - Tracks yield trends, water usage, and other metrics
 * 
 * CONTENTS:
 * - Yield trends chart (line/bar chart)
 * - Water usage over time
 * - Crop performance metrics
 * - Export data functionality
 * 
 * IMPORTANT:
 * - Uses react-native-chart-kit for visualizations
 * - Data fetched from analytics API
 * - Time period selector (6 months, 1 year)
 * - Interactive charts with tooltips
 * 
 * API USAGE:
 * - quickAccessService.getAnalyticsSummary()
 * 
 * SETUP:
 * - Replace mock data in quickAccessService with real API
 */

import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert, ActivityIndicator, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { Audio } from 'expo-av';
import NetInfo from '@react-native-community/netinfo';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { ANALYTICS } from '../../constants/strings';
import Card from '../../components/common/Card';
import CustomButton from '../../components/common/CustomButton';
import { quickAccessService } from '../../services/quickAccessService';
import { predictIrrigation, predictSoilHealth, predictCropDisease } from '../../services/analyticsApiService';
import { offlineInferenceService } from '../../services/offlineInferenceService';
import { LanguageContext } from '../../context/LanguageContext';

const FarmAnalyticsScreen = ({ navigation, route }) => {
  const { strings } = React.useContext(LanguageContext);
  const [summary, setSummary] = useState(null);
  const [activeTab, setActiveTab] = useState(null);
  const [isOnline, setIsOnline] = useState(true);
  const [modelsReady, setModelsReady] = useState(false);
  const [modelLoadError, setModelLoadError] = useState(null);

  // Initialize offline models and network listener
  useEffect(() => {
    const initOfflineModels = async () => {
      try {
        console.log('🔄 Initializing offline ONNX models...');
        const result = await offlineInferenceService.initModels();
        if (result.success) {
          setModelsReady(true);
          console.log('✅ Offline ONNX models initialized successfully');
        } else {
          setModelLoadError(result.error || 'Failed to load models');
          console.log('❌ Failed to initialize offline models:', result.error);
        }
      } catch (error) {
        setModelLoadError(error.message);
        console.log('❌ Error initializing offline models:', error.message);
      }
    };

    // Initialize models on mount
    initOfflineModels();

    // Subscribe to network state changes
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsOnline(state.isConnected);
      console.log('📡 Network status:', state.isConnected ? 'Online' : 'Offline');
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    loadAnalytics();

    // Handle navigation parameter for voice commands
    if (route?.params?.activeTab) {
      setActiveTab(route.params.activeTab);
    }
  }, [route?.params?.activeTab]);

  const loadAnalytics = async () => {
    try {
      const result = await quickAccessService.getAnalyticsSummary();
      if (result.success) {
        setSummary(result.data);
      }
    } catch (error) {
      console.error('Error loading analytics:', error);
    }
  };
  const [irrigationState, setIrrigationState] = useState({
    loading: false,
    error: '',
    data: null,
  });
  const [soilState, setSoilState] = useState({
    loading: false,
    error: '',
    data: null,
  });
  const [cropImageUri, setCropImageUri] = useState('');
  const [cropState, setCropState] = useState({
    loading: false,
    error: '',
    data: null,
  });

  const [audioPlaying, setAudioPlaying] = useState({
    irrigation: false,
    soil: false,
    crop: false,
  });
  const [audioLoading, setAudioLoading] = useState({
    irrigation: false,
    soil: false,
    crop: false,
  });
  const soundRefs = useRef({
    irrigation: null,
    soil: null,
    crop: null,
  });

  // Default synced values (can be restored via "Reset" button)
  const defaultIrrigationData = {
    soil_moisture: '35.5',
    temperature: '30.0',
    humidity: '60.0',
    rainfall: '500.0',
  };

  const defaultSoilData = {
    N: '270',
    P: '9.9',
    K: '444',
    pH: '7.63',
    EC: '0.4',
    OC: '0.86',
    S: '11.8',
    Zn: '0.25',
    Fe: '0.76',
    Cu: '1.69',
    Mn: '2.43',
    B: '2.26',
  };

  // Editable input states
  const [irrigationInputs, setIrrigationInputs] = useState({ ...defaultIrrigationData });
  const [soilInputs, setSoilInputs] = useState({ ...defaultSoilData });

  // Synced data for display in logs (with timestamp)
  const [irrigationSyncedData, setIrrigationSyncedData] = useState({
    ...defaultIrrigationData,
    lastSynced: 'Not yet synced',
  });
  const [soilSyncedData, setSoilSyncedData] = useState({
    ...defaultSoilData,
    lastSynced: 'Not yet synced',
  });

  // Helper to update individual irrigation field
  const updateIrrigationField = (field, value) => {
    setIrrigationInputs(prev => ({ ...prev, [field]: value }));
  };

  // Helper to update individual soil field
  const updateSoilField = (field, value) => {
    setSoilInputs(prev => ({ ...prev, [field]: value }));
  };

  // Reset irrigation inputs to default synced values
  const resetIrrigationInputs = () => {
    setIrrigationInputs({ ...defaultIrrigationData });
  };

  // Reset soil inputs to default synced values
  const resetSoilInputs = () => {
    setSoilInputs({ ...defaultSoilData });
  };

  const handleIrrigationSubmit = async () => {
    // Validate inputs
    const soilMoisture = parseFloat(irrigationInputs.soil_moisture);
    const temperature = parseFloat(irrigationInputs.temperature);
    const humidity = parseFloat(irrigationInputs.humidity);
    const rainfall = parseFloat(irrigationInputs.rainfall);

    if (isNaN(soilMoisture) || isNaN(temperature) || isNaN(humidity) || isNaN(rainfall)) {
      setIrrigationState({ loading: false, error: 'Please enter valid numeric values for all fields.', data: null });
      return;
    }

    setIrrigationState({ loading: true, error: '', data: null });
    const result = await predictIrrigation({
      soil_moisture: soilMoisture,
      temperature: temperature,
      humidity: humidity,
      rainfall: rainfall,
    });

    if (result.success) {
      console.log('IRRIGATION RESULT:', {
        has_audio: !!result.data.audio_base64,
        audio_length: result.data.audio_base64?.length || 0,
        irrigation_need: result.data.irrigation_need,
        has_explanation: !!result.data.explanation
      });
      setIrrigationState({ loading: false, error: '', data: result.data });
      // Update synced data with timestamp
      setIrrigationSyncedData({
        ...irrigationInputs,
        lastSynced: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }),
      });
    } else {
      setIrrigationState({ loading: false, error: result.error || 'Unable to fetch irrigation result.', data: null });
    }
  };

  const handleSoilSubmit = async () => {
    // Parse and validate all soil inputs
    const parsedInputs = {};
    const fields = ['N', 'P', 'K', 'pH', 'EC', 'OC', 'S', 'Zn', 'Fe', 'Cu', 'Mn', 'B'];

    for (const field of fields) {
      const value = parseFloat(soilInputs[field]);
      if (isNaN(value)) {
        setSoilState({ loading: false, error: `Please enter a valid numeric value for ${field}.`, data: null });
        return;
      }
      parsedInputs[field] = value;
    }

    setSoilState({ loading: true, error: '', data: null });
    const result = await predictSoilHealth(parsedInputs);

    if (result.success) {
      console.log('SOIL RESULT:', {
        has_audio: !!result.data.audio_base64,
        audio_length: result.data.audio_base64?.length || 0,
        health_class: result.data.health_class,
        has_explanation: !!result.data.explanation
      });
      setSoilState({ loading: false, error: '', data: result.data });
      // Update synced data with timestamp
      setSoilSyncedData({
        ...soilInputs,
        lastSynced: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }),
      });
    } else {
      setSoilState({ loading: false, error: result.error || 'Unable to fetch soil result.', data: null });
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setCropImageUri(result.assets[0].uri);
        setCropState({ loading: false, error: '', data: null });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const takePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setCropImageUri(result.assets[0].uri);
        setCropState({ loading: false, error: '', data: null });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  const handleImageInput = async () => {
    await ImagePicker.requestMediaLibraryPermissionsAsync();
    await ImagePicker.requestCameraPermissionsAsync();

    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        { text: 'Take Photo', onPress: takePhoto },
        { text: 'Choose from Gallery', onPress: pickImage },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleCropSubmit = async () => {
    if (!cropImageUri) {
      setCropState({ loading: false, error: 'Please select a crop leaf image first.', data: null });
      return;
    }

    setCropState({ loading: true, error: '', data: null });
    const result = await predictCropDisease(cropImageUri);

    if (result.success) {
      console.log('CROP RESULT:', {
        has_audio: !!result.data.audio_base64,
        audio_length: result.data.audio_base64?.length || 0,
        crop: result.data.crop,
        condition: result.data.condition,
        has_explanation: !!result.data.explanation,
        has_image: !!result.data.image
      });
      setCropState({ loading: false, error: '', data: result.data });
    } else {
      setCropState({ loading: false, error: result.error || 'Unable to detect crop disease.', data: null });
    }
  };

  const playAudio = async (base64Audio, type) => {
    try {
      setAudioLoading((prev) => ({ ...prev, [type]: true }));
      console.log(`[${type}] Starting audio playback...`);
      console.log(`[${type}] Base64 type:`, typeof base64Audio);
      console.log(`[${type}] Base64 length:`, base64Audio?.length || 0);
      console.log(`[${type}] Base64 first 100 chars:`, base64Audio?.substring(0, 100));

      if (!base64Audio || typeof base64Audio !== 'string') {
        Alert.alert('Error', 'No audio data available or invalid format');
        setAudioLoading((prev) => ({ ...prev, [type]: false }));
        return;
      }

      // Stop any currently playing audio for this type
      if (soundRefs.current[type]) {
        console.log(`[${type}] Stopping previous audio...`);
        try {
          await soundRefs.current[type].stopAsync();
          await soundRefs.current[type].unloadAsync();
        } catch (e) {
          console.log(`[${type}] Error stopping previous audio:`, e.message);
        }
        soundRefs.current[type] = null;
      }

      // Configure audio mode
      console.log(`[${type}] Configuring audio mode...`);
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
      });

      // Clean base64 string (remove data URI prefix if present)
      let cleanBase64 = base64Audio.trim();
      if (cleanBase64.includes(',')) {
        cleanBase64 = cleanBase64.split(',')[1];
        console.log(`[${type}] Removed data URI prefix`);
      }

      // Remove any whitespace or newlines
      cleanBase64 = cleanBase64.replace(/\s/g, '');
      console.log(`[${type}] Cleaned base64 length:`, cleanBase64.length);

      // Convert base64 to audio URI (FileSystem when available, data URI fallback)
      let audioUri = '';
      let usedFileSystem = false;

      if (FileSystem?.cacheDirectory && FileSystem?.writeAsStringAsync && FileSystem?.EncodingType?.Base64) {
        usedFileSystem = true;
        audioUri = `${FileSystem.cacheDirectory}audio_${type}_${Date.now()}.mp3`;
        console.log(`[${type}] Writing to:`, audioUri);

        try {
          await FileSystem.writeAsStringAsync(audioUri, cleanBase64, {
            encoding: FileSystem.EncodingType.Base64,
          });
          console.log(`[${type}] File written successfully`);
        } catch (writeError) {
          console.error(`[${type}] File write error:`, writeError.message);
          throw new Error(`Failed to write audio file: ${writeError.message}`);
        }

        // Verify file was created
        const fileInfo = await FileSystem.getInfoAsync(audioUri);
        console.log(`[${type}] File exists:`, fileInfo.exists);
        console.log(`[${type}] File size:`, fileInfo.size);

        if (!fileInfo.exists) {
          throw new Error('Audio file was not created');
        }

        if (fileInfo.size === 0) {
          throw new Error('Audio file is empty (0 bytes)');
        }
      } else {
        audioUri = `data:audio/mp3;base64,${cleanBase64}`;
        console.log(`[${type}] FileSystem unavailable. Using data URI.`);
      }

      // Load and play audio
      console.log(`[${type}] Loading audio...`);
      const { sound } = await Audio.Sound.createAsync(
        { uri: audioUri },
        { shouldPlay: true }
      );

      console.log(`[${type}] Audio loaded and playing!`);
      soundRefs.current[type] = sound;
      setAudioPlaying((prev) => ({ ...prev, [type]: true }));
      setAudioLoading((prev) => ({ ...prev, [type]: false }));

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded) {
          if (status.didJustFinish) {
            console.log(`[${type}] Audio finished playing`);
            setAudioPlaying((prev) => ({ ...prev, [type]: false }));
          }
          if (status.error) {
            console.error(`[${type}] Playback error:`, status.error);
          }
        }
      });
    } catch (error) {
      console.error(`[${type}] Error playing audio:`, error);
      console.error(`[${type}] Error name:`, error.name);
      console.error(`[${type}] Error message:`, error.message);
      console.error(`[${type}] Error stack:`, error.stack);
      Alert.alert('Audio Error', `Unable to play audio: ${error.message || 'Unknown error'}`);
      setAudioPlaying((prev) => ({ ...prev, [type]: false }));
      setAudioLoading((prev) => ({ ...prev, [type]: false }));
    }
  };

  const stopAudio = async (type) => {
    try {
      if (soundRefs.current[type]) {
        await soundRefs.current[type].stopAsync();
        await soundRefs.current[type].unloadAsync();
        soundRefs.current[type] = null;
        setAudioPlaying((prev) => ({ ...prev, [type]: false }));
      }
    } catch (error) {
      console.error('Error stopping audio:', error);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      Object.keys(soundRefs.current).forEach((key) => {
        if (soundRefs.current[key]) {
          soundRefs.current[key].unloadAsync();
        }
      });
    };
  }, []);

  const renderIrrigationSection = () => (
    <Card title={activeTab ? "Irrigation Requirement" : ""}>
      <View style={styles.descriptionRow}>
        <MaterialIcons name="info-outline" size={16} color="#007AFF" />
        <Text style={styles.sectionDescription}>
          Enter sensor data or edit values below to predict irrigation needs
        </Text>
      </View>

      <View style={styles.inputBlock}>
        <View style={styles.inputBlockHeader}>
          <View style={styles.inputBlockHeaderLeft}>
            <MaterialIcons name="edit" size={16} color="#007AFF" />
            <Text style={styles.inputBlockLabel}>Sensor Data Inputs</Text>
          </View>
          <TouchableOpacity onPress={resetIrrigationInputs} style={styles.resetButton}>
            <MaterialIcons name="refresh" size={14} color="#8E8E93" />
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputGrid}>
          <View style={styles.inputRow}>
            <View style={styles.inputItem}>
              <View style={styles.inputIconWrapper}>
                <MaterialIcons name="water" size={20} color="#007AFF" />
              </View>
              <View style={styles.inputContent}>
                <Text style={styles.inputLabel}>Soil Moisture</Text>
                <View style={styles.inputFieldWrapper}>
                  <TextInput
                    style={styles.inputField}
                    value={irrigationInputs.soil_moisture}
                    onChangeText={(val) => updateIrrigationField('soil_moisture', val)}
                    keyboardType="decimal-pad"
                    placeholder="0-100"
                    placeholderTextColor="#C7C7CC"
                  />
                  <Text style={styles.inputUnit}>%</Text>
                </View>
              </View>
            </View>

            <View style={styles.inputItem}>
              <View style={styles.inputIconWrapper}>
                <MaterialIcons name="thermostat" size={20} color="#FF9500" />
              </View>
              <View style={styles.inputContent}>
                <Text style={styles.inputLabel}>Temperature</Text>
                <View style={styles.inputFieldWrapper}>
                  <TextInput
                    style={styles.inputField}
                    value={irrigationInputs.temperature}
                    onChangeText={(val) => updateIrrigationField('temperature', val)}
                    keyboardType="decimal-pad"
                    placeholder="10-45"
                    placeholderTextColor="#C7C7CC"
                  />
                  <Text style={styles.inputUnit}>°C</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.inputRow}>
            <View style={styles.inputItem}>
              <View style={styles.inputIconWrapper}>
                <MaterialIcons name="opacity" size={20} color="#5AC8FA" />
              </View>
              <View style={styles.inputContent}>
                <Text style={styles.inputLabel}>Humidity</Text>
                <View style={styles.inputFieldWrapper}>
                  <TextInput
                    style={styles.inputField}
                    value={irrigationInputs.humidity}
                    onChangeText={(val) => updateIrrigationField('humidity', val)}
                    keyboardType="decimal-pad"
                    placeholder="0-100"
                    placeholderTextColor="#C7C7CC"
                  />
                  <Text style={styles.inputUnit}>%</Text>
                </View>
              </View>
            </View>

            <View style={styles.inputItem}>
              <View style={styles.inputIconWrapper}>
                <MaterialIcons name="cloud-queue" size={20} color="#5856D6" />
              </View>
              <View style={styles.inputContent}>
                <Text style={styles.inputLabel}>Rainfall</Text>
                <View style={styles.inputFieldWrapper}>
                  <TextInput
                    style={styles.inputField}
                    value={irrigationInputs.rainfall}
                    onChangeText={(val) => updateIrrigationField('rainfall', val)}
                    keyboardType="decimal-pad"
                    placeholder="0-2500"
                    placeholderTextColor="#C7C7CC"
                  />
                  <Text style={styles.inputUnit}>mm</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>

      <CustomButton
        title="Analyze Irrigation Need"
        onPress={handleIrrigationSubmit}
        isLoading={irrigationState.loading}
        fullWidth
      />

      {irrigationState.error ? (
        <Text style={styles.errorText}>{irrigationState.error}</Text>
      ) : null}

      {irrigationState.data ? (
        <View style={styles.resultBlock}>
          <View style={styles.resultHeader}>
            <Text style={styles.resultLabel}>AI Analysis Result</Text>
            {irrigationState.data.audio_base64 ? (
              <TouchableOpacity
                style={styles.audioButton}
                onPress={() => audioPlaying.irrigation ? stopAudio('irrigation') : playAudio(irrigationState.data.audio_base64, 'irrigation')}
                disabled={audioLoading.irrigation}
              >
                {audioLoading.irrigation ? (
                  <ActivityIndicator size="small" color="#007AFF" />
                ) : (
                  <MaterialIcons
                    name={audioPlaying.irrigation ? "stop" : "volume-up"}
                    size={20}
                    color="#007AFF"
                  />
                )}
                <Text style={styles.audioButtonText}>
                  {audioLoading.irrigation ? 'Loading...' : audioPlaying.irrigation ? 'Stop Audio' : 'Play Advice'}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
          <View style={styles.resultItem}>
            <Text style={styles.resultKey}>Irrigation Need:</Text>
            <Text style={[styles.resultValue, styles.highlightValue]}>
              {irrigationState.data.irrigation_need}
            </Text>
          </View>
          {irrigationState.data.explanation ? (
            <View style={styles.explanationBlock}>
              <Text style={styles.explanationLabel}>AI Explanation:</Text>
              <Text style={styles.explanationText}>{irrigationState.data.explanation}</Text>
            </View>
          ) : null}
        </View>
      ) : null}
    </Card>
  );

  const renderSoilSection = () => (
    <Card title={activeTab ? "Soil Health" : ""}>
      <View style={styles.descriptionRow}>
        <MaterialIcons name="info-outline" size={16} color="#34C759" />
        <Text style={styles.sectionDescription}>
          Enter or edit soil test results to analyze soil health
        </Text>
      </View>

      <View style={styles.inputBlock}>
        <View style={styles.inputBlockHeader}>
          <View style={styles.inputBlockHeaderLeft}>
            <MaterialIcons name="edit" size={16} color="#34C759" />
            <Text style={styles.inputBlockLabel}>Soil Test Inputs</Text>
          </View>
          <TouchableOpacity onPress={resetSoilInputs} style={styles.resetButton}>
            <MaterialIcons name="refresh" size={14} color="#8E8E93" />
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        </View>

        {/* Macronutrients */}
        <View style={styles.nutrientSection}>
          <Text style={styles.nutrientGroupTitle}>Macronutrients</Text>
          <View style={styles.nutrientInputGrid}>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>N (kg/ha)</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.N}
                onChangeText={(val) => updateSoilField('N', val)}
                keyboardType="decimal-pad"
                placeholder="0-400"
                placeholderTextColor="#C7C7CC"
              />
            </View>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>P (kg/ha)</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.P}
                onChangeText={(val) => updateSoilField('P', val)}
                keyboardType="decimal-pad"
                placeholder="0-20"
                placeholderTextColor="#C7C7CC"
              />
            </View>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>K (kg/ha)</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.K}
                onChangeText={(val) => updateSoilField('K', val)}
                keyboardType="decimal-pad"
                placeholder="100-900"
                placeholderTextColor="#C7C7CC"
              />
            </View>
          </View>
        </View>

        {/* Physico-chemical */}
        <View style={styles.nutrientSection}>
          <Text style={styles.nutrientGroupTitle}>Physico-chemical</Text>
          <View style={styles.nutrientInputGrid}>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>pH</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.pH}
                onChangeText={(val) => updateSoilField('pH', val)}
                keyboardType="decimal-pad"
                placeholder="6.5-8.5"
                placeholderTextColor="#C7C7CC"
              />
            </View>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>EC (dS/m)</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.EC}
                onChangeText={(val) => updateSoilField('EC', val)}
                keyboardType="decimal-pad"
                placeholder="0.2-1.0"
                placeholderTextColor="#C7C7CC"
              />
            </View>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>OC (%)</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.OC}
                onChangeText={(val) => updateSoilField('OC', val)}
                keyboardType="decimal-pad"
                placeholder="0.1-1.5"
                placeholderTextColor="#C7C7CC"
              />
            </View>
          </View>
        </View>

        {/* Micronutrients */}
        <View style={styles.nutrientSection}>
          <Text style={styles.nutrientGroupTitle}>Micronutrients (ppm)</Text>
          <View style={styles.nutrientInputGrid}>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>S</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.S}
                onChangeText={(val) => updateSoilField('S', val)}
                keyboardType="decimal-pad"
                placeholder="1-30"
                placeholderTextColor="#C7C7CC"
              />
            </View>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>Zn</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.Zn}
                onChangeText={(val) => updateSoilField('Zn', val)}
                keyboardType="decimal-pad"
                placeholder="0.1-1.0"
                placeholderTextColor="#C7C7CC"
              />
            </View>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>Fe</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.Fe}
                onChangeText={(val) => updateSoilField('Fe', val)}
                keyboardType="decimal-pad"
                placeholder="0.2-10"
                placeholderTextColor="#C7C7CC"
              />
            </View>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>Cu</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.Cu}
                onChangeText={(val) => updateSoilField('Cu', val)}
                keyboardType="decimal-pad"
                placeholder="0.1-2.0"
                placeholderTextColor="#C7C7CC"
              />
            </View>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>Mn</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.Mn}
                onChangeText={(val) => updateSoilField('Mn', val)}
                keyboardType="decimal-pad"
                placeholder="1-20"
                placeholderTextColor="#C7C7CC"
              />
            </View>
            <View style={styles.nutrientInputItem}>
              <Text style={styles.nutrientInputLabel}>B</Text>
              <TextInput
                style={styles.nutrientInputField}
                value={soilInputs.B}
                onChangeText={(val) => updateSoilField('B', val)}
                keyboardType="decimal-pad"
                placeholder="0.1-2.5"
                placeholderTextColor="#C7C7CC"
              />
            </View>
          </View>
        </View>
      </View>

      <CustomButton
        title="Analyze Soil Health"
        onPress={handleSoilSubmit}
        isLoading={soilState.loading}
        fullWidth
      />

      {soilState.error ? (
        <Text style={styles.errorText}>{soilState.error}</Text>
      ) : null}

      {soilState.data ? (
        <View style={styles.resultBlock}>
          <View style={styles.resultHeader}>
            <Text style={styles.resultLabel}>AI Analysis Result</Text>
            {soilState.data.audio_base64 ? (
              <TouchableOpacity
                style={styles.audioButton}
                onPress={() => audioPlaying.soil ? stopAudio('soil') : playAudio(soilState.data.audio_base64, 'soil')}
                disabled={audioLoading.soil}
              >
                {audioLoading.soil ? (
                  <ActivityIndicator size="small" color="#34C759" />
                ) : (
                  <MaterialIcons
                    name={audioPlaying.soil ? "stop" : "volume-up"}
                    size={20}
                    color="#34C759"
                  />
                )}
                <Text style={styles.audioButtonText}>
                  {audioLoading.soil ? 'Loading...' : audioPlaying.soil ? 'Stop Audio' : 'Play Advice'}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
          <View style={styles.resultItem}>
            <Text style={styles.resultKey}>Health Class:</Text>
            <Text style={[styles.resultValue, styles.highlightValue]}>
              {soilState.data.health_class}
            </Text>
          </View>
          <View style={styles.resultItem}>
            <Text style={styles.resultKey}>Health Status:</Text>
            <Text style={styles.resultValue}>{soilState.data.health_status}</Text>
          </View>
          {soilState.data.explanation ? (
            <View style={styles.explanationBlock}>
              <Text style={styles.explanationLabel}>AI Explanation:</Text>
              <Text style={styles.explanationText}>{soilState.data.explanation}</Text>
            </View>
          ) : null}
          <View style={styles.referenceBlock}>
            <Text style={styles.referenceTitle}>Health Class Reference:</Text>
            <Text style={styles.referenceText}>• Class 0: Poor (low fertility / high risk)</Text>
            <Text style={styles.referenceText}>• Class 1: Moderate (needs improvement)</Text>
            <Text style={styles.referenceText}>• Class 2: Good (healthy / fertile)</Text>
          </View>
        </View>
      ) : null}
    </Card>
  );

  const renderCropSection = () => (
    <Card title={activeTab ? "Crop Disease Detection" : ""}>
      <View style={styles.descriptionRow}>
        <MaterialIcons name="info-outline" size={18} color={COLORS.WARNING} />
        <Text style={styles.sectionDescription}>
          Upload a crop leaf image to detect the disease and receive a GradCAM++ heatmap.
        </Text>
      </View>
      <CustomButton
        title={cropImageUri ? 'Change Image' : 'Select Leaf Image'}
        onPress={handleImageInput}
        variant="outline"
        fullWidth
      />
      {cropImageUri ? (
        <Image source={{ uri: cropImageUri }} style={styles.imagePreview} />
      ) : null}
      <CustomButton
        title="Detect Disease"
        onPress={handleCropSubmit}
        isLoading={cropState.loading}
        fullWidth
        style={styles.primaryButtonSpacing}
      />

      {cropState.error ? (
        <Text style={styles.errorText}>{cropState.error}</Text>
      ) : null}

      {cropState.data ? (
        <View style={styles.resultBlock}>
          <View style={styles.resultHeader}>
            <Text style={styles.resultLabel}>AI Analysis Result</Text>
            {cropState.data.audio_base64 ? (
              <TouchableOpacity
                style={styles.audioButton}
                onPress={() => audioPlaying.crop ? stopAudio('crop') : playAudio(cropState.data.audio_base64, 'crop')}
                disabled={audioLoading.crop}
              >
                {audioLoading.crop ? (
                  <ActivityIndicator size="small" color={COLORS.WARNING} />
                ) : (
                  <MaterialIcons
                    name={audioPlaying.crop ? "stop" : "volume-up"}
                    size={20}
                    color={COLORS.WARNING}
                  />
                )}
                <Text style={styles.audioButtonText}>
                  {audioLoading.crop ? 'Loading...' : audioPlaying.crop ? 'Stop Audio' : 'Play Advice'}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
          <View style={styles.resultItem}>
            <Text style={styles.resultKey}>Crop:</Text>
            <Text style={[styles.resultValue, styles.highlightValue]}>{cropState.data.crop}</Text>
          </View>
          <View style={styles.resultItem}>
            <Text style={styles.resultKey}>Condition:</Text>
            <Text style={styles.resultValue}>{cropState.data.condition}</Text>
          </View>
          {cropState.data.image ? (
            <View style={styles.heatmapContainer}>
              <Text style={styles.heatmapLabel}>GradCAM++ Heatmap:</Text>
              <Image
                source={{ uri: `data:image/png;base64,${cropState.data.image}` }}
                style={styles.heatmapImage}
                resizeMode="contain"
              />
            </View>
          ) : null}
          {cropState.data.explanation ? (
            <View style={styles.explanationBlock}>
              <Text style={styles.explanationLabel}>AI Explanation:</Text>
              <Text style={styles.explanationText}>{cropState.data.explanation}</Text>
            </View>
          ) : null}
        </View>
      ) : null}
    </Card>
  );

  const renderActiveSection = () => {
    if (activeTab === 'irrigation') return renderIrrigationSection();
    if (activeTab === 'soil') return renderSoilSection();
    if (activeTab === 'crop') return renderCropSection();

    // Show API check logs when no specific tab is selected
    return (
      <>
        <Card title="Recent API Checks">
          <View style={styles.logItem}>
            <View style={styles.logHeader}>
              <MaterialIcons name="opacity" size={20} color="#007AFF" />
              <Text style={styles.logTitle}>Irrigation Analysis</Text>
            </View>
            <Text style={styles.logTime}>Last Checked: {irrigationSyncedData.lastSynced}</Text>
            <View style={styles.logDataRow}>
              <Text style={styles.logLabel}>Soil Moisture:</Text>
              <Text style={styles.logValue}>{irrigationSyncedData.soil_moisture}%</Text>
            </View>
            <View style={styles.logDataRow}>
              <Text style={styles.logLabel}>Temperature:</Text>
              <Text style={styles.logValue}>{irrigationSyncedData.temperature}°C</Text>
            </View>
            <View style={styles.logDataRow}>
              <Text style={styles.logLabel}>Humidity:</Text>
              <Text style={styles.logValue}>{irrigationSyncedData.humidity}%</Text>
            </View>
            {irrigationState.data && (
              <View style={styles.logResult}>
                <Text style={styles.logResultLabel}>Result:</Text>
                <Text style={styles.logResultValue}>{irrigationState.data.irrigation_need}</Text>
              </View>
            )}
          </View>

          <View style={styles.logItem}>
            <View style={styles.logHeader}>
              <MaterialIcons name="grass" size={20} color="#34C759" />
              <Text style={styles.logTitle}>Soil Health Analysis</Text>
            </View>
            <Text style={styles.logTime}>Last Checked: {soilSyncedData.lastSynced}</Text>
            <View style={styles.logDataRow}>
              <Text style={styles.logLabel}>Nitrogen (N):</Text>
              <Text style={styles.logValue}>{soilSyncedData.N} kg/ha</Text>
            </View>
            <View style={styles.logDataRow}>
              <Text style={styles.logLabel}>Phosphorus (P):</Text>
              <Text style={styles.logValue}>{soilSyncedData.P} kg/ha</Text>
            </View>
            <View style={styles.logDataRow}>
              <Text style={styles.logLabel}>pH Level:</Text>
              <Text style={styles.logValue}>{soilSyncedData.pH}</Text>
            </View>
            {soilState.data && (
              <View style={styles.logResult}>
                <Text style={styles.logResultLabel}>Result:</Text>
                <Text style={styles.logResultValue}>{soilState.data.health_status}</Text>
              </View>
            )}
          </View>

          <View style={[styles.logItem, styles.logItemLast]}>
            <View style={styles.logHeader}>
              <MaterialIcons name="bug-report" size={20} color="#FF9500" />
              <Text style={styles.logTitle}>Crop Disease Detection</Text>
            </View>
            <Text style={styles.logTime}>Last Checked: {cropImageUri ? new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }) : 'Not yet checked'}</Text>
            {cropImageUri && (
              <View style={styles.logImageContainer}>
                <Image source={{ uri: cropImageUri }} style={styles.logImage} />
              </View>
            )}
            {cropState.data && (
              <View style={styles.logResult}>
                <Text style={styles.logResultLabel}>Result:</Text>
                <Text style={styles.logResultValue}>{cropState.data.disease_detected}</Text>
              </View>
            )}
            {!cropImageUri && (
              <Text style={styles.logNoData}>Upload an image to check for crop diseases</Text>
            )}
          </View>
        </Card>

        <Card title="Quick Actions">
          <Text style={styles.quickActionHint}>Select a tab above to run new analysis or view detailed results</Text>
        </Card>
      </>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{strings.ANALYTICS.TITLE}</Text>
        {/* Offline Model Status Indicator */}
        <View style={styles.statusIndicator}>
          <View style={[
            styles.statusDot,
            isOnline ? styles.statusOnline : (modelsReady ? styles.statusOfflineReady : styles.statusOfflineError)
          ]} />
          <Text style={styles.statusText}>
            {isOnline ? 'Online' : (modelsReady ? 'Offline Ready' : 'Offline')}
          </Text>
          {!isOnline && modelsReady && (
            <MaterialIcons name="download-done" size={14} color={COLORS.SUCCESS} style={{ marginLeft: 4 }} />
          )}
        </View>
      </View>

      {/* Show model load error if any */}
      {modelLoadError && (
        <View style={styles.errorBanner}>
          <MaterialIcons name="error-outline" size={16} color={COLORS.ERROR} />
          <Text style={styles.errorBannerText}>Offline models failed: {modelLoadError}</Text>
        </View>
      )}

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'irrigation' && styles.tabButtonActive]}
          onPress={() => setActiveTab(activeTab === 'irrigation' ? null : 'irrigation')}
        >
          <MaterialIcons
            name="water-drop"
            size={18}
            color={activeTab === 'irrigation' ? COLORS.TEXT_ON_PRIMARY : COLORS.PRIMARY}
            style={styles.tabIcon}
          />
          <Text style={[styles.tabText, activeTab === 'irrigation' && styles.tabTextActive]}>
            Irrigation
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'soil' && styles.tabButtonActive]}
          onPress={() => setActiveTab(activeTab === 'soil' ? null : 'soil')}
        >
          <MaterialIcons
            name="eco"
            size={18}
            color={activeTab === 'soil' ? COLORS.TEXT_ON_PRIMARY : COLORS.PRIMARY}
            style={styles.tabIcon}
          />
          <Text style={[styles.tabText, activeTab === 'soil' && styles.tabTextActive]}>
            Soil Health
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'crop' && styles.tabButtonActive]}
          onPress={() => setActiveTab(activeTab === 'crop' ? null : 'crop')}
        >
          <MaterialIcons
            name="bug-report"
            size={18}
            color={activeTab === 'crop' ? COLORS.TEXT_ON_PRIMARY : COLORS.PRIMARY}
            style={styles.tabIcon}
          />
          <Text style={[styles.tabText, activeTab === 'crop' && styles.tabTextActive]}>
            Disease
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}
      >
        {renderActiveSection()}

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.LARGE,
    paddingTop: SPACING.EXTRA_LARGE,
    paddingBottom: SPACING.LARGE,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '700',
    color: '#000000',
    letterSpacing: 0.3,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusOnline: {
    backgroundColor: '#34C759', // iOS green
  },
  statusOfflineReady: {
    backgroundColor: '#FF9500', // iOS orange
  },
  statusOfflineError: {
    backgroundColor: '#FF3B30', // iOS red
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3C3C43',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF2F2',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.SMALL,
    marginHorizontal: SPACING.LARGE,
    marginBottom: SPACING.SMALL,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFCCCC',
  },
  errorBannerText: {
    fontSize: 12,
    color: COLORS.ERROR,
    marginLeft: 6,
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: SPACING.LARGE,
    paddingBottom: SPACING.MEDIUM,
    backgroundColor: '#FFFFFF',
  },
  tabButton: {
    flex: 1,
    flexDirection: 'column',
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: 10,
    backgroundColor: '#F2F2F7',
    borderWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabButtonActive: {
    backgroundColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  tabIcon: {
    marginBottom: 1,
  },
  tabText: {
    fontSize: 10,
    color: '#3C3C43',
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: -0.1,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: SPACING.LARGE,
    backgroundColor: '#F2F2F7',
  },
  sectionWrapper: {
    marginBottom: SPACING.LARGE,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.SMALL,
    marginBottom: SPACING.MEDIUM,
    paddingBottom: SPACING.SMALL,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.PRIMARY + '20',
  },
  sectionHeaderTitle: {
    fontSize: FONTS.SIZE.LARGE,
    fontWeight: FONTS.WEIGHT.BOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  descriptionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.SMALL,
    marginBottom: SPACING.LARGE,
  },
  sectionDescription: {
    flex: 1,
    fontSize: 15,
    color: '#8E8E93',
    lineHeight: 20,
    fontWeight: '400',
  },
  syncedBlock: {
    marginBottom: SPACING.LARGE,
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 0,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  syncHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 14,
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  syncHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  syncedLabel: {
    fontSize: 12,
    color: '#3C3C43',
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  syncedValue: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '500',
  },
  dataGrid: {
    gap: 10,
  },
  dataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    padding: 12,
    borderRadius: 12,
    gap: 12,
  },
  dataIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dataContent: {
    flex: 1,
  },
  dataLabel: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
    marginBottom: 2,
  },
  dataValue: {
    fontSize: 17,
    color: '#000000',
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  statBlock: {
    gap: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E5EA',
  },
  statLabel: {
    fontSize: 15,
    color: '#8E8E93',
    fontWeight: '400',
  },
  statValue: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000000',
    letterSpacing: -0.4,
  },
  profitValue: {
    color: '#34C759',
    fontSize: 19,
  },
  logItem: {
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  logItemLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  logHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.SMALL,
    marginBottom: SPACING.SMALL,
  },
  logTitle: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  logTime: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: SPACING.SMALL,
  },
  logDataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  logLabel: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
  },
  logValue: {
    fontSize: FONTS.SIZE.SMALL,
    fontWeight: FONTS.WEIGHT.MEDIUM,
    color: COLORS.TEXT_PRIMARY,
  },
  logResult: {
    marginTop: SPACING.SMALL,
    padding: SPACING.SMALL,
    backgroundColor: COLORS.PRIMARY + '10',
    borderRadius: BORDER_RADIUS.SMALL,
  },
  logResultLabel: {
    fontSize: FONTS.SIZE.EXTRA_SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: 2,
  },
  logResultValue: {
    fontSize: FONTS.SIZE.SMALL,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.PRIMARY,
  },
  logImageContainer: {
    marginVertical: SPACING.SMALL,
  },
  logImage: {
    width: '100%',
    height: 120,
    borderRadius: BORDER_RADIUS.MEDIUM,
  },
  logNoData: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    fontStyle: 'italic',
    marginTop: SPACING.SMALL,
  },
  quickActionHint: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    padding: SPACING.MEDIUM,
  },
  statHint: {
    marginTop: 12,
    fontSize: 13,
    color: '#007AFF',
    fontWeight: '500',
    lineHeight: 18,
  },
  placeholderText: {
    fontSize: 15,
    color: '#8E8E93',
    textAlign: 'center',
    padding: 24,
  },
  nutrientSection: {
    marginBottom: 16,
  },
  nutrientGroupTitle: {
    fontSize: 13,
    color: '#000000',
    fontWeight: '600',
    marginBottom: 10,
    letterSpacing: -0.1,
  },
  nutrientGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  nutrientItem: {
    width: '31%',
    backgroundColor: '#F2F2F7',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  nutrientLabel: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  nutrientValue: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  errorText: {
    marginTop: SPACING.SMALL,
    fontSize: 13,
    color: '#FF3B30',
    fontWeight: '500',
  },
  resultBlock: {
    marginTop: 20,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 0,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#34C759',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  audioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
  },
  audioButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E5EA',
  },
  resultKey: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500',
  },
  resultValue: {
    fontSize: 15,
    color: '#000000',
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  highlightValue: {
    fontSize: 17,
    color: '#007AFF',
    fontWeight: '700',
  },
  explanationBlock: {
    marginTop: 16,
    padding: 14,
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
  },
  explanationLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
    letterSpacing: -0.1,
  },
  explanationText: {
    fontSize: 14,
    color: '#3C3C43',
    lineHeight: 20,
    fontWeight: '400',
  },
  referenceBlock: {
    marginTop: 16,
    padding: 14,
    backgroundColor: '#FFF9E6',
    borderRadius: 12,
  },
  referenceTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },
  referenceText: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 4,
    lineHeight: 18,
  },
  heatmapContainer: {
    marginTop: 16,
  },
  heatmapLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
    letterSpacing: -0.1,
  },
  imagePreview: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginTop: 16,
    marginBottom: 16,
    borderWidth: 0,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  heatmapImage: {
    width: '100%',
    height: 240,
    borderRadius: 16,
    marginTop: 16,
    borderWidth: 0,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  primaryButtonSpacing: {
    marginTop: SPACING.SMALL,
  },
  placeholderText: {
    fontSize: FONTS.SIZE.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    padding: SPACING.LARGE,
  },
  statBlock: {
    paddingVertical: SPACING.SMALL,
    gap: SPACING.EXTRA_SMALL,
  },
  statLabel: {
    fontSize: FONTS.SIZE.TINY,
    color: COLORS.TEXT_SECONDARY,
  },
  statValue: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  statHint: {
    marginTop: SPACING.SMALL,
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.PRIMARY,
  },
  // New Styles for Editable Inputs
  inputBlock: {
    marginBottom: SPACING.LARGE,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 0,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  inputBlockHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  inputBlockHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inputBlockLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    letterSpacing: -0.2,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: '#F2F2F7',
  },
  resetButtonText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#8E8E93',
  },
  inputGrid: {
    gap: 12,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  inputItem: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    padding: 10,
    borderRadius: 12,
    gap: 10,
    alignItems: 'center',
  },
  inputIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  inputContent: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 10,
    color: '#8E8E93',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  inputFieldWrapper: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  inputField: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    padding: 0,
    minWidth: 40,
    height: 22,
  },
  inputUnit: {
    fontSize: 12,
    color: '#C7C7CC',
    fontWeight: '500',
  },
  // Soil Input Styles
  nutrientSection: {
    marginBottom: 20,
  },
  nutrientGroupTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8E8E93',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
    marginLeft: 4,
  },
  nutrientInputGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  nutrientInputItem: {
    width: '31%',
    backgroundColor: '#F9F9F9',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  nutrientInputLabel: {
    fontSize: 10,
    color: '#8E8E93',
    fontWeight: '600',
    marginBottom: 6,
  },
  nutrientInputField: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000000',
    padding: 0,
    height: 20,
  },
});

export default FarmAnalyticsScreen;
