import { Dimensions, TouchableOpacity, ImageBackground, StyleSheet, View, Text } from 'react-native';
import React from 'react';
import Images from '../utils/Images';

const { height, width } = Dimensions.get('window');
export default function Banner() {
    return (
        <TouchableOpacity style={[styles.container, {  }]}>
            <ImageBackground
                source={Images.banner1}
                style={styles.background}
                imageStyle={styles.imageStyle} >
                <View style={styles.dateContainer}>
                    <Text style={styles.text}>
                        JAN{'\n'}12
                    </Text>
                </View>
                <View style={{ width: width / 2.5, backgroundColor: "rgba(0,0,0,0.4)", bottom: 0, position: "absolute", alignItems: "center" }}>
                    <Text style={[styles.text, styles.text2, { fontSize: 18, marginTop: 10, fontWeight: "600" }]}>
                        Match Events 
                    </Text>
                    <Text numberOfLines={1} style={[styles.text, styles.text2]}>
                        1901 Thornridge Cir. Shiloh
                    </Text>
                    <Text numberOfLines={1} style={[styles.text, styles.text2, { marginBottom: 5 }]}>
                        Hawaii 81063
                    </Text>
                </View>
            </ImageBackground>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        overflow: 'hidden',
        marginBottom: 20,
        height: height / 3-20, 
        width: width / 2.5
    },
    background: {
        flex: 1,
        resizeMode: 'cover',
    },
    imageStyle: {
        borderRadius: 20,
    },
    dateContainer: {
        backgroundColor: "#fff",
        paddingHorizontal: 7,
        paddingVertical: 7,
        position: "absolute",
        top: 20,
        left: 10,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        textAlign: "center",
        color: "black"
    },
    text2: {
        color: "#fff"
    },
});
