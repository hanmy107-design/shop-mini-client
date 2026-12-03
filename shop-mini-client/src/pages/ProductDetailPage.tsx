import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProductById, getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const numericId = Number(id);
    setLoading(true);
    setQuantity(1);

    Promise.all([getProductById(numericId), getProducts()])
      .then(([current, all]) => {
        setProduct(current);
        if (current) {
          const similar = all
            .filter((p) => p.category === current.category && p.id !== current.id)
            .slice(0, 3);
          setRelatedProducts(similar);
        } else {
          setRelatedProducts([]);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="container status">Đang tải...</p>;
  }

  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const handleAddOnly = () => {
    add(product, quantity);
  };

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };
  

  return (
    <div className="container detail-page">
      <div className="detail-breadcrumb">
        <Link to="/" className="back-home-link">
          ← Trang chủ
        </Link>
        <span>/</span>
        <Link
          to={`/category/${encodeURIComponent(product.category)}`}
          className="detail-cat-link"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="detail-current">{product.name}</span>
      </div>

      <div className="detail">
        <div className="detail-media">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-info">
          <Link
            to={`/category/${encodeURIComponent(product.category)}`}
            className="product-category detail-badge"
          >
            {product.category}
          </Link>

          <h1 className="detail-title">{product.name}</h1>
          <p className="product-price detail-price">{formatPrice(product.price)}</p>

          <p className="detail-desc">{product.description}</p>

          <div className="detail-stock">
            {product.stock > 0 ? (
              <span className="stock-ok">✓ Còn hàng ({product.stock} sản phẩm)</span>
            ) : (
              <span className="badge-out">Hết hàng</span>
            )}
          </div>

          {product.stock > 0 && (
            <div className="detail-actions">
              <div className="detail-qty-group">
                <label htmlFor="detail-qty">Số lượng</label>
                <input
                  id="detail-qty"
                  type="number"
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setQuantity(Math.min(Math.max(1, val), product.stock));
                  }}
                />
              </div>

              <div className="detail-buttons">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleAddOnly}
                >
                  Thêm vào giỏ
                </button>
                <button type="button" className="btn" onClick={handleBuy}>
                  Mua ngay
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-section">
          <ProductList title="Sản phẩm tương tự" items={relatedProducts} />
        </div>
      )}
    </div>
  );
}