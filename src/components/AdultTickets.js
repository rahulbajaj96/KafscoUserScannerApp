import { Image, StyleSheet, Text, View } from 'react-native';
import React, { useContext } from 'react';
import Images from '../utils/Images';
import Colors from '../utils/Colours';
import { ThemeContext } from '../context/ThemeContext';

const AdultTickets = () => {
    const { theme } = useContext(ThemeContext);
    const currentTheme = Colors[ theme.mode ];
  return (
    <View style={styles.container}>
      <View style={styles.userContainer}>
        <Image source={Images.fav1} style={styles.image} />
        <Text style={[styles.nameText,{color:currentTheme.textColor}]}>Esther Howard</Text>
      </View>
      <Text style={[styles.ticketCount,{color:currentTheme.textColor}]}>1</Text>
    </View>
  );
};

export default AdultTickets;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  nameText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    left:15
  },
  ticketCount: {
    fontSize: 18,
    fontWeight: '700',

  },
});
