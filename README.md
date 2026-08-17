# Hệ thống Quản lý & Đánh giá KPI - Phòng Công nghệ Thông tin Cảng Sài Gòn

Ứng dụng Web Application chuyên nghiệp quản lý, theo dõi, đánh giá và báo cáo chỉ số hiệu quả công việc (KPI) dành cho **Phòng Công nghệ Thông tin - Cảng Sài Gòn** (Saigon Port IT Department).

---

## 🌟 Tính năng Nổi bật

### 1. Dashboard Tổng quan (Executive Overview Dashboard)
- **Thẻ chỉ số tổng hợp (Summary Metrics Cards):** Điểm quy đổi kỳ hiện tại, % tăng/giảm so với kỳ trước, số lượng chỉ tiêu Đạt/Vượt, số chỉ tiêu cảnh báo rủi ro.
- **Biểu đồ Radar Năng lực (Radar Chart):** Phân bổ năng lực 4 nhóm chuyên môn IT Cảng Sài Gòn.
- **Biểu đồ Cột So sánh (Target vs Actual Bar Chart):** Điểm quy đổi thực tế so với tổng trọng số giao.
- **Khu vực Cảnh báo Rủi ro Vận hành (Critical Alerts Banner):** Tự động phát hiện và cảnh báo các chỉ tiêu có tỷ lệ completion < 90% (đặc biệt là Uptime TOS, Camera bãi container và An ninh mạng).

### 2. Phân tích & So sánh Đa Kỳ (Period-over-Period Comparison)
- **Bộ chọn 2 kỳ song song:** So sánh trực tiếp bất kỳ 2 kỳ đánh giá (Tháng N vs Tháng N-1, Quý N vs Quý cùng kỳ).
- **Bảng Delta Chênh lệch Chi tiết:** Hiển thị số liệu Thực hiện, % Hoàn thành, Điểm quy đổi và Icon xu hướng tăng/giảm ($\uparrow, \downarrow, \rightarrow$).
- **Diễn biến Xu hướng (Trendline Chart):** Theo dõi tính ổn định điểm số qua các kỳ đánh giá liên tiếp.

### 3. Quản lý Danh mục & Cập nhật Dữ liệu KPI
- **Bộ lọc đa chiều:** Lọc theo nhóm nghiệp vụ (Infra, Software, Security, Helpdesk), theo xếp loại (Xuất sắc, Đạt, Cảnh báo, Rủi ro) hoặc tìm kiếm từ khóa.
- **Modal Nhập liệu Thông minh:** Hỗ trợ tính toán xem trước (real-time preview) tỷ lệ %, điểm quy đổi và xếp loại ngay khi gõ số liệu.
- **Xử lý Chỉ tiêu Thuận & Nghịch:** Tự động đảo chiều công thức với các chỉ tiêu sự cố (Count) hoặc thời gian xử lý MTTR (Giờ).
- **Xuất / Nhập Dữ liệu:** Xuất báo cáo CSV chuẩn Excel UTF-8 BOM và Nút Import dữ liệu mẫu.

### 4. Giả lập Phân quyền & Nhật ký Hệ thống (Role Access & Audit Log)
- **5 Vai trò Người dùng (User Roles):**
  1. 👑 **Trưởng phòng IT (Admin):** Phê duyệt, xem tất cả, thêm/xóa chỉ tiêu, khóa kỳ đánh giá.
  2. 🌐 **Trưởng nhóm Hạ tầng & Network:** Phụ trách Uptime mạng cảng, server, camera bãi.
  3. 💻 **Trưởng nhóm TOS & ERP:** Phụ trách hệ thống khai thác tàu/bãi TOS, hóa đơn điện tử, API.
  4. 🛡️ **Chuyên viên An toàn Thông tin:** Phụ trách diễn tập backup 100%, sự cố ATTT & MTTR.
  5. 🎧 **Tổ trưởng IT Helpdesk:** Phụ trách SLA ticket hỗ trợ phòng ban và đào tạo CĐS.
- **Lịch sử Nhật ký (Audit Log Timeline):** Ghi nhận chính xác người thực hiện, thời gian, giá trị cũ và mới.

---

## 📊 Quy tắc Nghiệp vụ & Công thức Tính toán

### A. 4 Nhóm Chỉ tiêu IT Cảng Sài Gòn (Tổng Trọng số = 100%)
1. **Hạ tầng & Hệ thống Mạng (INFRA - 30%):**
   - `KPI-INF-01`: Uptime mạng cảng & server (Target >= 99.8%, W: 15%, Direct)
   - `KPI-INF-02`: Thời gian khắc phục sự cố camera bãi & đầu cuối (Target <= 2.0h, W: 10%, Inverse)
   - `KPI-INF-03`: Tỷ lệ bảo trì định kỳ server cảng (Target >= 98.0%, W: 5%, Direct)

