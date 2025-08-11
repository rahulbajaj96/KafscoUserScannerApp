import { FlatList, StatusBar, StyleSheet, Text, View } from 'react-native';
import React, { useContext } from 'react';
import Background from '../../../components/Background';
import BackButton from '../../../components/BackBotton';
import { ThemeContext } from '../../../context/ThemeContext';
import Colors from '../../../utils/Colours';
import HomeCard from '../../../components/HomeCard';
import CustomButton from '../../../components/CustomButton';
import { connect } from 'react-redux';

const Home = ({ navigation, eventCodeRes }) => {
  // console.log("eventCodeRes======>>", JSON.stringify(eventCodeRes, null, 2));
  const { theme } = useContext(ThemeContext);
  const currentTheme = Colors[ theme.mode ];
  return (
    <Background circle blurRadius={7}>
      <BackButton text={eventCodeRes?.eventTitle} />
      <Text style={[ styles.statusText, { color: currentTheme?.textColor } ]}>
        {eventCodeRes?.totalTickets} Tickets
      </Text>
      <FlatList
        data={[ 1 ]}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={<View style={{ height: 80 }} />}
        renderItem={() => {
          return (
            <>
              <HomeCard listData={eventCodeRes}/>
              <CustomButton
                title="Scan a ticket"
                onPress={() => { navigation.navigate("Scanner"); }}
              />
            </>
          );
        }}
      />

    </Background>

  );
};
const mapStateToProps = state => ({
  eventCodeRes: state.eventCodeReducers?.data?.data,
});

export default connect(mapStateToProps)(Home);


const styles = StyleSheet.create({
  statusText: {
    textAlign: 'center',
    left: 10,
  },
});