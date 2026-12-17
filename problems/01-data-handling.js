import { products } from "../data/products.js";


// Problem 01: Product Availability Checker


const hasValidVariants = (variants) => {
  return Array.isArray(variants) && variants.length > 0;
};
const hasInStockVariant = (variants) => {
  return variants.some(
    (variant) => typeof variant.stock === "number" && variant.stock > 0,
  );
};
const getAvailableProducts = (products) => {
  return products.filter(({ status, variants }) => {
    return (
      status === "active" && hasValidVariants(variants) && hasInStockVariant(variants)
    );
  });
};

const availableProducts = getAvailableProducts(products);
// console.log(availableProducts);



// Problem 02: Product Stock Value Calculator

const calculateTotalStock = (variants) =>{
  return variants.reduce((acc, variant)=> acc + variant.stock ,0)
}

const calculateVariantStockValue = (variants) => {
  return variants.reduce((acc, variant)=> acc + variant.price * variant.stock,0)
}

const getProductsStockSummary = (products) => {
  return products
    .filter((product) => product.status === "active")
    .map(({ id:productId, name, category, brand, variants }) => {
      return {
        productId,
        name,
        brand: brand.name,
        category: category.name,
        totalStock: calculateTotalStock(variants),
        totalStockValue: calculateVariantStockValue(variants),
      };
    });
};
const stockSummary = getProductsStockSummary(products)
console.log(stockSummary)