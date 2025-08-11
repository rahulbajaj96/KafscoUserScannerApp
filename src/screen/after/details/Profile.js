import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React, { useContext } from 'react';
import Images from '../../../utils/Images';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';

export default function Profile(props) {
const {organizer}=props
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];
    return (
        <View style={styles.infoContainer}>
            <View style={styles.profileInfo}>
                <Image source={Images.profile2} style={styles.profileImage}/>
                <View style={styles.profileTextContainer}>
                    <Text style={[styles.profileText,{color:currentTheme.textColor}]}>{organizer?.name}</Text>
                    <Text style={[styles.profileText,{color:currentTheme.textColor}]}>Organizer</Text>
                </View>
            </View>
            <TouchableOpacity style={[styles.followButton,{borderColor:"#37548E"}]} onPress={()=>{
                console.log(organizer?._id)
            }}>
                <Text style={[styles.followText,{color:"#60769D"}]}>Follow</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({

    infoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 10
    },
    profileInfo: {
        flexDirection: "row",
        alignItems: "center",
    },
    profileImage: {
        height: 60,
        width: 60,
        borderRadius: 50,
    },
    profileTextContainer: {
        paddingLeft: 10,
    },
    profileText: {
        fontSize: 17,
        color: '#fff',
    },
    followButton: {
        paddingHorizontal: 20,
        paddingVertical: 5,
        borderWidth: 2,
        borderRadius: 20,
        
        maxWidth: 100,
    },
    followText: {
        fontSize: 17,
        color: '#fff',
    },
});
