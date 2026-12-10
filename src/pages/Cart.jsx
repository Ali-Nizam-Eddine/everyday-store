import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { removeFromCart, setQuantity } from "../store/cartSlice.js";
import { useToast } from "../context/ToastContext.jsx";

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const showToast = useToast();
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  function removeItem(item) {
    dispatch(removeFromCart(item.id));
    showToast(`${item.title} removed from your bag`);
  }

  return (
    <section className="cart-page page-container">
      <p className="eyebrow">YOUR LITTLE COLLECTION</p>
      <div className="cart-heading">
        <h1>Your <em>bag.</em></h1>
        <Link to="/products" className="back-link"><ArrowLeft size={15} /> Keep browsing</Link>
      </div>
      {items.length === 0 ? (
        <div className="empty-cart">
          <span className="empty-cart-icon"><ShoppingBag size={28} strokeWidth={1.4} /></span>
          <p className="eyebrow">NOTHING IN HERE (YET)</p>
          <h2>There’s room for something good.</h2>
          <p>Take a peek at the collection and find a little something for your everyday.</p>
          <Link className="button button-dark" to="/products">Explore the collection <ArrowRight size={17} /></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            <div className="cart-list-header"><span>ITEM</span><span>QUANTITY</span><span>SUBTOTAL</span></div>
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-product">
                  <div className="cart-product-image"><img src={item.image} alt={item.title} /></div>
                  <div><span className="cart-item-category">{item.category}</span><h2>{item.title}</h2><span className="cart-item-price">${item.price.toFixed(2)}</span></div>
                </div>
                <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                  <button type="button" aria-label="Decrease quantity" onClick={() => dispatch(setQuantity({ id: item.id, quantity: item.quantity - 1 }))}><Minus size={13} /></button>
                  <span>{item.quantity}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => dispatch(setQuantity({ id: item.id, quantity: item.quantity + 1 }))}><Plus size={13} /></button>
                </div>
                <div className="cart-line-total">
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                  <button className="remove-item" type="button" onClick={() => removeItem(item)} aria-label={`Remove ${item.title}`}><Trash2 size={16} /></button>
                </div>
              </article>
            ))}
          </div>
          <aside className="order-summary">
            <p className="eyebrow">THE LITTLE DETAILS</p>
            <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span className="shipping-note">On us</span></div>
            <p className="shipping-message">Shipping is on us for every order. Good things should travel freely.</p>
            <div className="summary-total"><span>Total</span><span>${subtotal.toFixed(2)}</span></div>
            <button className="button button-dark checkout-button" type="button" onClick={() => showToast("Checkout is coming soon — thanks for browsing!")}>
              Continue to checkout <ArrowRight size={17} />
            </button>
            <p className="checkout-note">A secure, happy checkout experience.</p>
          </aside>
        </div>
      )}
    </section>
  );
}
