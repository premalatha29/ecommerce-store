import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <Link to="/" className="footer-logo">
            NOVA STORE
          </Link>
          <p>
            Discover quality products at prices you'll love.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/cart">Shopping Cart</Link>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Nova Store. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
