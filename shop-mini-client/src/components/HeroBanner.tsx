type Props = {
  onExploreClick?: () => void;
  onQuickFilterGift?: () => void;
};

export default function HeroBanner({ onExploreClick, onQuickFilterGift }: Props) {
  return (
    <section className="hero-banner">
      <div className="container hero-inner">
        <div className="hero-content">
          <span className="hero-badge">✨ Bộ sưu tập mới 2026</span>
          <h1>
            Quà tặng tinh tế &amp; <span>Decor</span> cho mọi khoảnh khắc
          </h1>
          <p>
            Khám phá hộp quà xinh xắn, đèn ngủ ấm áp, phụ kiện decor và văn phòng phẩm
            được chọn lọc kỹ lưỡng để gửi trao yêu thương mỗi ngày.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn hero-btn-primary" onClick={onExploreClick}>
              Khám phá ngay
            </button>
            {onQuickFilterGift && (
              <button
                type="button"
                className="btn hero-btn-secondary"
                onClick={onQuickFilterGift}
              >
                Xem Hộp quà
              </button>
            )}
          </div>
        </div>

        <div className="hero-highlight">
          <div className="hero-stat-card">
            <strong>Giao hàng nhanh</strong>
            <span>Nội thành &amp; đóng gói quà miễn phí</span>
          </div>
          <div className="hero-stat-card">
            <strong>100% tuyển chọn</strong>
            <span>Chất liệu an toàn, thẩm mỹ cao</span>
          </div>
        </div>
      </div>
    </section>
  );
}