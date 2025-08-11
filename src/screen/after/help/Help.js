import { View, FlatList, StyleSheet, Modal } from 'react-native';
import React from 'react';
import Background from '../../../components/Background';
import BackBotton from '../../../components/BackBotton';
import Images from '../../../utils/Images';
import SettingButton from '../settings/SettingButton';

export default function Help({ navigation }) {
    
    const helpData = [
        { title: "FAQ", },
        { title: "Contact us", },
        { title: "Terms & Conditions", },
        { title: "About us", },
    ];

    const handlePress = (index) => {
        switch (index)
        {
            case 0:
                // Navigate to Edit Profile screen
                navigation.navigate('FAQ');
                break;
            case 1:
                // Navigate to Notifications screen
                navigation.navigate('ContactUs');
                break;
            case 2:
                // Navigate to Help screen
                navigation.navigate('TermsConditions');
                break;
            case 3:
                // Handle Log 

                navigation.navigate('About');
                break;
            default:
                break;
        }
    };

    return (
        <>

            <Background blurRadius={9} circle>
                <BackBotton text={"Help"} />
                {/* <FlatList
                    showsVerticalScrollIndicator={false}
                    data={helpData}
                    renderItem={({ item, index }) => {
                        return (
                            <>
                            </>
                            // <SettingButton
                            //     title={item.title}
                            //     icon={item.icon}
                            //     onPress={() => handlePress(index)}
                            //     paddingVertical={17}
                            // />
                        );
                    }}
                    ListFooterComponent={() => <View style={{ height: 40 }} />}
                    ListHeaderComponent={() => <View style={{ height: 20 }} />}
                /> */}
            </Background>

        </>
    );
}

const styles = StyleSheet.create({});
