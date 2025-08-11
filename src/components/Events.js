import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React, { useContext } from 'react';
import Colors from '../utils/Colours';
import { ThemeContext } from '../context/ThemeContext';
import Images from '../utils/Images';

export default function Events(props) {
    const {nearestEventCity}=props
     
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];
    return (
            <View style={styles.header}>
                <View style={{ flexDirection: "row" ,alignItems:"center"}}>
                <Image source={Images.eventTower} tintColor={currentTheme.textColor}/>
                    <Text style={[ styles.title, { color: currentTheme.textColor,paddingLeft:10 } ]}>Events in {nearestEventCity}</Text>
                </View>

                <TouchableOpacity>
                    <Text style={[ styles.seeAll, { color: currentTheme.textColor } ]}>See All</Text>
                </TouchableOpacity>
            </View>
    );
}
const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'center',
        marginBottom: 13
    },
    title: {
        fontSize: 18,
        fontWeight: "500",
    },
    seeAll: {
        // textDecorationLine: "underline",
        // fontSize: 18,
    },
    floorButton: {
        // backgroundColor: "red",
        padding: 10,
        borderRadius: 50,
        marginHorizontal: 5,
        borderWidth: 1,
        borderColor: "#37548E",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 80,
    },
    selectedFloorButton: {
        backgroundColor: "#60769D",
    },
    title2: {
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
        color: "#60769D"
    },
    selectedTitle: {
        color: 'white',
    },
});