import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import Background from '../../../components/Background';
import BackBotton from '../../../components/BackBotton';
import AnalysisCard from '../../../components/AnalysisCard';
import AnalysisTicketType from '../../../components/AnalysisTicketType';
import AnalysisTicketHeader from '../../../components/AnalysisTicketHeader';

function Metrics() {
  const Data = [
    {
      ticketType: 'Adult tickets',
      enter: 20000000,
      total: 200,
    },
    {
      ticketType: 'Child tickets',
      enter: 300,
      total: 3000,
    },
    {
      ticketType: 'Family tickets',
      enter: 100,
      total: 4000,
    },
  ];
  return (
    <Background circle blurRadius={7}>
      <BackBotton text="Analysis" />
      <FlatList
        data={[1]}
        ListFooterComponent={<View style={{height: 100}} />}
        showsVerticalScrollIndicator={false}
        renderItem={() => {
          return (
            <>
              <AnalysisCard />
              <AnalysisTicketHeader />
              <FlatList
                data={Data}
                renderItem={item => <AnalysisTicketType {...item} />}
              />
            </>
          );
        }}
      />
    </Background>
  );
}

export default Metrics;

const styles = StyleSheet.create({
  progressContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
});
