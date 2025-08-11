import React, {useContext} from 'react';
import {connect} from 'react-redux';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useSelector} from 'react-redux';
import {ActivityIndicator, View} from 'react-native';
import BottomTabNavigation from './BottomTabNavigation';
import {SetUser} from '../screen/before';
import { Details, Scanner, Tickets} from '../screen/after';
import Colors from '../utils/Colours';
import {ThemeContext} from '../context/ThemeContext';

const Stack = createNativeStackNavigator();

const AppNavigation = ({}) => {
  const Loading = useSelector(state => state.loading);
  const {theme} = useContext(ThemeContext);
  let currentTheme = Colors[theme.mode];
  const screenOptions = {
    headerShown: false,
  };

  const loadingView = (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.1)',
      }}>
      <ActivityIndicator size="large" />
    </View>
  );

  if (Loading) {
    return loadingView;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={'SetUser'}>
        <Stack.Screen
          name="SetUser"
          component={SetUser}
          options={{...screenOptions}}
        />
        <Stack.Screen
          name="BottomTabNavigation"
          component={BottomTabNavigation}
          options={{...screenOptions}}
        />
        <Stack.Screen
          name="Details"
          component={Details}
          options={{
            headerBackTitleVisible: false,
            headerTitle: '',
            headerTransparent: true,
            headerStyle: {
              backgroundColor: 'transparent',
              shadowColor: 'transparent',
            },
            headerTintColor: currentTheme.textColor,
          }}
        />
        <Stack.Screen
          name="Tickets"
          component={Tickets}
          options={{...screenOptions}}
        />
        <Stack.Screen
          name="Scanner"
          component={Scanner}
          options={{...screenOptions}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const mapStateToProps = state => ({});
export default connect(mapStateToProps)(AppNavigation);
