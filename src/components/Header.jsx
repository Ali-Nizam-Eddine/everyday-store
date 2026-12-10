import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

export default function Header() {
  const itemCount = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  );

  return (
    <>
      <div className="announcement">
        <span>GOOD THINGS, THOUGHTFULLY FOUND</span>
        <span className="announcement-note">A little something for every day <ArrowUpRight size={13} /></span>
      </div>
      <header className="site-header">
        <NavLink className="wordmark" to="/" aria-label="Everyday Store home">
          everyday<span className="wordmark-period">.</span>
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop all</NavLink>
        </nav>
        <NavLink className="cart-link" to="/cart" aria-label={`Shopping bag, ${itemCount} items`}>
          <ShoppingBag size={19} strokeWidth={1.7} />
          <span>Bag</span>
          <span className="cart-count">{itemCount}</span>
        </NavLink>
      </header>
    </>
  );
}
