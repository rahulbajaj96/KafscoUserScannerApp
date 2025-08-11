// BackButton.js

import React, { useContext } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import Images from '../utils/Images';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from '../context/ThemeContext';
import Colors from '../utils/Colours';
import { LeftArrow, TicketIcon } from '../assets/svg';

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingVertical: 5,
        alignItems: 'center',
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    headText: {
        fontWeight: '400',
        fontSize: 20,
        // left: 100,
    },
    icon: {
        height: 25,
        width: 25,
    },
    threedotIcon: {
        height: 20,
        width: 5,
    },
    scannerIcon: {
        height: 28,
        width: 25,
    },
});

function BackButton({ text, threedot, scanner, setting, leftHeader ,ticket}) {
    const navigation = useNavigation();
    const { theme } = useContext(ThemeContext);
    const currentTheme = Colors[ theme.mode ];

    const handlePressBack = () => {
        navigation.goBack();
    };

    const handlePressThreedot = () => {
        // Handle threedot button press
    };

    const handlePressScanner = () => {
        // Handle scanner button press
    };

    const handlePressSetting = () => {
        navigation.navigate('Settings');
    };

    return (
        <View style={styles.headerContainer}>
            <View style={styles.container}>
                <TouchableOpacity onPress={handlePressBack}>
                    <LeftArrow fill={currentTheme.tint}/>
                    {/* <Image
                        source={Images.backVector}
                        style={{ tintColor: currentTheme.tint }}
                    /> */}
                </TouchableOpacity>
                {leftHeader ? <Text style={[ styles.headText, { color: currentTheme.textColor ,left:12} ]}>
                {text}
            </Text> : null}
            </View>
            {!leftHeader ? <Text style={[ styles.headText, { color: currentTheme.textColor } ]}>
                {text}
            </Text> : null}

            <View style={styles.container}>
                {threedot && (
                    <TouchableOpacity onPress={handlePressThreedot}>
                        <Image
                            source={Images.threedot}
                            style={[ styles.threedotIcon, { tintColor: currentTheme.tint } ]}
                        />
                    </TouchableOpacity>
                )}
                {scanner && (
                    <TouchableOpacity onPress={handlePressScanner}>
                        <Image
                            source={Images.scanner}
                            style={[ styles.scannerIcon, { tintColor: currentTheme.tint } ]}
                        />
                    </TouchableOpacity>
                )}
                {setting && (
                    <TouchableOpacity onPress={handlePressSetting}>
                        <Image
                            source={Images.setting2}
                            style={[ styles.icon, { tintColor: currentTheme.tint } ]}
                        />
                    </TouchableOpacity>
                )}
                {ticket && (
                    <TouchableOpacity>
                      <TicketIcon fill={currentTheme.tint}/>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

export default BackButton;
