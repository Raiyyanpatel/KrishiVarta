/**
 * OutputTypeSelector.js
 * 
 * PURPOSE:
 * - Modal to select output type (Text or Audio)
 * - Appears after user provides input
 * - Remembers user preference during session
 * 
 * PROPS:
 * - visible: boolean - Show/hide modal
 * - onSelect: function(type) - Callback when type is selected
 * - onClose: function - Callback to close modal
 * - inputType: string - Type of input ('text', 'audio', 'image')
 */

import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal,
    TouchableOpacity,
    Pressable,
} from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';

const OutputTypeSelector = ({ visible, onSelect, onClose, inputType }) => {
    const handleSelect = (type) => {
        onSelect(type);
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable style={styles.overlay} onPress={onClose}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        {/* Header */}
                        <View style={styles.header}>
                            <Text style={styles.title}>Choose Output Type</Text>
                            <TouchableOpacity onPress={onClose}>
                                <Icon name="close" size={24} color={COLORS.TEXT_SECONDARY} />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.subtitle}>
                            How would you like to receive the response?
                        </Text>

                        {/* Output Options */}
                        <View style={styles.optionsContainer}>
                            {/* Text Output */}
                            <TouchableOpacity
                                style={styles.optionCard}
                                onPress={() => handleSelect('text')}
                                activeOpacity={0.7}
                            >
                                <View style={[styles.iconContainer, { backgroundColor: COLORS.PRIMARY + '20' }]}>
                                    <Icon name="text-fields" size={32} color={COLORS.PRIMARY} />
                                </View>
                                <Text style={styles.optionTitle}>Text Response</Text>
                                <Text style={styles.optionDescription}>
                                    Get a written response you can read
                                </Text>
                            </TouchableOpacity>

                            {/* Audio Output */}
                            <TouchableOpacity
                                style={styles.optionCard}
                                onPress={() => handleSelect('audio')}
                                activeOpacity={0.7}
                            >
                                <View style={[styles.iconContainer, { backgroundColor: COLORS.SUCCESS + '20' }]}>
                                    <Icon name="volume-up" size={32} color={COLORS.SUCCESS} />
                                </View>
                                <Text style={styles.optionTitle}>Audio Response</Text>
                                <Text style={styles.optionDescription}>
                                    Listen to a spoken response
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Pressable>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        width: '85%',
        maxWidth: 400,
    },
    modalContent: {
        backgroundColor: COLORS.BACKGROUND_LIGHT,
        borderRadius: BORDER_RADIUS.LARGE,
        padding: SPACING.LARGE,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.SMALL,
    },
    title: {
        fontSize: FONTS.SIZE.LARGE,
        fontWeight: FONTS.WEIGHT.BOLD,
        color: COLORS.TEXT_PRIMARY,
    },
    subtitle: {
        fontSize: FONTS.SIZE.REGULAR,
        color: COLORS.TEXT_SECONDARY,
        marginBottom: SPACING.LARGE,
    },
    optionsContainer: {
        gap: SPACING.MEDIUM,
    },
    optionCard: {
        backgroundColor: COLORS.BACKGROUND,
        borderRadius: BORDER_RADIUS.MEDIUM,
        padding: SPACING.LARGE,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.BORDER,
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: BORDER_RADIUS.ROUND,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.MEDIUM,
    },
    optionTitle: {
        fontSize: FONTS.SIZE.MEDIUM,
        fontWeight: FONTS.WEIGHT.SEMIBOLD,
        color: COLORS.TEXT_PRIMARY,
        marginBottom: SPACING.SMALL,
    },
    optionDescription: {
        fontSize: FONTS.SIZE.SMALL,
        color: COLORS.TEXT_SECONDARY,
        textAlign: 'center',
    },
});

export default OutputTypeSelector;
