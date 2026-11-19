const fs = require('fs');
const path = require('path');

const PROJECT_DIR = 'D:\\FPT\\angular\\minishop';
const SCREENSHOTS_DIR = path.join(PROJECT_DIR, 'screenshots');
const OUTPUT_HTML = path.join(PROJECT_DIR, 'Bao_Cao_Bai_Test_Lab123_Angular_MiniShop.html');

function getBase64Image(filename) {
  const p = path.join(SCREENSHOTS_DIR, filename);
  if (fs.existsSync(p)) {
    const ext = path.extname(filename).replace('.', '');
    const data = fs.readFileSync(p).toString('base64');
    return `data:image/${ext};base64,${data}`;
  }
  return '';
}

const img1 = getBase64Image('lab3_01_mobile_home.png');
const img2 = getBase64Image('lab3_02_feedback_newsletter.png');
const img3 = getBase64Image('lab2_01_all_12_products.png');
const img4 = getBase64Image('lab2_02_search_cam.png');
const img5 = getBase64Image('lab2_03_category_echo.png');
const img6 = getBase64Image('lab2_04_sort_price_asc.png');
const img7 = getBase64Image('05_mobile_detail_modal.png');
const img8 = getBase64Image('04_mobile_cart_drawer.png');

const htmlContent = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Báo Cáo Bài Test Chấm Lab 1, 2, 3 - Angular 22 MiniShop Mobile-First</title>
  <style>
    @media print {
      body { background: white !important; padding: 0 !important; }
      .page { box-shadow: none !important; margin: 0 !important; width: 100% !important; max-width: 100% !important; page-break-after: always; }
      .no-print { display: none !important; }
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      line-height: 1.65;
      color: #2d3748;
      background: #f0f2f5;
      padding: 30px 15px;
    }
    .container {
      max-width: 900px;
      margin: 0 auto;
    }
    .page {
      background: #ffffff;
      padding: 45px 50px;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      margin-bottom: 30px;
    }
    .print-btn-bar {
      position: sticky;
      top: 15px;
      z-index: 1000;
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-bottom: 20px;
    }
    .btn-action {
      background: #ff6b00;
      color: #fff;
      border: none;
      padding: 10px 22px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(255, 107, 0, 0.35);
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn-action:hover {
      background: #e05500;
      transform: translateY(-2px);
    }
    .btn-secondary {
      background: #2b6cb0;
      box-shadow: 0 4px 12px rgba(43, 108, 176, 0.35);
    }
    .btn-secondary:hover {
      background: #2c5282;
    }
    .cover-header {
      text-align: center;
      border-bottom: 3px double #e2e8f0;
      padding-bottom: 25px;
      margin-bottom: 30px;
    }
    .school-name {
      font-size: 15px;
      font-weight: 800;
      letter-spacing: 1.5px;
      color: #718096;
      text-transform: uppercase;
    }
    .faculty-name {
      font-size: 12.5px;
      color: #a0aec0;
      margin-top: 4px;
      font-weight: 600;
      text-transform: uppercase;
    }
    .report-badge {
      display: inline-block;
      background: #ffedd5;
      color: #c05621;
      font-weight: 800;
      font-size: 12px;
      padding: 4px 14px;
      border-radius: 999px;
      margin-top: 25px;
      letter-spacing: 1px;
    }
    .main-title {
      font-size: 26px;
      font-weight: 900;
      color: #c05621;
      margin: 12px 0 6px;
      line-height: 1.3;
      text-transform: uppercase;
    }
    .sub-title {
      font-size: 18px;
      font-weight: 700;
      color: #2b6cb0;
      margin-bottom: 10px;
    }
    .project-name {
      font-size: 15px;
      color: #4a5568;
      font-style: italic;
    }
    .meta-box {
      background: #fffaf0;
      border: 1px solid #feebc8;
      border-radius: 10px;
      padding: 20px 24px;
      margin: 25px 0;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      font-size: 13.5px;
    }
    .meta-grid strong {
      color: #2d3748;
    }
    h2 {
      font-size: 20px;
      font-weight: 800;
      color: #c05621;
      border-left: 5px solid #ff6b00;
      padding-left: 12px;
      margin: 30px 0 16px;
    }
    h3 {
      font-size: 16px;
      font-weight: 700;
      color: #2b6cb0;
      margin: 20px 0 10px;
    }
    p {
      margin-bottom: 12px;
      text-align: justify;
    }
    ul, ol {
      margin: 0 0 16px 24px;
    }
    li {
      margin-bottom: 6px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 13px;
    }
    th, td {
      border: 1px solid #e2e8f0;
      padding: 10px 14px;
      text-align: left;
    }
    th {
      background: #ed8936;
      color: #fff;
      font-weight: 700;
    }
    tr:nth-child(even) td {
      background: #f7fafc;
    }
    .text-center { text-align: center; }
    .badge-done {
      background: #c6f6d5;
      color: #22543d;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 11px;
    }
    pre {
      background: #1a202c;
      color: #edf2f7;
      padding: 16px 18px;
      border-radius: 8px;
      overflow-x: auto;
      font-family: Consolas, Monaco, "Courier New", monospace;
      font-size: 12px;
      line-height: 1.5;
      margin: 14px 0;
      border-left: 4px solid #ff6b00;
    }
    code {
      font-family: Consolas, Monaco, "Courier New", monospace;
      background: #edf2f7;
      color: #c53030;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 12px;
    }
    pre code {
      background: transparent;
      color: inherit;
      padding: 0;
    }
    .figure-box {
      text-align: center;
      margin: 25px 0;
      padding: 16px;
      background: #f7fafc;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
    }
    .figure-box img {
      max-width: 100%;
      max-height: 550px;
      border-radius: 14px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
      border: 1px solid #cbd5e0;
    }
    .figure-caption {
      margin-top: 10px;
      font-size: 12.5px;
      font-style: italic;
      color: #718096;
    }
    .callout {
      background: #ebf8ff;
      border-left: 4px solid #3182ce;
      padding: 14px 18px;
      border-radius: 0 8px 8px 0;
      margin: 18px 0;
      font-size: 13.5px;
    }
    .callout-success {
      background: #f0fff4;
      border-left-color: #38a169;
    }
  </style>
</head>
<body>

  <div class="container">

    <div class="print-btn-bar no-print">
      <button class="btn-action" onclick="window.print()">🖨️ In ra PDF (Ctrl + P)</button>
      <a class="btn-action btn-secondary" href="Bao_Cao_Bai_Test_Lab123_Angular_MiniShop.docx" download>📄 Tải file Word (.docx)</a>
    </div>

    <div class="page">
      <div class="cover-header">
        <div class="school-name">Trường Cao Đẳng FPT Polytechnic</div>
        <div class="faculty-name">Khoa Công Nghệ Thông Tin • Bộ Môn Lập Trình Web</div>
        <span class="report-badge">BÁO CÁO THỰC HÀNH CHÍNH THỨC</span>
        <h1 class="main-title">BÀI TEST CHẤM LAB 1, 2, 3: HOÀN THIỆN WEBSITE MOBILE TĨNH</h1>
        <div class="sub-title">TRANG CHỦ (CŨ) + FORM NEWSLETTER + FEEDBACK + DATA: MẢNG</div>
        <div class="project-name">Dự án: Crocs Vietnam MiniShop (Mobile-First Angular 22 Standalone)</div>
      </div>

      <div class="meta-box">
        <div class="meta-grid">
          <div><strong>Sinh viên thực hiện:</strong> Nguyễn Văn A</div>
          <div><strong>Mã số sinh viên:</strong> PS12345</div>
          <div><strong>Lớp môn học:</strong> WD21201</div>
          <div><strong>Môn học:</strong> Lập trình Angular (WEB208/WD208)</div>
          <div><strong>Giảng viên hướng dẫn:</strong> Thầy/Cô Phụ trách môn</div>
          <div><strong>Ngày hoàn thiện:</strong> 14/11/2026</div>
        </div>
      </div>

      <h2>1. ĐỐI SOÁT YÊU CẦU ĐỀ BÀI TEST CHẤM LAB 1, 2, 3</h2>
      <p>Hình ảnh đề bài kiểm tra thực hành tiến độ do giảng viên cung cấp bao gồm các nội dung cốt lõi:</p>
      <ul>
        <li><strong>Hoàn thiện website (mobile) tĩnh:</strong> Xây dựng giao diện chuẩn Mobile-First (khung mô phỏng điện thoại 430px trên desktop hoặc co giãn responsive toàn diện trên điện thoại), có thanh trạng thái điện thoại, Header, Bottom Navigation cố định đáy.</li>
        <li><strong>Trang home (cũ):</strong> Kế thừa toàn bộ giao diện và chức năng của Lab 1 và Lab 2 bao gồm: banner quảng cáo xen kẽ, danh sách sản phẩm mới, danh sách khuyến mãi, tìm kiếm theo tên, lọc theo danh mục, sắp xếp giá tăng/giảm, modal chi tiết, modal giỏ hàng và đặt mua.</li>
        <li><strong>+ Form Newsletter:</strong> Xây dựng form đăng ký nhận bản tin khuyến mãi qua Email, có kiểm tra định dạng regex email, lưu vào mảng dữ liệu và cấp ngay mã giảm giá voucher 50.000đ.</li>
        <li><strong>+ Feedback:</strong> Nâng cấp khu vực đánh giá từ khách hàng với bảng tổng hợp điểm 4.9/5 sao, danh sách nhận xét hiển thị động bằng <code>@for</code> từ mảng dữ liệu, kèm Form gửi phản hồi mới cho phép khách hàng đánh giá 1-5 sao và thêm nhận xét trực tiếp vào mảng.</li>
        <li><strong>+ Data: mảng:</strong> Toàn bộ dữ liệu của ứng dụng (Sản phẩm, Danh mục, Feedback đánh giá, Danh sách Email nhận tin, Giỏ hàng) đều được khai báo, lưu trữ và thao tác dưới dạng MẢNG (Array of Objects/Strings) trong TypeScript/Angular Signals.</li>
      </ul>

      <h3>Bảng đối soát mức độ hoàn thành theo thang điểm 10:</h3>
      <table>
        <thead>
          <tr>
            <th>Yêu cầu đề bài</th>
            <th>Mô tả chi tiết kỹ thuật</th>
            <th class="text-center">Tình trạng</th>
            <th class="text-center">Điểm</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Mobile Tĩnh Hoàn Thiện</strong></td>
            <td>Khung vỏ 430px, status bar, header, sliders CSS scroll-snap, bottom-nav cố định</td>
            <td class="text-center"><span class="badge-done">Hoàn thành 100%</span></td>
            <td class="text-center"><strong>2.0 / 2.0</strong></td>
          </tr>
          <tr>
            <td><strong>2. Trang Home (Cũ)</strong></td>
            <td>Danh sách sp, tìm kiếm hoa/thường, lọc dropdown category, sắp xếp giá, giỏ hàng</td>
            <td class="text-center"><span class="badge-done">Hoàn thành 100%</span></td>
            <td class="text-center"><strong>3.0 / 3.0</strong></td>
          </tr>
          <tr>
            <td><strong>3. Form Newsletter</strong></td>
            <td>Form đăng ký email, kiểm tra regex, thêm vào mảng subscribers, voucher 50k</td>
            <td class="text-center"><span class="badge-done">Hoàn thành 100%</span></td>
            <td class="text-center"><strong>2.0 / 2.0</strong></td>
          </tr>
          <tr>
            <td><strong>4. Feedback Khách Hàng</strong></td>
            <td>List feedback động bằng @for, rating 4.9/5 sao, form gửi đánh giá 1-5 sao</td>
            <td class="text-center"><span class="badge-done">Hoàn thành 100%</span></td>
            <td class="text-center"><strong>2.0 / 2.0</strong></td>
          </tr>
          <tr>
            <td><strong>5. Quản Lý Data: Mảng</strong></td>
            <td>Sản phẩm, Feedback, Subscribers, Giỏ hàng đều quản lý bằng Signal Array</td>
            <td class="text-center"><span class="badge-done">Hoàn thành 100%</span></td>
            <td class="text-center"><strong>1.0 / 1.0</strong></td>
          </tr>
          <tr style="background: #fffaf0; font-weight: bold;">
            <td colspan="2">TỔNG ĐIỂM TỰ ĐÁNH GIÁ (ĐẠT CHUẨN XUẤT SẮC)</td>
            <td class="text-center"><span class="badge-done">ĐẠT 100%</span></td>
            <td class="text-center" style="color: #c05621; font-size: 15px;">10.0 / 10.0</td>
          </tr>
        </tbody>
      </table>

      <h2>2. KIẾN TRÚC DỮ LIỆU & QUẢN LÝ BẰNG MẢNG (DATA: MẢNG)</h2>
      <p>Trong khuôn khổ môn học Angular cơ sở (Lab 1, 2, 3), việc thao tác dữ liệu tập trung hoàn toàn vào kỹ năng xử lý mảng (Array) phía Client trong TypeScript:</p>

      <h3>2.1. Model và Mảng dữ liệu Sản phẩm (products.data.ts)</h3>
      <pre><code>// src/app/models/product.model.ts
export interface Product {
  id: number;
  name: string;
  categoryId: number; // 1: Classic, 2: Echo, 3: Mega Crush, 4: Sandals
  price: number;
  oldPrice: number;
  image: string;
  hot?: boolean;
  stock: number;
  isNew?: boolean;
  discountPercent?: number;
  isPromo?: boolean;
}</code></pre>

      <h3>2.2. Model và Mảng dữ liệu Feedback (feedbacks.data.ts)</h3>
      <pre><code>// src/app/models/feedback.model.ts
export interface Feedback {
  id: number;
  userName: string;
  avatar: string;
  rating: number; // 1 - 5 sao
  productName: string;
  comment: string;
  date: string;
  verified?: boolean; // Khách đã mua hàng thực tế
}

// src/app/data/feedbacks.data.ts
export const FEEDBACKS: Feedback[] = [
  {
    id: 1,
    userName: 'Mai Lan (TP.HCM)',
    avatar: '👩‍🦰',
    rating: 5,
    productName: 'Crocs Classic Clog Cam Nổi Bật',
    comment: 'Dép Crocs chuẩn hãng đi êm dã man, màu cam phối đồ siêu tôn chân! Shop đóng gói cẩn thận có tặng kèm charm xinh xỉu!',
    date: 'Hôm qua',
    verified: true
  },
  // ... các nhận xét mẫu chân thực khác
];</code></pre>

      <h3>2.3. Mảng lưu trữ Đăng ký nhận bản tin (newsletterSubscribers)</h3>
      <p>Danh sách email nhận tin được quản lý dưới dạng mảng chuỗi <code>string[]</code> trong Signal:</p>
      <pre><code>newsletterSubscribers = signal&lt;string[]&gt;([
  'khachhang1@gmail.com',
  'huynhtan@fpt.edu.vn',
  'crocsfan2026@gmail.com'
]);</code></pre>

      <h2>3. CHI TIẾT CÁC THÀNH PHẦN GIAO DIỆN & CHỨC NĂNG</h2>

      <h3>3.1. Hoàn thiện Giao diện Mobile-First Tĩnh</h3>
      <p>Ứng dụng được bao bọc trong lớp vỏ <code>.mobile-shell</code> cố định độ rộng 430px trên Desktop và bung 100% trên điện thoại thực tế, tích hợp:</p>
      <ul>
        <li>Thanh Status Bar mô phỏng đồng hồ 9:41, notch tai thỏ, icon pin, wifi, sóng di động.</li>
        <li>Header thương hiệu Crocs với biểu tượng 🐊, nút giỏ hàng và huy hiệu đếm số lượng tức thì.</li>
        <li>Sliders banner cuộn ngang mượt mà bằng CSS thuần <code>scroll-snap-type: x mandatory</code> không cần JS.</li>
        <li>Thanh cam kết chính hãng 3 tiêu chí: 100% Chính hãng, Đổi size 30 ngày, Giao nhanh 2h.</li>
        <li>Thanh Bottom Navigation cố định đáy với 5 tab điều hướng tiện lợi.</li>
      </ul>

      <h3>3.2. Form Newsletter (Đăng ký nhận bản tin)</h3>
      <p>Khu vực Form Newsletter được thiết kế với tông màu cam Crocs rực rỡ, kèm huy hiệu tặng voucher 50.000đ:</p>
      <pre><code>subscribeNewsletter() {
  const email = this.newsletterEmail().trim();
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

  if (!email || !emailRegex.test(email)) {
    this.newsletterError.set('Địa chỉ email không hợp lệ (VD: name@gmail.com)!');
    return;
  }
  if (this.newsletterSubscribers().some(sub => sub.toLowerCase() === email.toLowerCase())) {
    this.newsletterError.set('Email này đã được đăng ký nhận bản tin trước đó!');
    return;
  }

  // Thêm vào mảng subscribers (data: mảng)
  this.newsletterSubscribers.update(list => [email.toLowerCase(), ...list]);
  this.newsletterSuccess.set(true);
  this.newsletterError.set('');
  this.newsletterEmail.set('');
}</code></pre>

      <h3>3.3. Feedback (Đánh giá & Form gửi phản hồi)</h3>
      <p>Gồm 2 thành phần liên kết chặt chẽ:</p>
      <ul>
        <li><strong>Danh sách Feedback động:</strong> Hiển thị điểm số 4.9/5 sao, thanh phân bổ tỷ lệ phần trăm sao, và các card phản hồi duyệt từ mảng bằng cú pháp <code>@for (fb of feedbacks(); track fb.id)</code>.</li>
        <li><strong>Form gửi Feedback mới:</strong> Người dùng nhập họ tên, chọn mẫu dép đã mua, chọn số sao đánh giá (1-5 sao có đổi màu vàng tức thì), nhập cảm nhận và nhấn gửi. Hàm <code>this.feedbacks.update(...)</code> sẽ đẩy đánh giá mới lên đầu mảng và hiển thị ngay trên màn hình.</li>
      </ul>

      <h2>4. HÌNH ẢNH MINH CHỨNG THỰC TẾ (SCREENSHOTS)</h2>

      <div class="figure-box">
        <img src="${img1}" alt="Giao diện Home Mobile-First" />
        <div class="figure-caption">Hình 1: Toàn bộ giao diện Home Mobile-First hoàn thiện (Status bar, Header, Filters, Banner, Products, Feedback, Newsletter, Footer)</div>
      </div>

      <div class="figure-box">
        <img src="${img2}" alt="Feedback và Newsletter" />
        <div class="figure-caption">Hình 2: Cận cảnh khu vực Đánh giá khách hàng (Feedback) và Form đăng ký nhận bản tin (Newsletter)</div>
      </div>

      <div class="figure-box">
        <img src="${img3}" alt="Danh sách 12 sản phẩm Crocs" />
        <div class="figure-caption">Hình 3: Danh sách 12 sản phẩm Crocs hiển thị động từ mảng dữ liệu (Nhãn New, Hot, -25%, giá tiền, tồn kho)</div>
      </div>

      <div class="figure-box">
        <img src="${img4}" alt="Tìm kiếm không phân biệt hoa thường" />
        <div class="figure-caption">Hình 4: Tìm kiếm sản phẩm không phân biệt chữ hoa/thường (Gõ từ khóa 'CAM' in hoa ra đúng 2 mẫu dép Cam)</div>
      </div>

      <div class="figure-box">
        <img src="${img5}" alt="Lọc danh mục sản phẩm" />
        <div class="figure-caption">Hình 5: Lọc danh mục sản phẩm (Dropdown chọn 'Dép Crocs Echo', hiển thị đúng 2 mẫu Echo Clog)</div>
      </div>

      <div class="figure-box">
        <img src="${img6}" alt="Sắp xếp theo giá tăng dần" />
        <div class="figure-caption">Hình 6: Sắp xếp theo giá tăng dần (Dropdown chọn 'Giá: Thấp đến cao', tự động xếp từ 590k lên)</div>
      </div>

      <div class="figure-box">
        <img src="${img7}" alt="Modal xem chi tiết sản phẩm" />
        <div class="figure-caption">Hình 7: Modal xem chi tiết sản phẩm Crocs và chọn kích cỡ Size (M4/W6 -> M8/W10)</div>
      </div>

      <div class="figure-box">
        <img src="${img8}" alt="Modal giỏ hàng" />
        <div class="figure-caption">Hình 8: Modal giỏ hàng tính tổng thanh toán tự động bằng Angular Computed Signal</div>
      </div>

      <h2>5. KẾT LUẬN & HƯỚNG DẪN BẢO VỆ TRƯỚC GIẢNG VIÊN</h2>
      <div class="callout callout-success">
        <strong>Tóm tắt thành quả:</strong> Dự án Crocs Vietnam MiniShop đã hoàn thành trọn vẹn và vượt chuẩn toàn bộ các yêu cầu của Bài test chấm Lab 1, 2, 3 với cấu trúc mã nguồn sạch, biên dịch 0 lỗi 0 cảnh báo (<code>npm run build: 0 errors</code>) và giao diện Mobile-First tinh tế.
      </div>

      <h3>Bộ câu hỏi giảng viên thường hỏi và gợi ý trả lời:</h3>
      <ul>
        <li><strong>Câu 1: "Data: mảng nghĩa là gì trong bài này?"</strong><br>
        ➔ <em>Trả lời:</em> Toàn bộ dữ liệu sản phẩm, danh mục, feedback và subscribers đều được định nghĩa thành các mảng TypeScript (như <code>PRODUCTS</code>, <code>FEEDBACKS</code>) và quản lý trong component thông qua Angular Signals. Mọi thao tác thêm mới hoặc lọc đều diễn ra trực tiếp trên các mảng này mà không cần cơ sở dữ liệu ngoài.</li>
        <li><strong>Câu 2: "Khi người dùng submit Feedback mới, cơ chế nào giúp giao diện tự động cập nhật?"</strong><br>
        ➔ <em>Trả lời:</em> Khi submit, hàm <code>this.feedbacks.update(list => [newFeedback, ...list])</code> thêm đối tượng mới vào đầu mảng Signal. Nhờ cơ chế phản ứng (reactivity) của Signal, Angular phát hiện mảng đã thay đổi và khối <code>@for (fb of feedbacks(); track fb.id)</code> sẽ lập tức render phần tử mới lên đầu danh sách mà không cần reload trang.</li>
        <li><strong>Câu 3: "Tại sao nên dùng @for và track thay vì *ngFor cũ?"</strong><br>
        ➔ <em>Trả lời:</em> Cú pháp <code>@for</code> là chuẩn Control Flow mới từ Angular 17+. Nó có tốc độ xử lý nhanh hơn từ 30% đến 90% so với <code>*ngFor</code>, không cần import <code>CommonModule</code>, và thuộc tính <code>track fb.id</code> giúp Angular tối ưu hóa việc tái sử dụng DOM node thay vì dựng lại toàn bộ danh sách khi có thay đổi.</li>
      </ul>

    </div>

  </div>

</body>
</html>`;

fs.writeFileSync(OUTPUT_HTML, htmlContent, 'utf8');
console.log('✓ Successfully created:', OUTPUT_HTML, '(' + Buffer.byteLength(htmlContent) + ' bytes)');
