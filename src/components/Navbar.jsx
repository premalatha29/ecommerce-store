import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="navbar">
      <div className="nav-container">

        <Link to="/" className="logo">
          <span className="logo-icon">
            <ShoppingBag size={23} />
          </span>
          NOVA<span>STORE</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <a href="/#products">Shop</a>
        </nav>

        <Link to="/cart" className="cart-button">
          <ShoppingCart size={21} />
          <span>Cart</span>
          <span className="cart-badge">{cartCount}</span>
        </Link>

      </div>
    </header>
  );
}

export default Navbar;
