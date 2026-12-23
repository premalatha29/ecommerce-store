import { Link } from "react-router-dom";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight
} from "lucide-react";

import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    grandTotal
  } = useCart();

  if (cart.length === 0) {
    return (
      <section className="empty-cart">
        <div className="empty-cart-icon">
          <ShoppingBag size={55} />
        </div>

        <h1>Your Cart is Empty</h1>
        <p>
          Looks like you haven't added anything to your cart yet.
        </p>

        <Link to="/" className="checkout-button">
          Continue Shopping <ArrowRight size={18} />
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-section">

      <div className="cart-heading">
        <span className="section-tag">YOUR SHOPPING BAG</span>
        <h1>Shopping Cart</h1>
        <p>You have {cart.length} different products in your cart.</p>
      </div>

      <div className="cart-layout">

        <div className="cart-items">

          {cart.map((item) => (
            <div className="cart-item" key={item.id}>

              <div className="cart-item-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p>${item.price.toFixed(2)}</p>

                <div className="quantity-control">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              <div className="cart-item-right">
                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove product"
                >
                  <Trash2 size={19} />
                </button>
              </div>

            </div>
          ))}

          <Link to="/" className="continue-link">
            ← Continue Shopping
          </Link>

        </div>

        <aside className="order-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="summary-row">
            <span>Tax</span>
            <span>Included</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total</span>
            <strong>${grandTotal.toFixed(2)}</strong>
          </div>

          <button
            className="checkout-button"
            onClick={() =>
              alert("This is a demo store. Online payment is not implemented.")
            }
          >
            Proceed to Checkout <ArrowRight size={18} />
          </button>

          <p className="secure-note">
            Secure shopping experience
          </p>
        </aside>

      </div>
    </section>
  );
}

export default Cart;
