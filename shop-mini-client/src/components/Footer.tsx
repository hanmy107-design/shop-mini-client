export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <a href="/" className="logo">
            Dream<span>Box</span>
          </a>
          <p>
            Tiệm quà tặng, hộp quà thiết kế và đồ decor xinh xắn cho mọi dịp đặc
            biệt. Đồng hành cùng bạn gửi trao yêu thương trọn vẹn.
          </p>
        </div>

        <div className="footer-col">
          <h3>Chăm sóc khách hàng</h3>
          <ul>
            <li>
              <span>Hotline:</span>{" "}
              <a href="tel:19002026">1900 2026</a> (8:00 – 21:00)
            </li>
            <li>
              <span>Email:</span>{" "}
              <a href="mailto:hello@dreambox.vn">hello@dreambox.vn</a>
            </li>
            <li>
              <span>Zalo / Fanpage:</span> @dreambox.vn
            </li>
            <li>
              <span>Địa chỉ:</span> Thuận Giao, TP. Hồ Chí Minh
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Hỗ trợ &amp; Chính sách</h3>
          <ul>
            <li>
              <a href="/shipping">Chính sách giao hàng &amp; gói quà</a>
            </li>
            <li>
              <a href="/return-policy">Đổi trả &amp; hoàn tiền trong 7 ngày</a>
            </li>
            <li>
              <a href="/warranty">Cam kết chất lượng sản phẩm</a>
            </li>
            <li>
              <a href="/privacy">Bảo mật thông tin khách hàng</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 DreamBox. Bài Tập Môn Công Nghệ Lập Trình Hiện Đại</span>
          <span>Trần Thị Mỹ Hân - D23C01A4545</span>
        </div>
      </div>
    </footer>
  );
}