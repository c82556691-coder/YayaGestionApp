export const calculateTotalSales = (products) => {
    return products.reduce((total, product) => {
        return total + (product.price * product.quantity);
    }, 0);
};

export const calculateTotalProductsSold = (products) => {
    return products.reduce((total, product) => {
        return total + product.quantity;
    }, 0);
};