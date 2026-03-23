/**
 * AddHardwareScreen.js
 * 
 * PURPOSE:
 * - Form to register hardware devices connected via cloud API
 * - App connects to user's cloud backend to fetch sensor data
 * 
 * CONTENTS:
 * - Device info (name, type, cloud device ID)
 * - Cloud API configuration (endpoint, credentials)
 * - Field/location assignment
 */

import React, { useState, useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { FarmContext } from '../../context/FarmContext';
import { LanguageContext } from '../../context/LanguageContext';
import { COLORS, SPACING, FONTS, BORDER_RADIUS } from '../../constants/theme';
import Card from '../../components/common/Card';

const AddHardwareScreen = ({ navigation }) => {
    const { fields } = useContext(FarmContext);
    const { strings } = useContext(LanguageContext);

    const [formData, setFormData] = useState({
        deviceName: '',
        deviceType: 'Soil Sensor',
        deviceId: '', // ID from cloud system
        cloudProvider: 'Custom API',
        apiEndpoint: '',
        apiKey: '',
        assignedField: '',
        dataRefreshInterval: '5',
        description: '',
    });

    const deviceTypes = [
        'Soil Sensor',
        'Weather Station',
        'Moisture Sensor',
        'pH Sensor',
        'Temperature Sensor',
        'Irrigation Controller',
        'Drone',
        'Camera',
    ];

    const cloudProviders = [
        'Custom API',
        'AWS IoT',
        'Azure IoT Hub',
        'Google Cloud IoT',
        'ThingSpeak',
        'Blynk',
        'Other',
    ];

    const updateField = (key, value) => {
        setFormData({ ...formData, [key]: value });
    };

    const handleSave = () => {
        // Validation
        if (!formData.deviceName.trim()) {
            Alert.alert('Error', strings.ADD_HARDWARE.ENTER_NAME);
            return;
        }
        if (!formData.deviceId.trim()) {
            Alert.alert('Error', strings.ADD_HARDWARE.ENTER_ID);
            return;
        }
        if (!formData.apiEndpoint.trim()) {
            Alert.alert('Error', strings.ADD_HARDWARE.ENTER_ENDPOINT);
            return;
        }

        // In production, save to backend/context
        Alert.alert(strings.ADD_HARDWARE.SUCCESS, strings.ADD_HARDWARE.SUCCESS_MSG, [
            { text: strings.COMMON.OK, onPress: () => navigation.goBack() },
        ]);
    };

    const renderPicker = (label, value, options, onChange) => (
        <View style={styles.fieldContainer}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.pickerContainer}>
                {options.map((option) => (
                    <TouchableOpacity
                        key={option}
                        style={[
                            styles.pickerOption,
                            value === option && styles.pickerOptionActive,
                        ]}
                        onPress={() => onChange(option)}
                    >
                        <Text
                            style={[
                                styles.pickerOptionText,
                                value === option && styles.pickerOptionTextActive,
                            ]}
                        >
                            {option}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="close" size={24} color={COLORS.TEXT_PRIMARY} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{strings.ADD_HARDWARE.TITLE}</Text>
                <TouchableOpacity onPress={handleSave}>
                    <Icon name="check" size={24} color={COLORS.PRIMARY} />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: SPACING.BOTTOM_NAV }}>
                <Card title={strings.ADD_HARDWARE.DEVICE_INFO}>
                    {/* Device Name */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>{strings.ADD_HARDWARE.DEVICE_NAME}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder={strings.ADD_HARDWARE.NAME_PLACEHOLDER}
                            placeholderTextColor={COLORS.TEXT_DISABLED}
                            value={formData.deviceName}
                            onChangeText={(text) => updateField('deviceName', text)}
                        />
                    </View>

                    {/* Device Type */}
                    {renderPicker(
                        strings.ADD_HARDWARE.DEVICE_TYPE,
                        formData.deviceType,
                        deviceTypes,
                        (value) => updateField('deviceType', value)
                    )}

                    {/* Device ID from Cloud */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>{strings.ADD_HARDWARE.DEVICE_ID}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder={strings.ADD_HARDWARE.ID_PLACEHOLDER}
                            placeholderTextColor={COLORS.TEXT_DISABLED}
                            value={formData.deviceId}
                            onChangeText={(text) => updateField('deviceId', text)}
                        />
                        <Text style={styles.hint}>
                            {strings.ADD_HARDWARE.ID_HINT}
                        </Text>
                    </View>
                </Card>

                <Card title={strings.ADD_HARDWARE.CLOUD_CONFIG}>
                    {/* Cloud Provider */}
                    {renderPicker(
                        strings.ADD_HARDWARE.CLOUD_PLATFORM,
                        formData.cloudProvider,
                        cloudProviders,
                        (value) => updateField('cloudProvider', value)
                    )}

                    {/* API Endpoint */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>{strings.ADD_HARDWARE.API_ENDPOINT}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder={strings.ADD_HARDWARE.ENDPOINT_PLACEHOLDER}
                            placeholderTextColor={COLORS.TEXT_DISABLED}
                            value={formData.apiEndpoint}
                            onChangeText={(text) => updateField('apiEndpoint', text)}
                            autoCapitalize="none"
                            keyboardType="url"
                        />
                        <Text style={styles.hint}>
                            {strings.ADD_HARDWARE.ENDPOINT_HINT}
                        </Text>
                    </View>

                    {/* API Key */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>{strings.ADD_HARDWARE.API_KEY}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder={strings.ADD_HARDWARE.KEY_PLACEHOLDER}
                            placeholderTextColor={COLORS.TEXT_DISABLED}
                            value={formData.apiKey}
                            onChangeText={(text) => updateField('apiKey', text)}
                            secureTextEntry
                        />
                        <Text style={styles.hint}>
                            {strings.ADD_HARDWARE.KEY_HINT}
                        </Text>
                    </View>

                    {/* Data Refresh Interval */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>{strings.ADD_HARDWARE.REFRESH_INTERVAL}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="5"
                            placeholderTextColor={COLORS.TEXT_DISABLED}
                            value={formData.dataRefreshInterval}
                            onChangeText={(text) => updateField('dataRefreshInterval', text)}
                            keyboardType="numeric"
                        />
                        <Text style={styles.hint}>
                            {strings.ADD_HARDWARE.REFRESH_HINT}
                        </Text>
                    </View>
                </Card>

                <Card title={strings.ADD_HARDWARE.LOCATION}>
                    {/* Assigned Field */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>{strings.ADD_HARDWARE.ASSIGN_FIELD}</Text>
                        <View style={styles.pickerContainer}>
                            <TouchableOpacity
                                style={[
                                    styles.pickerOption,
                                    !formData.assignedField && styles.pickerOptionActive,
                                ]}
                                onPress={() => updateField('assignedField', '')}
                            >
                                <Text
                                    style={[
                                        styles.pickerOptionText,
                                        !formData.assignedField && styles.pickerOptionTextActive,
                                    ]}
                                >
                                    {strings.ADD_HARDWARE.NONE}
                                </Text>
                            </TouchableOpacity>
                            {fields.map((field) => (
                                <TouchableOpacity
                                    key={field.id}
                                    style={[
                                        styles.pickerOption,
                                        formData.assignedField === field.id && styles.pickerOptionActive,
                                    ]}
                                    onPress={() => updateField('assignedField', field.id)}
                                >
                                    <Text
                                        style={[
                                            styles.pickerOptionText,
                                            formData.assignedField === field.id && styles.pickerOptionTextActive,
                                        ]}
                                    >
                                        {field.name}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Description */}
                    <View style={styles.fieldContainer}>
                        <Text style={styles.label}>{strings.ADD_HARDWARE.DESCRIPTION}</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder={strings.ADD_HARDWARE.NOTES_PLACEHOLDER}
                            placeholderTextColor={COLORS.TEXT_DISABLED}
                            value={formData.description}
                            onChangeText={(text) => updateField('description', text)}
                            multiline
                            numberOfLines={4}
                            textAlignVertical="top"
                        />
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
        borderBottomWidth: 1,
        borderBottomColor: COLORS.BORDER,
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
    fieldContainer: {
        marginBottom: SPACING.MEDIUM,
    },
    label: {
        fontSize: FONTS.SIZE.SMALL,
        fontWeight: FONTS.WEIGHT.SEMIBOLD,
        color: COLORS.TEXT_PRIMARY,
        marginBottom: SPACING.SMALL,
    },
    hint: {
        fontSize: FONTS.SIZE.TINY,
        color: COLORS.TEXT_SECONDARY,
        marginTop: SPACING.EXTRA_SMALL,
        fontStyle: 'italic',
    },
    input: {
        backgroundColor: COLORS.BACKGROUND,
        borderRadius: BORDER_RADIUS.MEDIUM,
        paddingHorizontal: SPACING.MEDIUM,
        paddingVertical: SPACING.SMALL,
        fontSize: FONTS.SIZE.REGULAR,
        color: COLORS.TEXT_PRIMARY,
        borderWidth: 1,
        borderColor: COLORS.BORDER,
    },
    textArea: {
        height: 100,
        paddingTop: SPACING.SMALL,
    },
    pickerContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.SMALL,
    },
    pickerOption: {
        paddingHorizontal: SPACING.MEDIUM,
        paddingVertical: SPACING.SMALL,
        borderRadius: BORDER_RADIUS.MEDIUM,
        borderWidth: 1,
        borderColor: COLORS.BORDER,
        backgroundColor: COLORS.BACKGROUND,
    },
    pickerOptionActive: {
        backgroundColor: COLORS.PRIMARY,
        borderColor: COLORS.PRIMARY,
    },
    pickerOptionText: {
        fontSize: FONTS.SIZE.SMALL,
        color: COLORS.TEXT_PRIMARY,
    },
    pickerOptionTextActive: {
        color: COLORS.TEXT_ON_PRIMARY,
        fontWeight: FONTS.WEIGHT.SEMIBOLD,
    },
});

export default AddHardwareScreen;
