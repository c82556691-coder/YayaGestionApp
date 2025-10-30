import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

const ProductDetailScreen = ({ route, navigation }) => {
    const { productId } = route.params;
    const product = useSelector((state: RootState) => state.products.find(p => p.id === productId));

    const handleSellProduct = () => {
        // Logic to handle selling the product
        // This could involve updating the product quantity in the store
    };

    if (!product) {
        return (
            <View style={styles.container}>
                <Text>Producto no encontrado</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{product.name}</Text>
            <Text>Precio: ${product.price}</Text>
            <Text>Cantidad disponible: {product.quantity}</Text>
            <Button title="Vender" onPress={handleSellProduct} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});

export default ProductDetailScreen;