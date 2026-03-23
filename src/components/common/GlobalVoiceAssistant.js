/**
 * GlobalVoiceAssistant.js
 * 
 * PURPOSE:
 * - Floating voice assistant button accessible from all screens
 * - Quick voice commands for navigation
 * - Persistent across app navigation
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Alert,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { useNavigation } from '@react-navigation/native';
import { 
  processVoiceNavigation,
  getRouteFromIntent
} from '../../services/geminiVoiceService';
import { COLORS } from '../../constants/theme';

const GlobalVoiceAssistant = () => {
  const navigation = useNavigation();
  const [showModal, setShowModal] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recording, setRecording] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const recordingInterval = useRef(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const startRecording = async () => {
    try {
      const { granted } = await Audio.requestPermissionsAsync();
      if (!granted) {
        Alert.alert('Permission Required', 'Please grant microphone permission.');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(newRecording);
      setIsRecording(true);
      setRecordingDuration(0);

      recordingInterval.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);

      // Pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } catch (error) {
      console.error('Failed to start recording:', error);
      Alert.alert('Error', 'Failed to start recording.');
    }
  };

  const stopRecording = async () => {
    if (!recording) return;

    try {
      clearInterval(recordingInterval.current);
      scaleAnim.stopAnimation();
      scaleAnim.setValue(1);
      setIsRecording(false);

      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();

      setRecording(null);
      setRecordingDuration(0);

      if (uri) {
        await processVoiceCommand(uri);
      }
    } catch (error) {
      console.error('Failed to stop recording:', error);
      Alert.alert('Error', 'Failed to process voice command.');
    }
  };

  const processVoiceCommand = async (audioUri) => {
    setIsProcessing(true);

    try {
      console.log('[Voice] Processing audio with Gemini...');
      
      // Send to Gemini for processing
      const result = await processVoiceNavigation(audioUri);
      
      console.log('[Voice] Gemini result:', result);

      if (result.success && result.intent && result.confidence >= 0.5) {
        // Get route from intent
        const routeInfo = getRouteFromIntent(result.intent);
        
        if (routeInfo) {
          // Navigate directly without confirmation
          console.log('[Voice] Navigating to:', routeInfo.route);
          setShowModal(false);
          setIsProcessing(false);
          
          setTimeout(() => {
            // Handle nested tab navigation
            if (routeInfo.isNestedInTabs) {
              // Navigate to MainTabs first, then to the specific screen
              if (routeInfo.params) {
                // For screens with params (like Analytics with activeTab)
                navigation.navigate('MainTabs', {
                  screen: routeInfo.route,
                  params: routeInfo.params
                });
              } else {
                // For simple tab screens
                navigation.navigate('MainTabs', { screen: routeInfo.route });
              }
            } else {
              // Direct navigation for MainStack screens
              if (routeInfo.params) {
                navigation.navigate(routeInfo.route, routeInfo.params);
              } else {
                navigation.navigate(routeInfo.route);
              }
            }
          }, 300);
        } else {
          Alert.alert(
            'Navigation Error',
            'Could not determine where to navigate.',
            [
              {
                text: 'OK',
                onPress: () => {
                  setIsProcessing(false);
                  setShowModal(false);
                },
              },
            ]
          );
        }
      } else {
        // Low confidence or no intent
        Alert.alert(
          'Command Not Clear',
          result.transcription 
            ? `I heard: "${result.transcription}"\n\nPlease try again with commands like "show analytics" or "go to news".`
            : 'Could not understand the command. Please try again.',
          [
            {
              text: 'OK',
              onPress: () => {
                setIsProcessing(false);
                setShowModal(false);
              },
            },
          ]
        );
      }
    } catch (error) {
      console.error('[Voice] Processing error:', error);
      Alert.alert(
        'Processing Error',
        'Failed to process voice command. Please try again.',
        [
          {
            text: 'OK',
            onPress: () => {
              setIsProcessing(false);
              setShowModal(false);
            },
          },
        ]
      );
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Floating Voice Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => setShowModal(true)}
        activeOpacity={0.8}
      >
        <MaterialIcons name="mic" size={28} color="#ffffff" />
      </TouchableOpacity>

      {/* Voice Command Modal */}
      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Voice Navigation</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <MaterialIcons name="close" size={24} color="#000000" />
              </TouchableOpacity>
            </View>

            {isProcessing ? (
              <View style={styles.processingContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={styles.processingText}>Processing command...</Text>
              </View>
            ) : (
              <>
                <View style={styles.recordingArea}>
                  <Animated.View
                    style={[
                      styles.micContainer,
                      isRecording && styles.micRecording,
                      { transform: [{ scale: scaleAnim }] },
                    ]}
                  >
                    <MaterialIcons
                      name="mic"
                      size={48}
                      color={isRecording ? '#FF3B30' : '#007AFF'}
                    />
                  </Animated.View>

                  <Text style={styles.recordingStatus}>
                    {isRecording ? 'Listening...' : 'Tap to speak'}
                  </Text>

                  {isRecording && (
                    <Text style={styles.recordingTimer}>{formatTime(recordingDuration)}</Text>
                  )}
                </View>

                <View style={styles.actions}>
                  {!isRecording ? (
                    <TouchableOpacity style={styles.recordButton} onPress={startRecording}>
                      <MaterialIcons name="fiber-manual-record" size={32} color="#FFFFFF" />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity style={styles.stopButton} onPress={stopRecording}>
                      <MaterialIcons name="stop" size={32} color="#FFFFFF" />
                    </TouchableOpacity>
                  )}
                </View>

                <Text style={styles.hint}>
                  Say commands like "show analytics", "go to news", or "open soil health"
                </Text>
              </>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    left: 162,
    bottom: 55,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 1000,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000',
  },
  recordingArea: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  micContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  micRecording: {
    backgroundColor: '#FFEBEE',
  },
  recordingStatus: {
    fontSize: 16,
    color: '#3C3C43',
    fontWeight: '500',
    marginBottom: 8,
  },
  recordingTimer: {
    fontSize: 14,
    color: '#FF3B30',
    fontWeight: '600',
  },
  actions: {
    alignItems: 'center',
    marginBottom: 16,
  },
  recordButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  stopButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  hint: {
    fontSize: 13,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 18,
  },
  processingContainer: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  processingText: {
    fontSize: 16,
    color: '#3C3C43',
    fontWeight: '500',
    marginTop: 20,
  },
});

export default GlobalVoiceAssistant;
