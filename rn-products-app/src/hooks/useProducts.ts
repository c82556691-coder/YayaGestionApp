import { useEffect, useState } from 'react';
import { Product } from '../models/product';
import { fetchProducts, addProduct, updateProduct, deleteProduct } from '../services/api';

const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const fetchedProducts = await fetchProducts();
                setProducts(fetchedProducts);
            } catch (err) {
                setError('Error fetching products');
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []);

    const addNewProduct = async (product: Product) => {
        try {
            const newProduct = await addProduct(product);
            setProducts((prev) => [...prev, newProduct]);
        } catch (err) {
            setError('Error adding product');
        }
    };

    const updateExistingProduct = async (product: Product) => {
        try {
            const updated = await updateProduct(product);
            setProducts((prev) =>
                prev.map((p) => (p.id === updated.id ? updated : p))
            );
        } catch (err) {
            setError('Error updating product');
        }
    };

    const removeProduct = async (id: string) => {
        try {
            await deleteProduct(id);
            setProducts((prev) => prev.filter((p) => p.id !== id));
        } catch (err) {
            setError('Error deleting product');
        }
    };

    return {
        products,
        loading,
        error,
        addNewProduct,
        updateExistingProduct,
        removeProduct,
    };
};

export default useProducts;