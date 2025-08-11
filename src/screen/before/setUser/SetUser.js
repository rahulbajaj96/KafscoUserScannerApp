import { View, StyleSheet, Dimensions, Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import Background from '../../../components/Background';
import CustomArrowButton from '../../../components/CustomArrowButton';
import CustomText from '../../../components/CustomText';
import { connect, useDispatch } from 'react-redux';
import { fetchEventDetailswithCode } from '../../../redux/action/qrTicketAction';

const screenWidth = Dimensions.get('window').width;
const topMargin = (screenWidth - 300) / 3;

function SetUser({ navigation, eventCodeRes }) {
    console.log("erreer",eventCodeRes?.error)
    useEffect(() => {

        navigation.navigate('BottomTabNavigation');
        // if (eventCodeRes?.data?.statusCode == "200")
        // {
            
        // }else{
        //     console.log("erreer",eventCodeRes?.error)
        // }
    }, [ eventCodeRes ]);

    const [ inputValue, setInputValue ] = useState('769521');
    const [ error, setError ] = useState('');
    const dispatch = useDispatch();

    const validateInput = () => {
        if (inputValue.trim() === '')
        {
            setError('Input cannot be empty.');
            return false;
        }
        if (inputValue.length < 3)
        {
            setError('Input must be at least 3 characters long.');
            return false;
        }
        setError('');
        return true;
    };

    const handlePress = () => {
        if (validateInput()){
            dispatch(fetchEventDetailswithCode(inputValue));
        }
    };

    return (
        <Background circle blurRadius={9}>
            <View style={styles.logoContainer}>
                <CustomText text={'LOGO'} fontSize={26} fontWeight={'900'} />
            </View>
            <CustomArrowButton
                placeholder="Enter text"
                value={inputValue}
                onChangeText={text => setInputValue(text)}
                onPress={handlePress}
                title="Submit"
                loading={eventCodeRes?.loading}
            />
            {<Text style={styles.errorText}>{error}</Text>}
        </Background>
    );
}


const mapStateToProps = state => ({
    eventCodeRes: state.eventCodeReducers,
});

export default connect(mapStateToProps)(SetUser);

const styles = StyleSheet.create({
    logoContainer: {
        width: screenWidth / 2,
        height: screenWidth / 2,
        marginTop: topMargin,
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        fontSize: 12,
        letterSpacing: 2,
        color: 'red',
        fontWeight: '600',
        left: 20,
        top: 5
    },
    selectText: {
        fontSize: 18,
        fontWeight: '500',
        letterSpacing: 2,
        marginLeft: 30,
        marginBottom: 10,
    },
});
