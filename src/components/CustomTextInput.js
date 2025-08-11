import { StyleSheet, View, Image, TextInput, TouchableOpacity } from 'react-native';
import React, { useContext, useState } from 'react';
import Images from '../utils/Images';
import { ThemeContext } from '../context/ThemeContext';
import Colors from '../utils/Colours';

const CustomTextInput = (props) => {
    const { value, placeholder, onChangeText, keyboardType, borderColor, secure, borderRadius, marginTop, height, numberOfLines, multiline } = props;
    const [isPasswordVisible, setIsPasswordVisible] = useState(!secure);
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[theme.mode];
    const togglePasswordVisibility = () => {
        setIsPasswordVisible(!isPasswordVisible);
    };

    return (
        <View style={[
            styles.container,
            {
                borderColor: borderColor ? borderColor : currentTheme.textColor,
                borderWidth: borderColor ? 1.5 : 0.8,
                borderRadius: borderRadius ? borderRadius : 10,
                marginTop: marginTop ? marginTop : 8,
                height: height ? height : (multiline ? 200 : 50), // Adjust height based on multiline
            }
        ]}>
            <TextInput
                style={[
                    styles.textContainer,
                    {
                        paddingRight: secure ? 25 : 10,
                        color: currentTheme.textColor,
                        textAlignVertical: 'top', // Align text to the top
                        // paddingTop: multiline ? 1 : 0, // Adjust padding for multiline
                    }
                ]}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={currentTheme.textColor}
                secureTextEntry={!isPasswordVisible}
                keyboardType={keyboardType}
                numberOfLines={numberOfLines}
                multiline={multiline} // Enable multiline based on prop
            />
            {secure && (
                <TouchableOpacity onPress={togglePasswordVisibility}>
                    <Image
                        source={isPasswordVisible ? Images.formkit_eyeclosed : Images.eyeopen}
                        style={styles.icon}
                        tintColor={currentTheme.textColor}
                    />
                </TouchableOpacity>
            )}
        </View>
    );
};

export default CustomTextInput;

const styles = StyleSheet.create({
    container: {
        width: "90%",
        paddingRight: 10,
        alignSelf: "center",
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: 20,
        paddingRight: 10,
        marginBottom: 10,
    },
    textContainer: {
        flex: 1,
        color: "black",
        letterSpacing: 1.8,
        fontWeight: "500",
        textDecorationLine: "none",
    },
    icon: {
        width: 20,
        height: 20,
        // position: 'absolute',
        // right: 20
    }
});
