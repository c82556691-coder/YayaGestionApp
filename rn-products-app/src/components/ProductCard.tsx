import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

interface ProductCardProps {
  name: string;
  price: number;
  onAddToSale: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, price, onAddToSale }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.productName}>{name}</Text>
      <Text style={styles.productPrice}>${price.toFixed(2)}</Text>
      <Button title="Agregar a la venta" onPress={onAddToSale} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    margin: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  productPrice: {
    fontSize: 16,
    color: '#555',
  },
});

export default ProductCard;