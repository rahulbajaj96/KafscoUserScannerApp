import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useContext } from 'react';
import Colors from '../utils/Colours';
import { ThemeContext } from '../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';

const AnalysisTicketType = (props) => {
  const navigation = useNavigation();
  const { ticketType, enter, total } = props.item;
  const { theme } = useContext(ThemeContext);
  const currentTheme = Colors[theme.mode];

  return (
    <TouchableOpacity
      style={[styles.container, { borderBottomColor: currentTheme.textColor }]}
      activeOpacity={0.7}
      onPress={() => {
        navigation.navigate('Tickets', { ticketType });
      }}
    >
      <Text style={[styles.ticketCount, { color: currentTheme.textColor }]}>
        {ticketType}
      </Text>
      <View style={styles.userContainer}>
        <View style={[styles.wrapper, styles.enterWrapper]}>
          <Text numberOfLines={1} style={[styles.name, { color: currentTheme.textColor }]}>
            {enter}
          </Text>
        </View>
        <View style={[styles.wrapper, styles.totalWrapper]}>
          <Text style={[styles.name, { color: currentTheme.textColor }]}>
            {total}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default AnalysisTicketType;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    marginHorizontal: 10,
    marginTop: 9,
    borderBottomWidth: 0.5,
  },
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wrapper: {
    paddingVertical: 10,
    paddingHorizontal:5,
    width: 70,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
  },
  ticketCount: {
    fontSize: 18,
    fontWeight: '700',
  },
});
