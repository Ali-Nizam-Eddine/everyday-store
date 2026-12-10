import { ArrowUpRight, Plus } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice.js";
import { useToast } from "../context/ToastContext.jsx";

export default function ProductCard({ product, index = 0 }) {
  const dispatch = useDispatch();
  const showToast = useToast();

  function handleAdd() {
    dispatch(addToCart(product));
    showToast(`${product.title} added to your bag`);
  }

  return (
    <article className="product-card" style={{ "--card-index": index }}>
      <div className="product-image-wrap">
        <img className="product-image" src={product.image} alt={product.title} loading="lazy" />
        <span className="product-category">{product.category}</span>
        <button className="quick-add" type="button" onClick={handleAdd} aria-label={`Add ${product.title} to bag`}>
          <Plus size={19} />
        </button>
      </div>
      <div className="product-info">
        <div>
          <h3>{product.title}</h3>
          <p className="product-rating">★ <span>{product.rating?.rate ?? "New"}</span></p>
        </div>
        <span className="product-price">${product.price.toFixed(2)}</span>
      </div>
      <button className="product-add-link" type="button" onClick={handleAdd}>
        Add to bag <ArrowUpRight size={15} />
      </button>
    </article>
  );
}
