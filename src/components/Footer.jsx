import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link className="footer-wordmark" to="/">everyday.</Link>
      <p>Find a little joy in the everyday.</p>
      <Link to="/products" className="footer-link">Explore the collection <ArrowUpRight size={15} /></Link>
      <span className="footer-copyright">© {new Date().getFullYear()} Everyday Store</span>
    </footer>
  );
}
