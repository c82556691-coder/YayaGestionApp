import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

const SalesCalculatorScreen = () => {
  const products = useSelector((state: RootState) => state.products);
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [totalSales, setTotalSales] = useState<number>(0);

  const calculateSales = () => {
    const product = products.find(product => product.id === selectedProductId);
    if (product) {
      const sales = product.price * quantity;
      setTotalSales(sales);
    }
  };

  return (
    <View>
      <Text>Calculadora de Ventas</Text>
      <TextInput
        placeholder="ID del Producto"
        value={selectedProductId}
        onChangeText={setSelectedProductId}
      />
      <TextInput
        placeholder="Cantidad"
        keyboardType="numeric"
        value={String(quantity)}
        onChangeText={text => setQuantity(Number(text))}
      />
      <Button title="Calcular Ventas" onPress={calculateSales} />
      <Text>Total de Ventas: ${totalSales.toFixed(2)}</Text>
    </View>
  );
};

export default SalesCalculatorScreen;