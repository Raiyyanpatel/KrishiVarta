/**
 * MoreOptionsScreen.js
 * 
 * PURPOSE:
 * - Additional settings and options menu
 * - Access to profile, settings, help, and other features
 * 
 * CONTENTS:
 * - Profile section with user info
 * - Settings link
 * - Help & Support
 * - About app
 * - Logout button
 * 
 * IMPORTANT:
 * - Accessible from bottom tab navigation
 * - Links to various utility screens
 * - Logout functionality with confirmation
 */

import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { AuthContext } from '../../context/AuthContext';
import { LanguageContext } from '../../context/LanguageContext';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import Card from '../../components/common/Card';

const MoreOptionsScreen = ({ navigation }) => {
  const { user, signOut } = useContext(AuthContext);
  const { strings } = useContext(LanguageContext);

  const handleLogout = () => {
    Alert.alert(
      strings.AUTH.LOGOUT,
      'Are you sure you want to logout?',
      [
        { text: strings.COMMON.CANCEL, style: 'cancel' },
        {
          text: strings.AUTH.LOGOUT,
          style: 'destructive',
          onPress: () => signOut()
        },
      ]
    );
  };

  const menuItems = [
    { icon: 'person', title: strings.NAVIGATION.PROFILE, onPress: () => navigation.navigate('Profile') },
    { icon: 'settings', title: 'Settings', onPress: () => { } },
    { icon: 'help', title: 'Help & Support', onPress: () => { } },
    { icon: 'info', title: 'About', onPress: () => { } },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{strings.NAVIGATION.MORE}</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}
      >
        {/* User Profile Card */}
        <Card>
          <View style={styles.profileSection}>
            <View style={styles.avatar}>
              <Icon name="person" size={40} color={COLORS.PRIMARY} />
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user?.name || 'User Name'}</Text>
              <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>
            </View>
          </View>
        </Card>

        {/* Menu Items */}
        <Card>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <Icon name={item.icon} size={24} color={COLORS.TEXT_SECONDARY} />
              <Text style={styles.menuItemText}>{item.title}</Text>
              <Icon name="chevron-right" size={24} color={COLORS.TEXT_DISABLED} />
            </TouchableOpacity>
          ))}
        </Card>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="logout" size={20} color={COLORS.ERROR} />
          <Text style={styles.logoutText}>{strings.AUTH.LOGOUT}</Text>
        </TouchableOpacity>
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
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.ROUND,
    backgroundColor: COLORS.BACKGROUND,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MEDIUM,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: FONTS.SIZE.LARGE,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  userEmail: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.EXTRA_SMALL,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  menuItemText: {
    flex: 1,
    fontSize: FONTS.SIZE.REGULAR,
    color: COLORS.TEXT_PRIMARY,
    marginLeft: SPACING.MEDIUM,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.BACKGROUND_LIGHT,
    padding: SPACING.MEDIUM,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginTop: SPACING.LARGE,
  },
  logoutText: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.ERROR,
    marginLeft: SPACING.SMALL,
  },
});

export default MoreOptionsScreen;
