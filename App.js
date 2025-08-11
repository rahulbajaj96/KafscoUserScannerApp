import { LogBox, SafeAreaView, StatusBar, Appearance } from 'react-native';
import React, { useEffect, useState } from 'react';
import AppNavigation from './src/navigation/AppNavigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import store, { persistor } from './src/redux/store';
import { PersistGate } from 'redux-persist/integration/react';
import { ThemeContext } from './src/context/ThemeContext';
import { getData, storeData } from './src/context/asyncStorage';


//keeep splash screen visible we fetch the resources
// SplashScreen.prevenetAutoHideAsync()

function App() {
  LogBox.ignoreLogs([ 'Warning: ...' ]);
  LogBox.ignoreAllLogs();
  // const [theme, setTheme] = useState({ system: true, mode: Appearance.getColorScheme() });
  const [theme, setTheme] = useState({system: false, mode: 'light'});

  const updateTheme = newTheme => {
    let mode;
    if (!newTheme) {
      mode = theme.mode === 'dark' ? 'light' : 'dark';
      newTheme = {mode, system: false};
    } else {
      if (newTheme.system) {
        const systemColorsCheme = Appearance.getColorScheme();
        mode = systemColorsCheme === 'dark' ? 'dark' : 'light';
        newTheme = {...newTheme, mode};
      } else {
        newTheme = {...newTheme, system: false};
      }
    }
    setTheme(newTheme);
    storeData('newsFeedTheme', newTheme);
  };
  //monitor system for theme change
  if (theme.system) {
    Appearance.addChangeListener(({colorScheme}) => {
      updateTheme({system: true, mode: colorScheme});
    });
  }

  const fetchedStoreTheme = async () => {
    try {
      const themeData = await getData('newsFeedTheme');
      if (themeData) {
        updateTheme(themeData);
      }
    } catch ({error}) {
      alert(error);
    } finally {
      // await setTimeout(()=>SplashScreen.hideAsync(),1000)
    }
  };
  useEffect(() => {
    fetchedStoreTheme();
  }, []);
  

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle={'dark-content'} backgroundColor={'#fff'} />
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <ThemeContext.Provider value={{ theme, updateTheme }}>
              <AppNavigation theme={theme} />
            </ThemeContext.Provider>
          </PersistGate>
        </Provider>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
export default App;