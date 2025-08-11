import { View, Text, StyleSheet, Image } from 'react-native';
import React, { useContext } from 'react';
import Images from '../../../utils/Images';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';

export default function AboutDetails() {
    const { theme } = useContext(ThemeContext);
  let currentTheme = Colors[theme.mode];
    return (
        <View style={{ paddingVertical:15,}}>
            <View style={styles.card}>
                <View style={styles.cardContent}>
                    <Image source={Images.location} style={{ height: 20, width: 15 }} tintColor={currentTheme.textColor} />
                    <View style={styles.eventDetails}>
                        <Text style={[styles.eventTitle,{color:currentTheme.textColor}]}>Cinema Stare</Text>
                        <Text style={[styles.eventAddress,{color:currentTheme.textColor}]}>Dalma Grden Mall, 2nd floor 3 .</Text>
                        <Text style={[styles.eventAddress,{color:currentTheme.textColor}]}>Tsitsernakaberd Hwy, Yerevan 0082</Text>
                    </View>
                </View>
            </View>
            <View style={styles.card}>
                <View style={styles.cardContent}>
                    <Image source={Images.calendar} style={{ height: 22, width: 20 }} tintColor={currentTheme.textColor} />
                    <View style={styles.eventDetails}>
                        <Text style={[styles.eventTitle,{fontSize:16, color:currentTheme.textColor}]}>Sat, Jun 12 - June 13  19:00</Text>
                    </View>
                </View>
            </View>
            <View style={styles.card}>
                <View style={styles.cardContent}>
                    <Image source={Images.save} style={{ height: 24, }}  tintColor={currentTheme.textColor} />
                    <View style={styles.eventDetails}>
                        <Text style={[styles.eventTitle,{fontSize:16,color:currentTheme.textColor}]}>2000 - 4000 INR</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    card: {
        padding: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    eventDetails: {
        marginLeft: 25,
        width: '78%',
    },
    eventTitle: {
        fontSize: 24,
        //   color: 'black',
    },
    eventAddress: {
        fontSize: 11,
        color: 'black',
    },
});
