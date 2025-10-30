import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

const SalesSummary: React.FC = () => {
    const products = useSelector((state: RootState) => state.products.items);
    const totalSales = products.reduce((total, product) => total + (product.price * product.quantity), 0);
    const totalProductsSold = products.reduce((total, product) => total + product.quantity, 0);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Resumen de Ventas</Text>
            <Text style={styles.summary}>Total de Ingresos: ${totalSales.toFixed(2)}</Text>
            <Text style={styles.summary}>Cantidad de Productos Vendidos: {totalProductsSold}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    summary: {
        fontSize: 18,
        marginVertical: 5,
    },
});

export default SalesSummary;