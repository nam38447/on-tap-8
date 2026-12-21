// Danh sách môn học đang hoạt động trên web.
// Khi thêm môn mới:
// 1. Tạo file subjects/<slug>.js gọi window.registerSubject({ ... })
// 2. Thêm <script src="subjects/<slug>.js"></script> vào index.html
// 3. Nếu môn đó đang nằm trong PLANNED_SUBJECTS bên dưới thì bỏ khỏi danh sách chờ.

window.SUBJECTS = [];
window.registerSubject = function (subject) {
  window.SUBJECTS.push(subject);
};

window.PLANNED_SUBJECTS = [
  { id: "toan-8", name: "Toán 8", icon: "📐", accent: "#2563eb", desc: "Đại số & Hình học" },
  { id: "ngu-van-8", name: "Ngữ văn 8", icon: "📖", accent: "#be123c", desc: "Đọc hiểu, Thực hành TV & Làm văn" },
  { id: "tieng-anh-8", name: "Tiếng Anh 8", icon: "🔤", accent: "#7c3aed", desc: "Từ vựng, Ngữ pháp & Reading" },
  { id: "khtn-8", name: "KHTN 8", icon: "🔬", accent: "#0d9488", desc: "Lí · Hóa · Sinh" },
  { id: "gdcd-8", name: "GDCD 8", icon: "⚖️", accent: "#ca8a04", desc: "Lí thuyết & Tình huống" },
  { id: "tin-hoc-8", name: "Tin học 8", icon: "💻", accent: "#0284c7", desc: "Kiến thức & Bài tập" },
  { id: "cong-nghe-8", name: "Công nghệ 8", icon: "⚙️", accent: "#475569", desc: "Đề cương ôn tập" }
];
