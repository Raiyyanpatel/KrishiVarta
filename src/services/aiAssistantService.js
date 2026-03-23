/**
 * aiAssistantService.js
 * 
 * PURPOSE:
 * - Service layer for AI Assistant API calls
 * - Handles all 6 input-output combinations
 * - Manages file uploads and response processing
 * 
 * COMBINATIONS:
 * - Text to Text
 * - Text to Audio
 * - Audio to Text
 * - Audio to Audio
 * - Image to Text
 * - Image to Audio
 * 
 * IMPORTANT:
 * - All functions are placeholders ready for API integration
 * - Each function will be updated when API documentation is provided
 * - Handles error responses and network issues
 */

import * as FileSystem from 'expo-file-system/legacy';

const API_BASE_URL = 'https://cabbagy-lathlike-domenic.ngrok-free.dev/'; // Will be updated with actual API URL

/**
 * Text to Text - User types, gets text response
 * @param {string} inputText - User's text input
 * @returns {Promise<{success: boolean, data: {text: string, sources?: array, tools_used?: array}}>}
 */
export const textToText = async (inputText) => {
  try {
    console.log('Text to Text API called with:', inputText);

    const response = await fetch('https://cabbagy-lathlike-domenic.ngrok-free.dev/chat/text-to-text', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: inputText,
      }),
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();

    console.log('Text to Text API response:', data);

    return {
      success: true,
      data: {
        text: data.response,
        sources: data.sources,
        tools_used: data.tools_used,
      },
    };
  } catch (error) {
    console.error('Text to Text error:', error);
    return {
      success: false,
      error: error.message || 'Failed to get response from AI',
    };
  }
};

/**
 * Text to Audio - User types, gets audio response
 * @param {string} inputText - User's text input
 * @returns {Promise<{success: boolean, data: {audioUrl: string, text: string}}>}
 */
export const textToAudio = async (inputText) => {
  try {
    console.log('Text to Audio API called with:', inputText);

    const response = await fetch('https://cabbagy-lathlike-domenic.ngrok-free.dev/chat/text-to-audio', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: inputText,
      }),
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();

    console.log('Text to Audio API response received (audio base64 length):', data.audio_base64?.length);

    // Create a unique filename for the audio
    const filename = `audio_${Date.now()}.${data.audio_format || 'mp3'}`;
    const fileUri = `${FileSystem.documentDirectory}${filename}`;

    // Write base64 audio to file
    await FileSystem.writeAsStringAsync(fileUri, data.audio_base64, {
      encoding: FileSystem.EncodingType.Base64,
    });

    console.log('Audio file saved to:', fileUri);

    return {
      success: true,
      data: {
        audioUrl: fileUri,
        text: data.response_text,
        sources: data.sources,
        tools_used: data.tools_used,
      },
    };
  } catch (error) {
    console.error('Text to Audio error:', error);
    return {
      success: false,
      error: error.message || 'Failed to get audio response from AI',
    };
  }
};

/**
 * Audio to Text - User speaks, gets text response
 * @param {string} audioUri - Local URI of recorded audio file
 * @returns {Promise<{success: boolean, data: {text: string}}>}
 */
