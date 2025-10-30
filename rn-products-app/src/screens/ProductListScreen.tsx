import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';

const ProductListScreen = () => {
    const products = useSelector((state) => state.products.items);

    const renderItem = ({ item }) => (
        <ProductCard product={item} />
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={products}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    list: {
        paddingBottom: 16,
    },
});

export default ProductListScreen;