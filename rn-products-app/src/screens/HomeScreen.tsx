import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SalesSummary from '../components/SalesSummary';
import ProductList from '../components/ProductList'; // Assuming you will create this component

const HomeScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Gestión de Productos</Text>
            <SalesSummary />
            <ProductList /> {/* This component will display the list of products */}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
});

export default HomeScreen;