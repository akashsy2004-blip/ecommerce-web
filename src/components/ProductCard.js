import React from 'react';

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="card p-2 m-2" style={{ width: '16rem' }}>
      <img src={product.img} className="card-img-top" alt={product.name} />
      <div className="card-body">
        <h5>{product.name}</h5>
        <p>₹{product.price}</p>
        <button className="btn btn-primary" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
