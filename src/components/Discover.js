import { View, Text, StyleSheet } from 'react-native';
import React, { useContext, useState } from 'react';
// import { Dropdown } from 'react-native-element-dropdown';
import Colors from '../utils/Colours';
import { ThemeContext } from '../context/ThemeContext';

export default function Discover() {
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];
    const cityData = [
        { label: 'New York', value: '1' },
        { label: 'Los Angeles', value: '2' },
        { label: 'Chicago', value: '3' },
        { label: 'Houston', value: '4' },
        { label: 'Phoenix', value: '5' },
        { label: 'Philadelphia', value: '6' },
        { label: 'San Antonio', value: '7' },
        { label: 'San Diego', value: '8' },
        { label: 'Dallas', value: '9' },
        { label: 'San Jose', value: '10' },
    ];

    const [value, setValue] = useState(null);

    return (
        <View style={styles.container}>
            <Text style={[styles.text,{color: currentTheme.textColor,}]}>Discover events in</Text>
            {/* <Dropdown
                style={[styles.dropdown,{  borderColor: currentTheme.textColor,}]}
                placeholderStyle={[styles.placeholderStyle,{ color:currentTheme.textColor}]}
                selectedTextStyle={[styles.selectedTextStyle,{ color:currentTheme.textColor,}]}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={cityData}
                // search
                maxHeight={230}
                labelField="label"
                valueField="value"
                placeholder="Select city"
                searchPlaceholder="Search..."
                value={value}
                itemTextStyle={{color:"black"}}
                onChange={item => {
                    setValue(item.value);
                }}
            /> */}
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        height: 40,
        width: '90%',
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
    },
    text: {
        marginRight: 15,
        fontSize: 18,
    },
    dropdown: {
        width: "50%",
        height: 40,
      
        borderWidth: 1,
        borderRadius:10
    },
    placeholderStyle: {
        fontSize: 16,
        paddingHorizontal:10,
    },
    selectedTextStyle: {
        fontSize: 16,
        paddingHorizontal:10,
       
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
});
