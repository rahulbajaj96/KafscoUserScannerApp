import { View, Text, StyleSheet, Image } from 'react-native';
import React, { useContext } from 'react';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';
import Images from '../../../utils/Images';
// import { Rating, AirbnbRating } from 'react-native-ratings';

export default function Ratings() {
  const { theme } = useContext(ThemeContext);
  const currentTheme = Colors[theme.mode];

  return (
    <View style={styles.cardContent}>
      <View style={styles.iconContainer}>
        <Image source={Images.ratingProfile} style={styles.ratingProfile} />
      </View>
      <View style={styles.eventDetails}>
        <Text style={styles.eventheader}>Leslie Alexander </Text>
        <Text style={styles.eventAddress}>Lorem ipsum dolor sit amet consectetur. </Text>
      </View>
      {/* <Rating
        // showRating
        readonly
        ratingCount={1}
        startingValue={1}
        ratingColor="blue"
        ratingBackgroundColor="green"
        // style={[styles.icon, { width: 60 }]}
      /> */}
        <Image source={Images.rating} style={[styles.icon,{width: 60,}]} />
    </View>
  );
}

const styles = StyleSheet.create({
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  iconContainer: {
    height: 60,
    width: 60,
    borderWidth: 1,
    borderRadius: 40,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  ratingProfile: {
    height: 60,
    width: 60,
  },
  icon: {
    height: 40,
    width: 40,
  },
  eventDetails: {
    marginLeft: 25,
    width: '58%',
  },
  eventheader: {
    fontSize: 19,
    fontWeight:"500"
  },
  eventAddress: {
    fontSize: 15,
    fontWeight:"400"
  },
});
