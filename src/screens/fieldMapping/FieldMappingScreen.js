/**
 * FieldMappingScreen.js
 * 
 * PURPOSE:
 * - Interactive farm field mapping with color-coded plots
 * - Displays detailed field information and management
 * 
 * CONTENTS:
 * - Interactive map showing farm layout
 * - Color-coded field plots by health status
 * - Field details list (planting date, irrigation, harvest)
 * - Add/edit field functionality
 * 
 * IMPORTANT:
 * - Uses React Native Maps for field visualization
 * - Shows real-time field health status
 * - Tap fields to view detailed information
 * - Integrates with FarmContext for field data
 * 
 * API USAGE:
 * - quickAccessService.getIrrigationPlan()
 * - quickAccessService.getCropOverview()
 * 
 * SETUP:
 * - Replace mock data in quickAccessService with real API
 */

import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { FarmContext } from '../../context/FarmContext';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import { LanguageContext } from '../../context/LanguageContext';
import Card from '../../components/common/Card';
import EmptyState from '../../components/common/EmptyState';
import { quickAccessService } from '../../services/quickAccessService';
import FarmMap from '../../components/common/FarmMap';
import FarmSchematic from '../../components/common/FarmSchematic';

const FieldMappingScreen = ({ navigation, route }) => {
  const { strings } = useContext(LanguageContext);
  const { fields } = useContext(FarmContext);
  const [irrigationPlan, setIrrigationPlan] = useState([]);
  const [cropOverview, setCropOverview] = useState([]);
  const [focusField, setFocusField] = useState(null);
  const [viewMode, setViewMode] = useState('schematic');

  useEffect(() => {
    loadFieldExtras();
  }, []);

  const loadFieldExtras = async () => {
    try {
      const [irrigationRes, cropRes] = await Promise.all([
        quickAccessService.getIrrigationPlan(),
        quickAccessService.getCropOverview(),
      ]);

      if (irrigationRes.success) {
        setIrrigationPlan(irrigationRes.data || []);
      }
      if (cropRes.success) {
        setCropOverview(cropRes.data || []);
      }
    } catch (error) {
      console.error('Error loading field extras:', error);
    }
  };

  const handleFieldPress = (field) => {
    setFocusField(field);
    Alert.alert(field.name, `Crop: ${field.cropType}\nStatus: ${field.status}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{strings.NAVIGATION.FIELD_MAPPING}</Text>
        <TouchableOpacity>
          <Icon name="add" size={24} color={COLORS.PRIMARY} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}
      >
        {focusField && (
          <Card title={strings.FIELDS.FOCUSED_FIELD}>
            <View style={styles.focusRow}>
              <Icon name="push-pin" size={20} color={COLORS.PRIMARY} />
              <Text style={styles.focusText}>{focusField.name}</Text>
            </View>
            <Text style={styles.focusHint}>
              {focusField.cropType} - {focusField.status}
            </Text>
          </Card>
        )}

        {fields.length > 0 ? (
          <>
            {/* View Mode Toggle */}
            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[styles.toggleButton, viewMode === 'map' && styles.toggleButtonActive]}
                onPress={() => setViewMode('map')}
              >
                <Icon name="satellite" size={20} color={viewMode === 'map' ? COLORS.TEXT_ON_PRIMARY : COLORS.TEXT_SECONDARY} />
                <Text style={[styles.toggleText, viewMode === 'map' && styles.toggleTextActive]}>{strings.FIELDS.SATELLITE}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.toggleButton, viewMode === 'schematic' && styles.toggleButtonActive]}
                onPress={() => setViewMode('schematic')}
              >
                <Icon name="grid-view" size={20} color={viewMode === 'schematic' ? COLORS.TEXT_ON_PRIMARY : COLORS.TEXT_SECONDARY} />
                <Text style={[styles.toggleText, viewMode === 'schematic' && styles.toggleTextActive]}>{strings.FIELDS.LAYOUT}</Text>
              </TouchableOpacity>
            </View>

            {/* Map or Schematic View */}
            {viewMode === 'map' ? (
              <FarmMap
                fields={fields}
                height={400}
                onFieldPress={handleFieldPress}
              />
            ) : (
              <FarmSchematic
                fields={fields}
                containerHeight={400}
                onFieldPress={handleFieldPress}
              />
            )}

            <Card title={strings.FIELDS.IRRIGATION_PLAN}>
              {irrigationPlan.length > 0 ? (
                irrigationPlan.map((plan, index) => (
                  <View key={`${plan.field}-${index}`} style={styles.infoItem}>
                    <View style={styles.infoHeader}>
                      <Text style={styles.infoTitle}>{plan.field}</Text>
                      <Text style={styles.infoBadge}>{plan.method}</Text>
                    </View>
                    <Text style={styles.infoText}>{plan.crop}</Text>
                    <Text style={styles.infoText}>{strings.FIELDS.NEXT_IRRIGATION}: {plan.nextIrrigation}</Text>
                    <Text style={styles.infoNote}>{plan.note}</Text>
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>{strings.FIELDS.NO_IRRIGATION_PLAN}</Text>
              )}
            </Card>

            <Card title={strings.FIELDS.CROP_HEALTH}>
              {cropOverview.length > 0 ? (
                cropOverview.map((crop, index) => (
                  <View key={`${crop.field}-${index}`} style={styles.infoItem}>
                    <View style={styles.infoHeader}>
                      <Text style={styles.infoTitle}>{crop.field}</Text>
                      <Text style={styles.infoBadge}>{crop.health}</Text>
                    </View>
                    <Text style={styles.infoText}>{crop.crop} • {crop.stage}</Text>
                    <Text style={styles.infoText}>{strings.FIELDS.PEST_RISK}: {crop.pestRisk}</Text>
                    <Text style={styles.infoNote}>{crop.note}</Text>
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>{strings.FIELDS.NO_CROP_HEALTH}</Text>
              )}
            </Card>

            <Card title={strings.FIELDS.YOUR_FIELDS}>
              {fields.map(field => (
                <TouchableOpacity
                  key={field.id}
                  style={styles.fieldItem}
                  onPress={() => handleFieldPress(field)}
                >
                  <Text style={styles.fieldName}>{field.name}</Text>
                  <Text style={styles.fieldDetails}>{field.cropType} - {field.size} acres</Text>
                </TouchableOpacity>
              ))}
            </Card>
          </>
        ) : (
          <EmptyState
            icon="landscape"
            title={strings.FIELDS.NO_FIELDS}
            description={strings.FIELDS.ADD_FIELD_DESC}
            actionLabel={strings.FIELDS.ADD_FIELD_BTN}
            onAction={() => { }}
          />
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
  },
  headerTitle: {
    fontSize: FONTS.SIZE.LARGE,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.BACKGROUND_LIGHT,
    borderRadius: BORDER_RADIUS.MEDIUM,
    padding: SPACING.SMALL,
    marginBottom: SPACING.MEDIUM,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    gap: SPACING.SMALL,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.SMALL,
    borderRadius: BORDER_RADIUS.SMALL,
    gap: SPACING.SMALL,
  },
  toggleButtonActive: {
    backgroundColor: COLORS.PRIMARY,
  },
  toggleText: {
    fontSize: FONTS.SIZE.MEDIUM,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_SECONDARY,
  },
  toggleTextActive: {
    color: COLORS.TEXT_ON_PRIMARY,
  },
  content: {
    flex: 1,
    padding: SPACING.MEDIUM,
  },
  focusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.SMALL,
  },
  focusText: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  focusHint: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.EXTRA_SMALL,
  },
  infoItem: {
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoTitle: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  infoBadge: {
    fontSize: FONTS.SIZE.TINY,
    color: COLORS.TEXT_ON_PRIMARY,
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: SPACING.SMALL,
    paddingVertical: 2,
    borderRadius: 10,
  },
  infoText: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.EXTRA_SMALL,
  },
  infoNote: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_PRIMARY,
    marginTop: SPACING.EXTRA_SMALL,
  },
  fieldItem: {
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  fieldName: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  fieldDetails: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.EXTRA_SMALL,
  },
  emptyText: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    paddingVertical: SPACING.MEDIUM,
  },
});

export default FieldMappingScreen;
