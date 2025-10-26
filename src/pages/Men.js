import React from 'react';
import ProductList from '../components/ProductList';
import productsData from '../products';

export default function Men({ addToCart }) {
  const menProducts = productsData.filter(p => p.category === 'men');

  return (
    <div>
      <h2 className="text-center mt-3">Men's Products</h2>
      <ProductList products={menProducts} addToCart={addToCart} />
    </div>
  );
}
