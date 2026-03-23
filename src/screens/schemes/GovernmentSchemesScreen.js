/**
 * GovernmentSchemesScreen.js
 * 
 * PURPOSE:
 * - Display government schemes and subsidies for farmers
 * - Help farmers discover and apply for benefits
 * 
 * CONTENTS:
 * - List of national and state schemes
 * - Eligibility criteria for each scheme
 * - Required documents checklist
 * - Apply button linking to application process
 * - Application status tracking
 * 
 * IMPORTANT:
 * - Shows schemes like PM Kisan, crop insurance, etc.
 * - Filter by national/state schemes
 * - Detailed scheme information with eligibility
 * - Direct application links
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS } from '../../constants/theme';
import { LanguageContext } from '../../context/LanguageContext';
import Card from '../../components/common/Card';

const GovernmentSchemesScreen = ({ navigation }) => {
  const { strings } = React.useContext(LanguageContext);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{strings.SCHEMES.TITLE}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}
      >
        <Card title={strings.SCHEMES.NATIONAL_SCHEMES}>
          <View style={styles.schemeItem}>
            <Text style={styles.schemeHeadline}>{strings.SCHEMES.PM_KISAN_TITLE}</Text>
            <Text style={styles.schemeDesc}>{strings.SCHEMES.PM_KISAN_DESC}</Text>
          </View>
          <View style={styles.schemeItem}>
            <Text style={styles.schemeHeadline}>{strings.SCHEMES.DIGITAL_MISSION_TITLE}</Text>
            <Text style={styles.schemeDesc}>{strings.SCHEMES.DIGITAL_MISSION_DESC}</Text>
          </View>
          <View style={styles.schemeItem}>
            <Text style={styles.schemeHeadline}>{strings.SCHEMES.PM_KUSUM_TITLE}</Text>
            <Text style={styles.schemeDesc}>{strings.SCHEMES.PM_KUSUM_DESC}</Text>
          </View>
          <View style={styles.schemeItem}>
            <Text style={styles.schemeHeadline}>{strings.SCHEMES.SEEDS_BILL_TITLE}</Text>
            <Text style={styles.schemeDesc}>{strings.SCHEMES.SEEDS_BILL_DESC}</Text>
          </View>
          <View style={[styles.schemeItem, styles.schemeItemLast]}>
            <Text style={styles.schemeHeadline}>{strings.SCHEMES.PMFBY_TITLE}</Text>
            <Text style={styles.schemeDesc}>{strings.SCHEMES.PMFBY_DESC}</Text>
          </View>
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
  schemeItem: {
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  schemeItemLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  schemeHeadline: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.EXTRA_SMALL,
  },
  schemeDesc: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    lineHeight: 18,
  },
});

export default GovernmentSchemesScreen;
