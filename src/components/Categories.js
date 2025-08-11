import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';
import Colors from '../utils/Colours';
import { connect } from 'react-redux';

function Categories(props) {
    const { header, seeall, categories, onCategorySelect } = props;
    const { theme } = useContext(ThemeContext);
    let currentTheme = Colors[theme.mode];
    const [selectedCategory, setSelectedCategory] = useState("all");
    const allCategories = [{ categoryId: "all", categoryName: "All" }, ...(Array.isArray(categories?.data) ? categories?.data : [])];

    const handlePress = (item) => {
        if (item.categoryId !== selectedCategory) {
            setSelectedCategory(item.categoryId);
            if (onCategorySelect) {
                onCategorySelect(item.categoryId);
            }
        }
    };

    return (
        <View style={styles.container}>
            {header ?
                <View style={styles.header}>
                    <Text style={[styles.title, { color: currentTheme.textColor }]}>{header}</Text>
                    {!seeall ? <TouchableOpacity>
                        <Text style={[styles.seeAll, { color: currentTheme.textColor }]}>See All</Text>
                    </TouchableOpacity> : null}
                </View> : null}
            {!props.categoriesType ?
                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={allCategories}
                    keyExtractor={(item) => item.categoryId}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[
                                styles.floorButton,
                                item.categoryId === selectedCategory && styles.selectedFloorButton
                            ]}
                            onPress={() => handlePress(item)}
                            delayLongPress={300}
                        >
                            <Text style={[
                                styles.title2,
                                item.categoryId === selectedCategory && styles.selectedTitle
                            ]}>
                                {item.categoryName}
                            </Text>
                        </TouchableOpacity>
                    )}
                /> : null
            }
        </View>
    );
}

const mapStateToProps = state => ({
    categories: state.categoriesReducers.data
});

export default connect(mapStateToProps)(Categories);

const styles = StyleSheet.create({
    container: {
        paddingVertical: 15,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'center',
        marginBottom: 13
    },
    title: {
        fontSize: 18,
        fontWeight: "500",
    },
    seeAll: {
        textDecorationLine: "underline",
        fontSize: 18,
    },
    floorButton: {
        padding: 10,
        borderRadius: 50,
        marginHorizontal: 5,
        borderWidth: 1,
        borderColor: "#37548E",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 80,
    },
    selectedFloorButton: {
        backgroundColor: "#60769D",
    },
    title2: {
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
        color: "#60769D"
    },
    selectedTitle: {
        color: 'white',
    },
});
