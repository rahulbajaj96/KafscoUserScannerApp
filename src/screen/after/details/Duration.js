import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useContext, useState } from 'react';
import Colors from '../../../utils/Colours';
import { ThemeContext } from '../../../context/ThemeContext';

export default function Duration(props) {
    const { duration, eventStart, ageRestriction, genres, description } = props;

    const { theme } = useContext(ThemeContext);
    const [isExpanded, setIsExpanded] = useState(false);
    let currentTheme = Colors[theme.mode];

    const toggleExpansion = () => {
        setIsExpanded(!isExpanded);
    };

    const renderDescription = () => {
        if (description && description.split(' ').length > 30 && !isExpanded) {
            return description.split(' ').slice(0, 30).join(' ') + '...';
        }
        return description;
    };

    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                <View style={styles.item}>
                    <Text style={[styles.header, { color: currentTheme.textColor }]}>{duration}</Text>
                    <Text style={[styles.title, { color: currentTheme.textColor }]}>Duration</Text>
                </View>
                <View style={styles.item}>
                    {genres?.map((genre, index) => (
                        <Text key={index} style={[styles.header, { color: currentTheme.textColor }]}>
                            {genre}
                        </Text>
                    ))}
                    <Text style={[styles.title, { color: currentTheme.textColor }]}>Genre</Text>
                </View>
                <View style={styles.item}>
                    <Text style={[styles.header, { color: currentTheme.textColor }]}>{ageRestriction}</Text>
                    <Text style={[styles.title, { color: currentTheme.textColor }]}>Age Restriction</Text>
                </View>
            </View>
            <Text style={[styles.header, { color: currentTheme.textColor, paddingVertical: 10 }]}>About</Text>
            <View style={styles.descriptionContainer}>
                {description && (
                    <Text style={[styles.title, { color: currentTheme.textColor }]}>
                        {renderDescription()}
                        {description.split(' ').length > 20 && (
                            <TouchableOpacity onPress={toggleExpansion} style={{ marginRight: 200 }}>
                                <Text style={{ textDecorationLine: "underline", color: currentTheme.textColor }}>
                                    {isExpanded ? ' Read Less' : ' Read More'}
                                </Text>
                            </TouchableOpacity>
                        )}
                    </Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        paddingVertical: 10,
        paddingHorizontal: 20,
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
        fontWeight: 'bold',
        marginRight: 5,
        fontSize: 20,
    },
    title: {
        flexShrink: 1,
    },
    descriptionContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
    },
    readMore: {
        fontWeight: 'bold',
    },
});
