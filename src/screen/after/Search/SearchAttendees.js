import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';

const attendees = [
    { name: 'John Doe', round: 'Round 1' },
    // { name: 'Jane Smith', round: 'Round 1' },
    // { name: 'Mike Johnson', round: 'Round 2' },
    // { name: 'Emily Davis', round: 'Round 3' },

];
const SearchAttendees = ({ label,item }) => {
    const { theme } = useContext(ThemeContext);
    const currentTheme = Colors[ theme.mode ];

    return (
        <View style={styles.container}>
            {label ? <View style={styles.labelContainer}>
                <Text style={[ styles.label, { color: currentTheme.textColor } ]}>ABC</Text>
            </View> : null
            }
            {item ?
                <View style={[ styles.attendeesContainer, { borderBottomColor: currentTheme.textColor } ]}>
                    {attendees.map((attendee, index) => (
                        <View
                            key={index}
                            style={[
                                styles.attendeesContainer,
                                { borderBottomColor: currentTheme.textColor, borderBottomWidth: 1, }
                            ]}
                        >
                            <Text style={[ styles.attendeesText, { color: currentTheme.textColor } ]}>
                                {attendee.name}
                            </Text>
                            <Text style={[ styles.roundText, { color: currentTheme.textColor } ]}>
                                {attendee.round}
                            </Text>
                        </View>
                    ))}
                </View>
                : null
            }
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
    },
    labelContainer: {
        width: "100%",
        paddingVertical: 10,
    },
    label: {
        fontSize: 17,
        paddingVertical: 5,
        borderRadius: 10,
        fontWeight: "600",
        backgroundColor: 'rgba(0,0,0,0.31)',
        paddingHorizontal: 10

    },
    attendeesContainer: {
        width: "100%",
        paddingBottom: 15,
        marginTop: 10
    },
    attendeesText: {
        fontSize: 22,
    },
    roundText: {
        fontSize: 15,
    },
});

export default SearchAttendees;
