import React, { useContext, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Images from '../utils/Images';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from '../context/ThemeContext';
import Colors from '../utils/Colours';

function AppHeader({ title, icon }) {
  const navigation = useNavigation();
  const { theme } = useContext(ThemeContext);
  let currentTheme = Colors[theme.mode];
  const [searchText, setSearchText] = useState("");

  const handleHeaderPress = () => {
    
  };
  const handleSearchPress = () => {
    navigation.navigate("Search")
  };
  const handleFocus = () => {
    navigation.navigate("Search")
  };
  const handleNotificationsPress = () => {
    navigation.navigate('Notifications');
  };

  const handleForumPress = () => {
    navigation.navigate('Profile');
    // navigation.navigate('UserProfile');
    
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.headContainer} onPress={handleHeaderPress}>
        {icon ? <Image source={Images.hamburger} tintColor={currentTheme.tint}/> : <Text style={styles.text}>{title}</Text>}
      </TouchableOpacity>
      <View style={[styles.searchContainer,{borderBottomColor: currentTheme.textColor,}]}>
        <TouchableOpacity onPress={handleSearchPress}>
        <Image source={Images.search} style={styles.editIcon} tintColor={currentTheme.tint} />
        </TouchableOpacity>
        <TextInput
          style={[styles.textInput,{ color:currentTheme.textColor,}]}
          value={searchText}
          onFocus={handleFocus}
          onChangeText={()=>{navigation.navigate("Search")}}
          placeholder={"Concert event"}
          // placeholderTextColor={currentTheme.tint}
          keyboardType="default"
        />
      </View>

      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={handleNotificationsPress}>
          <Image source={Images.bell} style={[styles.editIcon, styles.marginRight]} tintColor={currentTheme.tint} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleForumPress}>
          <Image source={Images.people} style={styles.editIcon} tintColor={currentTheme.tint}/>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 40,
    marginTop: 13,
    marginBottom: 20,
  },
  headContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 40,
  },
  searchContainer: {
    width: "65%",
    
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    // paddingBottom:10
  },
  iconContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  editIcon: {
    width: 20,
    height: 22,
  },
  text: {
    color: "#000",
    fontSize: 20,
    fontWeight: "400",
  },
  marginRight: {
    marginRight: 20,
  },
  textInput: {
    flex: 1,
    letterSpacing: 1.8,
    fontWeight: "500",
    textDecorationLine: "none",
    paddingLeft: 12,
    paddingBottom:10
  },
});

export default AppHeader;
