import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">

      <Link to={`/product/${product.id}`} className="product-image">
        <img src={product.image} alt={product.title} />
      </Link>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        <div className="rating">
          <Star size={15} fill="#f5a623" color="#f5a623" />
          <span>{product.rating?.rate || 0}</span>
          <span className="rating-count">
            ({product.rating?.count || 0} reviews)
          </span>
        </div>

        <div className="product-bottom">
          <span className="product-price">
            ${product.price.toFixed(2)}
          </span>

          <button
            className="add-button"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingCart size={18} />
            Add
          </button>
        </div>

      </div>
    </article>
  );
}

export default ProductCard;
