import { useState } from 'react';
import ProductList from '../components/ProductList';
import productsData from '../products';

export default function Electronics() {
  const electronicsProducts = productsData.filter(p => p.category === 'electronics');
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart`);
  };

  return (
    <div>
      <h2 className="text-center mt-3">Electronics Products</h2>
      <ProductList products={electronicsProducts} addToCart={addToCart} />
    </div>
  );
}
