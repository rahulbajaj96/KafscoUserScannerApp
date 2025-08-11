import { View, Text, StyleSheet, Dimensions } from 'react-native';
import React, { useContext, useRef } from 'react';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';
import CustomButton from '../../../components/CustomButton';
import { useNavigation } from '@react-navigation/native';
// import MapView, { Marker, PROVIDER_DEFAULT, PROVIDER_GOOGLE } from 'react-native-maps';


const { height, width } = Dimensions.get('window');

export default function Location(props) {
    const { venueLocation ,venueAddress,eventId} = props;
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[ theme.mode ];
    const navigation = useNavigation();
    const mapRef = useRef(null);

    return (
        <View style={styles.container}>
            <Text style={[ styles.header, { color: currentTheme.textColor } ]}>Location</Text>
            <View style={styles.mapContainer}>
                {/* <MapView
                    ref={mapRef}
                    onPress={() => {
                        //   setModalVisible(false);
                    }}
                    provider={PROVIDER_DEFAULT}
                    style={styles.map}
                    zoomControlEnabled={true}
                    showsCompass={true}
                    shadowRadius={true}
                    toolbarEnabled={true}
                    showsIndoorLevelPicker={true}
                    showsBuildings={true}
                    rotateEnabled={true}
                    userLocationAnnotationTitle={true}
                    mapType="hybrid"
                    region={{
                        latitude: parseFloat(venueLocation?.coordinates[ 0 ]) || 0,
                        longitude: parseFloat(venueLocation?.coordinates[ 1 ]) || 0,
                        latitudeDelta: 0.015,
                        longitudeDelta: 0.0121,
                    }}
                >

                    <Marker
                        // title='Location'
                        title={venueAddress?.name}
                        // key={item.id}
                        coordinate={{
                            latitude: parseFloat(venueLocation?.coordinates[ 0 ]) || 0,
                            longitude: parseFloat(venueLocation?.coordinates[ 1 ]) || 0,
                        }}
                    // onPress={() => handleMarkerPress(item, index)}
                    >
                    </Marker>
                </MapView> */}
            </View>
            <CustomButton title={"Refer Now"} />
            <CustomButton title={"Get Tickets"}
                onPress={() => {
                    console.log("Details eventId===>",eventId)
                navigation.navigate('BuyTicket',{eventId});
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingBottom: 20
    },
    header: {
        fontWeight: 'bold',
        marginRight: 5,
        fontSize: 20,
        paddingVertical: 20
    },
    mapContainer: {
        marginBottom: 30,
        width: width - 40,
        height: width / 2,
        backgroundColor:"red"
    },
    map: {
        flex: 1,
    },
});
