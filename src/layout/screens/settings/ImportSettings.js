import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const ImportSettings = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Import Settings</Text>
            {/* Add your import settings UI here */}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});

