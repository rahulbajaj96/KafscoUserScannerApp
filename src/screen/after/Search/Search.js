import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Background from '../../../components/Background';
import { ThemeContext } from '../../../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { AlphabetList } from 'react-native-section-alphabet-list';
import BackButton from '../../../components/BackBotton';
import Colors from '../../../utils/Colours';
import SearchBox from '../../../components/SearchBox';

export default function Search() {
  const { theme } = useContext(ThemeContext);
  const currentTheme = Colors[ theme.mode ];
  const navigation = useNavigation();

  const data = [
    { value: 'Lillie-Mai Allen', round: 'Round 1', key: 'lCUTs2' },
    { value: 'Emmanuel Goldstein', round: 'Round 2', key: 'TXdL0c' },
    { value: 'Winston Smith', round: 'Round 3', key: 'zqsiEw' },
    { value: 'William Blazkowicz', round: 'Round 4', key: 'psg2PM' },
    { value: 'Gordon Comstock', round: 'Round 5', key: '1K6I18' },
    { value: 'Philip Ravelston', round: 'Round 6', key: 'NVHSkA' },
    { value: 'Rosemary Waterlow', round: 'Round 7', key: 'SaHqyG' },
    { value: 'Julia Comstock', round: 'Round 8', key: 'iaT1Ex' },
    { value: 'Mihai Maldonado', round: 'Round 9', key: 'OvMd5e' },
    { value: 'Murtaza Molina', round: 'Round 10', key: '25zqAO' },
    { value: 'Peter Petigrew', round: 'Round 11', key: '8cWuu3' },
  ];
  

  const handleScroll = event => {
    const scrollOffsetY = event.nativeEvent.contentOffset.y;
    if (scrollOffsetY > 0)
    {
      navigation.setOptions({ tabBarStyle: { display: 'none' } });
    } else
    {
      navigation.setOptions({
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          borderTopWidth: 0,
          backgroundColor: '#fff',
          borderRadius: 10,
          margin: 10,
          height: 65,
          paddingBottom: 8,
        },
      });
    }
  };

  const renderItem = ({ item }) => {
    return (
      <View
        style={[
          styles.attendeesContainer,
          { borderBottomColor: currentTheme?.textColor },
        ]}>
        <Text style={[ styles.attendeesText, { color: currentTheme?.textColor } ]}>
          {item?.value}
        </Text>
        <Text style={[ styles.roundText, { color: currentTheme?.textColor } ]}>
          {item?.round}
        </Text>
      </View>
    );
  };

  const renderSectionHeader = section => (
    <View style={styles.labelContainer}>
      <Text style={[ styles.label, { color: currentTheme?.textColor } ]}>
        {section.title}
      </Text>
    </View>
  );

  return (
    <Background circle blurRadius={10}>
      <BackButton text={'Bollywood Night'} />
      <Text style={[ styles.statusText, { color: currentTheme?.textColor } ]}>
        This event has ended
      </Text>
      <View style={styles.labelContainer}>
        <Text style={[ styles.label, { color: currentTheme?.textColor, textAlign: "center" } ]}>
          Check-ins on this device: 2
        </Text>
      </View>
      <SearchBox/>
      <AlphabetList
        data={data}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        indexLetterStyle={{ color: currentTheme?.textColor, fontSize: 13,bottom:100}}
        renderCustomItem={item => renderItem({ item })}
        renderCustomSectionHeader={renderSectionHeader}
        ListFooterComponent={<View style={styles.footerSpacer} />}
      />
    </Background>
  );
}

const styles = StyleSheet.create({
  statusText: {
    textAlign: 'center',
    left: 10,
  },
  attendeesContainer: {
    borderBottomWidth: 1,
    paddingVertical: 10,
    width: '97.5%',
  },
  attendeesText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  roundText: {
    fontSize: 14,
    marginTop: 5,
  },
  labelContainer: {
    width: '97.5%',
    marginTop: 20,
  },
  label: {
    fontSize: 17,
    paddingVertical: 2,
    borderRadius: 10,
    fontWeight: '600',
    backgroundColor: 'rgba(0,0,0,0.31)',
    paddingHorizontal: 10,
  },
  footerSpacer: {
    height: 220,
  },
});
