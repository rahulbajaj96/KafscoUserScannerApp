import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import React, { useContext, useState } from 'react';
import Background from '../../../components/Background';
import BackBotton from '../../../components/BackBotton';
import { ThemeContext } from '../../../context/ThemeContext';
import Colors from '../../../utils/Colours';
import CustomText from '../../../components/CustomText';
import { BellNotification, DarkTheme, InActiveScanner, Scanner2 } from '../../../assets/svg';

function Setting({navigation}) {
  const { theme, updateTheme } = useContext(ThemeContext);
  const currentTheme = Colors[ theme.mode ];
  const [ isEnabled, setIsEnabled ] = useState(theme.mode === 'dark');
  const [ isNotificationEnabled, setIsNotificationEnabled ] = useState(false);

  function toggleSwitch() {
    const newMode = isEnabled ? 'light' : 'dark';
    setIsEnabled(!isEnabled);
    updateTheme({ mode: newMode });
  }

  function toggleNotification() {
    setIsNotificationEnabled(previousState => !previousState);
  }

  return (
    <Background circle blurRadius={7}>
      <BackBotton text="Settings" />
      <View style={styles.headerContainer}>
        <CustomText text="General" />
      </View>
      <View style={styles.notificationContainer}>
        <View style={styles.notificationRow}>
          <View style={styles.notificationTextContainer}>
            <BellNotification height={26} width={26} />
            <Text style={styles.text}>Push Notification</Text>
          </View>
          <Switch
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={isNotificationEnabled ? '#f5dd4b' : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleNotification}
            value={isNotificationEnabled}
          />
        </View>
        {/* <View style={styles.notificationRow}>
          <View style={styles.notificationTextContainer}>
            <DarkTheme height={36} width={36} fill="#fff" style={{ right: 5 }} />
            <Text style={[ styles.text, {  position:"absolute" , left:40} ]}>Theme</Text>
          </View>
          <Switch
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch}
            value={isEnabled}
          />
        </View> */}
        <View style={styles.notificationRow}>
          <TouchableOpacity activeOpacity={0.6} style={styles.notificationTextContainer} onPress={()=>{navigation.navigate("Scanner")}}>
            <Scanner2 height={26} width={26} />
            <Text style={styles.text}>Scan for another event</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity activeOpacity={0.6} onPress={()=>{navigation.navigate("SetUser")}}>
        <CustomText text="Logout" />
      </TouchableOpacity>
    </Background>
  );
}

export default Setting;

const styles = StyleSheet.create({
  headerContainer: {
    marginTop: 22,
    marginBottom: 10,
  },
  notificationContainer: {
    backgroundColor: 'rgba(0,0,0,0.31)',
    borderRadius: 10,
    marginVertical: 6,
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  notificationTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    left: 15,
    fontSize: 16,
    color: Colors.backgroundColor,
  },
});
