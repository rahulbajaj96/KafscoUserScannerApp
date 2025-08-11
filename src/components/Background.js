import React, { useContext } from 'react';
import { View, StyleSheet, ImageBackground, Dimensions } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';
import Colors from '../utils/Colours';

const Background = ({ children ,blurRadius,circle}) => {
    const screenWidth = Dimensions.get('window').width;
    const circleSize = screenWidth -50; 
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];

    return (
        <ImageBackground
            source={require('../assets/images/background3.png')}
            // blurRadius={blurRadius ? blurRadius:2}
            style={[styles.background,{backgroundColor:currentTheme?.backgroundColor}]}>
            <View style={styles.container}>
                {children}
            </View>
            {!circle? <View style={styles.overlay}>
                <View style={[styles.circle, { width: circleSize, height: circleSize, borderRadius: circleSize/2, }]} />
            </View>:null
            }
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        flex: 1,
        resizeMode: 'cover',
        paddingHorizontal: 15,
    },
    container: {
        flex: 1,
        zIndex: 2
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circle: {
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        zIndex: 1
    }
});

export default Background;
