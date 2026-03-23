import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { LanguageContext } from '../../context/LanguageContext';

const AIWelcomeBanner = ({ onPress }) => {
    const { strings } = React.useContext(LanguageContext);

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.container}>
            <LinearGradient
                colors={['#128C7E', '#075E54']} // WhatsApp-like gradient
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                {/* Decorative Circles matching WeatherCard aesthetic */}
                <View style={[styles.decorationCircle, { top: -50, right: -50, width: 200, height: 200 }]} />
                <View style={[styles.decorationCircle, { bottom: -30, left: -30, width: 120, height: 120 }]} />

                <View style={styles.content}>
                    <View style={styles.textContainer}>
                        <Text style={styles.tagline}>{strings.DASHBOARD.AI_BANNER_TAGLINE}</Text>
                        <Text style={styles.title}>{strings.DASHBOARD.AI_BANNER_TITLE}</Text>
                        <View style={styles.featurePills}>
                            <View style={styles.pill}>
                                <Icon name="mic" size={14} color="#FFF" />
                                <Text style={styles.pillText}>{strings.AI_ASSISTANT.VOICE_INPUT}</Text>
                            </View>
                            <View style={styles.pill}>
                                <Icon name="camera-alt" size={14} color="#FFF" />
                                <Text style={styles.pillText}>{strings.AI_ASSISTANT.PHOTO_INPUT}</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.iconContainer}>
                        <View style={styles.iconCircle}>
                            <Icon name="smart-toy" size={40} color="#128C7E" />
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.button} onPress={onPress}>
                    <Text style={styles.buttonText}>{strings.DASHBOARD.AI_BANNER_CHAT}</Text>
                    <Icon name="arrow-forward" size={20} color="#128C7E" />
                </TouchableOpacity>
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: SPACING.MEDIUM,
        borderRadius: 24,
        elevation: 8,
        shadowColor: '#075E54', // Darker shadow color
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
    },
    gradient: {
        borderRadius: 24,
        padding: 24, // Matching WeatherCard padding
        minHeight: 220, // Matching WeatherCard height
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
    },
    decorationCircle: {
        position: 'absolute',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 999,
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        zIndex: 1,
    },
    textContainer: {
        flex: 1,
        paddingRight: 10,
    },
    tagline: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.85)',
        marginBottom: 8,
        fontWeight: '600',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 28,
        color: '#FFF',
        fontWeight: '800',
        marginBottom: 16,
        lineHeight: 34,
    },
    featurePills: {
        flexDirection: 'row',
        gap: 8,
        flexWrap: 'wrap',
    },
    pill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        gap: 6,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    pillText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '700',
    },
    iconContainer: {
        marginLeft: 8,
    },
    iconCircle: {
        width: 72,
        height: 72,
        backgroundColor: '#FFF',
        borderRadius: 36,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: 'rgba(0,0,0,0.2)',
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFF',
        paddingVertical: 14,
        borderRadius: 16,
        gap: 8,
        marginTop: 20,
        elevation: 4,
        shadowColor: 'rgba(0,0,0,0.2)',
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        zIndex: 1,
    },
    buttonText: {
        color: '#075E54',
        fontWeight: '800',
        fontSize: 16,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
});

export default AIWelcomeBanner;
