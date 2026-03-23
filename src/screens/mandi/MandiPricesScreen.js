/**
 * MandiPricesScreen.js
 * 
 * PURPOSE:
 * - Display commodity market prices from mandis across India
 * - Allow searching by commodity name with live API calls
 * - Show modal price, min/max prices, and arrival date
 */

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import { LanguageContext } from '../../context/LanguageContext';
import Card from '../../components/common/Card';
import { fetchMandiPrices } from '../../services/mandiService';

const MandiPricesScreen = ({ navigation }) => {
    const { strings } = React.useContext(LanguageContext);
    const [prices, setPrices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [fromCache, setFromCache] = useState(false);
    const [searchTimeout, setSearchTimeout] = useState(null);

    useEffect(() => {
        loadPrices();
    }, []);

    // Debounced search - triggers API call after user stops typing
    useEffect(() => {
        // Clear existing timeout
        if (searchTimeout) {
            clearTimeout(searchTimeout);
        }

        // If search query is empty, load default data
        if (!searchQuery.trim()) {
            loadPrices();
            return;
        }

        // Set new timeout for search (800ms delay)
        const timeout = setTimeout(() => {
            searchPrices(searchQuery);
        }, 800);

        setSearchTimeout(timeout);

        // Cleanup
        return () => {
            if (timeout) {
                clearTimeout(timeout);
            }
        };
    }, [searchQuery]);

    const loadPrices = async () => {
        setLoading(true);
        try {
            const result = await fetchMandiPrices({}, 100, 0);
            if (result.success) {
                setPrices(result.data);
                setFromCache(result.fromCache || false);
            }
        } catch (error) {
            console.error('Error loading mandi prices:', error);
        } finally {
            setLoading(false);
        }
    };

    const searchPrices = async (query) => {
        setLoading(true);
        try {
            // Try to search as commodity name first
            const result = await fetchMandiPrices({ commodity: query }, 100, 0);

            if (result.success && result.data.length > 0) {
                setPrices(result.data);
                setFromCache(result.fromCache || false);
            } else {
                // If no results found, try as state
                const stateResult = await fetchMandiPrices({ state: query }, 100, 0);
                if (stateResult.success) {
                    setPrices(stateResult.data);
                    setFromCache(stateResult.fromCache || false);
                } else {
                    setPrices([]);
                }
            }
        } catch (error) {
            console.error('Error searching mandi prices:', error);
            setPrices([]);
        } finally {
            setLoading(false);
        }
    };

    const formatPrice = (price) => {
        if (!price) return 'N/A';
        return `₹${parseFloat(price).toFixed(2)}`;
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A';
        try {
            const date = new Date(dateStr);
            return date.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });
        } catch {
            return dateStr;
        }
    };

    const renderPriceCard = (item, index) => (
        <View key={index} style={styles.priceCard}>
            <View style={styles.priceHeader}>
                <Text style={styles.commodityName}>{item.commodity || 'Unknown'}</Text>
                <View style={styles.modalPriceBadge}>
                    <Text style={styles.modalPriceText}>{formatPrice(item.modal_price)}</Text>
                    <Text style={styles.perQuintal}>{strings.MANDI.PER_QUINTAL}</Text>
                </View>
            </View>

            <View style={styles.priceDetails}>
                <View style={styles.priceRow}>
                    <Icon name="location-on" size={14} color={COLORS.TEXT_SECONDARY} />
                    <Text style={styles.locationText}>
                        {item.market}, {item.district}, {item.state}
                    </Text>
                </View>

                <View style={styles.priceRange}>
                    <View style={styles.priceItem}>
                        <Text style={styles.priceLabel}>{strings.MANDI.MIN}</Text>
                        <Text style={styles.priceValue}>{formatPrice(item.min_price)}</Text>
                    </View>
                    <View style={styles.priceDivider} />
                    <View style={styles.priceItem}>
                        <Text style={styles.priceLabel}>{strings.MANDI.MODAL}</Text>
                        <Text style={styles.priceValue}>{formatPrice(item.modal_price)}</Text>
                    </View>
                    <View style={styles.priceDivider} />
                    <View style={styles.priceItem}>
                        <Text style={styles.priceLabel}>{strings.MANDI.MAX}</Text>
                        <Text style={styles.priceValue}>{formatPrice(item.max_price)}</Text>
                    </View>
                </View>

                <Text style={styles.dateText}>
                    {strings.MANDI.UPDATED}: {formatDate(item.arrival_date)}
                </Text>
            </View>
        </View>
    );

    const getResultText = () => {
        let text = strings.MANDI.SHOWING_RESULTS;
        if (text.includes('{count}')) {
            return text.replace('{count}', prices.length);
        }
        return `${text} (${prices.length})`;
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{strings.MANDI.TITLE}</Text>
                <TouchableOpacity onPress={loadPrices}>
                    <Icon
                        name="refresh"
                        size={24}
                        color={loading ? COLORS.TEXT_DISABLED : COLORS.PRIMARY}
                    />
                </TouchableOpacity>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <Icon name="search" size={20} color={COLORS.TEXT_SECONDARY} />
                <TextInput
                    style={styles.searchInput}
                    placeholder={strings.MANDI.SEARCH_PLACEHOLDER}
                    placeholderTextColor={COLORS.TEXT_DISABLED}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
                {searchQuery ? (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                        <Icon name="close" size={20} color={COLORS.TEXT_SECONDARY} />
                    </TouchableOpacity>
                ) : null}
            </View>

            {fromCache && (
                <View style={styles.cacheWarning}>
                    <Icon name="info-outline" size={16} color={COLORS.WARNING} />
                    <Text style={styles.cacheText}>{strings.MANDI.OFFLINE_MODE}</Text>
                </View>
            )}

            <ScrollView
                style={styles.content}
                contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}
            >
                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
                        <Text style={styles.loadingText}>
                            {searchQuery ? strings.MANDI.SEARCHING : strings.MANDI.LOADING}
                        </Text>
                    </View>
                ) : prices.length > 0 ? (
                    <>
                        <Text style={styles.resultCount}>
                            {getResultText()}
                        </Text>
                        {prices.map((item, index) => renderPriceCard(item, index))}
                    </>
                ) : (
                    <Card>
                        <View style={styles.emptyState}>
                            <Icon name="currency-rupee" size={48} color={COLORS.TEXT_DISABLED} />
                            <Text style={styles.emptyText}>
                                {searchQuery ? strings.MANDI.NO_PRICES : strings.MANDI.NO_DATA}
                            </Text>
                            <Text style={styles.emptySubtext}>
                                {strings.MANDI.PULL_TO_REFRESH}
                            </Text>
                        </View>
                    </Card>
                )}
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
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.MEDIUM,
        paddingVertical: SPACING.MEDIUM,
        backgroundColor: COLORS.BACKGROUND_LIGHT,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.BORDER,
    },
    headerTitle: {
        fontSize: FONTS.SIZE.LARGE,
        fontWeight: FONTS.WEIGHT.SEMIBOLD,
        color: COLORS.TEXT_PRIMARY,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.BACKGROUND_LIGHT,
        margin: SPACING.MEDIUM,
        paddingHorizontal: SPACING.MEDIUM,
        paddingVertical: SPACING.SMALL,
        borderRadius: BORDER_RADIUS.MEDIUM,
        borderWidth: 1,
        borderColor: COLORS.BORDER,
    },
    searchInput: {
        flex: 1,
        marginLeft: SPACING.SMALL,
        fontSize: FONTS.SIZE.REGULAR,
        color: COLORS.TEXT_PRIMARY,
    },
    cacheWarning: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.WARNING + '20',
        paddingHorizontal: SPACING.MEDIUM,
        paddingVertical: SPACING.SMALL,
        marginHorizontal: SPACING.MEDIUM,
        marginBottom: SPACING.SMALL,
        borderRadius: BORDER_RADIUS.SMALL,
        gap: SPACING.SMALL,
    },
    cacheText: {
        fontSize: FONTS.SIZE.SMALL,
        color: COLORS.WARNING,
    },
    content: {
        flex: 1,
        paddingHorizontal: SPACING.MEDIUM,
    },
    resultCount: {
        fontSize: FONTS.SIZE.SMALL,
        color: COLORS.TEXT_SECONDARY,
        marginBottom: SPACING.SMALL,
    },
    priceCard: {
        backgroundColor: COLORS.BACKGROUND_LIGHT,
        borderRadius: BORDER_RADIUS.MEDIUM,
        padding: SPACING.MEDIUM,
        marginBottom: SPACING.MEDIUM,
        borderWidth: 1,
        borderColor: COLORS.BORDER,
    },
    priceHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.SMALL,
    },
    commodityName: {
        fontSize: FONTS.SIZE.MEDIUM,
        fontWeight: FONTS.WEIGHT.SEMIBOLD,
        color: COLORS.TEXT_PRIMARY,
        flex: 1,
    },
    modalPriceBadge: {
        backgroundColor: COLORS.PRIMARY,
        paddingHorizontal: SPACING.MEDIUM,
        paddingVertical: SPACING.EXTRA_SMALL,
        borderRadius: BORDER_RADIUS.LARGE,
    },
    modalPriceText: {
        fontSize: FONTS.SIZE.MEDIUM,
        fontWeight: FONTS.WEIGHT.BOLD,
        color: COLORS.TEXT_ON_PRIMARY,
    },
    perQuintal: {
        fontSize: FONTS.SIZE.TINY,
        color: COLORS.TEXT_ON_PRIMARY,
        opacity: 0.9,
        marginTop: 2,
    },
    priceDetails: {
        gap: SPACING.SMALL,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.EXTRA_SMALL,
    },
    locationText: {
        fontSize: FONTS.SIZE.SMALL,
        color: COLORS.TEXT_SECONDARY,
        flex: 1,
    },
    priceRange: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.BACKGROUND,
        borderRadius: BORDER_RADIUS.SMALL,
        padding: SPACING.SMALL,
        marginTop: SPACING.EXTRA_SMALL,
    },
    priceItem: {
        flex: 1,
        alignItems: 'center',
    },
    priceDivider: {
        width: 1,
        height: 30,
        backgroundColor: COLORS.BORDER,
    },
    priceLabel: {
        fontSize: FONTS.SIZE.TINY,
        color: COLORS.TEXT_SECONDARY,
        marginBottom: 2,
    },
    priceValue: {
        fontSize: FONTS.SIZE.REGULAR,
        fontWeight: FONTS.WEIGHT.SEMIBOLD,
        color: COLORS.TEXT_PRIMARY,
    },
    dateText: {
        fontSize: FONTS.SIZE.TINY,
        color: COLORS.TEXT_SECONDARY,
        fontStyle: 'italic',
    },
    loadingContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.EXTRA_LARGE,
    },
    loadingText: {
        marginTop: SPACING.MEDIUM,
        fontSize: FONTS.SIZE.REGULAR,
        color: COLORS.TEXT_SECONDARY,
    },
    emptyState: {
        alignItems: 'center',
        padding: SPACING.EXTRA_LARGE,
    },
    emptyText: {
        fontSize: FONTS.SIZE.MEDIUM,
        fontWeight: FONTS.WEIGHT.SEMIBOLD,
        color: COLORS.TEXT_PRIMARY,
        marginTop: SPACING.MEDIUM,
    },
    emptySubtext: {
        fontSize: FONTS.SIZE.SMALL,
        color: COLORS.TEXT_SECONDARY,
        marginTop: SPACING.SMALL,
        textAlign: 'center',
    },
});

export default MandiPricesScreen;
