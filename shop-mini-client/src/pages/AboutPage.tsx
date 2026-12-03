import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="container about-page">
      <section className="about-hero">
        <span className="hero-badge">✦ Về DreamBox</span>
        <h1>
          Nơi những món quà nhỏ mang theo <span>câu chuyện lớn</span>
        </h1>
        <p>
          DreamBox ra đời với mong muốn giúp việc chọn quà trở nên nhẹ nhàng,
          tinh tế và giàu cảm xúc hơn. Mỗi hộp quà, món đồ decor hay phụ kiện
          thư giãn đều được chọn lọc kỹ lưỡng để bạn dễ dàng gửi gắm sự quan tâm
          đến người thân, bạn bè và chính bản thân mình.
        </p>
      </section>

      <section className="about-grid">
        <div className="about-card">
          <h3>Tuyển chọn tinh tế</h3>
          <p>
            Tập trung vào các dòng sản phẩm hộp quà thiết kế, đồ decor tối giản,
            văn phòng phẩm pastel và hương thơm thư giãn dễ ứng dụng hằng ngày.
          </p>
        </div>

        <div className="about-card">
          <h3>Đóng gói chỉn chu</h3>
          <p>
            Hỗ trợ gói quà thẩm mỹ kèm thiệp chúc mừng viết tay để món quà sẵn
            sàng trao đi ngay khi đến tay người nhận.
          </p>
        </div>

        <div className="about-card">
          <h3>Trải nghiệm minh bạch</h3>
          <p>
            Cập nhật tồn kho rõ ràng, tự động ẩn sản phẩm tạm hết hàng và hỗ
            trợ đổi trả linh hoạt trong vòng 7 ngày.
          </p>
        </div>
      </section>

      <section className="about-cta">
        <div>
          <h2>Sẵn sàng chọn một món quà xinh?</h2>
          <p>
            Khám phá các danh mục đang có sẵn tại cửa hàng và lưu vào giỏ hàng
            của bạn ngay hôm nay.
          </p>
        </div>
        <Link to="/" className="btn">
          Khám phá sản phẩm
        </Link>
      </section>
    </div>
  );
}