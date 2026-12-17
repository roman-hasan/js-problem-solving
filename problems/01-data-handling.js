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
console.log(availableProducts);
