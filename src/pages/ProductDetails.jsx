import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingCart, Star, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Product not found.");
        }

        const data = await response.json();

        if (!data || !data.id) {
          throw new Error("Product not found.");
        }

        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => controller.abort();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!product) return <ErrorMessage message="Product not found." />;

  return (
    <section className="details-section">

      <Link to="/" className="back-link">
        <ArrowLeft size={18} /> Back to Shop
      </Link>

      <div className="details-container">

        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">

          <span className="section-tag">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <div className="rating">
            <Star size={18} fill="#f5a623" color="#f5a623" />
            <span>{product.rating.rate}</span>
            <span className="rating-count">
              ({product.rating.count} reviews)
            </span>
          </div>

          <h2 className="details-price">
            ${product.price.toFixed(2)}
          </h2>

          <div className="details-divider"></div>

          <h3>Product Description</h3>
          <p className="details-description">
            {product.description}
          </p>

          <button
            className="details-cart-button"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart size={20} />
            Add to Shopping Cart
          </button>

          <p className="details-note">
            ✓ Product information provided by Fake Store API
          </p>

        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
