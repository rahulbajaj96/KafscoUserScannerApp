import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import React from 'react';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';
import Images from '../../../utils/Images';

export default function SettingButton({ title, icon, onPress,isIcon ,paddingVertical}) {
    const { theme } = React.useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];

    return (
        <TouchableOpacity style={[ styles.container, { color: currentTheme.textColor,paddingVertical: paddingVertical?paddingVertical:10, } ]} onPress={onPress}>
            <View style={styles.innerContainer}>
                {isIcon ? <View style={styles.imageContainer}>
                    <Image source={icon} style={[ styles.editIcon, { tintColor: "#000" } ]} />
                </View> : null}
                <Text style={[ styles.header, { color: currentTheme.textColor } ]}>{title}</Text>
            </View>
            <Image source={Images.rightArrow} style={[ styles.editIcon, { tintColor: currentTheme.tint } ]} />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginTop: 10,
        marginBottom: 5,
        borderTopWidth: 0.5,
        borderTopColor: "#fff"
    },
    innerContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    imageContainer: {
        padding: 8,
        backgroundColor: "#fff",
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
    },
    header: {
        fontSize: 17,
        fontWeight: "500",
        marginLeft: 10,
    },
    editIcon: {
        // width: 24,
        // height: 24,
    }
});
