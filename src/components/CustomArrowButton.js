import { TextInput, TouchableOpacity, ActivityIndicator, View } from 'react-native';
import React, { useContext } from 'react';
import Colors from '../utils/Colours';
import { ThemeContext } from '../context/ThemeContext';
import { RightArrow } from '../assets/svg';

const CustomArrowButton = props => {
  const {
    onPress,
    placeholder,
    value,
    onChangeText,
    backgroundColor,
    color,
    marginTop,
    borderRadius,
    disabled,
    fontWeight,
    marginBottom,
    arrow,
    loading,
  } = props;
  const { theme } = useContext(ThemeContext);
  let currentTheme = Colors[theme.mode];

  return (
    <TouchableOpacity
      disabled={disabled || loading} // Disable button when loading
      activeOpacity={disabled || loading ? 1 : 0.8} // Change opacity if loading
      onPress={onPress}
      style={{
        backgroundColor: backgroundColor ? backgroundColor : currentTheme?.btnbg,
        width: '90%',
        height: 50,
        borderRadius: borderRadius ? borderRadius : 10,
        marginTop: marginTop ? marginTop : 10,
        marginBottom: marginBottom ? marginBottom : 10,
        flexDirection: 'row',
        paddingHorizontal: 25,
        justifyContent: 'center', // Center content horizontally
        alignItems: 'center', // Center content vertically
        alignSelf: 'center',
      }}>
      {loading ? (
        <ActivityIndicator size="small" color={color ? color : currentTheme?.btntext} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={'gray'}
            style={{
              color: color ? color : currentTheme?.btntext,
              fontSize: 15,
              flex: 1,
              fontWeight: fontWeight ? fontWeight : '500',
              marginRight: 10,
            }}
          />
          {!arrow ? <RightArrow fill={currentTheme.btntext} /> : null}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default CustomArrowButton;
