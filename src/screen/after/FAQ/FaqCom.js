import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import Images from '../../../utils/Images';
import CustomText from '../../../components/CustomText';

const FaqCom = (props) => {
    const {header, title}=props
    const [isTextVisible, setIsTextVisible] = useState(false);

    const toggleTextVisibility = () => {
        setIsTextVisible(!isTextVisible);
    };

    return (
        <View style={[
            styles.container,
        ]}>
            <View style={styles.header}>
                <CustomText text={header} color={"#000"}  fontSize={18}/>
                <TouchableOpacity onPress={toggleTextVisibility}>
                    <Image
                        // source={isTextVisible ? Images.down : Images.down}
                        source={Images.down}
                        style={[isTextVisible?styles.icon:styles.rotatedImage]}
                        // style={[styles.icon,]}
                    />
                </TouchableOpacity>
            </View>
            {isTextVisible && (
                <View style={[
                    styles.content,
                   
                ]}>
                    <CustomText
                        text={title}
                        color={"#000"}
                        fontSize={16}
                    />
                </View>
            )}
        </View>
    );
};

export default FaqCom;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 15,
        paddingVertical: 15,
        backgroundColor: '#fff',
        borderRadius: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor:"gray"
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 7
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopWidth: 0.5,
        paddingVertical: 10,
         borderTopColor: "gray"
    },
    icon: {

    },
    rotatedImage: {
        transform: [{ rotate: '270deg' }],
    },
});
