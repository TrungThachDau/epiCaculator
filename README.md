# 🩺 DuoEpiMed — Web App Y Học Dự Phòng Phong Cách Duolingo

Một ứng dụng web được thiết kế đặc biệt dành riêng cho sinh viên ngành **Y học Dự phòng (YHDP)** với giao diện tươi sáng, nút bấm 3D vui nhộn theo phong cách **Duolingo** kết hợp các công cụ thực chiến và bộ câu hỏi ôn thi chất lượng.

---

## ✨ Tính Năng Nổi Bật

### 1. 🧮 EpiCalc — Bộ Công Cụ Tính Dịch Tễ Học Nhanh
- **Tỷ lệ Hiện mắc & Mới mắc (Prevalence & Incidence)**: Hỗ trợ tính Hiện mắc điểm/kỳ, Mới mắc tích lũy ($CI$) và Tỷ suất mới mắc ($IR$ theo người-năm).
- **Bảng 2x2 Tương Tác**: Tự động tính Nguy cơ tương đối ($RR$), Tỷ số chênh ($OR$), Nguy cơ quy trách ($AR$), $AR\%$, Số cần điều trị/nguy hại ($NNT/NNH$), Kiểm định $\chi^2$ kèm **Khoảng tin cậy 95% ($95\% \text{ CI}$)** và **lời giải thích dịch tễ chi tiết**.
- **Trắc nghiệm chẩn đoán**: Tính Độ nhạy ($Se$), Độ đặc hiệu ($Sp$), Giá trị tiên đoán dương ($PPV$), Tiên đoán âm ($NPV$), Tỷ số khả dĩ ($LR+, LR-$) và Độ chính xác tổng quan.
- **Tính Cỡ Mẫu Nghiên Cứu**: Ước tính cỡ mẫu cho nghiên cứu mô tả cắt ngang 1 tỷ lệ (có hiệu chỉnh quần thể hữu hạn & bù mất dấu) và so sánh 2 tỷ lệ cho nghiên cứu bệnh - chứng / can thiệp.

### 2. 🎯 DuoQuiz — Đấu Trường Trắc Nghiệm Dịch Tễ & YHDP
- Ngân hàng câu hỏi trắc nghiệm chia theo chuyên đề: Dịch tễ học cơ bản, Thiết kế nghiên cứu (Cohort, Case-Control, RCT, Cắt ngang), Thống kê y tế, Sức khỏe cộng đồng.
- Giao diện làm bài phong cách Duolingo: thanh tiến trình xanh mượt mà, hệ thống Tim (❤️), tích lũy XP (⚡), chuỗi học (🔥), pop-up giải thích cặn kẽ từng đáp án kèm mẹo nhớ.

### 3. 🃏 Flashcards 3D Thuật Ngữ Song Ngữ
- Bộ thẻ lật 3D thuật ngữ Anh - Việt, có công thức tóm tắt, ví dụ thực tế và câu thần chú ghi nhớ (Mnemonic).
- Chế độ Spaced Repetition (Đã nhớ 🟢 / Cần ôn lại 🔴).

### 4. 🦠 Mô Phỏng Ổ Dịch SIR (Outbreak Simulator)
- Trực quan hóa đường cong dịch bệnh theo mô hình $SIR$ (Nhạy cảm - Nhiễm bệnh - Khỏi/Miễn dịch).
- Tùy chỉnh trực tiếp hệ số lây $R_0$, tỷ lệ tiêm chủng vắc-xin, thời gian hồi phục và kích hoạt biện pháp can thiệp phòng dịch để xem hiệu ứng "Làm phẳng đường cong dịch".

### 5. 🎁 Góc Quà Tặng Cá Nhân Hoá
- Tùy chỉnh tên của bạn bè (VD: *Bác sĩ tương lai Linh, Nam...*)
- Bảng vinh danh thành tựu, mở khóa huy hiệu YHDP và chứng nhận bác sĩ dự phòng.
- Hiệu ứng pháo hoa ăn mừng và âm thanh Web Audio tương tác sống động (chạy offline 100% không cần mạng).

---

## 🚀 Hướng Dẫn Chạy Project

Cài đặt dependencies và chạy môi trường dev:

```bash
# Cài đặt thư viện
bun install
# hoặc: npm install

# Khởi chạy server phát triển
bun dev
# hoặc: npm run dev
```

Mở trình duyệt tại [http://localhost:3000](http://localhost:3000) để trải nghiệm.

---

## 🛠️ Công Nghệ Sử Dụng
- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, Duolingo 3D Button & Card UI Design System
- **Icons & Effects:** Lucide React, Canvas-Confetti, Web Audio API Sound Synthesizer
