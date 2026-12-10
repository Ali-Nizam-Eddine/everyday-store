import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "../components/ProductCard.jsx";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setStatus("loading");
        setErrorMessage("");
        const [productsResponse, categoriesResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products", { signal: controller.signal }),
          fetch("https://fakestoreapi.com/products/categories", { signal: controller.signal }),
        ]);
        if (!productsResponse.ok || !categoriesResponse.ok) {
          throw new Error("The shop is taking a moment to load. Please try again.");
        }
        const [productData, categoryData] = await Promise.all([
          productsResponse.json(),
          categoriesResponse.json(),
        ]);
        setProducts(productData);
        setCategories(categoryData);
        setStatus("success");
      } catch (error) {
        if (error.name !== "AbortError") {
          setErrorMessage(error.message || "We couldn't load the collection. Please try again.");
          setStatus("error");
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [retryCount]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesSearch = product.title.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  function retryLoading() {
    setRetryCount((count) => count + 1);
  }

  return (
    <section className="catalog-page page-container">
      <div className="catalog-heading">
        <p className="eyebrow">A GOOD PLACE TO START</p>
        <h1>All the <em>good stuff.</em></h1>
        <p>Little things that make every day feel a little more like yours.</p>
      </div>

      <div className="catalog-toolbar">
        <div className="catalog-count">
          <span className="eyebrow">THE COLLECTION</span>
          {status === "success" && <span>{filteredProducts.length} finds</span>}
        </div>
        <form className="catalog-controls" aria-label="Search and filter products" onSubmit={(event) => event.preventDefault()}>
          <label className="search-field">
            <Search size={17} />
            <input
              type="search"
              placeholder="Find something..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search products"
            />
          </label>
          <label className="category-select">
            <SlidersHorizontal size={16} />
            <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
              <option value="all">All categories</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </form>
      </div>

      {status === "loading" && (
        <div className="loading-grid" aria-label="Loading products">
          {Array.from({ length: 8 }, (_, index) => <div className="skeleton-card" key={index}><div /><span /><span /></div>)}
        </div>
      )}
      {status === "error" && (
        <div className="state-message">
          <p className="eyebrow">A LITTLE PAUSE</p>
          <h2>We can’t find the shelf.</h2>
          <p>{errorMessage}</p>
          <button className="button button-dark" type="button" onClick={retryLoading}>Try again</button>
        </div>
      )}
      {status === "success" && filteredProducts.length > 0 && (
        <div className="product-grid">
          {filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      )}
      {status === "success" && filteredProducts.length === 0 && (
        <div className="state-message empty-results">
          <p className="eyebrow">NOT ON THIS SHELF</p>
          <h2>No matches just yet.</h2>
          <p>Try another search or choose a different category.</p>
          <button className="text-button" type="button" onClick={() => { setSearch(""); setCategory("all"); }}>Clear filters</button>
        </div>
      )}
    </section>
  );
}
