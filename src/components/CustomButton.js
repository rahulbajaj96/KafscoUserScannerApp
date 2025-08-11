import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React, { useContext } from 'react';
import Colors from '../utils/Colours';
import { ThemeContext } from '../context/ThemeContext';

const CustomButton = (props) => {
    const { onPress, title, backgroundColor, color,marginTop ,borderRadius,disabled,fontWeight,marginBottom,height,borderColor} = props;
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];
    return (
        <>
            <TouchableOpacity disabled={disabled} activeOpacity={disabled ? 1 : 0.7} onPress={onPress} style={{
                // backgroundColor: backgroundColor?backgroundColor:currentTheme?.btnbg,
                backgroundColor:"#60769D",
                width: "90%",
                height: height?height:55,
                borderRadius:borderRadius?borderRadius: 25,
                marginTop: marginTop?marginTop:30,
                marginBottom:marginBottom?marginBottom:10,
                justifyContent: "center",
                alignItems: "center",
                borderWidth:borderColor?2:0,
                borderColor:borderColor?borderColor:null,
                alignSelf:"center"
            }}>
                <Text style={{
                    color: Colors.secondary,
                    fontSize: 17,
                    textAlign: "center",
                    fontWeight:fontWeight?fontWeight:"600"
                }}>
                    {title}
                </Text>
            </TouchableOpacity>
        </>
    );
};

export default CustomButton;

const styles = StyleSheet.create({});