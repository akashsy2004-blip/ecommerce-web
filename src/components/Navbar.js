import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">E-Commerce</Link>
        <div className="navbar-nav">
          <Link className="nav-link" to="/men">Men</Link>
          <Link className="nav-link" to="/women">Women</Link>
          <Link className="nav-link" to="/jewelry">Jewelry</Link>
          <Link className="nav-link" to="/electronics">Electronics</Link>
          <Link className="nav-link" to="/cart">Cart 🛒</Link>
        </div>
      </div>
    </nav>
  );
}
