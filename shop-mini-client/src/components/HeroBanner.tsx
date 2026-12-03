import { Link } from "react-router";

type Props = {
  onExploreClick?: () => void;
};

export default function HeroBanner({ onExploreClick }: Props) {
  return (
    <section className="container hero-banner" aria-label="Giới thiệu DreamBox">
      <div className="hero-inner">
        <div className="hero-content">
          <span className="hero-badge">✦ DreamBox Gift &amp; Decor Studio</span>
          <h1>
            Gửi trao <span>yêu thương</span> qua từng món quà nhỏ
          </h1>
          <p>
            Khám phá bộ sưu tập hộp quà thiết kế, đồ decor xinh xắn, văn phòng
            phẩm và phụ kiện thư giãn được tuyển chọn kỹ lưỡng cho mọi dịp đặc
            biệt.
          </p>

          <div className="hero-actions">
            {onExploreClick ? (
              <button type="button" className="btn" onClick={onExploreClick}>
                Khám phá ngay
              </button>
            ) : (
              <Link to="/" className="btn">
                Khám phá ngay
              </Link>
            )}
            <Link to="/about" className="btn hero-btn-secondary">
              Về DreamBox
            </Link>
          </div>
        </div>

        <div className="hero-highlight">
          <div className="hero-stat-card">
            <strong>Hộp quà &amp; thiệp xinh</strong>
            <span>Đóng gói chỉn chu, sẵn sàng trao tay</span>
          </div>
          <div className="hero-stat-card">
            <strong>Đổi trả trong 7 ngày</strong>
            <span>Hỗ trợ tận tâm, giao hàng nhanh chóng</span>
          </div>
        </div>
      </div>
    </section>
  );
}