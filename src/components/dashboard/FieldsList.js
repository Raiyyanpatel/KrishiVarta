/**
 * FieldsList.js
 * 
 * PURPOSE:
 * - Displays list of user's farm fields with status indicators
 * - Shows field name, crop, size, and health status
 * 
 * CONTENTS:
 * - List of field cards
 * - Field name and crop type
 * - Field size display
 * - Health/status indicators with color coding
 * - Navigation to field details on tap
 * 
 * PROPS:
 * - fields (Array): Array of field objects
 * - onFieldPress (function): Handler for field selection
 * 
 * IMPORTANT:
 * - Status colors: Green (Good), Yellow (Fair), Red (Needs Attention)
 * - Shows up to 3 fields, with "View All" option
 * - Empty state when no fields exist
 * - Each field is tappable for details
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import Card from '../common/Card';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import { formatArea } from '../../utils/formatHelpers';
import { LanguageContext } from '../../context/LanguageContext';

const FieldsList = ({ fields, onFieldPress, onViewAll }) => {
  const { strings } = React.useContext(LanguageContext);

  // Limit to 3 fields for dashboard
  const displayFields = fields.slice(0, 3);

  // Get status color based on field status
  const getStatusColor = (status) => {
    const colorMap = {
      'Excellent': COLORS.HEALTH_EXCELLENT,
      'Good': COLORS.HEALTH_GOOD,
      'Fair': COLORS.HEALTH_FAIR,
      'Needs Attention': COLORS.HEALTH_NEEDS_ATTENTION,
      'Poor': COLORS.HEALTH_POOR,
    };

    return colorMap[status] || COLORS.TEXT_SECONDARY;
  };

  const getTranslatedStatus = (status) => {
    switch (status) {
      case 'Excellent': return strings.FIELD_STATUS.EXCELLENT;
      case 'Good': return strings.FIELD_STATUS.GOOD;
      case 'Fair': return strings.FIELD_STATUS.FAIR;
      case 'Needs Attention': return strings.FIELD_STATUS.NEEDS_ATTENTION;
      case 'Poor': return strings.FIELD_STATUS.POOR;
      default: return status;
    }
  };

  const renderFieldItem = ({ item }) => (
    <TouchableOpacity
      style={styles.fieldItem}
      onPress={() => onFieldPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.fieldIcon}>
        <Icon name="grass" size={24} color={COLORS.PRIMARY} />
      </View>

      <View style={styles.fieldInfo}>
        <View style={styles.fieldHeader}>
          <Text style={styles.fieldName}>{item.name}</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(item.status) },
            ]}
          >
            <Text style={styles.statusText}>{getTranslatedStatus(item.status)}</Text>
          </View>
        </View>

        <View style={styles.fieldDetails}>
          <Text style={styles.cropType}>{item.cropType}</Text>
          <Text style={styles.separator}>•</Text>
          <Text style={styles.fieldSize}>{formatArea(item.size)}</Text>
        </View>
      </View>

      <Icon name="chevron-right" size={24} color={COLORS.TEXT_DISABLED} />
    </TouchableOpacity>
  );

  return (
    <Card
      title={strings.DASHBOARD.YOUR_FIELDS}
      headerRight={
        fields.length > 3 && (
          <TouchableOpacity onPress={onViewAll}>
            <Text style={styles.viewAllText}>{strings.DASHBOARD.VIEW_ALL}</Text>
          </TouchableOpacity>
        )
      }
    >
      {displayFields.length > 0 ? (
        <FlatList
          data={displayFields}
          renderItem={renderFieldItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Icon name="landscape" size={48} color={COLORS.TEXT_DISABLED} />
          <Text style={styles.emptyText}>{strings.FIELDS.NO_FIELDS}</Text>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  fieldItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  fieldIcon: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.BACKGROUND,
    borderRadius: BORDER_RADIUS.MEDIUM,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MEDIUM,
  },
  fieldInfo: {
    flex: 1,
  },
  fieldHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.EXTRA_SMALL,
  },
  fieldName: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: SPACING.SMALL,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.SMALL,
    marginLeft: SPACING.SMALL,
  },
  statusText: {
    fontSize: FONTS.SIZE.TINY,
    fontWeight: FONTS.WEIGHT.MEDIUM,
    color: COLORS.TEXT_ON_PRIMARY,
  },
  fieldDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cropType: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
  },
  separator: {
    marginHorizontal: SPACING.SMALL,
    color: COLORS.TEXT_DISABLED,
  },
  fieldSize: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
  },
  viewAllText: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.PRIMARY,
    fontWeight: FONTS.WEIGHT.MEDIUM,
  },
  emptyState: {
    alignItems: 'center',
    padding: SPACING.LARGE,
  },
  emptyText: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.SMALL,
  },
});

export default FieldsList;
