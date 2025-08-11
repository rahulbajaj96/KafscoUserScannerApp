import { FlatList, StyleSheet, View } from 'react-native';
import React, { useContext } from 'react';
import BackBotton from '../../../components/BackBotton';
import Background from '../../../components/Background';
import { ThemeContext } from '../../../context/ThemeContext';
import Colors from '../../../utils/Colours';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';


function ContactUs({ navigation }) {
  const { theme } = useContext(ThemeContext);
  let currentTheme = Colors[ theme.mode ];


  return (
    <Background blurRadius={15} circle>
      <BackBotton text={"Contact us"} />
      <FlatList
        data={[ 1 ]}
        showsVerticalScrollIndicator={false}
        renderItem={() => {
          return (
            <View style={{ marginHorizontal: 5, paddingBottom: 20 }}>
              <View style={styles.inputContainer}>
                <View style={{ height: 50, width: "49%", }}>
                  <CustomTextInput placeholder={"First Name"} />
                </View>
                <View style={{ height: 50, width: "49%", }}>
                  <CustomTextInput placeholder={"Last name"} />
                </View>
              </View>
              <CustomTextInput placeholder={"Email"} marginTop={20} />
              <CustomTextInput placeholder={"Message"} marginTop={20}  multiline numberOfLines={6}  />
            </View>
          );
        }}
        ListFooterComponent={
        
        <CustomButton title={"Send Message"} marginTop={30} onPress={() => [
          // navigation.navigate("Settings")
        ]} />
      }
      />
    </Background>
  );
}

export default ContactUs;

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
