/**
 * FarmMap.js
 * PURPOSE:
 * - Show farm fields with clean polygon view (NO text on map)
 * - Display detailed color Legend below the map
 */

import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import MapView, {
    Polygon,
    PROVIDER_GOOGLE,
} from 'react-native-maps';
import { COLORS, BORDER_RADIUS, FONTS, SPACING } from '../../constants/theme';

const FarmMap = ({
    fields = [],
    height = 300,
    onFieldPress,
    interactive = true,
}) => {
    const defaultRegion = {
        latitude: 30.8824,
        longitude: 75.9433,
        latitudeDelta: 0.003,
        longitudeDelta: 0.003,
    };

    const initialRegion =
        fields.length > 0 && fields[0]?.coordinates
            ? {
                ...fields[0].coordinates,
                latitudeDelta: 0.003,
                longitudeDelta: 0.003,
            }
            : defaultRegion;

    const getCropColor = (cropType) => {
        const type = cropType?.toLowerCase();
        if (type?.includes('wheat')) return '#F5DEB3';
        if (type?.includes('rice')) return '#90EE90';
        if (type?.includes('sugarcane')) return '#9ACD32';
        if (type?.includes('cotton')) return '#FFFAF0';
        return COLORS?.PRIMARY || '#2E7D32';
    };

    return (
        <View style={styles.wrapper}>
            {/* MAP SECTION */}
            <View style={[styles.mapContainer, { height }]}>
                <MapView
                    provider={PROVIDER_GOOGLE}
                    style={styles.map}
                    initialRegion={initialRegion}
                    mapType="hybrid"
                    scrollEnabled={interactive}
                    zoomEnabled={interactive}
                    rotateEnabled={interactive}
                    pitchEnabled={interactive}
                >
                    {fields.map((field) => (
                        <React.Fragment key={field.id}>
                            {field.polygon && (
                                <Polygon
                                    coordinates={field.polygon}
                                    fillColor={getCropColor(field.cropType) + '80'}
                                    strokeColor={getCropColor(field.cropType)}
                                    strokeWidth={3}
                                    tappable
                                    onPress={() => onFieldPress?.(field)}
                                />
                            )}
                        </React.Fragment>
                    ))}
                </MapView>
            </View>

            {/* LEGEND SECTION (Below Map) */}
            <View style={styles.legendContainer}>
                <Text style={styles.legendHeader}>Field Index</Text>
                <View style={styles.legendGrid}>
                    {fields.map((field) => (
                        <View key={field.id} style={styles.legendItem}>
                            {/* Color Swatch */}
                            <View
                                style={[
                                    styles.colorSwatch,
                                    { backgroundColor: getCropColor(field.cropType) }
                                ]}
                            />
                            {/* Details */}
                            <View style={styles.legendDetails}>
                                <Text style={styles.legendFieldName}>
                                    {field.name}
                                </Text>
                                <Text style={styles.legendCropName}>
                                    {field.cropType}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: SPACING.MEDIUM,
    },
    mapContainer: {
        borderRadius: BORDER_RADIUS?.LARGE || 12,
        overflow: 'hidden',
        backgroundColor: '#000',
        marginBottom: SPACING.SMALL,
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },

    /* LEGEND STYLES */
    legendContainer: {
        backgroundColor: COLORS.BACKGROUND_LIGHT || '#F5F7FA', // Light grey bg
        borderRadius: BORDER_RADIUS.MEDIUM,
        padding: SPACING.MEDIUM,
        borderWidth: 1,
        borderColor: COLORS.BORDER || '#E0E0E0',
    },
    legendHeader: {
        fontSize: FONTS.SIZE.SMALL,
        fontWeight: '700',
        color: COLORS.TEXT_SECONDARY,
        marginBottom: SPACING.SMALL,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    legendGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.MEDIUM,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '45%', // 2 items per row
        marginBottom: SPACING.SMALL,
    },
    colorSwatch: {
        width: 18,
        height: 18,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#ccc',
        marginRight: SPACING.SMALL,
    },
    legendDetails: {
        flex: 1,
    },
    legendFieldName: {
        fontSize: FONTS.SIZE.SMALL, // roughly 12
        fontWeight: '700',
        color: COLORS.TEXT_PRIMARY,
    },
    legendCropName: {
        fontSize: 10,
        color: COLORS.TEXT_SECONDARY,
    },
});

export default FarmMap;
