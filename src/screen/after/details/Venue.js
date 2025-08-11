import { View, Text, StyleSheet, Image } from 'react-native';
import React, { useContext } from 'react';
import Images from '../../../utils/Images';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';

export default function Venue(props) {
    const { duration, eventStart, eventEnd, genres,  } = props;
    const { theme } = useContext(ThemeContext);
  let currentTheme = Colors[theme.mode];
    return (
        <View style={{ paddingVertical:15,}}>
            <View style={styles.card}>
                <View style={styles.cardContent}>
                    <Image source={Images.venue} style={{ height: 49,width:70 ,marginLeft:30}}  />
                    <View style={styles.eventDetails}>
                        <Text style={[styles.eventTitle,{color:currentTheme.textColor}]}>Shanghai mart expo</Text>
                    </View>
                </View>
            </View>
            <View style={styles.card}>
                <View style={styles.cardContent}>
                    <Image source={Images.door} style={{ height: 22, width: 20 }} tintColor={currentTheme.textColor} />
                    <View style={styles.eventDetails}>
                        <Text style={[styles.eventTitle,{fontSize:16, color:currentTheme.textColor}]}>Opens at {eventStart}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.card}>
                <View style={styles.cardContent}>
                    <Image source={Images.signout} style={{ height: 20,width:20,marginRight:1 }}  tintColor={currentTheme.textColor} />
                    <View style={styles.eventDetails}>
                        <Text style={[styles.eventTitle,{fontSize:16,color:currentTheme.textColor}]}>Last Entry {eventEnd}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.card}>
                <View style={styles.cardContent}>
                    <Image source={Images.closedoor} style={{ height: 20,width:20 }}  tintColor={currentTheme.textColor} />
                    <View style={styles.eventDetails}>
                        <Text style={[styles.eventTitle,{fontSize:16,color:currentTheme.textColor}]}>Closes at Fri 5th Jul at 9:00 PM (GMT+)</Text>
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
        fontSize: 20,
        //   color: 'black',
    },
    eventAddress: {
        fontSize: 11,
        color: 'black',
    },
});
