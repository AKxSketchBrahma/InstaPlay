import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

export default function AppHeader() {
    return (
        <View style={styles.container}>
            <Image
                source={require('../../assets/Vector.png')}
                style={styles.logo}
                resizeMode="contain"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 70,
        backgroundColor: '#30496D',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    logo: {
        marginTop: 20,
        width: 120,
        height: 50,
    },
});