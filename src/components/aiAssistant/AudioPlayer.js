/**
 * AudioPlayer.js
 * 
 * PURPOSE:
 * - Plays audio responses from AI
 * - Shows playback controls and progress
 * - Handles audio loading and errors
 * 
 * PROPS:
 * - audioUrl: string - URL of audio file to play
 * - onPlaybackComplete: function - Callback when audio finishes
 * - variant: 'default' | 'light' - Color variant (light for user messages)
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Audio } from 'expo-av';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';

const AudioPlayer = ({ audioUrl, onPlaybackComplete, variant = 'default' }) => {
    const [sound, setSound] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [duration, setDuration] = useState(0);
    const [position, setPosition] = useState(0);
    const [error, setError] = useState(null);

    useEffect(() => {
        return sound
            ? () => {
                sound.unloadAsync();
            }
            : undefined;
    }, [sound]);

    const loadAndPlayAudio = async () => {
        try {
            setIsLoading(true);
            setError(null);

            console.log('AudioPlayer: Attempting to load audio from:', audioUrl);

            // Configure audio mode
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: false,
                playsInSilentModeIOS: true,
                staysActiveInBackground: false,
            });

            const { sound: newSound } = await Audio.Sound.createAsync(
                { uri: audioUrl },
                { shouldPlay: true },
                onPlaybackStatusUpdate
            );

            console.log('AudioPlayer: Audio loaded successfully');
            setSound(newSound);
            setIsPlaying(true);
            setIsLoading(false);
        } catch (error) {
            console.error('AudioPlayer: Error loading audio:', error);
            console.error('AudioPlayer: Failed audio URL:', audioUrl);
            setError(error.message);
            setIsLoading(false);
        }
    };

    const onPlaybackStatusUpdate = (status) => {
        if (status.isLoaded) {
            setPosition(status.positionMillis);
            setDuration(status.durationMillis);
            setIsPlaying(status.isPlaying);

            if (status.didJustFinish) {
                setIsPlaying(false);
                setPosition(0);
                if (onPlaybackComplete) {
                    onPlaybackComplete();
                }
            }
        }
    };

    const togglePlayPause = async () => {
        if (!sound) {
            await loadAndPlayAudio();
            return;
        }

        if (isPlaying) {
            await sound.pauseAsync();
        } else {
            await sound.playAsync();
        }
    };

    const formatTime = (millis) => {
        const totalSeconds = Math.floor(millis / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    const progressPercentage = duration > 0 ? (position / duration) * 100 : 0;

    // Color scheme based on variant - WhatsApp style
    const isLight = variant === 'light';
    const iconColor = isLight ? '#128C7E' : '#075E54'; // WhatsApp teal
    const textColor = isLight ? '#303030' : '#606060';
    const bgColor = isLight ? 'rgba(0, 0, 0, 0.03)' : 'rgba(0, 0, 0, 0.02)';
    const progressBgColor = isLight ? 'rgba(0, 0, 0, 0.1)' : 'rgba(0, 0, 0, 0.08)';
    const progressFillColor = isLight ? '#128C7E' : '#075E54';

    if (error) {
        return (
            <View style={[styles.container, { backgroundColor: bgColor }]}>
                <Icon name="error" size={20} color={COLORS.ERROR} />
                <Text style={[styles.timeText, { color: textColor, flex: 1 }]}>
                    Error loading audio
                </Text>
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: bgColor }]}>
            <TouchableOpacity
                style={[styles.playButton, { backgroundColor: isLight ? 'rgba(255, 255, 255, 0.3)' : COLORS.PRIMARY + '20' }]}
                onPress={togglePlayPause}
                disabled={isLoading}
            >
                {isLoading ? (
                    <ActivityIndicator size="small" color={iconColor} />
                ) : (
                    <Icon
                        name={isPlaying ? 'pause' : 'play-arrow'}
                        size={24}
                        color={iconColor}
                    />
                )}
            </TouchableOpacity>

            <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { backgroundColor: progressBgColor }]}>
                    <View style={[styles.progressFill, { width: `${progressPercentage}%`, backgroundColor: progressFillColor }]} />
                </View>
                <Text style={[styles.timeText, { color: textColor }]}>
                    {formatTime(position)} / {formatTime(duration)}
                </Text>
            </View>

            <Icon name="volume-up" size={20} color={iconColor} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12, // More rounded to match bubble style
        padding: 8,
        paddingRight: 12,
        gap: 10,
        minWidth: 200,
    },
    playButton: {
        width: 34, // Slightly smaller/cleaner
        height: 34,
        borderRadius: 17,
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    progressBar: {
        height: 3,
        borderRadius: 1.5,
        overflow: 'hidden',
        marginBottom: 4,
    },
    progressFill: {
        height: '100%',
        borderRadius: 1.5,
    },
    timeText: {
        fontSize: 11,
        fontWeight: '500',
        letterSpacing: 0.3,
        marginTop: 2,
    },
});

export default AudioPlayer;
