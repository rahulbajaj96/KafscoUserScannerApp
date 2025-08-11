import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Metrics, Search, Setting } from '../screen/after';
import Colors from '../utils/Colours';
import {
  ActiveMetrics,
  ActiveScanner,
  ActiveSearch,
  HomeInactive,
  Homeicon,
  InActiveMetrics,
  InActiveScanner,
  InActiveSearch,
  InActiveSetting,
  SettingAcc,
} from '../assets/svg';
import { useRoute } from '@react-navigation/native';

const Tab = createBottomTabNavigator();
const CameraScanner=()=>{<View style={{flex:1}}/>}
const BottomTabNavigation = ({ navigation }) => {
  const route = useRoute();
  const isScannerActive = route.name === 'Scanner';

  const commonOptions = {
    headerShown: false,
    headerBackTitleVisible: false,
    headerTitleAlign: 'center',
    headerShadowVisible: false,
  };

  const tabBarOptions = {
    tabBarHideOnKeyboard: true,
    tabBarStyle: isScannerActive ? { display: 'none' } : styles.tabBarStyle,
    tabBarActiveTintColor: 'black',
    tabBarInactiveTintColor: 'gray',
    tabBarShowLabel: false,
  };

  const tabBarIconOptions = (ActiveIcon, InactiveIcon, label) => ({
    tabBarIcon: ({ focused }) => (
      <View style={{ alignItems: 'center' }}>
        {focused ? <ActiveIcon /> : <InactiveIcon />}
        <Text style={styles.tabBarLabel}>{label}</Text>
      </View>
    ),
  });

  return (
    <Tab.Navigator screenOptions={tabBarOptions}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          ...commonOptions,
          ...tabBarIconOptions(Homeicon, HomeInactive, 'Home'),
        }}
      />
      <Tab.Screen
        name="Search"
        component={Search}
        options={{
          ...commonOptions,
          ...tabBarIconOptions(ActiveSearch, InActiveSearch, 'Search'),
        }}
      />
      <Tab.Screen
        name="CameraScanner"
        component={CameraScanner} 
        listeners={({ navigation, route }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('Scanner');
          },
        })}
        options={{
          ...commonOptions,
          ...tabBarIconOptions(ActiveScanner, InActiveScanner, 'Scanner'),
        }}
      />
      <Tab.Screen
        name="Metrics"
        component={Metrics}
        options={{
          ...commonOptions,
          ...tabBarIconOptions(ActiveMetrics, InActiveMetrics, 'Metrics'),
        }}
      />
      <Tab.Screen
        name="Setting"
        component={Setting}
        options={{
          ...commonOptions,
          ...tabBarIconOptions(InActiveSetting, SettingAcc, 'Setting'),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 0,
    backgroundColor: '#fff',
    borderRadius: 10,
    margin: 10,
    height: 60,
  },
  tabBarLabel: {
    color: Colors.textColor,
    marginTop: 4,
  },
});

export default BottomTabNavigation;
