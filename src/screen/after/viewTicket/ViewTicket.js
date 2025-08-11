import { View, Text, FlatList, StyleSheet, Dimensions, Image } from 'react-native';
import React from 'react';
import Background from '../../../components/Background';
import BackBotton from '../../../components/BackBotton';
import Images from '../../../utils/Images';
import CustomText from '../../../components/CustomText';
import CustomButton from '../../../components/CustomButton';
const { width, height } = Dimensions.get('window');
export default function ViewTicket({navigation}) {
    return (
        <Background circle blurRadius={20}>
            <BackBotton text={"Ticket"} />
            <FlatList
                data={[ 1 ]}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={() => <View style={{ height: 80 }} />}
                renderItem={() => {
                    return (
                        <>
                            <View style={styles.modalView}>
                                <View style={styles.ticketView}>
                                    <Image source={Images.tickeBackground} style={styles.imageBackground} />
                                    <Image source={Images.qrcode} style={{ alignSelf: "center", marginTop: 35 }} />
                                    <View style={{ marginTop: 70, paddingLeft: 20, height: height / 3 + 55, flexDirection: "column", justifyContent: "space-around" }}>
                                        <CustomText text={"Name"} opacity={0.3} color={"#000"} />
                                        <CustomText text={"Adam Smith"} color={"#000"} />
                                        <CustomText text={"Date"} opacity={0.3} color={"#000"} />
                                        <CustomText text={"December 17, 2022"} color={"#000"} />
                                        <CustomText text={"Time"} opacity={0.3} color={"#000"} />
                                        <CustomText text={"4:00 - 10:00 PM"} color={"#000"} />
                                        <CustomText text={"Location"} opacity={0.3} color={"#000"} />
                                        <CustomText text={"Grand Avenue Center, Surabaya"} color={"#000"} />
                                    </View>
                                </View>
                            </View>
                        </>
                    );
                }}
            />
            <View style={styles.buttonContainer}>
                <View style={{ justifyContent: "center", flexDirection: "row", alignItems: 'center' }}>
                    <CustomText text={"Total $245"} fontSize={16} textDecorationLine={"line-through"} />

                    <CustomText text={"Total : $313"} />
                </View>
                <CustomButton
                    title={"Confirm Payment"}
                    onPress={()=>{
                        navigation.navigate("UPIPayement")
                      }}
                />
            </View>

        </Background>
    );
}
const styles = StyleSheet.create({

    modalView: {
        // flex: 1,
        // backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: "center",
        alignItems: "center"
    },
    innermodalView: {
        width: width - 80,
        paddingVertical: 20,
        paddingHorizontal: 20,
        borderRadius: 20,
        borderWidth: 1,
        backgroundColor: "white",
        alignItems: "center"
    },
    ticketView: {
        height: height - 300,
        width: width - 100,
        marginBottom: 200,
        // alignItems: 'center',
        // backgroundColor: 'green',
    },
    imageBackground: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        // paddingHorizontal:100
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
});