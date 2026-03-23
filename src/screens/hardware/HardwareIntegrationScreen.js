/**
 * HardwareIntegrationScreen.js
 * 
 * PURPOSE:
 * - Manage connected IoT devices and farm hardware
 * - Monitor device status and battery levels
 * 
 * CONTENTS:
 * - List of connected devices (drones, sensors, etc.)
 * - Device status indicators (online/offline)
 * - Battery level display
 * - Add new device functionality
 * - Device settings and controls
 * 
 * IMPORTANT:
 * - Real-time device status updates
 * - Supports multiple device types
 * - Shows device metrics and readings
 * - Control devices remotely
 * 
 * API USAGE:
 * - quickAccessService.getHardwareDevices()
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

const HardwareIntegrationScreen = ({ navigation }) => {
  const { strings } = React.useContext(LanguageContext);
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    try {
      const result = await quickAccessService.getHardwareDevices();
      if (result.success) {
        setDevices(result.data || []);
      }
    } catch (error) {
      console.error('Error loading hardware devices:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{strings.HARDWARE.TITLE}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('AddHardware')}>
          <Icon name="add" size={24} color={COLORS.PRIMARY} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}
      >
        <Card title={strings.HARDWARE.CONNECTED_DEVICES}>
          {devices.length > 0 ? (
            devices.map((device) => (
              <View key={device.id} style={styles.deviceItem}>
                <View style={styles.deviceHeader}>
                  <Text style={styles.deviceName}>{device.name}</Text>
                  <View
                    style={[
                      styles.statusPill,
                      device.status === 'online'
                        ? styles.statusOnline
                        : styles.statusOffline,
                    ]}
                  >
                    <Text style={styles.statusText}>{strings.HARDWARE[device.status.toUpperCase()]}</Text>
                  </View>
                </View>
                <Text style={styles.deviceMeta}>{device.location}</Text>
                <Text style={styles.deviceMeta}>{strings.HARDWARE.BATTERY_LEVEL}: {device.battery}%</Text>
                <Text style={styles.deviceMeta}>{strings.HARDWARE.LAST_SYNC}: {device.lastSync}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.placeholderText}>{strings.HARDWARE.NO_DEVICES}</Text>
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
  deviceItem: {
    paddingVertical: SPACING.MEDIUM,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  deviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deviceName: {
    fontSize: FONTS.SIZE.REGULAR,
    fontWeight: FONTS.WEIGHT.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  deviceMeta: {
    fontSize: FONTS.SIZE.SMALL,
    color: COLORS.TEXT_SECONDARY,
    marginTop: SPACING.EXTRA_SMALL,
  },
  statusPill: {
    paddingHorizontal: SPACING.SMALL,
    paddingVertical: 2,
    borderRadius: 10,
  },
  statusOnline: {
    backgroundColor: COLORS.SUCCESS + '20',
  },
  statusOffline: {
    backgroundColor: COLORS.ERROR + '20',
  },
  statusText: {
    fontSize: FONTS.SIZE.TINY,
    color: COLORS.TEXT_PRIMARY,
    textTransform: 'capitalize',
  },
});

export default HardwareIntegrationScreen;
