import React from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  Text,
} from 'react-native';
import Colors from '../utils/Colours';
import { TicketIcon } from '../assets/svg';
const { height, width } = Dimensions.get('window');

const HomeCard = ({listData}) => {
  // console.log("listData",listData)
  // console.log("listData======>>", JSON.stringify(listData, null, 2));

  return (
    <View style={styles.homeCard}>
      <View style={styles.topCont}>
        <TicketIcon fill="#000" />
        <Text style={[ styles.topText, { left: 10 } ]}>Ticket type : ALL categeory</Text>
      </View>
      <View style={styles.midCont}>
        <Text style={styles.count}>{listData?.totalRemainingTickets}</Text>
        <Text style={styles.topText}>remaining</Text>
        <Text style={[ styles.topText, { textDecorationLine: "underline" } ]}>View list</Text>
      </View>
      <View style={styles.bottomCont}>
        <Text style={styles.count}>{listData?.totalAdmittedTickets}</Text>
        <Text style={styles.topText}>tickets used</Text>
        <Text onPress={()=>{console.log("totalAdmittedTicketstotalAdmittedTickets")}} style={[ styles.topText, { textDecorationLine: "underline" } ]}>View list</Text>
      </View>
    </View>
  );
};

export default HomeCard;

const styles = StyleSheet.create({
  homeCard: {
    width: width - 60,
    paddingTop: 20,
    paddingBottom: 49,
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
    alignSelf:"center"
  },
  topCont: {
    marginVertical: 15,
    flexDirection: 'row',
    alignItems: "center"
  },
  topText: {
    color: Colors.textColor,
    fontSize: 13,
    fontWeight: "500"
  },
  midCont: {
    height: 150,
    width: 250,
    marginTop: 20,
    alignItems: "center",
    borderBottomWidth: 2
  },
  count: {
    fontSize: 40,
    fontWeight: "700",
    color:Colors.textColor
  },
  bottomCont: {
    height: 150,
    width: 250,
    alignItems: "center",
    justifyContent: "flex-end",
  },
});
