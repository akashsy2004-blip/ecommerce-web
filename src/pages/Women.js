import React, { useState } from 'react';
import ProductList from '../components/ProductList';
import productsData from '../products';

export default function Women() {
  const womenProducts = productsData.filter(p => p.category === 'women');
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart`);
  };

  return (
    <div>
      <h2 className="text-center mt-3">Women's Products</h2>
      <ProductList products={womenProducts} addToCart={addToCart} />
    </div>
  );
}
