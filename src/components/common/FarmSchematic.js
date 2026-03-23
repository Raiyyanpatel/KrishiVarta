/**
 * FarmSchematic.js
 * 
 * PURPOSE:
 * - Renders a schematic/abstract diagram of the farm layout
 * - Displays fields as stylized blocks in a grid
 * - Mimics a "Digital Twin" logical view rather than a geographic map
 * - Shows crop types with distinct colors as per user design
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING, FONTS } from '../../constants/theme';

const FarmSchematic = ({
    fields = [],
    onFieldPress,
    containerHeight = 300
}) => {

    // Custom colors matching the user's reference schematic
    const getCropStyle = (cropType) => {
        const type = cropType?.toLowerCase();

        if (type?.includes('sugarcane')) {
            return { bg: '#4CAF50', border: '#388E3C', text: '#FFF' }; // Dark Green
        }
        if (type?.includes('rice')) {
            return { bg: '#81C784', border: '#66BB6A', text: '#1B5E20' }; // Light Green
        }
        if (type?.includes('wheat')) {
            return { bg: '#FFF59D', border: '#FBC02D', text: '#F57F17' }; // Yellow
        }
        if (type?.includes('cotton')) {
            return { bg: '#90CAF9', border: '#42A5F5', text: '#0D47A1' }; // Blue
        }
        if (type?.includes('mustard')) {
            return { bg: '#FDD835', border: '#FBC02D', text: '#F57F17' }; // Gold
        }

        // Default
        return { bg: COLORS.BACKGROUND_LIGHT, border: COLORS.BORDER, text: COLORS.TEXT_PRIMARY };
    };

    return (
        <View style={[styles.container, { height: containerHeight }]}>
            {/* Dashed Border Container representing Farm Boundary */}
            <View style={styles.farmBoundary}>
                <View style={styles.headerRow}>
                    <Text style={styles.boundaryLabel}>Farm Layout (Schematic)</Text>
                    {/* Water Source Indicator */}
                    <View style={styles.sourceContainer}>
                        <View style={styles.sourceCircle} />
                        <Text style={styles.sourceLabel}>Source</Text>
                    </View>
                </View>

                {/* Fields Grid */}
                <View style={styles.gridContainer}>
                    {fields.map((field) => {
                        const style = getCropStyle(field.cropType);
                        return (
                            <TouchableOpacity
                                key={field.id}
                                style={[
                                    styles.fieldBlock,
                                    {
                                        backgroundColor: style.bg,
                                        borderColor: style.border,
                                    }
                                ]}
                                onPress={() => onFieldPress && onFieldPress(field)}
                                activeOpacity={0.8}
                            >
                                <Text style={[styles.fieldName, { color: style.text }]}>
                                    {field.name}
                                </Text>
                                <Text style={[styles.cropName, { color: style.text }]}>
                                    {field.cropType}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: SPACING.SMALL,
    },
    farmBoundary: {
        flex: 1,
        borderWidth: 2,
        borderColor: COLORS.SUCCESS,
        borderStyle: 'dashed',
        borderRadius: BORDER_RADIUS.LARGE,
        backgroundColor: '#F1F8E9', // Very light green tint background
        padding: SPACING.MEDIUM,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.MEDIUM,
        height: 30,
    },
    boundaryLabel: {
        fontSize: FONTS.SIZE.SMALL,
        color: COLORS.SUCCESS,
        fontWeight: FONTS.WEIGHT.BOLD,
        opacity: 0.8,
    },
    sourceContainer: {
        alignItems: 'center',
        position: 'absolute',
        right: 0,
        top: 0,
    },
    sourceCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#64B5F6', // Blue water source
        borderWidth: 2,
        borderColor: '#fff',
        elevation: 2,
    },
    sourceLabel: {
        fontSize: 10,
        color: COLORS.TEXT_SECONDARY,
        marginTop: 2,
    },
    gridContainer: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.MEDIUM,
        justifyContent: 'space-between',
    },
    fieldBlock: {
        width: '47%', // roughly 2 columns with gap
        height: '45%', // roughly 2 rows with gap
        borderRadius: BORDER_RADIUS.MEDIUM,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    fieldName: {
        fontSize: FONTS.SIZE.MEDIUM,
        fontWeight: FONTS.WEIGHT.BOLD,
        textAlign: 'center',
        marginBottom: 4,
    },
    cropName: {
        fontSize: FONTS.SIZE.SMALL,
        fontWeight: FONTS.WEIGHT.REGULAR,
        textAlign: 'center',
        opacity: 0.8,
    },
});

export default FarmSchematic;
