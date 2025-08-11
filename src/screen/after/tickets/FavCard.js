import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions ,} from 'react-native';
import React, { useContext } from 'react';
import Images from '../../../utils/Images';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';

const { height, width } = Dimensions.get("window");

const FavCard = (props) => {
    const { name, image, type, attack, id, onPress } = props;
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[theme.mode];

    return (
        <View style={[styles.container, { height: width / 3 + 20, width: width - 40 ,backgroundColor:currentTheme.backgroundColor}]}>
            <View style={[styles.imageBackground,]}>
                <Image source={Images.fav1} style={styles.image} />
            </View>
            <View style={styles.detailsContainer}>
                <TouchableOpacity style={[styles.attackWrapper,{borderColor:currentTheme.textColor}]} onPress={onPress}>
                    <Text numberOfLines={1} style={[styles.attackText,{color:currentTheme.textColor}]}>{"ART"}</Text>
                </TouchableOpacity>
                <Text style={[styles.eventTitle, { color: currentTheme.textColor }]}>Cinema Stare</Text>
                <Text style={[styles.eventTitle, { color: currentTheme.textColor, opacity:1 }]}>Rozen Tal at Tone Lab .</Text>
                <Text numberOfLines={2} style={[styles.eventAddress, { color: currentTheme.textColor }]}>19a Koryun St, Yerevan 0009</Text>
            </View>
        </View>
    );
};

export default FavCard;

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        marginTop: 10,
        marginBottom: 5,
        flexDirection: 'row',
        elevation: 9,
        shadowColor: '#000000', 
        shadowOffset: { width: 0, height: 4 }, 
        shadowOpacity: 0.3, 
        shadowRadius: 10, 
        borderWidth:0.5,
        borderColor:"#fff"
        // backgroundColor: '#fff', // Ensure background color is set for visibility
      },
    imageBackground: {
        backgroundColor: 'yellow',
        width: "40%",
        borderRadius: 15,
        margin: 10
    },
    image: {
        height: "100%",
        width: "100%",
        borderRadius: 15,
    },
    detailsContainer: {
        width: "54.9%",
    },
    attackWrapper: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        maxWidth: 80,
        borderRadius: 20,
        borderWidth: 1,
        alignItems: 'center',
        marginTop: 10,
    },
    attackText: {
        fontWeight:"500",
        fontSize: 16,
    },
    eventTitle: {
        fontSize: 18,
        opacity:0.5,
        marginTop:5
    },
    eventAddress: {
        fontSize: 15,
    },
});
