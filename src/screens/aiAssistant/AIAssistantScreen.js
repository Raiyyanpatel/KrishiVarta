/**
 * AIAssistantScreen.js
 * 
 * PURPOSE:
 * - Multi-modal AI assistant with text, audio, and image inputs
 * - Flexible output types (text or audio responses)
 * - Supports 6 combinations: text-to-text, text-to-audio, audio-to-text, 
 *   audio-to-audio, image-to-text, image-to-audio
 * 
 * FLOW:
 * 1. User selects input method (text/audio/image)
 * 2. User provides input
 * 3. System prompts for output type preference
 * 4. Appropriate API is called based on input-output combination
 * 5. Response is displayed/played accordingly
 * 
 * IMPORTANT:
 * - Requires permissions for microphone and camera
 * - Uses expo-av for audio recording/playback
 * - Uses expo-image-picker for image selection
 * - Service layer ready for API integration
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import * as ImagePicker from 'expo-image-picker';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import OutputTypeSelector from '../../components/aiAssistant/OutputTypeSelector';
import AudioPlayer from '../../components/aiAssistant/AudioPlayer';
import { aiAssistantService } from '../../services/aiAssistantService';
import {
  getNavigationAction,
  generateNavigationResponse,
  hasNavigationIntent
} from '../../services/voiceNavigationService';

const AIAssistantScreen = ({ navigation }) => {
  // Message state
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Text input state
  const [inputText, setInputText] = useState('');

  // Audio recording state
  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);

  // Image state
  const [selectedImage, setSelectedImage] = useState(null);

  // Output type selection
  const [showOutputSelector, setShowOutputSelector] = useState(false);
  const [currentInputType, setCurrentInputType] = useState(null);
  const [currentInputData, setCurrentInputData] = useState(null);

  const flatListRef = useRef(null);
  const recordingInterval = useRef(null);

  useEffect(() => {
    // Load initial greeting
    const greetingMessage = {
      id: Date.now().toString(),
      text: 'Hello! I\'m your AI Assistant. You can interact with me using text, voice, or images.',
      isAI: true,
      timestamp: new Date(),
      outputType: 'text',
    };
    setMessages([greetingMessage]);

    // Request permissions
    requestPermissions();
  }, []);

  /**
   * Request necessary permissions for audio and camera
   */
  const requestPermissions = async () => {
    try {
      await Audio.requestPermissionsAsync();
      await ImagePicker.requestMediaLibraryPermissionsAsync();
      await ImagePicker.requestCameraPermissionsAsync();
    } catch (error) {
      console.error('Error requesting permissions:', error);
    }
  };

  /**
   * Handle text input submission
   */
  const handleTextSubmit = () => {
    if (!inputText.trim()) return;

    setCurrentInputType('text');
    setCurrentInputData(inputText.trim());
    setShowOutputSelector(true);
  };

  /**
   * Start audio recording
   */
  const startRecording = async () => {
    try {
      const { granted } = await Audio.requestPermissionsAsync();
      if (!granted) {
        Alert.alert('Permission Required', 'Please grant microphone permission to record audio.');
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

      // Start duration counter
      recordingInterval.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Failed to start recording:', error);
      Alert.alert('Error', 'Failed to start recording. Please try again.');
    }
  };

  /**
   * Stop audio recording
   */
  const stopRecording = async () => {
    if (!recording) return;

    try {
      clearInterval(recordingInterval.current);
      setIsRecording(false);

      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();

      setRecording(null);
      setRecordingDuration(0);

      if (uri) {
        setCurrentInputType('audio');
        setCurrentInputData(uri);
        setShowOutputSelector(true);
      }
    } catch (error) {
      console.error('Failed to stop recording:', error);
      Alert.alert('Error', 'Failed to stop recording. Please try again.');
    }
  };

  /**
   * Pick image from gallery
   */
  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const imageUri = result.assets[0].uri;
        setSelectedImage(imageUri);
        setCurrentInputType('image');
        setCurrentInputData(imageUri);
        setShowOutputSelector(true);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  /**
   * Take photo with camera
   */
  const takePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const imageUri = result.assets[0].uri;
        setSelectedImage(imageUri);
        setCurrentInputType('image');
        setCurrentInputData(imageUri);
        setShowOutputSelector(true);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  /**
   * Show image picker options
   */
  const handleImageInput = () => {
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

  /**
   * Handle output type selection and call appropriate API
   */
  const handleOutputTypeSelect = async (outputType) => {
    // Check for navigation intent first
    if (currentInputType === 'text') {
      const navAction = getNavigationAction(currentInputData);

      if (navAction && navAction.confidence >= 0.7) {
        // This is a navigation command
        const navMessage = generateNavigationResponse(navAction.intent);

        // Add user message
        const userMessage = {
          id: Date.now().toString(),
          inputType: 'text',
          text: currentInputData,
          isAI: false,
          timestamp: new Date(),
        };

        // Add navigation response
        const aiMessage = {
          id: (Date.now() + 1).toString(),
          isAI: true,
          text: navMessage,
          outputType: 'text',
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage, aiMessage]);
        setInputText('');
        setCurrentInputType(null);
        setCurrentInputData(null);
        setShowOutputSelector(false);

        // Navigate after a short delay
        setTimeout(() => {
          if (navAction.params && navAction.params.tab) {
            // Navigate to Analytics with specific tab
            navigation.navigate(navAction.route, { activeTab: navAction.params.tab });
          } else {
            navigation.navigate(navAction.route);
          }
        }, 800);

        return;
      }
    }

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      inputType: currentInputType,
      inputData: currentInputData,
      isAI: false,
      timestamp: new Date(),
    };

    if (currentInputType === 'text') {
      userMessage.text = currentInputData;
    } else if (currentInputType === 'audio') {
      userMessage.audioUri = currentInputData;
    } else if (currentInputType === 'image') {
      userMessage.imageUri = currentInputData;
    }

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setSelectedImage(null);
    setIsLoading(true);

    try {
      let response;

      // Call appropriate API based on input-output combination
      if (currentInputType === 'text' && outputType === 'text') {
        response = await aiAssistantService.textToText(currentInputData);
      } else if (currentInputType === 'text' && outputType === 'audio') {
        response = await aiAssistantService.textToAudio(currentInputData);
      } else if (currentInputType === 'audio' && outputType === 'text') {
        response = await aiAssistantService.audioToText(currentInputData);
      } else if (currentInputType === 'audio' && outputType === 'audio') {
        response = await aiAssistantService.audioToAudio(currentInputData);
      } else if (currentInputType === 'image' && outputType === 'text') {
        response = await aiAssistantService.imageToText(currentInputData);
      } else if (currentInputType === 'image' && outputType === 'audio') {
        response = await aiAssistantService.imageToAudio(currentInputData);
      }

      if (response?.success) {
        const aiMessage = {
          id: (Date.now() + 1).toString(),
          isAI: true,
          timestamp: new Date(),
          outputType: outputType,
        };

        if (outputType === 'text') {
          aiMessage.text = response.data.text;

          // Check if AI response contains navigation intent
          if (hasNavigationIntent(response.data.text)) {
            const navAction = getNavigationAction(response.data.text);
            if (navAction && navAction.confidence >= 0.7) {
              aiMessage.text += `\n\n${generateNavigationResponse(navAction.intent)}`;
              setMessages((prev) => [...prev, aiMessage]);

              setTimeout(() => {
                if (navAction.params && navAction.params.tab) {
                  navigation.navigate(navAction.route, { activeTab: navAction.params.tab });
                } else {
                  navigation.navigate(navAction.route);
                }
              }, 1000);

              setIsLoading(false);
              setCurrentInputType(null);
              setCurrentInputData(null);
              return;
            }
          }
        } else if (outputType === 'audio') {
          aiMessage.audioUrl = response.data.audioUrl;
          aiMessage.text = response.data.text || 'Audio response';
        }

        setMessages((prev) => [...prev, aiMessage]);
      } else {
        Alert.alert('Error', response?.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Error processing request:', error);
      Alert.alert('Error', 'Failed to process your request. Please try again.');
    } finally {
      setIsLoading(false);
      setCurrentInputType(null);
      setCurrentInputData(null);
    }
  };

  /**
   * Format recording duration
   */
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  /**
   * Render a single message bubble
   */
  const renderMessage = ({ item }) => {
    if (item.isAI) {
      // AI message
      return (
        <View style={[styles.messageBubble, styles.aiMessage]}>
          {item.outputType === 'text' && (
            <Text style={styles.aiMessageText}>{item.text}</Text>
          )}
          {item.outputType === 'audio' && item.audioUrl && (
            <View>
              <Text style={[styles.aiMessageText, { marginBottom: SPACING.SMALL }]}>
                🎵 Audio Response
              </Text>
              <AudioPlayer audioUrl={item.audioUrl} />
            </View>
          )}
        </View>
      );
    } else {
      // User message
      return (
        <View style={[styles.messageBubble, styles.userMessage]}>
          {item.inputType === 'text' && (
            <Text style={styles.userMessageText}>{item.text}</Text>
          )}
          {item.inputType === 'audio' && (
            <View>
              <View style={styles.audioIndicator}>
                <Icon name="mic" size={16} color={COLORS.TEXT_ON_PRIMARY} />
                <Text style={styles.userMessageText}>Audio message</Text>
              </View>
              {item.audioUri && (
                <View style={{ marginTop: SPACING.SMALL }}>
                  <AudioPlayer audioUrl={item.audioUri} variant="light" />
                </View>
              )}
            </View>
          )}
          {item.inputType === 'image' && item.imageUri && (
            <View>
              <Image source={{ uri: item.imageUri }} style={styles.messageImage} />
              <Text style={[styles.userMessageText, { marginTop: SPACING.SMALL }]}>
                📷 Image uploaded
              </Text>
            </View>
          )}
        </View>
      );
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Assistant</Text>
        <TouchableOpacity>
          <Icon name="more-vert" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
      </View>

      {/* Messages List */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
      />

      {/* Loading Indicator */}
      {isLoading && (
        <View style={styles.loadingContainer}>
          <LoadingSpinner size="small" />
          <Text style={styles.loadingText}>Processing...</Text>
        </View>
      )}

      {/* Recording Indicator */}
      {isRecording && (
        <View style={styles.recordingIndicator}>
          <View style={styles.recordingDot} />
          <Text style={styles.recordingText}>
            Recording... {formatDuration(recordingDuration)}
          </Text>
        </View>
      )}

      {/* Input Section */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.inputContainer}>
          {/* Image Picker Button */}
          <TouchableOpacity
            style={styles.inputButton}
            onPress={handleImageInput}
            disabled={isRecording}
          >
            <Icon
              name="image"
              size={24}
              color={isRecording ? COLORS.TEXT_DISABLED : COLORS.TEXT_SECONDARY}
            />
          </TouchableOpacity>

          {/* Audio Recording Button */}
          <TouchableOpacity
            style={[
              styles.inputButton,
              isRecording && styles.recordingButton,
            ]}
            onPress={isRecording ? stopRecording : startRecording}
          >
            <Icon
              name={isRecording ? 'stop' : 'mic'}
              size={24}
              color={isRecording ? COLORS.ERROR : COLORS.TEXT_SECONDARY}
            />
          </TouchableOpacity>

          {/* Text Input */}
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type your message..."
            placeholderTextColor={COLORS.TEXT_DISABLED}
            multiline
            maxLength={500}
            editable={!isRecording}
          />

          {/* Send Button */}
          <TouchableOpacity
            style={[
              styles.sendButton,
              !inputText.trim() && styles.sendButtonDisabled,
            ]}
            onPress={handleTextSubmit}
            disabled={!inputText.trim() || isRecording}
          >
            <Icon
              name="send"
              size={20}
              color={inputText.trim() ? COLORS.TEXT_ON_PRIMARY : COLORS.TEXT_DISABLED}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Output Type Selector Modal */}
      <OutputTypeSelector
        visible={showOutputSelector}
        onSelect={handleOutputTypeSelect}
        onClose={() => {
          setShowOutputSelector(false);
          setCurrentInputType(null);
          setCurrentInputData(null);
        }}
        inputType={currentInputType}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E5DDD5', // WhatsApp-like background
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.MEDIUM,
    backgroundColor: 'rgba(245, 245, 245, 0.95)', // iOS-like translucent header
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  headerTitle: {
    fontSize: FONTS.SIZE.LARGE,
    fontWeight: '600', // iOS System Semibold
    color: '#000000',
    letterSpacing: -0.5,
  },
  messagesList: {
    padding: SPACING.MEDIUM,
    paddingBottom: SPACING.LARGE,
  },
  messageBubble: {
    maxWidth: '80%',
    minWidth: '25%',
    padding: SPACING.MEDIUM,
    marginBottom: SPACING.SMALL + 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, // Much subtler shadow (Apple style)
    shadowRadius: 2,
    elevation: 1,
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 18, // More rounded (iOS style)
    borderBottomLeftRadius: 4,
    marginRight: '15%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#DCF8C6',
    borderRadius: 18, // More rounded (iOS style)
    borderBottomRightRadius: 4,
    marginLeft: '15%',
    shadowColor: '#000',
    shadowOpacity: 0.05,
  },
  aiMessageText: {
    fontSize: 16, // Slightly larger for readability
    color: '#000000',
    lineHeight: 22,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  userMessageText: {
    fontSize: 16,
    color: '#000000',
    lineHeight: 22,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  audioIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.SMALL,
    marginBottom: SPACING.EXTRA_SMALL,
  },
  messageImage: {
    width: 240,
    height: 240,
    borderRadius: 12,
    marginBottom: SPACING.SMALL,
    backgroundColor: '#F0F0F0',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 20,
    alignSelf: 'center',
    marginBottom: SPACING.MEDIUM,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  loadingText: {
    marginLeft: SPACING.SMALL,
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    fontWeight: '500',
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    backgroundColor: '#FFE5E5',
    marginHorizontal: SPACING.MEDIUM,
    marginTop: SPACING.SMALL,
    borderRadius: 12,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.ERROR,
    marginRight: 8,
  },
  recordingText: {
    fontSize: 14,
    color: COLORS.ERROR,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 80, // Extra padding for bottom navbar
    backgroundColor: '#F6F6F6', // iOS input background
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  inputButton: {
    padding: 10,
    borderRadius: 20,
  },
  recordingButton: {
    backgroundColor: '#FEE2E2',
    borderRadius: 20,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    paddingTop: 10, // Fix alignment for multiline
    fontSize: 16,
    color: '#000000',
    maxHeight: 120,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    marginHorizontal: 4,
  },
  sendButton: {
    backgroundColor: '#128C7E', // WhatsApp darker teal
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
    shadowColor: '#128C7E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  sendButtonDisabled: {
    backgroundColor: '#CCCCCC',
    shadowOpacity: 0,
  },
});

export default AIAssistantScreen;
