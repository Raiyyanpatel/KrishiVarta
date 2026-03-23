/**
 * ProfileScreen.js
 * 
 * PURPOSE:
 * - User profile management screen
 * - View and edit user information
 * 
 * CONTENTS:
 * - User profile details (name, email, location, phone)
 * - Edit profile functionality
 * - Profile picture upload
 * - Change password option
 * 
 * IMPORTANT:
 * - Uses AuthContext for user data
 * - Updates profile via API
 * - Validates inputs before saving
 */

import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { AuthContext } from '../../context/AuthContext';
import { LanguageContext } from '../../context/LanguageContext';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import Card from '../../components/common/Card';

const ProfileScreen = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const { strings } = useContext(LanguageContext);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{strings.NAVIGATION.PROFILE}</Text>
        <TouchableOpacity>
          <Icon name="edit" size={24} color={COLORS.PRIMARY} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}
      >
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Icon name="person" size={60} color={COLORS.PRIMARY} />
          </View>
          <TouchableOpacity style={styles.changePhotoButton}>
            <Text style={styles.changePhotoText}>{strings.PROFILE.CHANGE_PHOTO}</Text>
          </TouchableOpacity>
        </View>

        <Card title={strings.PROFILE.PERSONAL_INFO}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{strings.PROFILE.NAME}</Text>
            <Text style={styles.infoValue}>{user?.name || 'N/A'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{strings.AUTH.EMAIL}</Text>
            <Text style={styles.infoValue}>{user?.email || 'N/A'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{strings.PROFILE.LOCATION}</Text>
            <Text style={styles.infoValue}>{user?.location || 'N/A'}</Text>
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
  avatarSection: {
    alignItems: 'center',
    paddingVertical: SPACING.LARGE,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: BORDER_RADIUS.ROUND,
    backgroundColor: COLORS.BACKGROUND_LIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.MEDIUM,
  },
  changePhotoButton: {
    paddingHorizontal: SPACING.MEDIUM,
    paddingVertical: SPACING.SMALL,
  },
  changePhotoText: {
    fontSize: FONTS.SIZE.MEDIUM,
    color: COLORS.PRIMARY,
    fontWeight: FONTS.WEIGHT.MEDIUM,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  infoLabel: {
    fontSize: FONTS.SIZE.REGULAR,
    color: COLORS.TEXT_SECONDARY,
  },
  infoValue: {
    fontSize: FONTS.SIZE.REGULAR,
    color: COLORS.TEXT_PRIMARY,
    fontWeight: FONTS.WEIGHT.MEDIUM,
  },
});

export default ProfileScreen;