2. **Phần mềm & Vận hành Cảng (SOFTWARE - 35%):**
   - `KPI-SOFT-01`: Độ ổn định TOS Terminal Operating System (Target >= 99.5%, W: 15%, Direct)
   - `KPI-SOFT-02`: Độ ổn định ERP, Hải quan 1 cửa & e-Invoice (Target >= 99.0%, W: 10%, Direct)
   - `KPI-SOFT-03`: Tiến độ nâng cấp API & Module eDO nội bộ (Target >= 90.0%, W: 10%, Direct)

3. **An toàn Thông tin & Sao lưu (SECURITY - 20%):**
   - `KPI-SEC-01`: Diễn tập sao lưu dữ liệu khôi phục (Backup drills) thành công (Target: 100%, W: 10%, Direct)
   - `KPI-SEC-02`: Số sự cố vi phạm an ninh thông tin (Target: 0, W: 5%, Inverse)
   - `KPI-SEC-03`: Thời gian phản ứng xử lý lỗ hổng MTTR (Target <= 4.0h, W: 5%, Inverse)

4. **Hỗ trợ Kỹ thuật & Đào tạo (HELPDESK - 15%):**
   - `KPI-HELP-01`: Điểm SLA ticket hỗ trợ các phòng ban cảng (Target >= 95.0 điểm, W: 10%, Direct)
   - `KPI-HELP-02`: Tỷ lệ cán bộ cảng hoàn thành tập huấn ATTT & CĐS (Target >= 85.0%, W: 5%, Direct)

### B. Công thức Đánh giá & Phân loại
- **Chiều Thuận (`DIRECT`):** $Rate = \frac{Actual}{Target} \times 100\%$
- **Chiều Nghịch (`INVERSE`):** $Rate = \frac{Target}{Actual} \times 100\%$ (Nếu $Actual = 0 \rightarrow Rate = 115\%$)
- **Điểm Quy đổi:** $Weighted Score = \frac{Rate \times Weight}{100}$
- **Xếp loại:**
  - 🌟 **Xuất sắc**: $Rate \ge 105\%$
  - ✅ **Đạt / Tốt**: $90\% \le Rate < 105\%$
  - ⚠️ **Cần cải thiện**: $70\% \le Rate < 90\%$
  - 🚨 **Rủi ro / Không đạt**: $Rate < 70\%$

---

## 🗄️ Cấu trúc Thư mục Dự án

```text
d:\QuocNHT\AI App\
├── index.html                     # Entry point giao diện Web Application
├── package.json                   # Cấu hình dependency Node/Vite/Prisma
├── prisma/
│   └── schema.prisma              # Database Schema chuẩn Prisma ORM (SQLite/PostgreSQL)
├── sql/
│   └── schema.sql                 # SQL Migration & Table DDL script
├── css/
│   └── style.css                  # Custom styling & Tailwind CSS variables
├── src/
│   ├── types/
│   │   └── kpi.ts                 # TypeScript type definitions & interfaces
│   ├── data/
│   │   └── mockData.js            # Mock dataset thực tế 4 kỳ của Cảng Sài Gòn
│   ├── utils/
│   │   └── kpiCalculator.js       # Engine tính toán KPI, điểm quy đổi & xếp loại
│   ├── components/
│   │   ├── Header.js              # Navbar, Kỳ đánh giá & Giả lập Role Switcher
│   │   ├── Dashboard.js           # Overview Metrics, Risk Alerts, Radar & Bar Chart
│   │   ├── PeriodComparison.js    # Side-by-Side Period Comparison & Trendlines
│   │   ├── KPITable.js            # Bảng danh mục KPI, Filters & Tìm kiếm
│   │   ├── KPIFormModal.js        # Form cập nhật số liệu KPI với Live Preview
│   │   ├── AuditLogModal.js       # Modal xem nhật ký thay đổi hệ thống
│   │   └── RoleManagement.js      # Phân quyền Role Access Matrix & Timeline
│   └── app.js                     # State Controller chính điều phối Web App
└── README.md                      # Tài liệu hướng dẫn sử dụng & kiến trúc
```

---

## 🚀 Hướng dẫn Chạy Ứng dụng

### Cách 1: Mở trực tiếp trên Trình duyệt Web (Nhanh nhất)
1. Mở file `index.html` trực tiếp bằng trình duyệt Chrome, Edge, Safari hoặc Firefox.
2. Ứng dụng tự động tải giao diện Tailwind CSS, Chart.js và toàn bộ Dữ liệu Mẫu của Cảng Sài Gòn.

### Cách 2: Chạy qua môi trường Node.js / Vite (Development)
```bash
# 1. Cài đặt các gói phụ thuộc
npm install

# 2. Sinh Prisma Client (Nếu cần)
npx prisma generate

# 3. Khởi chạy dev server
npm run dev
```

---

## 🔒 Bản quyền & Doanh nghiệp
**Công ty Cổ phần Cảng Sài Gòn - Phòng Công nghệ Thông tin**  
Hệ thống tuân thủ các quy định về An toàn Thông tin ISO 27001 và Cam kết Chất lượng Dịch vụ Vận hành Cảng (SLA TOS).
