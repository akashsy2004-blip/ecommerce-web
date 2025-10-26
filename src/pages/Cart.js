import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className="container mt-5">
      <h2>🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <div className="row">
          {cart.map((item, index) => (
            <div key={index} className="col-md-4 mb-3">
              <div className="card p-3 text-center">
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ height: '150px', objectFit: 'contain' }}
                />
                <h5 className="mt-2">{item.name}</h5>
                <p>₹{item.price}</p>
                <button
                  className="btn btn-danger"
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
