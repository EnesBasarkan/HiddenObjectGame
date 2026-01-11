import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import { HiddenObjectInstance } from '../constants/GameTypes';

interface Props {
    objects: HiddenObjectInstance[];
    foundIds: string[];
    // layout prop unused for now, always horizontal strip
    layout?: 'horizontal';
}

export const HUD: React.FC<Props> = ({ objects, foundIds }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.listTitle}>BULUNACAK NESNELER:</Text>
            <FlatList
                horizontal
                data={objects}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => {
                    const isFound = foundIds.includes(item.id);
                    return (
                        <View style={[styles.itemBox, isFound && styles.itemFound]}>
                            <Image
                                source={item.icon}
                                style={[styles.icon, isFound && styles.iconFound]}
                                resizeMode="contain"
                            />
                            {isFound && (
                                <View style={styles.checkmark}>
                                    <Text style={styles.checkmarkText}>✓</Text>
                                </View>
                            )}
                        </View>
                    );
                }}
                showsHorizontalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
    },
    listTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#7f8c8d',
        marginBottom: 5,
        marginLeft: 15,
    },
    listContent: {
        paddingHorizontal: 10,
        alignItems: 'center',
    },
    itemBox: {
        width: 70,
        height: 70,
        backgroundColor: 'white',
        borderRadius: 10,
        marginHorizontal: 5,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#bdc3c7',
        // Shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    itemFound: {
        borderColor: '#2ecc71',
        backgroundColor: '#e8f8f5',
    },
    icon: {
        width: '70%',
        height: '70%',
        opacity: 1,
    },
    iconFound: {
        opacity: 0.3,
    },
    checkmark: {
        position: 'absolute',
        top: -5,
        right: -5,
        backgroundColor: '#2ecc71',
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkmarkText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    }
});
