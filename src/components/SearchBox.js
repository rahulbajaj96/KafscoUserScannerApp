import React, {useContext} from 'react';
import {StyleSheet, View, TextInput,Platform} from 'react-native';
import {SearchIcon} from '../assets/svg';
import Colors from '../utils/Colours';
import {ThemeContext} from '../context/ThemeContext';

const SearchBox = ({handleSearch, searchText}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = Colors[theme.mode];
  const placeholderColor = currentTheme?.tint + '80';
  return (
      <View
        style={[
          styles.inputFieldContainer,
          {borderBottomColor: currentTheme.textColor},
        ]}>
        <SearchIcon fill={placeholderColor} />
        <TextInput
          placeholder="Search for attendees"
          style={[styles.input, {color: currentTheme.textColor}]}
          placeholderTextColor={placeholderColor}
          onChangeText={handleSearch}
          value={searchText}
        />
      </View>
  );
};

export default SearchBox;

const styles = StyleSheet.create({
  inputFieldContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    width: '97.5%',
    paddingHorizontal: 5,
    ...Platform.select({
      ios: {
        paddingVertical: 15, 
      },
      android: {
        paddingVertical: 5, 
      },
      default: {
        paddingVertical: 10, 
      },
    }),
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 10,
  },
});
