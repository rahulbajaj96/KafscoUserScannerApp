import React, { useContext } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import Images from '../utils/Images';
import { ThemeContext } from '../context/ThemeContext';
import Colors from '../utils/Colours';

const SocialLogin = ({ Create ,createNew}) => {
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];
    return (
        <View style={{ paddingTop:10,}}>
            <View style={styles.divider}>
                <View style={styles.dividerLine}></View>
                <Text style={[styles.dividerText,{color:currentTheme?.textColor}]}>Or</Text>
                <View style={styles.dividerLine}></View>
            </View>
            <TouchableOpacity style={[styles.container, styles.whiteBackground]}>
                <Image source={Images.google} style={styles.googleIcon} />
                <Text style={styles.text}>Continue with Google</Text>
            </TouchableOpacity>
            {
                Create ?
                    <>
                        <TouchableOpacity style={styles.container} onPress={createNew}>
                            <Text style={[styles.text, styles.underlineText]}>Create New Account</Text>
                        </TouchableOpacity>
                        <Text numberOfLines={2} style={[styles.registerText,{color:theme.mode==="dark"?Colors.gray:Colors.light.textColor}]}>
                            By registering, you agree to {'\n'} <Text onPress={()=>{}} style={styles.underline}>Terms & Conditions</Text> and <Text style={styles.underline}>Privacy Policy</Text>
                        </Text>
                        <TouchableOpacity style={styles.container}>
                            <Text style={[styles.text,{color:currentTheme?.textColor, fontWeight:"bold"}]}>Skip for now</Text>
                        </TouchableOpacity>
                    </> : null
            }
        </View>
    );
};

export default SocialLogin;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 10,
        height: 50,
        justifyContent: "center",
        width: '100%',
        marginTop: 10
    },
    whiteBackground: {
        backgroundColor: "#fff"
    },
    googleIcon: {
        width: 20,
        height: 20,
        marginRight: 10,
    },
    text: {
        color: "black",
        fontSize: 16,
    },
    divider: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    dividerLine: {
        height: 1,
        width: 200,
        backgroundColor: "#333",
    },
    dividerText: {
        marginHorizontal: 10,
        fontSize:20,
        fontWeight:"400"
    },
    underlineText: {
        textDecorationLine: "underline",
        color: "#984D7A"
    },
    registerText: {
        textAlign: "center",
    },
    underline: {
        textDecorationLine: 'underline',
    },
});
