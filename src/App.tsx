import { useMemo, useState } from "react";
import { productItems } from "./data/items";
import { Item } from "./Item";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [visibleCount, setVisibleCount] = useState(6);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

 
  const safeProducts = Array.isArray(productItems) ? productItems : [];

  const categories = useMemo(() => {
    const cats = safeProducts
      .map((p) => p?.category)
      .filter(Boolean);

    return ["All", ...new Set(cats)];
  }, [safeProducts]);


  const processedProducts = useMemo(() => {
    return safeProducts
      .filter((product) => {
        if (!product) return false;

        const matchesSearch =
          search === "" || product.name.includes(search);

        const matchesCategory =
          category === "All" || product.category === category;

        const matchesStock = inStockOnly ? product.inStock : true;

        return matchesSearch && matchesCategory && matchesStock;
      })

      .sort((a, b) => {
        const priceA = a?.price ?? 0;
        const priceB = b?.price ?? 0;

        return sortOrder === "asc"
          ? priceA - priceB
          : priceB - priceA;
      });
  }, [safeProducts, search, category, inStockOnly, sortOrder]);

  const visibleProducts = processedProducts.slice(0, visibleCount);

  const handleLoadMore = () => {
    try {
      setLoading(true);

      setTimeout(() => {
        setVisibleCount((prev) => prev + 6);
        setLoading(false);
      }, 300);
    } catch (err) {
      setError("Something went wrong while loading products");
      setLoading(false);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearch(value ?? "");
    setVisibleCount(6);
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value ?? "All");
    setVisibleCount(6);
  };

  return (
    <div className="container">

      {error && (
        <div style={{ color: "red", marginBottom: "10px" }}>
          ⚠️ {error}
        </div>
      )}

      <div className="filters">

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => handleCategoryChange(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) =>
            setSortOrder(e.target.value as "asc" | "desc")
          }
        >
          <option value="asc">Price: Low → High</option>
          <option value="desc">Price: High → Low</option>
        </select>

        <label>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
          In stock only
        </label>
      </div>

      {loading && (
        <div style={{ marginBottom: "10px" }}>
          Loading products...
        </div>
      )}

      <div className="grid">
        {visibleProducts.map((item) => (
          <Item
            key={item.id}
            id={item.id}
            name={item.name}
            category={item.category}
            price={item.price}
            inStock={item.inStock}
          />
        ))}
      </div>

      
      {visibleCount < processedProducts.length && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            className="load-more"
            onClick={handleLoadMore}
            disabled={loading}
          >
            {loading ? "Loading..." : "Load more"}
          </button>
        </div>
      )}
    </div>
  );
}

export default App;