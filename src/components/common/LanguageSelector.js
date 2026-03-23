import React, { useContext, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    StyleSheet,
    FlatList,
    TouchableWithoutFeedback,
} from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { LanguageContext } from '../../context/LanguageContext';
import { LANGUAGES } from '../../constants/translations';
import { COLORS, FONTS, SPACING } from '../../constants/theme';

const LanguageSelector = () => {
    const { language, changeLanguage } = useContext(LanguageContext);
    const [visible, setVisible] = useState(false);

    // Find current language label
    const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

    const handleSelect = (code) => {
        changeLanguage(code);
        setVisible(false);
    };

    return (
        <View>
            <TouchableOpacity
                style={styles.button}
                onPress={() => setVisible(true)}
            >
                <Text style={styles.buttonText}>{currentLang.native}</Text>
                <Icon name="arrow-drop-down" size={24} color={COLORS.TEXT_PRIMARY} />
            </TouchableOpacity>

            <Modal
                visible={visible}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setVisible(false)}
            >
                <TouchableWithoutFeedback onPress={() => setVisible(false)}>
                    <View style={styles.modalOverlay}>
                        <View style={styles.dropdown}>
                            <Text style={styles.title}>Select Language</Text>
                            <FlatList
                                data={LANGUAGES}
                                keyExtractor={(item) => item.code}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        style={[
                                            styles.option,
                                            language === item.code && styles.selectedOption,
                                        ]}
                                        onPress={() => handleSelect(item.code)}
                                    >
                                        <Text
                                            style={[
                                                styles.optionText,
                                                language === item.code && styles.selectedOptionText,
                                            ]}
                                        >
                                            {item.native}
                                        </Text>
                                        {language === item.code && (
                                            <Icon name="check" size={20} color={COLORS.PRIMARY} />
                                        )}
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.BACKGROUND,
        paddingHorizontal: SPACING.SMALL,
        paddingVertical: 4,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.BORDER,
    },
    buttonText: {
        fontSize: FONTS.SIZE.REGULAR,
        color: COLORS.TEXT_PRIMARY,
        marginRight: 4,
        fontWeight: '500',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    dropdown: {
        width: '80%',
        backgroundColor: COLORS.BACKGROUND,
        borderRadius: 12,
        padding: SPACING.MEDIUM,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    title: {
        fontSize: FONTS.SIZE.LARGE,
        fontWeight: 'bold',
        color: COLORS.TEXT_PRIMARY,
        marginBottom: SPACING.MEDIUM,
        textAlign: 'center',
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: SPACING.MEDIUM,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.BORDER_LIGHT,
    },
    selectedOption: {
        backgroundColor: COLORS.BACKGROUND_LIGHT,
    },
    optionText: {
        fontSize: FONTS.SIZE.REGULAR,
        color: COLORS.TEXT_PRIMARY,
    },
    selectedOptionText: {
        color: COLORS.PRIMARY,
        fontWeight: 'bold',
    },
});

export default LanguageSelector;
