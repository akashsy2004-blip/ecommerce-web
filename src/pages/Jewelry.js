import React, { useState } from 'react';
import ProductList from '../components/ProductList';
import productsData from '../products';

export default function Jewelry() {
  const jewelryProducts = productsData.filter(p => p.category === 'jewelry');
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart`);
  };

  return (
    <div>
      <h2 className="text-center mt-3">Jewelry Products</h2>
      <ProductList products={jewelryProducts} addToCart={addToCart} />
    </div>
  );
}
