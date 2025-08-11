import { View, FlatList, StyleSheet } from 'react-native';
import React from 'react';
import Background from '../../../components/Background';
import BackBotton from '../../../components/BackBotton';
import Images from '../../../utils/Images';
import CustomText from '../../../components/CustomText';

export default function TermsConditions({ navigation }) {
  const settingData = [
    { title: "Edit Profile", icon: Images.people },
    { title: "Notifications", icon: Images.bell },
    { title: "Help", icon: Images.features },
    { title: "Log Out", icon: Images.signout },
  ];

  return (
    <Background blurRadius={9} circle>
      <BackBotton text={"Terms & Conditions"} />
      <FlatList
        showsVerticalScrollIndicator={false}
        data={[ 1 ]}
        renderItem={({ item, index }) => {
          return (
            <>
             <CustomText text={"We focus on the digital marketing"} marginBottom={30} />
              <CustomText text={"Lorem ipsum dolor sit amet consectetur. Nulla sed viverra sagittis vitae tincidunt est lorem. Metus ut amet nunc adipiscing. Pellentesque lectus erat amet viverra nulla massa sed vestibulum. Id id mauris gravida tempus sit.Pellentesque lectus erat amet viverra nulla massa sed vestibulum. Id id mauris gravida tempus sit. Pellentesque lectus erat amet viverra nulla massa sed vestibulum. Id id mauris gravida tempus sit."}  fontSize={16} />
              <CustomText text={"We focus on the digital marketing"} marginBottom={30} />
              <CustomText text={"Pellentesque lectus erat amet viverra nulla massa sed vestibulum. Id id mauris gravida tempus sit. Pellentesque lectus erat amet viverra nulla massa sed vestibulum. Id id mauris gravida tempus sit. Pellentesque lectus erat amet viverra nulla massa sed vestibulum. Id id mauris gravida tempus sit."}  fontSize={16} />
            </>
          );
        }}
        ListFooterComponent={() => <View style={{ height: 100 }} />}
      />
    </Background>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    marginTop: 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
