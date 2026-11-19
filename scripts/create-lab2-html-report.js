const fs = require('fs');
const path = require('path');

const PROJECT_DIR = 'D:\\FPT\\angular\\wd21201\\minishop';
const SCREENSHOTS_DIR = path.join(PROJECT_DIR, 'screenshots');
const OUTPUT_HTML = path.join(PROJECT_DIR, 'Bao_Cao_Lab02_Angular_MiniShop.html');

function getBase64Image(filename) {
  const p = path.join(SCREENSHOTS_DIR, filename);
  if (fs.existsSync(p)) {
    const ext = path.extname(filename).replace('.', '');
    const data = fs.readFileSync(p).toString('base64');
    return `data:image/${ext};base64,${data}`;
  }
  return '';
}

const img1 = getBase64Image('lab2_01_all_12_products.png');
const img2 = getBase64Image('lab2_02_search_cam.png');
const img3 = getBase64Image('lab2_03_category_echo.png');
const img4 = getBase64Image('lab2_04_sort_price_asc.png');
const img5 = getBase64Image('lab2_05_empty_state.png');
const img6 = getBase64Image('lab2_06_out_of_stock.png');

const htmlContent = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Báo Cáo Lab 02 - Angular 22 MiniShop Mobile-First</title>
  <style>
    @media print {
      body { background: white; padding: 0; }
      .page { box-shadow: none; margin: 0; width: 100%; max-width: 100%; page-break-after: always; }
      .no-print { display: none; }
    }
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.6;
      color: #2d3748;
      background: #edf2f7;
      margin: 0;
      padding: 30px 10px;
    }
    .page {
      max-width: 860px;
      margin: 0 auto 30px;
      background: #ffffff;
      padding: 50px 60px;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }
    .cover-page {
      text-align: center;
      min-height: 800px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .inst-name { font-size: 16px; font-weight: bold; color: #4a5568; letter-spacing: 1px; }
    .school-name { font-size: 24px; font-weight: 800; color: #c05621; margin-top: 4px; }
    .dept-name { font-size: 14px; color: #718096; margin-bottom: 40px; }
    .divider { width: 100px; height: 3px; background: #c05621; margin: 20px auto 40px; border-radius: 2px; }
    .report-title-sub { font-size: 18px; font-weight: 700; color: #2b6cb0; text-transform: uppercase; }
    .report-title-main { font-size: 26px; font-weight: 900; color: #c05621; margin: 12px 0 20px; line-height: 1.3; }
    .report-project { font-size: 17px; font-style: italic; color: #4a5568; margin-bottom: 40px; }
    .info-table {
      width: 100%;
      border-collapse: collapse;
      margin: 30px 0;
      text-align: left;
    }
    .info-table td {
      padding: 10px 16px;
      border: 1px solid #e2e8f0;
      font-size: 15px;
    }
    .info-table tr td:first-child {
      font-weight: bold;
      background: #f7fafc;
      width: 35%;
      color: #2d3748;
    }
    h1 {
      font-size: 22px;
      color: #c05621;
      border-bottom: 2px solid #feebc8;
      padding-bottom: 8px;
      margin-top: 36px;
    }
    h2 {
      font-size: 18px;
      color: #1a365d;
      margin-top: 24px;
    }
    h3 {
      font-size: 16px;
      color: #2b6cb0;
      margin-top: 18px;
    }
    p, li {
      font-size: 14.5px;
      line-height: 1.7;
    }
    ul { padding-left: 24px; }
    li { margin-bottom: 6px; }
    .code-box {
      background: #f7fafc;
      border: 1px solid #e2e8f0;
      border-left: 4px solid #c05621;
      border-radius: 6px;
      padding: 14px 18px;
      font-family: Consolas, Monaco, "Courier New", monospace;
      font-size: 13px;
      overflow-x: auto;
      line-height: 1.5;
      color: #2d3748;
      margin: 14px 0 20px;
    }
    .code-header {
      font-weight: bold;
      color: #4a5568;
      font-size: 12px;
      margin-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .callout {
      background: #fffaf0;
      border-left: 4px solid #dd6b20;
      padding: 14px 18px;
      border-radius: 6px;
      margin: 18px 0;
    }
    .callout-title { font-weight: bold; color: #c05621; margin-bottom: 4px; font-size: 14.5px; }
    .callout-text { font-size: 14px; margin: 0; color: #744210; }
    .rubric-table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    .rubric-table th, .rubric-table td {
      padding: 10px 14px;
      border: 1px solid #e2e8f0;
    }
    .rubric-table th {
      background: #c05621;
      color: white;
      text-align: left;
    }
    .rubric-table tr:nth-child(even) { background: #f7fafc; }
    .badge-score {
      background: #38a169;
      color: white;
      padding: 3px 8px;
      border-radius: 4px;
      font-weight: bold;
      font-size: 12px;
    }
    .img-wrap {
      text-align: center;
      margin: 24px 0;
    }
    .img-wrap img {
      max-width: 330px;
      border-radius: 8px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.12);
      border: 1px solid #e2e8f0;
    }
    .img-caption {
      font-size: 13px;
      color: #718096;
      font-style: italic;
      margin-top: 8px;
    }
  </style>
</head>
<body>

  <!-- COVER PAGE -->
  <div class="page cover-page">
    <div class="inst-name">BỘ GIÁO DỤC VÀ ĐÀO TẠO</div>
    <div class="school-name">TRƯỜNG CAO ĐẲNG FPT POLYTECHNIC</div>
    <div class="dept-name">KHOA CÔNG NGHỆ THÔNG TIN • BỘ MÔN LẬP TRÌNH WEB</div>
    <div class="divider"></div>
    <div class="report-title-sub">BÁO CÁO THỰC HÀNH MÔN HỌC</div>
    <div class="report-title-main">LAB 02: DANH SÁCH ĐỘNG, TÌM KIẾM, LỌC VÀ SẮP XẾP BẰNG ANGULAR SIGNALS</div>
    <div class="report-project">Dự án: MiniShop Mobile-First (Website Cửa Hàng Dép Crocs Vietnam Store)</div>

    <table class="info-table">
      <tr><td>Môn học:</td><td>Lập Trình Web với Angular (Angular 22 Standalone)</td></tr>
      <tr><td>Mã lớp học:</td><td>WD21201</td></tr>
      <tr><td>Sinh viên thực hiện:</td><td>Nguyễn Văn A</td></tr>
      <tr><td>Mã số sinh viên (MSSV):</td><td>PS12345</td></tr>
      <tr><td>Chuyên ngành:</td><td>Lập trình Web & Thiết kế Web Frontend</td></tr>
      <tr><td>Giảng viên hướng dẫn:</td><td>Thầy / Cô Bộ Môn CNTT</td></tr>
      <tr><td>Thời gian hoàn thành:</td><td>Tháng 11 / 2026</td></tr>
      <tr><td>Thư mục dự án:</td><td>D:\\FPT\\angular\\wd21201\\minishop</td></tr>
    </table>
    <div style="font-size: 13px; color: #a0aec0; margin-top: 30px;">TP. Hồ Chí Minh - Năm 2026</div>
  </div>

  <!-- NỘI DUNG CHÍNH -->
  <div class="page">
    <h1>PHẦN I: MỤC TIÊU VÀ YÊU CẦU ĐỀ BÀI LAB 02</h1>
    
    <h2>1.1. Mục tiêu bài thực hành</h2>
    <p>Lab 02 tiếp nối bài Lab 01, chuyển đổi ứng dụng từ dữ liệu tĩnh sang ứng dụng phản ứng động (Reactive Single-Page Application) hoàn chỉnh với Angular 22:</p>
    <ul>
      <li><strong>Mô hình hóa dữ liệu (TypeScript Interface):</strong> Định nghĩa Product interface chuẩn hóa cấu trúc dữ liệu sản phẩm.</li>
      <li><strong>Cú pháp Control Flow hiện đại:</strong> Ứng dụng cú pháp thế hệ mới <code>@for (item of list; track item.id)</code> và khối <code>@empty</code> xử lý danh sách rỗng.</li>
      <li><strong>Định dạng số tiền (DecimalPipe):</strong> Định dạng giá tiền chuyên nghiệp (ví dụ: <code>890,000đ</code>) bằng Pipe tiêu chuẩn.</li>
      <li><strong>Phản ứng hạt nhân với Angular Signals:</strong> Sử dụng <code>signal()</code> và <code>computed()</code> để xử lý luồng dữ liệu tự động: Tìm kiếm thời gian thực (Real-time), lọc danh mục và sắp xếp đa tiêu chí mà không cần xử lý hàm DOM thủ công.</li>
    </ul>

    <h2>1.2. Yêu cầu sản phẩm (Theo Rubric Lab 02)</h2>
    <ul>
      <li><strong>Dữ liệu mẫu 12 sản phẩm / 4 danh mục:</strong> Có 12 sản phẩm Crocs phân bổ vào 4 danh mục (Classic Clog, Echo Clog, Mega Crush, Sandals & Baya).</li>
      <li><strong>Hiển thị có điều kiện:</strong> Có nhãn HOT, giá cũ gạch ngang khi có khuyến mãi, và hiển thị trạng thái tồn kho ("Còn X đôi" hoặc "Tạm hết hàng").</li>
      <li><strong>Khóa nút khi hết hàng:</strong> Khi sản phẩm có <code>stock === 0</code>, giao diện hiển thị trạng thái "Tạm hết hàng", nút chuyển thành "Hết hàng" và bị <code>disabled</code> không thể click.</li>
      <li><strong>Tìm kiếm không phân biệt hoa/thường:</strong> Gõ "CAM", "cam" hay "CaM" đều tìm ra chính xác các mẫu dép Crocs Cam.</li>
      <li><strong>Lọc theo danh mục:</strong> Dropdown danh mục lọc chính xác từng dòng dép.</li>
      <li><strong>Sắp xếp đa tiêu chí:</strong> Sắp xếp Giá tăng dần, Giá giảm dần, Mới nhất, Mặc định.</li>
      <li><strong>Thống kê kết quả & Xóa bộ lọc:</strong> Hiển thị "Tìm thấy X mẫu Crocs" và nút "✕ Xóa lọc" đưa về mặc định trong 1 click.</li>
      <li><strong>Trạng thái rỗng (@empty):</strong> Khi tìm từ khóa không khớp, hiển thị thông báo rỗng thân thiện.</li>
    </ul>

    <h1>PHẦN II: SOURCE CODE VÀ CÁC BƯỚC THỰC HIỆN CHI TIẾT</h1>

    <h2>2.1. Bước 1: Định nghĩa Interface & Bộ dữ liệu 12 sản phẩm</h2>
    <div class="code-box">
<div class="code-header">src/app/models/product.model.ts</div>
export interface Product {
  id: number;
  name: string;
  categoryId: number;       // 1: Classic, 2: Echo, 3: Mega Crush, 4: Sandals
  price: number;            // Giá bán thực tế
  oldPrice: number;         // Giá niêm yết cũ (để gạch ngang)
  image: string;            // Đường dẫn ảnh SVG
  hot: boolean;             // Cờ sản phẩm nổi bật
  stock: number;            // Số lượng tồn kho (stock = 0: hết hàng)
  isNew?: boolean;          // Nhãn NEW
  discountPercent?: number; // % giảm giá
  isPromo?: boolean;        // Khu vực khuyến mãi
}
    </div>

    <div class="code-box">
<div class="code-header">src/app/data/products.data.ts (Trích đoạn 12 sản phẩm / 4 danh mục)</div>
import { Product } from '../models/product.model';

export const PRODUCTS: Product[] = [
  // Danh mục 1: Classic Clog
  { id: 1, name: 'Dép Crocs Classic Clog Cam Năng Động', categoryId: 1, price: 890000, oldPrice: 1190000, image: '/images/crocs-orange.svg', hot: true, stock: 15, isNew: true, discountPercent: 25 },
  { id: 4, name: 'Dép Crocs Classic Clog Trắng Tinh Khôi', categoryId: 1, price: 990000, oldPrice: 1100000, image: '/images/crocs-white.svg', hot: true, stock: 20, isNew: true, discountPercent: 10 },
  { id: 10, name: 'Dép Crocs Dylan Clog Vàng Chanh Năng Động', categoryId: 1, price: 850000, oldPrice: 1290000, image: '/images/crocs-yellow.svg', hot: true, stock: 18, isNew: false, discountPercent: 34 },
  { id: 12, name: 'Dép Crocs Classic Tie-Dye Xanh Hồng', categoryId: 1, price: 720000, oldPrice: 1200000, image: '/images/crocs-blue.svg', hot: true, stock: 7, isNew: false, discountPercent: 40 },

  // Danh mục 2: Echo Clog
  { id: 2, name: 'Dép Crocs Echo Clog Đen Triple Black', categoryId: 2, price: 1490000, oldPrice: 1790000, image: '/images/crocs-black.svg', hot: true, stock: 12, isNew: true, discountPercent: 17 },
  { id: 5, name: 'Dép Crocs Echo Clog Trắng Xám Tối Giản', categoryId: 2, price: 1550000, oldPrice: 1850000, image: '/images/crocs-white.svg', hot: false, stock: 10, isNew: true, discountPercent: 16 },

  // Danh mục 3: Mega Crush
  { id: 3, name: 'Dép Crocs Mega Crush Hồng Đế Bánh Mì', categoryId: 3, price: 1690000, oldPrice: 2250000, image: '/images/crocs-pink.svg', hot: false, stock: 8, isNew: true, discountPercent: 25 },
  { id: 6, name: 'Dép Crocs Mega Crush Đen Nâng Đế 6cm', categoryId: 3, price: 1750000, oldPrice: 2190000, image: '/images/crocs-black.svg', hot: true, stock: 6, isNew: true, discountPercent: 20 },
  { id: 9, name: 'Dép Crocs Siren Clog Tím Lavender Pastel', categoryId: 3, price: 1190000, oldPrice: 1890000, image: '/images/crocs-purple.svg', hot: false, stock: 5, isNew: false, discountPercent: 37 },

  // Danh mục 4: Sandals & Baya (Có sản phẩm stock = 0 để test khóa nút)
  { id: 7, name: 'Dép Sục Crocs Baya Clog Xanh Bơ Matcha', categoryId: 4, price: 650000, oldPrice: 1190000, image: '/images/crocs-green.svg', hot: true, stock: 14, isNew: false, discountPercent: 45 },
  { id: 8, name: 'Dép Crocs All-Terrain Xanh Dương Quai Hậu', categoryId: 4, price: 790000, oldPrice: 1350000, image: '/images/crocs-blue.svg', hot: true, stock: 9, isNew: false, discountPercent: 41 },
  { id: 11, name: 'Dép Crocs Baya Sandal Cam Rực Rỡ', categoryId: 4, price: 590000, oldPrice: 990000, image: '/images/crocs-orange.svg', hot: false, stock: 0, isNew: false, discountPercent: 40 }
];
    </div>

    <h2>2.2. Bước 2: Hiển thị có điều kiện & Định dạng giá (ProductCard)</h2>
    <div class="code-box">
<div class="code-header">src/app/shared/components/product-card/product-card.html</div>
&lt;article class="product-box"&gt;
  &lt;div class="product-media"&gt;
    @if (isNew()) { &lt;span class="label-new"&gt;NEW&lt;/span&gt; }
    @if (discountPercent() &gt; 0) { &lt;span class="badge-discount"&gt;-{{ discountPercent() }}%&lt;/span&gt; }
    @if (hot() &amp;&amp; !isNew()) { &lt;span class="label-hot"&gt;HOT&lt;/span&gt; }
    &lt;img [src]="image()" [alt]="name()" /&gt;
  &lt;/div&gt;

  &lt;div class="product-info"&gt;
    &lt;h3 class="product-name" [title]="name()"&gt;{{ name() }}&lt;/h3&gt;
    
    &lt;!-- Định dạng giá bằng DecimalPipe --&gt;
    &lt;div class="product-pricing"&gt;
      &lt;span class="price-current"&gt;{{ price() | number:'1.0-0' }}đ&lt;/span&gt;
      @if (oldPrice() &gt; price()) {
        &lt;del class="price-old"&gt;{{ oldPrice() | number:'1.0-0' }}đ&lt;/del&gt;
      }
    &lt;/div&gt;

    &lt;!-- Tồn kho và khóa nút khi hết hàng --&gt;
    @if (stock() &gt; 0) {
      &lt;p class="in-stock"&gt;Còn {{ stock() }} đôi&lt;/p&gt;
    } @else {
      &lt;p class="out-stock"&gt;Tạm hết hàng&lt;/p&gt;
    }

    &lt;div class="product-actions"&gt;
      &lt;button type="button" class="btn-detail" (click)="viewDetail()"&gt;Xem chi tiết&lt;/button&gt;
      &lt;button type="button" class="btn-buy" [disabled]="stock() === 0" (click)="addToCart()"&gt;
        {{ stock() &gt; 0 ? 'Đặt mua' : 'Hết hàng' }}
      &lt;/button&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/article&gt;
    </div>

    <h2>2.3. Bước 3: Lập trình Tìm kiếm, Lọc và Sắp xếp bằng Angular Signals</h2>
    <div class="code-box">
<div class="code-header">src/app/app.ts (Xử lý Signals & computed)</div>
// 1. SIGNALS
products = signal&lt;Product[]&gt;(PRODUCTS);
keyword = signal&lt;string&gt;('');
categoryId = signal&lt;number&gt;(0);
sortBy = signal&lt;string&gt;('default');

// 2. COMPUTED REACTIVE STREAM
filteredProducts = computed(() =&gt; {
  let result = [...this.products()];
  const kw = this.keyword().trim().toLowerCase();

  // A. Tìm kiếm không phân biệt hoa/thường
  if (kw) {
    result = result.filter(item =&gt; item.name.toLowerCase().includes(kw));
  }

  // B. Lọc danh mục
  if (this.categoryId() !== 0) {
    result = result.filter(item =&gt; item.categoryId === this.categoryId());
  }

  // C. Sắp xếp
  if (this.sortBy() === 'price-asc') {
    result.sort((a, b) =&gt; a.price - b.price);
  } else if (this.sortBy() === 'price-desc') {
    result.sort((a, b) =&gt; b.price - a.price);
  } else if (this.sortBy() === 'newest') {
    result.sort((a, b) =&gt; b.id - a.id);
  }

  return result;
});

// Nút xóa bộ lọc
resetFilters() {
  this.keyword.set('');
  this.categoryId.set(0);
  this.sortBy.set('default');
}
    </div>

    <h1>PHẦN III: HÌNH ẢNH MINH CHỨNG KẾT QUẢ THỰC TẾ (SCREENSHOTS)</h1>

    <h2>3.1. Danh sách 12 sản phẩm Crocs hiển thị đầy đủ thông tin</h2>
    <p>Hiển thị trọn vẹn 12 sản phẩm thuộc 4 danh mục với thanh thông báo "Tìm thấy 12 mẫu Crocs", nhãn NEW, HOT đỏ, giảm giá -25%, giá gạch ngang và số lượng tồn kho:</p>
    <div class="img-wrap">
      <img src="${img1}" alt="Danh sách 12 sản phẩm" />
      <div class="img-caption">Hình 1: Danh sách 12 sản phẩm Crocs hiển thị đầy đủ thông tin (Thanh đếm số lượng, nhãn HOT, -25%, tồn kho)</div>
    </div>

    <h2>3.2. Tìm kiếm không phân biệt chữ hoa / chữ thường</h2>
    <p>Người dùng gõ chữ in hoa toàn bộ "CAM" vào ô tìm kiếm: Hệ thống tự động chuyển đổi sang chữ thường và lọc chính xác các mẫu dép Crocs Cam ("Dép Crocs Classic Clog Cam Năng Động"), thông báo "Tìm thấy 2 mẫu Crocs cho từ khóa 'CAM'":</p>
    <div class="img-wrap">
      <img src="${img2}" alt="Tìm kiếm chữ hoa CAM" />
      <div class="img-caption">Hình 2: Tìm kiếm không phân biệt chữ hoa/thường (Gõ từ khóa 'CAM' in hoa ra đúng 2 mẫu dép Cam)</div>
    </div>

    <h2>3.3. Lọc sản phẩm theo danh mục</h2>
    <p>Chọn danh mục "Dép Crocs Echo" tại dropdown: Danh sách lập tức thu hẹp lại đúng 2 mẫu thuộc dòng Echo Clog, thông báo "Tìm thấy 2 mẫu Crocs" kèm nút "✕ Xóa lọc":</p>
    <div class="img-wrap">
      <img src="${img3}" alt="Lọc danh mục Echo" />
      <div class="img-caption">Hình 3: Lọc sản phẩm theo danh mục (Dropdown chọn 'Dép Crocs Echo', hiển thị đúng 2 mẫu Echo Clog)</div>
    </div>

    <h2>3.4. Sắp xếp sản phẩm theo giá tăng dần</h2>
    <p>Chọn tiêu chí "Giá: Thấp đến cao": Danh sách 12 sản phẩm tự động đảo thứ tự, các mẫu dép có giá thấp nhất (590.000đ, 650.000đ, 720.000đ...) được đưa lên đầu:</p>
    <div class="img-wrap">
      <img src="${img4}" alt="Sắp xếp giá tăng dần" />
      <div class="img-caption">Hình 4: Sắp xếp theo giá tăng dần (Dropdown chọn 'Giá: Thấp đến cao', sản phẩm xếp tự động từ 590k)</div>
    </div>

    <h2>3.5. Trạng thái rỗng (@empty) khi không tìm thấy kết quả</h2>
    <p>Khi gõ từ khóa không tồn tại "xyz999": Mảng kết quả trả về 0 phần tử, thanh trạng thái hiển thị "Tìm thấy 0 mẫu Crocs", và khối <code>@empty</code> được kích hoạt hiển thị thông báo "Không tìm thấy sản phẩm mới nào phù hợp":</p>
    <div class="img-wrap">
      <img src="${img5}" alt="Trạng thái rỗng @empty" />
      <div class="img-caption">Hình 5: Trạng thái rỗng @empty (Tìm từ khóa không tồn tại 'xyz999', kích hoạt @empty hiển thị thông báo rỗng)</div>
    </div>

    <h2>3.6. Lọc danh mục Sandals & Baya và quản lý tồn kho (Hết hàng)</h2>
    <p>Khi lọc danh mục "Sandals & Baya", sản phẩm Dép Crocs Baya Sandal Cam Rực Rỡ có thuộc tính stock = 0: Giao diện hiển thị dòng chữ đỏ "Tạm hết hàng", nút mua chuyển thành "Hết hàng" và bị vô hiệu hóa (disabled):</p>
    <div class="img-wrap">
      <img src="${img6}" alt="Quản lý tồn kho hết hàng" />
      <div class="img-caption">Hình 6: Lọc danh mục Sandals & Baya và hiển thị trạng thái tồn kho (Mẫu hết hàng có nút disabled)</div>
    </div>

    <h1>PHẦN IV: BẢNG ĐÁNH GIÁ TIÊU CHÍ CHẤM ĐIỂM (RUBRIC LAB 02)</h1>
    <table class="rubric-table">
      <thead>
        <tr>
          <th>STT</th>
          <th>Tiêu chí đánh giá</th>
          <th>Điểm chuẩn</th>
          <th>Kết quả thực tế</th>
          <th>Tự đánh giá</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Interface Product và 12 sản phẩm thuộc 4 danh mục</td>
          <td>1.5 điểm</td>
          <td>Định nghĩa Product interface chuẩn, 12 mẫu Crocs chia 4 danh mục rõ ràng</td>
          <td><span class="badge-score">1.5 / 1.5</span></td>
        </tr>
        <tr>
          <td>2</td>
          <td>Cú pháp @for, track item.id và khối @empty</td>
          <td>1.5 điểm</td>
          <td>Duyệt danh sách bằng @for hiện đại, tối ưu track id, @empty hiển thị khi rỗng</td>
          <td><span class="badge-score">1.5 / 1.5</span></td>
        </tr>
        <tr>
          <td>3</td>
          <td>Nhãn HOT, giá cũ gạch ngang, trạng thái tồn kho, nút disabled</td>
          <td>1.5 điểm</td>
          <td>Hiển thị nhãn HOT đỏ, giá cũ del gạch ngang, hết hàng khóa nút</td>
          <td><span class="badge-score">1.5 / 1.5</span></td>
        </tr>
        <tr>
          <td>4</td>
          <td>Tìm kiếm Signals không phân biệt chữ hoa/thường</td>
          <td>1.5 điểm</td>
          <td>Gõ "CAM" in hoa vẫn tìm ra dép Cam, phản ứng mượt mà</td>
          <td><span class="badge-score">1.5 / 1.5</span></td>
        </tr>
        <tr>
          <td>5</td>
          <td>Lọc theo danh mục bằng Dropdown Select</td>
          <td>1.0 điểm</td>
          <td>Lọc danh mục Classic, Echo, Mega Crush, Sandals chính xác</td>
          <td><span class="badge-score">1.0 / 1.0</span></td>
        </tr>
        <tr>
          <td>6</td>
          <td>Sắp xếp theo giá tăng/giảm và mới nhất</td>
          <td>1.0 điểm</td>
          <td>Sắp xếp giá tăng dần (590k->), giảm dần và mới cập nhật chuẩn xác</td>
          <td><span class="badge-score">1.0 / 1.0</span></td>
        </tr>
        <tr>
          <td>7</td>
          <td>Kết hợp bộ lọc đồng thời và trạng thái rỗng</td>
          <td>1.5 điểm</td>
          <td>computed() tự động kết hợp từ khóa + danh mục + sắp xếp; rỗng hiển thị 0</td>
          <td><span class="badge-score">1.5 / 1.5</span></td>
        </tr>
        <tr>
          <td>+</td>
          <td>Điểm cộng nâng cao: Nút xóa bộ lọc, số lượng kết quả, nhãn giảm giá %</td>
          <td>Khuyến khích</td>
          <td>Hoàn thiện vượt mức mong đợi với giao diện Crocs đẳng cấp</td>
          <td><span class="badge-score">ĐIỂM CỘNG</span></td>
        </tr>
      </tbody>
    </table>

    <div class="callout" style="background:#f0fff4; border-left-color:#38a169;">
      <div class="callout-title" style="color:#276749;">🎉 TỔNG KẾT ĐIỂM SỐ LAB 02</div>
      <p class="callout-text" style="color:#22543d;"><strong>TỔNG ĐIỂM ĐẠT ĐƯỢC: 10.0 / 10.0 (XUẤT SẮC)</strong> - Dự án hoàn thành trọn vẹn 100% mục tiêu Lab 02, ứng dụng Angular Signals và Control Flow thế hệ mới một cách hoàn hảo.</p>
    </div>

    <h1>PHẦN V: BỘ CÂU HỎI VẤN ĐÁP KHI CHẤM LAB 02</h1>

    <h2>1. signal() khác gì biến thông thường trong TypeScript?</h2>
    <p><strong>Trả lời:</strong> Biến thông thường khi thay đổi giá trị sẽ không thông báo cho Angular biết. Angular phải quét toàn bộ cây Component (Change Detection bằng Zone.js) để tìm xem chỗ nào bị đổi, gây tốn tài nguyên. Ngược lại, signal() là một giá trị có khả năng tự phát tín hiệu (Fine-Grained Reactivity). Khi giá trị thay đổi qua hàm set() hoặc update(), Signal lập tức báo cho Angular biết chính xác vị trí DOM nào cần vẽ lại, tối ưu hiệu năng vượt trội.</p>

    <h2>2. computed() hoạt động như thế nào và tại sao lại tối ưu hơn viết hàm thông thường?</h2>
    <p><strong>Trả lời:</strong> computed() là một Signal phái sinh (Derived Signal). Nó tự động nhận diện các Signal nằm bên trong nó (ví dụ keyword, categoryId, sortBy). Khi bất kỳ Signal nào thay đổi, computed() mới tính toán lại. Đặc biệt, computed() có cơ chế bộ nhớ đệm (Memoization): nếu các Signal đầu vào không đổi, computed() trả về ngay kết quả cũ mà không phải tính lại, tránh việc chạy lại hàm lọc mỗi khi trang web render.</p>

    <h2>3. Tại sao cú pháp @for trong Angular mới bắt buộc phải có "track"?</h2>
    <p><strong>Trả lời:</strong> Thuộc tính track (ví dụ track item.id) đóng vai trò là mã định danh duy nhất cho từng phần tử trong danh sách. Khi mảng dữ liệu bị thêm, sửa, xóa hoặc sắp xếp lại, Angular sử dụng track để nhận diện các phần tử cũ và tái sử dụng các node DOM đã có, chỉ di chuyển hoặc cập nhật phần tử bị thay đổi thay vì phá hủy và tạo mới toàn bộ danh sách HTML, giúp tăng tốc độ render lên gấp nhiều lần.</p>

    <h2>4. Khi nào thì khối @empty được kích hoạt?</h2>
    <p><strong>Trả lời:</strong> Khối @empty đi liền với @for sẽ tự động được hiển thị lên màn hình khi mảng truyền vào vòng lặp là một mảng rỗng (length === 0). Điều này giúp lập trình viên không cần phải viết thêm thẻ @if (list.length === 0) thủ công như trước đây.</p>

    <h2>5. Làm thế nào để tìm kiếm không phân biệt chữ hoa và chữ thường trong JavaScript/TypeScript?</h2>
    <p><strong>Trả lời:</strong> Ta chuyển cả từ khóa người dùng nhập vào và tên của sản phẩm về cùng một dạng chữ thường bằng phương thức .toLowerCase() trước khi dùng hàm .includes(). Ví dụ: item.name.toLowerCase().includes(keyword.trim().toLowerCase()).</p>

    <div style="text-align: center; margin-top: 50px; color: #a0aec0; font-size: 13px;">
      ─── HẾT BÁO CÁO LAB 02 - FPT POLYTECHNIC ───
    </div>
  </div>

</body>
</html>`;

fs.writeFileSync(OUTPUT_HTML, htmlContent, 'utf8');
console.log('✓ HTML Report for Lab 02 created successfully:', OUTPUT_HTML);

