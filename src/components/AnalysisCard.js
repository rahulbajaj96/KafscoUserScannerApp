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
import * as Progress from 'react-native-progress';

const AnalysisCard = () => {
    return (
        <View style={styles.AnalysisCard}>
            <View style={styles.topCont}>
                <TicketIcon fill="#000" />
                <Text style={[ styles.topText, { left: 10 } ]}>Ticket type : ALL categeory</Text>
            </View>
            <View style={styles.midCont}>
                <Progress.Circle
                    animated
                    // indeterminateAnimationDuration={true}
                    color="#6A24FF"
                    // direction="clockwise"
                    strokeCap="round"
                    // borderColor="red"
                    thickness={12}
                    borderWidth={0}
                    showsText={true}
                    unfilledColor="#E2E2E2"
                    size={140} indeterminate={false} progress={0.70} />
            </View>
            <Text style={styles.topText}>38m 36s Until last entry</Text>
        </View>
    );
};

export default AnalysisCard;

const styles = StyleSheet.create({
    AnalysisCard: {
        width: width - 60,
        paddingTop: 20,
        // paddingBottom: 49,
        marginTop: 10,
        backgroundColor: '#fff',
        borderRadius: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3.84,
        elevation: 5,
        alignItems: 'center',
        alignSelf: "center"
    },
    topCont: {
        flexDirection: 'row',
        alignItems: "center"
    },
    topText: {
        color: Colors.textColor,
        fontSize: 13,
        fontWeight: "500",
        marginVertical: 15,
    },
    midCont: {
        height: 150,
        width: 250,
        marginTop: 20,
        alignItems: "center",
    },
});
