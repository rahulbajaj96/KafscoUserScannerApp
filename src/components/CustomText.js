import { Text, View } from 'react-native';
import React, { useContext } from 'react';
import Colors from '../utils/Colours';
import { ThemeContext } from '../context/ThemeContext';

export default function CustomText({ text, color, fontSize, textAlign,required,fontWeight,marginBottom,textDecorationLine ,opacity,left,top,marginTop}) {
  const { theme } = useContext(ThemeContext);
  let currentTheme = Colors[ theme.mode ];
  return (
    <View style={{ flexDirection: 'row' }}>
      <Text
        style={{
          color: color ? color : currentTheme?.textColor,
          fontSize: fontSize ? fontSize : 20,
          // fontFamily: 'fantasy',
          fontWeight:fontWeight?fontWeight: "400",
          paddingHorizontal: 5,
          paddingVertical: marginBottom?marginBottom:0,
          textAlign: textAlign,
          textDecorationLine:textDecorationLine?textDecorationLine:"none",
          opacity:opacity?opacity:1,
          left:left?left:0,
          top:top?top:0,
          marginTop:marginTop?marginTop:10
        }}>
        {text}
      </Text>
      {required?
        <Text style={{ color: "red", right: 8, fontWeight: "bold" }}>*</Text>:null
      }

    </View>
  );
}