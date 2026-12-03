import { useEffect, useRef, useState } from "react";
import HeroBanner from "../components/HeroBanner";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");

  const catalogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (loading) {
    return (
      <>
        <HeroBanner onExploreClick={scrollToCatalog} />
        <p className="container status">Đang tải sản phẩm...</p>
      </>
    );
  }

  if (error) {
    return (
      <>
        <HeroBanner onExploreClick={scrollToCatalog} />
        <p className="container status error">{error}</p>
      </>
    );
  }

  const visible = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  return (
    <>
      <HeroBanner onExploreClick={scrollToCatalog} />

      <div ref={catalogRef}>
        <SearchBar
          keyword={keyword}
          category={category}
          sort={sort}
          categories={getCategories(products)}
          onKeywordChange={setKeyword}
          onCategoryChange={setCategory}
          onSortChange={setSort}
        />
        <ProductList title="Sản phẩm" items={visible} />
      </div>
    </>
  );
}