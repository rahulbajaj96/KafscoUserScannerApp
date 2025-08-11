import { StyleSheet, Text, View } from 'react-native';
import React, { useContext } from 'react';
import Colors from '../utils/Colours';
import { ThemeContext } from '../context/ThemeContext';

const AnalysisTicketHeader = () => {
  const { theme } = useContext(ThemeContext);
  const currentTheme = Colors[theme.mode];

  return (
    <View style={styles.container}>
      <Text style={[styles.ticketCount, { color: currentTheme.textColor }]}>
        Ticket type
      </Text>
      <View style={styles.userContainer}>
        <View style={[styles.wrapper,{right:10}]}>
          <Text style={[styles.name, { color: currentTheme.textColor ,}]}>
            In
          </Text>
        </View>
        <View style={[styles.wrapper]}>
          <Text style={[styles.name, { color: currentTheme.textColor }]}>
            Total
          </Text>
        </View>
      </View>
    </View>
  );
};

export default AnalysisTicketHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    marginTop: 20,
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
