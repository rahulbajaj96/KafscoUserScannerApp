import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import React, { useContext } from 'react';
import Colors from '../utils/Colours';
import { ThemeContext } from '../context/ThemeContext';
import Images from '../utils/Images';

const SmallButton = (props) => {
    const { onPress, title, backgroundColor, color, marginTop, borderRadius, disabled, fontWeight, marginBottom, uri } = props;
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];
    return (
        <>
            <TouchableOpacity disabled={disabled} activeOpacity={disabled ? 1 : 0.7} onPress={onPress} style={{
                backgroundColor: backgroundColor ? backgroundColor : currentTheme?.small_btn_bg,
                borderRadius: borderRadius ? borderRadius : 40,
                // marginTop: marginTop ? marginTop : 10,
                // marginBottom: marginBottom ? marginBottom : 10,
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "row",
                paddingHorizontal: 25,
                margin:5,
                paddingVertical: 6,
                borderWidth: 2,
                borderColor:  currentTheme?.small_btn_bg,
            }}>
                {uri ?<Image source={uri} style={{ marginRight: 3 }} tintColor={ currentTheme.textColor} /> : null}
                <Text style={{
                    color: color ? color : currentTheme.textColor,
                    marginLeft: uri ? 3 : 0,
                    fontSize: 15,
                    textAlign: "center",
                    fontWeight: fontWeight ? fontWeight : "500"
                }}>
                    {title}
                </Text>
            </TouchableOpacity>
        </>
    );
};

export default SmallButton;

const styles = StyleSheet.create({});