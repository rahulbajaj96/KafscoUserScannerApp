import { View, Text, Dimensions, ImageBackground, StyleSheet, TouchableOpacity, Image, StatusBar } from 'react-native';
import React, { useContext } from 'react';
import Images from '../utils/Images';
import Colors from '../utils/Colours';
import { ThemeContext } from '../context/ThemeContext';

export default function DetailCard() {
  const { height, width } = Dimensions.get('window');
  const { theme } = useContext(ThemeContext);
  let currentTheme = Colors[theme.mode];

  return (
    <ImageBackground source={Images.details} style={[styles.imageBackground, { width, height: width - 30 }]}>
    <StatusBar barStyle={theme.mode==="dark"?"dark-content":"light-content"} backgroundColor={theme.mode==="dark"?"#fff":"#000" }/>
      <View style={styles.bottomContainer}>
        <View style={styles.infoContainer}>
          <View>
            <TouchableOpacity style={styles.container}>
              <Text style={styles.text}>MOVIE</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Moonlight Movie Screening</Text>
          </View>

          <View style={styles.actionsContainer}>
            <View style={styles.actions}>
              <TouchableOpacity>
                <Image source={Images.like} tintColor={Colors.dark.textColor} style={{height:15, width:20}} />
              </TouchableOpacity>
              <TouchableOpacity>
                <Image source={Images.share} tintColor={Colors.dark.textColor} style={{height:20, width:20}} />
              </TouchableOpacity>
              <TouchableOpacity>
                <Image source={Images.threedot} tintColor={Colors.dark.textColor} style={{height:20, width:3}} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  imageBackground: {
    width: '100%',
    height: '100%',
  },
  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    marginHorizontal: 10,
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 20,
    borderColor: 'white',
    maxWidth: 100,
  },
  text: {
    fontSize: 17,
    color: '#fff',
  },
  title: {
    maxWidth: 150,
    fontSize: 24,
    paddingVertical: 15,
    color: '#fff',
  },
  actionsContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 20,
    marginHorizontal: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 100,
  },
});
