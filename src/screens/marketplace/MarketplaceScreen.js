/**
 * MarketplaceScreen.js
 * 
 * PURPOSE:
 * - Farm resources marketplace for purchasing supplies
 * - Browse and buy fertilizers, seeds, pesticides, equipment
 * 
 * CONTENTS:
 * - Product categories (Fertilizers, Seeds, Pesticides, Equipment)
 * - Product cards with images, prices, stock status
 * - Search and filter functionality
 * - Shopping cart
 * - Product details and add to cart
 * 
 * IMPORTANT:
 * - Shows product availability (In Stock, Limited Stock, Out of Stock)
 * - Prices in Indian Rupees
 * - Filter by category, price range
 * - Integration with payment gateway
 * 
 * API USAGE:
 * - quickAccessService.getMarketplaceItems()
 * 
 * SETUP:
 * - Replace mock data in quickAccessService with real API
 */

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS } from '../../constants/theme';
import { LanguageContext } from '../../context/LanguageContext';
import Card from '../../components/common/Card';
import { quickAccessService } from '../../services/quickAccessService';

const MarketplaceScreen = ({ navigation }) => {
  const { strings } = React.useContext(LanguageContext);
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadMarketplace();
  }, []);

  const loadMarketplace = async () => {
    try {
      const result = await quickAccessService.getMarketplaceItems();
      if (result.success) {
        setItems(result.data || []);
      }
    } catch (error) {
      console.error('Error loading marketplace:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{strings.MARKETPLACE.TITLE}</Text>
        <TouchableOpacity>
          <Icon name="shopping-cart" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}
      >
        <Card title={strings.MARKETPLACE.CATEGORIES}>
          {items.length > 0 ? (
            items.map((item) => (
              <View key={item.id} style={styles.marketItem}>
                <View style={styles.marketHeader}>
                  <Text style={styles.marketName}>{item.name}</Text>
                  <Text style={styles.marketPrice}>{item.price}</Text>
                </View>
                <Text style={styles.marketMeta}>{item.category} • {item.stock}</Text>
                <Text style={styles.marketDesc}>{item.description}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.placeholderText}>{strings.MARKETPLACE.COMING_SOON}</Text>
          )}
        </Card>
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
  },
  headerTitle: {
    fontSize: FONTS.SIZE.LARGE,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  content: {
    flex: 1,
    padding: SPACING.MEDIUM,
  },
  placeholderText: {
    fontSize: FONTS.SIZE.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    padding: SPACING.LARGE,
  },
  marketItem: {
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  marketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.SMALL,
  },
  marketName: {
    flex: 1,
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  marketPrice: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.PRIMARY,
  },
  marketMeta: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.EXTRA_SMALL,
  },
  marketDesc: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_PRIMARY,
    marginTop: SPACING.EXTRA_SMALL,
  },
});

export default MarketplaceScreen;
