export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <p>© {year} DreamBox · Bài tập môn Công nghệ lập trình hiện đại</p>
        <p>Hotline: 1900 2026 · Email: hello@dreambox.vn</p>
      </div>
    </footer>
  );
}