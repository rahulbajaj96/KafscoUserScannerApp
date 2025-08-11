import { View, FlatList, StyleSheet, StatusBar } from 'react-native';
import React, { useContext } from 'react';
import Background from '../../../components/Background';
import BackBotton from '../../../components/BackBotton';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';
import AdultTickets from '../../../components/AdultTickets';
import { useRoute } from '@react-navigation/native';

export default function Tickets() {
  const { theme } = useContext(ThemeContext);
  let currentTheme = Colors[ theme.mode ];
  const route = useRoute();
  const { ticketType } = route.params; 
  console.log()

  return (
    <>
      <Background circle blurRadius={20}>
      <BackBotton text={ticketType} leftHeader ticket /> 
        <FlatList
          showsVerticalScrollIndicator={false}
          data={[1,111,1,1,1,1,1,11,]}
          ListHeaderComponent={<View style={{ height: 20 }} />}
          ListFooterComponent={<View style={{ height: 90 }} />}
          renderItem={()=>{
            return(<AdultTickets/>)
          }}
        />
      </Background>
    </>
  );
}
const styles = StyleSheet.create({

});