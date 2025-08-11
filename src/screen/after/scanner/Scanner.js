import React, {useRef, useState, useEffect, useContext} from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Modal,
  View,
  FlatList,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useCodeScanner,
} from 'react-native-vision-camera';
import CustomText from '../../../components/CustomText';
import {Plusebtn, RemoveBtn, TicketIcon} from '../../../assets/svg';
import {ThemeContext} from '../../../context/ThemeContext';
import Colors from '../../../utils/Colours';
import CustomButton from '../../../components/CustomButton';
import {connect, useDispatch} from 'react-redux';
import {fetchQRticket} from '../../../redux/action/qrTicketAction';
import axios from 'axios';

const Scanner = ({qrTicketRes}) => {
  console.log(
    'qrTicketRes======>>',
    JSON.stringify(qrTicketRes?.loading, null, 2),
  );
  const navigation = useNavigation();
  const scannerRef = useRef(null);
  const {theme} = useContext(ThemeContext);
  const currentTheme = Colors[theme.mode];
  const {hasPermission, requestPermission} = useCameraPermission();
  const device = useCameraDevice('back');
  const [latestScannedData, setLatestScannedData] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  
  const [tickets, setTickets] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    requestPermission();
  }, []);

  useEffect(() => {
    if (latestScannedData) {
      dispatch(fetchQRticket({ bookingId: latestScannedData }));
    }
  }, [latestScannedData, dispatch]);
  // useEffect(() => {
  //   dispatch(fetchQRticket({bookingId: '52c3cbcb'}));
  // }, [dispatch]);

  useEffect(() => {
    if (qrTicketRes?.data?.data?.ticketsByCategory) {
      setTickets(qrTicketRes?.data?.data.ticketsByCategory);
    }
  }, [qrTicketRes]);

  const handleIncrease = async item => {
    if (item.remainingPersons > 0) {
      try {
        const newCount = item.admittedPersons + 1;
        const payload = {
          bookingId: latestScannedData,
          categoryName: item.categoryName,
          numberOfPersons: newCount,
        };
        const response = await handleAdmitUser(payload);
        console.log('responseresponseresponseresponse==>', response);
        if (response?.success) {
          setTickets(prevTickets =>
            prevTickets.map(ticket =>
              ticket.categoryName === item.categoryName
                ? {
                    ...ticket,
                    admittedPersons: newCount,
                    remainingPersons: ticket.remainingPersons - 1,
                  }
                : ticket,
            ),
          );
        } else {
          console.error('API request failed:', response.error);
          // Handle error scenario (e.g., show error message)
        }
      } catch (error) {
        console.error(
          'Error fetching tickets:',
          error.response?.status,
          error.response?.data,
        );
        console.error('API request failed:', error);
        // Handle error scenario (e.g., show error message)
      }
    }
  };

  const handleDecrease = async item => {
    if (item.admittedPersons > 0) {
      try {
        const newCount = item.admittedPersons - 1;
        const payload = {
          bookingId: latestScannedData,
          categoryName: item.categoryName,
          numberOfPersons: newCount,
        };

        const response = await handleAdmitUser(payload);
        console.log('responseresponseresponseresponse==>', response);
        if (response?.success) {
          setTickets(prevTickets =>
            prevTickets.map(ticket =>
              ticket.categoryName === item.categoryName
                ? {
                    ...ticket,
                    admittedPersons: newCount,
                    remainingPersons: ticket.remainingPersons + 1,
                  }
                : ticket,
            ),
          );
        } else {
          console.error('API request failed:', response.error);
          // Handle error scenario (e.g., show error message)
        }
      } catch (error) {
        console.error(
          'Error fetching tickets:',
          error.response?.status,
          error.response?.data,
        );
        console.error('API request failed:', error);
        // Handle error scenario (e.g., show error message)
      }
    }
  };

  const handleAdmitUser = async payload => {
    const fullUrl = `https://kafsbackend-106f.onrender.com/api/v1/scanner/admit-user`;
    console.log('Full URL: ', fullUrl);
    try {
      const response = await axios.post(fullUrl, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const responseData = response.data;
      console.log('Response Data: ', responseData);
      return {success: true, ...responseData};
    } catch (error) {
      console.error('Error:', error);
      return {success: false, error};
    }
  };

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13'],
    onCodeScanned: codes => {
      const scannedUrl = codes[0].value;
      const bookingIdMatch = scannedUrl.match(/bookingId=([^&]+)/);
      const bookingId = bookingIdMatch ? bookingIdMatch[1] : null;
      setLatestScannedData(bookingId);
      console.log("latestScannedData=====>>", bookingId);
      setModalVisible(true);
    },
  });
  

  

  // if (device == null) {
  //   return (
  //     <View>
  //       <Text>Device Not Found</Text>
  //     </View>
  //   );
  // }

  return (
    <>
      <View style={styles.container}>
        {/* <Camera
          style={[StyleSheet.absoluteFill]}
          ref={scannerRef}
          codeScanner={codeScanner}
          device={device}
          isActive={true}
          preview={true}
          photo={true}
          removeClippedSubviews={true}
          renderToHardwareTextureAndroid={true}
          torch="on"
          enableZoomGesture={true}
          focusable={true}
          pointerEvents="box-only"
        /> */}
        {latestScannedData && (
          <TouchableOpacity
            style={styles.resultContainer}
            onPress={() => {
              console.log(latestScannedData);
            }}>
            <Text style={styles.resultTitle}>Latest Scanned Code:</Text>
            <Text style={styles.resultText}>{latestScannedData}</Text>
          </TouchableOpacity>
        )}
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}>
          <ScrollView contentContainerStyle={styles.modalContainer}>
            <View style={styles.modalContent}>
              {qrTicketRes?.loading ? (
                <ActivityIndicator size="large" color="gray" />
              ) : (
                <View style={{paddingHorizontal: 18}}>
                  <CustomText
                    text={`${qrTicketRes?.data?.data?.fname} ${qrTicketRes?.data?.data?.lname}`}
                  />
                  <View style={styles.ticketContainer}>
                    <TouchableOpacity>
                      <TicketIcon fill={currentTheme.tint} />
                    </TouchableOpacity>
                    <Text style={styles.modalTitle}>
                      {qrTicketRes?.data?.data?.totalTickets} tickets
                    </Text>
                  </View>
                  <CustomText text="ADMIT How Many?" fontWeight="600" />
                  <FlatList
                    data={tickets}
                    keyExtractor={item => item.categoryName}
                    renderItem={({item}) => (
                      <>
                        <Text style={styles.categoryText}>
                          {item.categoryName}
                        </Text>
                        <View style={styles.buttonContainer}>
                          <View style={styles.btn}>
                            <TouchableOpacity
                              style={styles.btnSection}
                              onPress={() => handleIncrease(item)}>
                              <Plusebtn />
                            </TouchableOpacity>
                            <View style={styles.divider} />
                            <TouchableOpacity
                              style={styles.btnSection}
                              onPress={() => handleDecrease(item)}>
                              <RemoveBtn />
                            </TouchableOpacity>
                          </View>
                          <Text style={styles.count}>
                            {item.admittedPersons}
                          </Text>
                        </View>
                      </>
                    )}
                  />
                </View>
              )}

              <CustomButton
                title="ADMIT"
                onPress={() => setModalVisible(false)}
              />
            </View>
          </ScrollView>
        </Modal>
      </View>
    </>
  );
};

const mapStateToProps = state => ({
  qrTicketRes: state.qrTicketReducers,
});

export default connect(mapStateToProps)(Scanner);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'red'
  },
  resultContainer: {
    position: 'absolute',
    bottom: 140,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 10,
    borderRadius: 5,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: 'white',
  },
  resultText: {
    fontSize: 14,
    color: 'white',
  },
  modalContainer: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    paddingVertical: 6,
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
    width: '100%',
  },
  ticketContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
  },
  modalTitle: {
    fontSize: 16,
    left: 10,
    color: '#003',
  },
  buttonContainer: {
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryText: {
    fontSize: 16,
    top: 20,
    color: '#000',
  },
  btn: {
    height: 120,
    width: 45,
    backgroundColor: '#000',
    left: 5,
    borderRadius: 30,
    top: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    overflow: 'hidden',
    paddingHorizontal: 8,
  },
  btnSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#fff',
  },
  count: {
    left: 30,
    fontSize: 110,
    color: '#000',
  },
});
