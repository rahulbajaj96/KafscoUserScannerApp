import { FlatList, Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useContext, useMemo, useState } from 'react';
import BackBotton from '../../../components/BackBotton';
import Background from '../../../components/Background';
import { ThemeContext } from '../../../context/ThemeContext';
import Colors from '../../../utils/Colours';
import Images from '../../../utils/Images';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';
// import RadioGroup from 'react-native-radio-buttons-group';
import { connect } from 'react-redux';


function EditProfile({ navigation, profile }) {
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];
    const [ selectedId, setSelectedId ] = useState(null);
// console.log(profile)
    const radioButtons = useMemo(() => ([
        {
            id: '1',
            label: 'Male',
            value: 'option1',
        },
        {
            id: '2',
            label: 'Female',
            value: 'option2'
        }
    ]), []);
    const labelStyle = {
        fontSize: 16,
        color: currentTheme?.textColor,
    };

    return (
        <Background blurRadius={15} circle>
            <BackBotton text={"Edit Profile"} />
            <FlatList
                data={[ 1 ]}
                showsVerticalScrollIndicator={false}
                // ListHeaderComponent={<BackBotton text={"Edit Profile"} />}
                renderItem={() => {
                    return (
                        <View style={{ marginHorizontal: 5, paddingBottom: 20 }}>
                            <View style={{
                                paddingVertical: 20, borderBottomWidth: 0.4,
                                borderBottomColor: currentTheme.textColor
                            }}>
                                <Image source={Images.organizer} style={{ marginTop: 10, alignSelf: "center", height: 120, width: 120, borderRadius: 80 }} />
                            </View>
                            <View style={styles.inputContainer}>
                                <View style={{ height: 50, width: "49%", }}>
                                    <CustomTextInput placeholder={"First Name"} value={profile?.fname}/>
                                </View>
                                <View style={{ height: 50, width: "49%", }}>
                                    <CustomTextInput placeholder={"Last name"} value={profile?.lname}/>
                                </View>
                            </View>
                            <CustomTextInput placeholder={"Username"} marginTop={20} />
                            <CustomTextInput placeholder={"Email"} marginTop={20} />
                            {/* <RadioGroup
                                radioButtons={radioButtons}
                                onPress={setSelectedId}
                                selectedId={selectedId}
                                layout='row'
                                labelStyle={labelStyle}
                                containerStyle={{ marginVertical: 10 }}
                            /> */}
                            <CustomTextInput placeholder={"Change password"} />
                        </View>
                    );
                }}
                ListFooterComponent={<CustomButton title={"Save Changes"} marginTop={30} onPress={() => [
                    navigation.navigate("Settings")
                ]} />}
            />
        </Background>
    );
}

// export default EditProfile;
const mapStateToProps = state => ({
    profile: state?.profileReducer?.data?.data
});
export default connect(mapStateToProps)(EditProfile);

const styles = StyleSheet.create({
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        marginTop: "50%"
    },
    inputContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 20,
        width: "100%", // Changed to "100%" to ensure full width
    },

    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    item: {
        alignItems: 'center',
    },
    header: {
        fontWeight: "500",
        marginRight: 5,
        fontSize: 18,
    },
    title: {
        flexShrink: 1,
        fontWeight: "500",
        marginRight: 5,
        fontSize: 18,
    },
    title2: {
        flexShrink: 1,
    },
});
