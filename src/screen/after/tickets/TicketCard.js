import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions, ImageBackground, } from 'react-native';
import React, { useContext } from 'react';
import Images from '../../../utils/Images';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';
import CustomText from '../../../components/CustomText';

const { height, width } = Dimensions.get("window");

const TicketCard = (props) => {
    const { name, image, type, attack, id, onPress } = props;
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];

    return (
        <ImageBackground source={Images.ticketBackground} style={styles.imageBackground}>
            <View style={styles.container}>
                <View style={styles.leftContent}>
                    <CustomText text={"Sat, June 01 - 19:00 "} color={"#000"} left={20} fontSize={15} />
                    <CustomText text={"Fall Guy - Movie Screening"} color={"#000"} left={20} fontSize={20} />
                    <CustomText text={"Cinema Star "} color={"#000"} left={20} fontSize={15} />
                    <View style={{ flex: 1, justifyContent: 'flex-end', paddingBottom: 10 }}>
                        <CustomText text={"$100"} color={"#000"} left={25} fontSize={22} fontWeight={"600"} />
                    </View>
                </View>
                <View style={styles.rightContent}>
                    <View style={{ height: 130, width: 120, alignItems: "center" }}>
                        <Image source={Images.qrcode} style={{ height: 80, width: 80 }} />
                        <View style={{ justifyContent: 'flex-end', paddingBottom: 20 }}>
                            <View style={{ marginTop: 15, justifyContent: "space-between", flexDirection: "row", width: "60%" }}>
                                <TouchableOpacity>
                                    <Image source={Images.sharet} style={{ height: 25, width: 20 }} />
                                </TouchableOpacity>
                                <TouchableOpacity>
                                    <Image source={Images.download} style={{ height: 20, width: 20 }} />
                                </TouchableOpacity>
                            </View>

                        </View>
                    </View>
                </View>
            </View>
        </ImageBackground>
    );
};

export default TicketCard;

const styles = StyleSheet.create({
    imageBackground: {
        overflow: 'hidden',
        marginTop: 20,
        resizeMode: 'cover',
        height: width / 3 + 20,
        width: width + 30,
        alignSelf: "center"
    },
    container: {
        flex: 1,
        flexDirection: 'row',
        paddingHorizontal: 10,
    },
    leftContent: {
        flex: 0.6,
        paddingVertical: 10
        // backgroundColor: 'rgba(255, 0, 0, 0.5)', // Just for visualization
    },
    rightContent: {
        flex: 0.379, // 40% of the container
        justifyContent: "center",
        alignItems: "center",
        // backgroundColor: 'rgba(0, 0, 255, 0.5)', // Just for visualization
    },
});