export const audioToText = async (audioUri) => {
  try {
    console.log('Audio to Text API called with:', audioUri);

    // Create FormData for multipart upload
    const formData = new FormData();

    // Get filename from URI
    const filename = audioUri.split('/').pop() || 'recording.m4a';
    const match = /\.(\w+)$/.exec(filename);
    const extension = match ? match[1] : 'm4a';

    // Map common audio extensions to MIME types
    const mimeTypes = {
      'm4a': 'audio/m4a',
      'mp3': 'audio/mpeg',
      'wav': 'audio/wav',
      'webm': 'audio/webm',
    };
    const type = mimeTypes[extension] || 'audio/m4a';

    // Append audio file
    formData.append('audio', {
      uri: audioUri,
      name: filename,
      type: type,
    });

    const response = await fetch('https://cabbagy-lathlike-domenic.ngrok-free.dev/chat/audio-to-text', {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();

    console.log('Audio to Text API response:', data);

    return {
      success: true,
      data: {
        text: data.response,
        sources: data.sources,
        tools_used: data.tools_used,
      },
    };
  } catch (error) {
    console.error('Audio to Text error:', error);
    return {
      success: false,
      error: error.message || 'Failed to process audio',
    };
  }
};

/**
 * Audio to Audio - User speaks, gets audio response
 * @param {string} audioUri - Local URI of recorded audio file
 * @returns {Promise<{success: boolean, data: {audioUrl: string, text: string}}>}
 */
export const audioToAudio = async (audioUri) => {
  try {
    console.log('Audio to Audio API called with:', audioUri);

    // Create FormData for multipart upload
    const formData = new FormData();

    // Get filename from URI
    const filename = audioUri.split('/').pop() || 'recording.m4a';
    const match = /\.(\w+)$/.exec(filename);
    const extension = match ? match[1] : 'm4a';

    // Map common audio extensions to MIME types
    const mimeTypes = {
      'm4a': 'audio/m4a',
      'mp3': 'audio/mpeg',
      'wav': 'audio/wav',
      'webm': 'audio/webm',
    };
    const type = mimeTypes[extension] || 'audio/m4a';

    // Append audio file
    formData.append('audio', {
      uri: audioUri,
      name: filename,
      type: type,
    });

    const response = await fetch('https://cabbagy-lathlike-domenic.ngrok-free.dev/chat/audio-to-audio', {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();

    console.log('Audio to Audio API response received (audio base64 length):', data.audio_base64?.length);

    // Create a unique filename for the response audio
    const responseFilename = `audio_${Date.now()}.${data.audio_format || 'mp3'}`;
    const fileUri = `${FileSystem.documentDirectory}${responseFilename}`;

    // Write base64 audio to file
    await FileSystem.writeAsStringAsync(fileUri, data.audio_base64, {
      encoding: 'base64',
    });

    console.log('Response audio file saved to:', fileUri);

    return {
      success: true,
      data: {
        audioUrl: fileUri,
        text: data.response_text,
        sources: data.sources,
        tools_used: data.tools_used,
      },
    };
  } catch (error) {
    console.error('Audio to Audio error:', error);
    return {
      success: false,
      error: error.message || 'Failed to process audio',
    };
  }
};

/**
 * Image to Text - User uploads image, gets text response
 * @param {string} imageUri - Local URI of selected image
 * @param {string} prompt - Optional question about the image
 * @returns {Promise<{success: boolean, data: {text: string}}>}
 */
export const imageToText = async (imageUri, prompt = 'What do you see in this image?') => {
  try {
    console.log('Image to Text API called with:', imageUri);

    // Create FormData for multipart upload
    const formData = new FormData();

    // Get filename from URI
    const filename = imageUri.split('/').pop();
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : 'image/jpeg';

    // Append image file
    formData.append('image', {
      uri: imageUri,
      name: filename,
      type: type,
    });

    // Append optional prompt
    if (prompt) {
      formData.append('prompt', prompt);
    }

    const response = await fetch('https://cabbagy-lathlike-domenic.ngrok-free.dev/chat/image-to-text', {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();

    console.log('Image to Text API response:', data);

    return {
      success: true,
      data: {
        text: data.response,
        sources: data.sources,
        tools_used: data.tools_used,
      },
    };
  } catch (error) {
    console.error('Image to Text error:', error);
    return {
      success: false,
      error: error.message || 'Failed to analyze image',
    };
  }
};

/**
 * Image to Audio - User uploads image, gets audio response
 * @param {string} imageUri - Local URI of selected image
 * @param {string} prompt - Optional question about the image
 * @returns {Promise<{success: boolean, data: {audioUrl: string, text: string}}>}
 */
export const imageToAudio = async (imageUri, prompt = 'What do you see in this image?') => {
  try {
    console.log('Image to Audio API called with:', imageUri);

    // Create FormData for multipart upload
    const formData = new FormData();

    // Get filename from URI
    const filename = imageUri.split('/').pop();
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : 'image/jpeg';

    // Append image file
    formData.append('image', {
      uri: imageUri,
      name: filename,
      type: type,
    });

    // Append optional prompt
    if (prompt) {
      formData.append('prompt', prompt);
    }

    const response = await fetch('https://cabbagy-lathlike-domenic.ngrok-free.dev/chat/image-to-audio', {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();

    console.log('Image to Audio API response received (audio base64 length):', data.audio_base64?.length);

    // Create a unique filename for the audio
    const audioFilename = `audio_${Date.now()}.${data.audio_format || 'mp3'}`;
    const fileUri = `${FileSystem.documentDirectory}${audioFilename}`;

    // Write base64 audio to file
    await FileSystem.writeAsStringAsync(fileUri, data.audio_base64, {
      encoding: 'base64',
    });

    console.log('Audio file saved to:', fileUri);

    return {
      success: true,
      data: {
        audioUrl: fileUri,
        text: data.response_text,
        sources: data.sources,
        tools_used: data.tools_used,
      },
    };
  } catch (error) {
    console.error('Image to Audio error:', error);
    return {
      success: false,
      error: error.message || 'Failed to get audio response for image',
    };
  }
};

export const aiAssistantService = {
  textToText,
  textToAudio,
  audioToText,
  audioToAudio,
  imageToText,
  imageToAudio,
};
