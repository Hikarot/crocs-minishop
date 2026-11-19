const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT_DIR = 'D:\\FPT\\angular\\minishop';
const SCREENSHOTS_DIR = path.join(PROJECT_DIR, 'screenshots');
const OUTPUT_DOCX = path.join(PROJECT_DIR, 'Bao_Cao_Lab03_Angular_MiniShop.docx');
const OUTPUT_HTML = path.join(PROJECT_DIR, 'Bao_Cao_Lab03_Angular_MiniShop.html');
const BUILD_DIR = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'lab3_docx_builder_' + Date.now());

// 1. RECREATE BUILD DIR
if (fs.existsSync(BUILD_DIR)) {
  fs.rmSync(BUILD_DIR, { recursive: true, force: true });
}
fs.mkdirSync(path.join(BUILD_DIR, '_rels'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'word', '_rels'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'word', 'media'), { recursive: true });

// Copy images
const imageMap = [
  { id: 'rIdImg1', file: 'lab3_01_mobile_home.png', name: 'image1.png', cx: 3100000, cy: 6710000, title: 'Hình 1: Toàn bộ giao diện Home Mobile tĩnh hoàn thiện (Khung 430px, Header, Sliders, Products, Feedback, Newsletter, Footer)' },
  { id: 'rIdImg2', file: 'lab3_02_feedback_newsletter.png', name: 'image2.png', cx: 3100000, cy: 6710000, title: 'Hình 2: Cận cảnh 2 thành phần trọng tâm Lab 3: Khu vực Feedback và Component Newsletter' },
  { id: 'rIdImg3', file: 'lab2_01_all_12_products.png', name: 'image3.png', cx: 3100000, cy: 6710000, title: 'Hình 3: Danh sách 12 sản phẩm Crocs hiển thị động từ mảng dữ liệu (data: mảng)' },
  { id: 'rIdImg4', file: 'lab2_02_search_cam.png', name: 'image4.png', cx: 3100000, cy: 6710000, title: 'Hình 4: Tìm kiếm sản phẩm không phân biệt chữ hoa/thường bằng Angular Computed Signal' }
];

for (const img of imageMap) {
  const src = path.join(SCREENSHOTS_DIR, img.file);
  const dst = path.join(BUILD_DIR, 'word', 'media', img.name);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
    console.log(`✓ Copied: ${img.file} -> word/media/${img.name}`);
  }
}

// Write [Content_Types].xml
fs.writeFileSync(path.join(BUILD_DIR, '[Content_Types].xml'), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`, 'utf8');

// Write _rels/.rels
fs.writeFileSync(path.join(BUILD_DIR, '_rels', '.rels'), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`, 'utf8');

// Write word/_rels/document.xml.rels
let relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>\n`;
for (const img of imageMap) {
  relsXml += `  <Relationship Id="${img.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${img.name}"/>\n`;
}
relsXml += `</Relationships>`;
fs.writeFileSync(path.join(BUILD_DIR, 'word', '_rels', 'document.xml.rels'), relsXml, 'utf8');

// Write word/styles.xml
fs.writeFileSync(path.join(BUILD_DIR, 'word', 'styles.xml'), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>
        <w:sz w:val="23"/>
        <w:color w:val="2D3748"/>
        <w:lang w:val="vi-VN"/>
      </w:rPr>
    </w:rPrDefault>
  </w:docDefaults>
</w:styles>`, 'utf8');

// OpenXml Helpers
function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function p(text, opts = {}) {
  const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : '';
  const spacing = opts.spaceBefore || opts.spaceAfter ?
    `<w:spacing ${opts.spaceBefore ? `w:before="${opts.spaceBefore}"` : ''} ${opts.spaceAfter ? `w:after="${opts.spaceAfter}"` : ''}/>` :
    '<w:spacing w:after="120" w:line="276" w:lineRule="auto"/>';

  let rPr = '<w:rPr>';
  if (opts.bold) rPr += '<w:b/>';
  if (opts.italic) rPr += '<w:i/>';
  if (opts.color) rPr += `<w:color w:val="${opts.color}"/>`;
  if (opts.size) rPr += `<w:sz w:val="${opts.size}"/>`;
  if (opts.font) rPr += `<w:rFonts w:ascii="${opts.font}" w:hAnsi="${opts.font}"/>`;
  rPr += '</w:rPr>';

  return `<w:p><w:pPr>${align}${spacing}</w:pPr><w:r>${rPr}<w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
}

function h1(text) {
  return p(text, { bold: true, size: 30, color: 'D9531E', spaceBefore: 300, spaceAfter: 120 });
}

function h2(text) {
  return p(text, { bold: true, size: 25, color: '2B6CB0', spaceBefore: 200, spaceAfter: 80 });
}

function h3(text) {
  return p(text, { bold: true, size: 22, color: '1A202C', spaceBefore: 140, spaceAfter: 60 });
}

function li(text) {
  return `<w:p>
    <w:pPr>
      <w:pStyle w:val="ListParagraph"/>
      <w:ind w:left="480" w:hanging="240"/>
      <w:spacing w:after="70" w:line="260" w:lineRule="auto"/>
    </w:pPr>
    <w:r><w:rPr><w:color w:val="D9531E"/><w:b/></w:rPr><w:t>✔ </w:t></w:r>
    <w:r><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r>
  </w:p>`;
}

function codeBlock(code, title = '') {
  const lines = code.trim().split('\n');
  let xml = '';
  if (title) {
    xml += p(`📁 ${title}`, { bold: true, size: 19, color: '2B6CB0', spaceBefore: 80, spaceAfter: 40 });
  }
  for (const line of lines) {
    xml += `<w:p>
      <w:pPr>
        <w:pBdr>
          <w:left w:val="single" w:sz="18" w:space="8" w:color="D9531E"/>
        </w:pBdr>
        <w:shd w:val="clear" w:color="auto" w:fill="F7FAFC"/>
        <w:spacing w:after="20" w:line="210" w:lineRule="auto"/>
        <w:ind w:left="240"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/>
          <w:sz w:val="17"/>
          <w:color w:val="2D3748"/>
        </w:rPr>
        <w:t xml:space="preserve">${escapeXml(line)}</w:t>
      </w:r>
    </w:p>`;
  }
  return xml;
}

function explainBox(content) {
  let xml = `<w:p>
    <w:pPr>
      <w:pBdr>
        <w:left w:val="single" w:sz="24" w:space="10" w:color="2B6CB0"/>
      </w:pBdr>
      <w:shd w:val="clear" w:color="auto" w:fill="EBF8FF"/>
      <w:spacing w:before="60" w:after="100" w:line="260" w:lineRule="auto"/>
      <w:ind w:left="240" w:right="120"/>
    </w:pPr>
    <w:r>
      <w:rPr><w:b/><w:color w:val="2B6CB0"/><w:sz w:val="20"/></w:rPr>
      <w:t xml:space="preserve">💡 Giải thích chi tiết từng bước &amp; logic code:&#10;</w:t>
    </w:r>`;

  const lines = content.trim().split('\n');
  for (const l of lines) {
    xml += `<w:r>
      <w:rPr><w:sz w:val="19"/><w:color w:val="2D3748"/></w:rPr>
      <w:t xml:space="preserve">${escapeXml(l)}&#10;</w:t>
    </w:r>`;
  }
  xml += '</w:p>';
  return xml;
}

function imageFigure(rId, caption, cx = 3100000, cy = 6710000) {
  return `<w:p>
    <w:pPr>
      <w:jc w:val="center"/>
      <w:spacing w:before="140" w:after="60"/>
    </w:pPr>
    <w:r>
      <w:drawing>
        <wp:inline distT="0" distB="0" distL="0" distR="0" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
          <wp:extent cx="${cx}" cy="${cy}"/>
          <wp:docPr id="1" name="Picture"/>
          <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
            <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
              <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                <pic:nvPicPr><pic:cNvPr id="0" name="Picture"/><pic:cNvPicPr/></pic:nvPicPr>
                <pic:blipFill>
                  <a:blip r:embed="${rId}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/>
                  <a:stretch><a:fillRect/></a:stretch>
                </pic:blipFill>
                <pic:spPr>
                  <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
                  <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
                </pic:spPr>
              </pic:pic>
            </a:graphicData>
          </a:graphic>
        </wp:inline>
      </w:drawing>
    </w:r>
  </w:p>
  <w:p>
    <w:pPr>
      <w:jc w:val="center"/>
      <w:spacing w:after="160"/>
    </w:pPr>
    <w:r>
      <w:rPr><w:i/><w:sz w:val="18"/><w:color w:val="718096"/></w:rPr>
      <w:t xml:space="preserve">${escapeXml(caption)}</w:t>
    </w:r>
  </w:p>`;
}

// Assemble Document Content
let docBody = '';

// TRANG BÌA
docBody += p('TRƯỜNG CAO ĐẲNG FPT POLYTECHNIC', { align: 'center', bold: true, size: 24, color: '718096', spaceBefore: 200, spaceAfter: 60 });
docBody += p('KHOA CÔNG NGHỆ THÔNG TIN • BỘ MÔN LẬP TRÌNH WEB', { align: 'center', bold: true, size: 20, color: 'A0AEC0', spaceAfter: 450 });

docBody += p('BÁO CÁO THỰC HÀNH LAB 3', { align: 'center', bold: true, size: 30, color: 'D9531E', spaceBefore: 300, spaceAfter: 100 });
docBody += p('BÀI TEST CHẤM TIẾN ĐỘ: HOÀN THIỆN WEBSITE MOBILE TĨNH', { align: 'center', bold: true, size: 32, color: 'C05621', spaceAfter: 120 });
docBody += p('HOME (CŨ) + COMPONENT NEWSLETTER + FEEDBACK + DATA: MẢNG', { align: 'center', bold: true, size: 24, color: '2B6CB0', spaceAfter: 250 });
docBody += p('MÃ NGUỒN VÀ GIẢI THÍCH CHI TIẾT TỪNG BƯỚC THỰC HIỆN', { align: 'center', bold: true, size: 20, color: '2D3748', spaceAfter: 500 });

docBody += p('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', { align: 'center', color: 'CBD5E0', spaceAfter: 400 });

docBody += p('THÔNG TIN SINH VIÊN THỰC HIỆN', { align: 'center', bold: true, size: 22, color: '2D3748', spaceAfter: 120 });
docBody += p('Họ và tên sinh viên: (Điền họ tên của bạn)', { align: 'center', size: 21, spaceAfter: 60 });
docBody += p('Mã số sinh viên: (Điền mã số sinh viên của bạn)', { align: 'center', size: 21, spaceAfter: 60 });
docBody += p('Lớp học: WD21201 • Môn: Lập trình Angular (WEB208/WD208)', { align: 'center', size: 21, spaceAfter: 60 });
docBody += p('Giảng viên hướng dẫn: Thầy/Cô Bộ môn CNTT FPT Polytechnic', { align: 'center', size: 21, spaceAfter: 60 });
docBody += p('Thời gian hoàn thành: Tháng 11/2026', { align: 'center', italic: true, size: 20, color: '718096', spaceAfter: 400 });

docBody += '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';

// MỤC 1: ĐỀ BÀI VÀ CẤU TRÚC TỔNG QUAN
docBody += h1('1. ĐỐI SOÁT ĐỀ BÀI TEST CHẤM LAB 1, 2, 3 CỦA GIẢNG VIÊN');
docBody += p('Đề bài kiểm tra thực hành tiến độ của thầy/cô bao gồm 4 tiêu chí cốt lõi:');
docBody += li('Hoàn thiện website (mobile) tĩnh: Toàn bộ website đóng gói chuẩn khung Mobile-First 430px, thanh Status bar giả lập, banner slider CSS scroll-snap mượt mà.');
docBody += li('Trang home (cũ): Giữ trọn vẹn danh sách sản phẩm mới, sản phẩm khuyến mãi, tìm kiếm hoa/thường, lọc dropdown category và sắp xếp giá.');
docBody += li('+ Form Newsletter: Tách thành Component riêng, kiểm tra Regex định dạng email, chống trùng lặp, cấp mã voucher 50.000đ.');
docBody += li('+ Feedback: Hiển thị danh sách đánh giá động từ mảng, rating 4.9/5 sao, kèm Form gửi nhận xét khách hàng để chèn trực tiếp vào mảng.');
docBody += li('+ Data: mảng: Toàn bộ sản phẩm, feedback và newsletter được lưu trữ và thao tác dưới dạng MẢNG (Array) trong TypeScript/Signals.');

// MỤC 2: CÁC BƯỚC XÂY DỰNG DATA: MẢNG
docBody += h1('2. CÁC BƯỚC XÂY DỰNG DỮ LIỆU "DATA: MẢNG" (3 FILE DATA)');
docBody += p('Theo đúng yêu cầu của thầy cô, toàn bộ dữ liệu ứng dụng không dùng Database ngoài mà được tổ chức thành 3 file dữ liệu mảng riêng biệt trong thư mục src/app/data/:');

docBody += h2('Bước 2.1: Tạo Model và Mảng Sản Phẩm (products.data.ts)');
docBody += codeBlock(`// src/app/models/product.model.ts
export interface Product {
  id: number;
  name: string;
  categoryId: number; // 1: Classic, 2: Echo, 3: Mega Crush, 4: Sandals
  price: number;
  oldPrice: number;
  image: string;
  hot: boolean;
  stock: number;
  isNew?: boolean;
  discountPercent?: number;
  isPromo?: boolean;
}

// src/app/data/products.data.ts
export const PRODUCTS: Product[] = [
  { id: 1, name: 'Crocs Classic Clog Cam Nổi Bật', categoryId: 1, price: 790000, oldPrice: 990000, image: '/images/crocs-orange.svg', hot: true, stock: 15, isNew: true, discountPercent: 20 },
  { id: 2, name: 'Crocs Echo Clog Đen Storm', categoryId: 2, price: 1190000, oldPrice: 1490000, image: '/images/crocs-echo-black.svg', hot: true, stock: 8, isNew: true, discountPercent: 20 },
  // ... Đủ 12 sản phẩm thuộc 4 danh mục
];`, 'products.data.ts');
docBody += explainBox(`1. Định nghĩa khuôn mẫu interface Product rõ ràng từng kiểu dữ liệu string, number, boolean để đảm bảo Type-Safety.
2. Mảng PRODUCTS chứa sẵn 12 mẫu dép Crocs mẫu để ứng dụng nạp vào Signal ngay khi khởi động.`);

docBody += h2('Bước 2.2: Tạo Model và Mảng Feedback (feedbacks.data.ts)');
docBody += codeBlock(`// src/app/models/feedback.model.ts
export interface Feedback {
  id: number;
  userName: string;
  avatar: string;
  rating: number; // 1 -> 5 sao
  productName: string;
  comment: string;
  date: string;
  verified?: boolean; // Đã mua hàng thực tế
}

// src/app/data/feedbacks.data.ts
export const FEEDBACKS: Feedback[] = [
  { id: 1, userName: 'Mai Lan (TP.HCM)', avatar: '👩‍🦰', rating: 5, productName: 'Crocs Classic Clog Cam', comment: 'Dép Crocs chuẩn hãng đi êm dã man, màu cam phối đồ siêu tôn chân!', date: 'Hôm qua', verified: true },
  { id: 2, userName: 'Minh Quân (Hà Nội)', avatar: '👨‍🦱', rating: 5, productName: 'Crocs Echo Clog Đen', comment: 'Mẫu Echo nhìn ngoài đời ngầu hơn trong ảnh. Đi mưa thoải mái không lo trơn trượt.', date: '2 ngày trước', verified: true }
];`, 'feedbacks.data.ts');
docBody += explainBox(`1. Tạo interface Feedback lưu đầy đủ các trường thông tin: Tên người gửi, avatar, số sao đánh giá (1-5), tên sản phẩm, lời nhận xét và ngày gửi.
2. Khởi tạo mảng FEEDBACKS có sẵn dữ liệu để người dùng mở trang web lên là thấy ngay đánh giá mà không bị trống.`);

docBody += h2('Bước 2.3: Tạo Mảng Dữ Liệu Newsletter (newsletter.data.ts)');
docBody += codeBlock(`// src/app/data/newsletter.data.ts
// Mảng lưu danh sách email đã đăng ký nhận bản tin Newsletter (data: mảng)
export const NEWSLETTER_SUBSCRIBERS: string[] = [
  'khachhang1@gmail.com',
  'huynhtan@fpt.edu.vn',
  'crocsfan2026@gmail.com'
];`, 'newsletter.data.ts');
docBody += explainBox(`Tách riêng mảng NEWSLETTER_SUBSCRIBERS ra file data giúp cấu trúc code chuẩn hóa, dễ dàng mở rộng và bàn giao.`);

// MỤC 3: CÁC BƯỚC XÂY DỰNG CHỨC NĂNG FEEDBACK
docBody += h1('3. CÁC BƯỚC XÂY DỰNG CHỨC NĂNG FEEDBACK (ĐÁNH GIÁ KHÁCH HÀNG)');

docBody += h2('Bước 3.1: Quản lý Mảng Feedback và Form bằng Angular Signals trong app.ts');
docBody += codeBlock(`// src/app/app.ts
feedbacks = signal<Feedback[]>(FEEDBACKS);
fbUserName = signal('');
fbRating = signal(5); // Mặc định 5 sao
fbProductName = signal(PRODUCTS[0].name);
fbComment = signal('');
fbSuccessMsg = signal('');
fbErrorMsg = signal('');

setFeedbackRating(stars: number) {
  this.fbRating.set(stars);
}

submitFeedback() {
  const name = this.fbUserName().trim();
  const comment = this.fbComment().trim();

  // 1. Kiểm tra tính hợp lệ
  if (!name) {
    this.fbErrorMsg.set('Vui lòng nhập họ và tên của bạn!');
    return;
  }
  if (!comment || comment.length < 5) {
    this.fbErrorMsg.set('Vui lòng nhập nhận xét ít nhất 5 ký tự!');
    return;
  }

  // 2. Tạo đối tượng Feedback mới
  const newFeedback: Feedback = {
    id: Date.now(), // ID duy nhất theo thời gian thực
    userName: name,
    avatar: '😊',
    rating: this.fbRating(),
    productName: this.fbProductName(),
    comment: comment,
    date: 'Vừa xong',
    verified: true
  };

  // 3. Đẩy đánh giá mới lên ĐẦU mảng (data: mảng)
  this.feedbacks.update(list => [newFeedback, ...list]);

  // 4. Báo thành công và reset form
  this.fbSuccessMsg.set('🎉 Cảm ơn bạn! Đánh giá của bạn đã được xuất bản công khai.');
  this.fbErrorMsg.set('');
  this.fbUserName.set('');
  this.fbComment.set('');
  this.fbRating.set(5);
}`, 'app.ts: Logic Feedback');
docBody += explainBox(`1. feedbacks = signal<Feedback[]>(FEEDBACKS): Quản lý mảng đánh giá bằng Angular Signal để có tính phản ứng tự động.
2. Hàm submitFeedback(): Kiểm tra người dùng không để trống tên và nhận xét ít nhất 5 ký tự.
3. Lệnh this.feedbacks.update(list => [newFeedback, ...list]): Thêm đánh giá mới lên đầu mảng. Nhờ Signal phát tín hiệu, Angular lập tức vẽ thêm card mới lên đầu trang mà không cần F5!`);

docBody += h2('Bước 3.2: Thiết kế Giao diện Feedback trong app.html');
docBody += codeBlock(`<!-- src/app/app.html -->
<section class="feedback-section" id="section-feedback">
  <!-- Bảng tóm tắt rating -->
  <div class="feedback-rating-summary">
    <span class="big-score">4.9</span>
    <span class="score-stars">★★★★★</span>
    <span>{{ feedbacks().length }} lượt đánh giá</span>
  </div>

  <!-- Danh sách đánh giá động -->
  <div class="feedback-list">
    @for (fb of feedbacks(); track fb.id) {
      <div class="feedback-card">
        <strong>{{ fb.userName }}</strong>
        <span class="verified-pill">✓ Đã mua hàng</span>
        <div class="feedback-stars">
          @for (star of [1, 2, 3, 4, 5]; track star) {
            <span [class.star-filled]="star <= fb.rating">★</span>
          }
        </div>
        <p>"{{ fb.comment }}"</p>
      </div>
    }
  </div>

  <!-- Form gửi đánh giá của khách hàng -->
  <div class="feedback-form-card">
    <input type="text" placeholder="Họ tên của bạn..." [ngModel]="fbUserName()" (ngModelChange)="fbUserName.set($event)" />
    <!-- 5 nút chọn sao trực quan -->
    @for (star of [1, 2, 3, 4, 5]; track star) {
      <button type="button" [class.active]="star <= fbRating()" (click)="setFeedbackRating(star)">★</button>
    }
    <textarea placeholder="Nhận xét chi tiết..." [ngModel]="fbComment()" (ngModelChange)="fbComment.set($event)"></textarea>
    <button type="button" (click)="submitFeedback()">GỬI ĐÁNH GIÁ NGAY ➔</button>
  </div>
</section>`, 'app.html: Template Feedback');
docBody += explainBox(`1. Cú pháp mới @for (fb of feedbacks(); track fb.id): Duyệt mảng siêu tốc, track fb.id giúp DOM nhận diện chính xác từng phần tử.
2. Vòng lặp sao lồng nhau: Hiển thị đúng số sao vàng dựa vào fb.rating.
3. Two-way data binding với [ngModel] và (ngModelChange): Đồng bộ dữ liệu 2 chiều giữa ô input và Signal.`);

// MỤC 4: CÁC BƯỚC XÂY DỰNG COMPONENT NEWSLETTER
docBody += h1('4. CÁC BƯỚC XÂY DỰNG COMPONENT NEWSLETTER (ĐĂNG KÝ BẢN TIN)');

docBody += h2('Bước 4.1: Tạo Component độc lập (newsletter.ts)');
docBody += codeBlock(`// src/app/shared/components/newsletter/newsletter.ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NEWSLETTER_SUBSCRIBERS } from '../../../data/newsletter.data';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './newsletter.html',
  styleUrl: './newsletter.css'
})
export class Newsletter {
  subscribers = signal<string[]>(NEWSLETTER_SUBSCRIBERS);
  email = signal('');
  isSuccess = signal(false);
  errorMessage = signal('');

  subscribe() {
    const rawEmail = this.email().trim();
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

    // 1. Kiểm tra rỗng
    if (!rawEmail) {
      this.errorMessage.set('Vui lòng nhập địa chỉ email của bạn!');
      return;
    }

    // 2. Kiểm tra định dạng Regex email
    if (!emailRegex.test(rawEmail)) {
      this.errorMessage.set('Địa chỉ email không hợp lệ (Ví dụ: name@gmail.com)!');
      return;
    }

    // 3. Kiểm tra chống đăng ký trùng lặp
    if (this.subscribers().some(sub => sub.toLowerCase() === rawEmail.toLowerCase())) {
      this.errorMessage.set('Email này đã được đăng ký nhận bản tin trước đó!');
      return;
    }

    // 4. Thêm email mới vào đầu mảng subscribers (data: mảng)
    this.subscribers.update(list => [rawEmail.toLowerCase(), ...list]);
    this.isSuccess.set(true);
    this.errorMessage.set('');
    this.email.set('');
  }
}`, 'newsletter.ts');
docBody += explainBox(`1. Tách hẳn thành Standalone Component riêng app-newsletter theo đúng chuẩn kiến trúc component Angular.
2. Biểu thức Regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ bắt buộc chuỗi nhập vào phải có ký tự @ và tên miền hợp lệ.
3. Hàm .some(): Duyệt mảng kiểm tra xem email đã tồn tại hay chưa để tránh spam.`);

docBody += h2('Bước 4.2: Xây dựng Giao diện Template (newsletter.html)');
docBody += codeBlock(`<!-- src/app/shared/components/newsletter/newsletter.html -->
<section class="newsletter-section" id="section-newsletter">
  <div class="newsletter-card">
    <div class="newsletter-badge">🎁 VOUCHER 50.000Đ DÀNH RIÊNG CHO BẠN</div>
    <h2 class="newsletter-title">ĐĂNG KÝ NHẬN BẢN TIN CROCS</h2>

    <form class="newsletter-form" (submit)="$event.preventDefault(); subscribe()">
      <div class="newsletter-input-group">
        <input type="email" placeholder="Nhập địa chỉ email..." [ngModel]="email()" (ngModelChange)="email.set($event)" name="newsletterEmail" />
        <button type="submit" class="btn-newsletter-submit">ĐĂNG KÝ</button>
      </div>
    </form>

    @if (isSuccess()) {
      <div class="newsletter-success-box">
        🎉 Đăng ký thành công! Mã ưu đãi <b>CROCSNEW50</b> (giảm 50.000đ) đã được cấp cho email của bạn.
      </div>
    }

    @if (errorMessage()) {
      <div class="newsletter-error-box">⚠️ {{ errorMessage() }}</div>
    }

    <div class="newsletter-stats">
      👥 Đã có <strong>{{ subscribers().length }}</strong> khách hàng đăng ký nhận tin
    </div>
  </div>
</section>`, 'newsletter.html');

docBody += h2('Bước 4.3: Gọi Component trên Trang Chủ (src/app/app.html)');
docBody += codeBlock(`<!-- Trong app.html: -->
<app-newsletter />

<!-- Trong app.ts: -->
import { Newsletter } from './shared/components/newsletter/newsletter';
@Component({
  imports: [..., Newsletter]
})`, 'Nhúng Component vào trang chủ');
docBody += explainBox(`Chỉ với 1 dòng thẻ <app-newsletter />, trang chủ đã nhúng toàn bộ chức năng form đăng ký nhận tin cực kỳ gọn gàng.`);

// MỤC 5: HÌNH ẢNH MINH CHỨNG
docBody += h1('5. HÌNH ẢNH MINH CHỨNG KẾT QUẢ THỰC TẾ TRÊN MÁY (SCREENSHOTS)');
for (const img of imageMap) {
  docBody += imageFigure(img.id, img.title, img.cx, img.cy);
}

// MỤC 6: TỔNG KẾT
docBody += h1('6. BẢNG TỔNG HỢP CÁC BƯỚC ĐỂ TRẢ LỜI THẦY CÔ');
docBody += p('Khi thầy cô yêu cầu tóm tắt các bước làm bài test Lab 3, sinh viên trả lời lưu loát 4 bước cốt lõi sau:');
docBody += li('Bước 1: Khởi tạo mảng dữ liệu mẫu (data: mảng) gồm 3 file: products.data.ts (12 dép Crocs), feedbacks.data.ts (đánh giá mẫu) và newsletter.data.ts (email mẫu).');
docBody += li('Bước 2: Xây dựng chức năng Feedback trong app.ts bằng cách dùng Signal feedbacks, viết hàm submitFeedback() kiểm tra dữ liệu và dùng .update(...) chèn đánh giá mới lên đầu mảng.');
docBody += li('Bước 3: Tách chức năng Newsletter thành Component riêng app-newsletter trong thư mục src/app/shared/components/newsletter/, có hàm subscribe() kiểm tra Regex email và cấp mã giảm giá.');
docBody += li('Bước 4: Thiết kế template chuẩn Mobile-First 430px, dùng cú pháp mới @for duyệt mảng và gắn sự kiện tương tác mượt mà.');

// Write word/document.xml
const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
            xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
            xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
            xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
  <w:body>
    ${docBody}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

fs.writeFileSync(path.join(BUILD_DIR, 'word', 'document.xml'), docXml, 'utf8');

// Zip to .docx using PowerShell with normalized forward slashes
console.log('Zipping to DOCX...');
const psScript = `
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$src = '${BUILD_DIR}'
$dst = '${OUTPUT_DOCX}'
$tempZip = "$env:TEMP\\temp_raw_lab3_$(Get-Random).zip"

if (Test-Path $dst) { Remove-Item -Force $dst }
if (Test-Path $tempZip) { Remove-Item -Force $tempZip }

[System.IO.Compression.ZipFile]::CreateFromDirectory($src, $tempZip)

$srcArchive = [System.IO.Compression.ZipFile]::OpenRead($tempZip)
$destArchive = [System.IO.Compression.ZipFile]::Open($dst, [System.IO.Compression.ZipArchiveMode]::Create)

foreach ($entry in $srcArchive.Entries) {
    if ($entry.Name -eq 'temp_raw.zip' -or $entry.Name -eq 'zip.ps1') { continue }
    $normalizedName = $entry.FullName.Replace('\\', '/')
    $destEntry = $destArchive.CreateEntry($normalizedName, [System.IO.Compression.CompressionLevel]::Optimal)
    $sStream = $entry.Open()
    $dStream = $destEntry.Open()
    $sStream.CopyTo($dStream)
    $sStream.Dispose()
    $dStream.Dispose()
}

$srcArchive.Dispose()
$destArchive.Dispose()
Remove-Item -Force $tempZip

Write-Host "DOCX created: $dst ($((Get-Item $dst).Length) bytes)"
`;

fs.writeFileSync(path.join(BUILD_DIR, 'zip.ps1'), psScript, 'utf8');
execSync(`powershell -ExecutionPolicy Bypass -File "${path.join(BUILD_DIR, 'zip.ps1')}"`, { stdio: 'inherit' });

console.log('✓ Successfully created DOCX:', OUTPUT_DOCX);

// 2. CREATE HTML REPORT (CODE & CÁC BƯỚC LÀM)
function getBase64Image(filename) {
  const p = path.join(SCREENSHOTS_DIR, filename);
  if (fs.existsSync(p)) {
    const ext = path.extname(filename).replace('.', '');
    const data = fs.readFileSync(p).toString('base64');
    return `data:image/${ext};base64,${data}`;
  }
  return '';
}

const b64Img1 = getBase64Image('lab3_01_mobile_home.png');
const b64Img2 = getBase64Image('lab3_02_feedback_newsletter.png');
const b64Img3 = getBase64Image('lab2_01_all_12_products.png');
const b64Img4 = getBase64Image('lab2_02_search_cam.png');

const htmlContent = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Báo Cáo Lab 3 - Code & Các Bước Làm Theo Ý Thầy Cô</title>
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
    .container { max-width: 920px; margin: 0 auto; }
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
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn-action:hover { background: #e05500; transform: translateY(-2px); }
    .btn-secondary { background: #2b6cb0; box-shadow: 0 4px 12px rgba(43, 108, 176, 0.35); }
    .btn-secondary:hover { background: #2c5282; }
    .header-box {
      text-align: center;
      border-bottom: 3px double #e2e8f0;
      padding-bottom: 25px;
      margin-bottom: 25px;
    }
    .school-title { font-size: 15px; font-weight: 800; letter-spacing: 1.5px; color: #718096; text-transform: uppercase; }
    .faculty-title { font-size: 13px; color: #a0aec0; font-weight: 600; margin-top: 4px; text-transform: uppercase; }
    .badge {
      display: inline-block;
      background: #ffedd5;
      color: #c05621;
      font-weight: 800;
      font-size: 12px;
      padding: 4px 14px;
      border-radius: 999px;
      margin: 18px 0 10px;
      letter-spacing: 1px;
    }
    .main-title { font-size: 26px; font-weight: 900; color: #c05621; line-height: 1.3; }
    .sub-title { font-size: 17px; font-weight: 700; color: #2b6cb0; margin-top: 6px; }
    .meta-box {
      background: #fffaf0;
      border: 1px solid #feebc8;
      border-radius: 10px;
      padding: 16px 20px;
      margin: 20px 0;
      font-size: 13.5px;
    }
    .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    h2 {
      font-size: 19px;
      font-weight: 800;
      color: #c05621;
      border-left: 5px solid #ff6b00;
      padding-left: 12px;
      margin: 30px 0 14px;
    }
    h3 { font-size: 15.5px; font-weight: 700; color: #2b6cb0; margin: 20px 0 8px; }
    p { margin-bottom: 12px; text-align: justify; }
    ul { margin: 0 0 16px 24px; }
    li { margin-bottom: 6px; }
    pre {
      background: #1a202c;
      color: #edf2f7;
      padding: 16px 18px;
      border-radius: 8px;
      overflow-x: auto;
      font-family: Consolas, Monaco, monospace;
      font-size: 12.5px;
      line-height: 1.5;
      margin: 12px 0;
      border-left: 4px solid #ff6b00;
    }
    code { font-family: Consolas, Monaco, monospace; background: #edf2f7; color: #c53030; padding: 2px 6px; border-radius: 4px; font-size: 12px; }
    pre code { background: transparent; color: inherit; padding: 0; }
    .explain-card {
      background: #ebf8ff;
      border-left: 4px solid #3182ce;
      padding: 14px 18px;
      border-radius: 0 8px 8px 0;
      margin: 14px 0 20px;
      font-size: 13.5px;
    }
    .explain-card strong { color: #2b6cb0; display: block; margin-bottom: 4px; }
    .figure-box {
      text-align: center;
      margin: 25px 0;
      padding: 14px;
      background: #f7fafc;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
    }
    .figure-box img {
      max-width: 100%;
      max-height: 520px;
      border-radius: 12px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    }
    .figure-caption { margin-top: 10px; font-size: 12.5px; font-style: italic; color: #718096; }
  </style>
</head>
<body>

  <div class="container">

    <div class="print-btn-bar no-print">
      <button class="btn-action" onclick="window.print()">🖨️ In ra PDF (Ctrl + P)</button>
      <a class="btn-action btn-secondary" href="Bao_Cao_Lab03_Angular_MiniShop.docx" download>📄 Tải file Word (.docx)</a>
    </div>

    <div class="page">
      <div class="header-box">
        <div class="school-title">Trường Cao Đẳng FPT Polytechnic</div>
        <div class="faculty-title">Khoa Công Nghệ Thông Tin • Bộ Môn Lập Trình Web</div>
        <span class="badge">BÁO CÁO THỰC HÀNH LAB 3 CHÍNH THỨC</span>
        <h1 class="main-title">BÀI TEST CHẤM TIẾN ĐỘ: HOÀN THIỆN WEBSITE MOBILE TĨNH</h1>
        <div class="sub-title">HOME (CŨ) + COMPONENT NEWSLETTER + FEEDBACK + DATA: MẢNG</div>
        <p style="text-align: center; margin-top: 8px; font-style: italic; color: #4a5568;">Chuyên đề: Tổng hợp mã nguồn và giải thích chi tiết các bước làm theo ý Thầy/Cô</p>
      </div>

      <div class="meta-box">
        <div class="meta-grid">
          <div><strong>Sinh viên thực hiện:</strong> (Điền họ tên của bạn)</div>
          <div><strong>Mã số sinh viên:</strong> (Điền MSSV của bạn)</div>
          <div><strong>Lớp môn học:</strong> WD21201</div>
          <div><strong>Môn học:</strong> Lập trình Angular (WEB208/WD208)</div>
          <div><strong>Giảng viên hướng dẫn:</strong> Thầy/Cô Bộ môn CNTT</div>
          <div><strong>Dự án:</strong> Crocs Vietnam MiniShop Mobile-First</div>
        </div>
      </div>

      <h2>1. ĐỐI SOÁT ĐỀ BÀI TEST CHẤM LAB 1, 2, 3 CỦA GIẢNG VIÊN</h2>
      <p>Nội dung đề bài do thầy/cô yêu cầu bao gồm 4 tiêu chí rõ ràng:</p>
      <ul>
        <li><strong>Hoàn thiện website (mobile) tĩnh:</strong> Toàn bộ trang web đóng gói chuẩn khung Mobile-First 430px, thanh Status bar điện thoại, slider banner cuộn mượt bằng CSS thuần.</li>
        <li><strong>Trang home (cũ):</strong> Kế thừa đầy đủ sản phẩm mới, sản phẩm khuyến mãi, tìm kiếm hoa/thường, lọc dropdown category và sắp xếp giá.</li>
        <li><strong>+ Form Newsletter:</strong> Tách thành Component riêng, kiểm tra Regex định dạng email, chống trùng lặp, cấp mã voucher 50.000đ.</li>
        <li><strong>+ Feedback:</strong> Hiển thị danh sách đánh giá động từ mảng, rating 4.9/5 sao, kèm Form gửi nhận xét khách hàng để chèn trực tiếp vào mảng.</li>
        <li><strong>+ Data: mảng:</strong> Toàn bộ sản phẩm, feedback và newsletter được lưu trữ và thao tác dưới dạng MẢNG (Array) trong TypeScript/Signals.</li>
      </ul>

      <h2>2. CÁC BƯỚC XÂY DỰNG DỮ LIỆU "DATA: MẢNG" (3 FILE DATA)</h2>
      <p>Theo đúng yêu cầu của thầy/cô, toàn bộ dữ liệu ứng dụng không dùng Database ngoài mà được tổ chức thành 3 file dữ liệu mảng riêng biệt trong thư mục <code>src/app/data/</code>:</p>

      <h3>Bước 2.1: Tạo Model và Mảng Sản Phẩm (products.data.ts)</h3>
      <pre><code>// src/app/models/product.model.ts
export interface Product {
  id: number;
  name: string;
  categoryId: number; // 1: Classic, 2: Echo, 3: Mega Crush, 4: Sandals
  price: number;
  oldPrice: number;
  image: string;
  hot: boolean;
  stock: number;
  isNew?: boolean;
  discountPercent?: number;
  isPromo?: boolean;
}

// src/app/data/products.data.ts
export const PRODUCTS: Product[] = [
  { id: 1, name: 'Crocs Classic Clog Cam Nổi Bật', categoryId: 1, price: 790000, oldPrice: 990000, image: '/images/crocs-orange.svg', hot: true, stock: 15, isNew: true, discountPercent: 20 },
  { id: 2, name: 'Crocs Echo Clog Đen Storm', categoryId: 2, price: 1190000, oldPrice: 1490000, image: '/images/crocs-echo-black.svg', hot: true, stock: 8, isNew: true, discountPercent: 20 },
  // ... Đủ 12 mẫu dép Crocs thuộc 4 danh mục
];</code></pre>
      <div class="explain-card">
        <strong>💡 Giải thích bước làm:</strong>
        1. Tạo interface Product để định kiểu dữ liệu rõ ràng, đảm bảo Type-Safety.<br>
        2. Tạo mảng PRODUCTS gồm 12 đôi dép có đầy đủ thuộc tính giá, ảnh, nhãn Hot, New, Giảm giá và số lượng tồn kho.
      </div>

      <h3>Bước 2.2: Tạo Model và Mảng Feedback (feedbacks.data.ts)</h3>
      <pre><code>// src/app/models/feedback.model.ts
export interface Feedback {
  id: number;
  userName: string;
  avatar: string;
  rating: number; // 1 -> 5 sao
  productName: string;
  comment: string;
  date: string;
  verified?: boolean; // Khách đã mua hàng thực tế
}

// src/app/data/feedbacks.data.ts
export const FEEDBACKS: Feedback[] = [
  { id: 1, userName: 'Mai Lan (TP.HCM)', avatar: '👩‍🦰', rating: 5, productName: 'Crocs Classic Clog Cam Nổi Bật', comment: 'Dép Crocs chuẩn hãng đi êm dã man, màu cam phối đồ siêu tôn chân!', date: 'Hôm qua', verified: true },
  { id: 2, userName: 'Minh Quân (Hà Nội)', avatar: '👨‍🦱', rating: 5, productName: 'Crocs Echo Clog Đen Storm', comment: 'Mẫu Echo Clog nhìn ngoài đời ngầu hơn trong ảnh. Đi mưa thoải mái.', date: '2 ngày trước', verified: true }
];</code></pre>
      <div class="explain-card">
        <strong>💡 Giải thích bước làm:</strong>
        Tạo interface Feedback và mảng dữ liệu mẫu FEEDBACKS để khi mở web lên là có dữ liệu hiển thị ngay, không bị trống trơn.
      </div>

      <h3>Bước 2.3: Tạo Mảng Dữ Liệu Newsletter (newsletter.data.ts)</h3>
      <pre><code>// src/app/data/newsletter.data.ts
export const NEWSLETTER_SUBSCRIBERS: string[] = [
  'khachhang1@gmail.com',
  'huynhtan@fpt.edu.vn',
  'crocsfan2026@gmail.com'
];</code></pre>
      <div class="explain-card">
        <strong>💡 Giải thích bước làm:</strong>
        Mảng lưu danh sách email đăng ký nhận tin ban đầu, giúp thư mục data có đủ bộ 3 file dữ liệu ngăn nắp.
      </div>

      <h2>3. CÁC BƯỚC XÂY DỰNG CHỨC NĂNG FEEDBACK (ĐÁNH GIÁ KHÁCH HÀNG)</h2>

      <h3>Bước 3.1: Quản lý Mảng Feedback và Form bằng Angular Signals trong app.ts</h3>
      <pre><code>// src/app/app.ts
feedbacks = signal&lt;Feedback[]&gt;(FEEDBACKS);
fbUserName = signal('');
fbRating = signal(5); // Mặc định 5 sao
fbProductName = signal(PRODUCTS[0].name);
fbComment = signal('');
fbSuccessMsg = signal('');
fbErrorMsg = signal('');

setFeedbackRating(stars: number) {
  this.fbRating.set(stars);
}

submitFeedback() {
  const name = this.fbUserName().trim();
  const comment = this.fbComment().trim();

  // 1. Kiểm tra tính hợp lệ
  if (!name) {
    this.fbErrorMsg.set('Vui lòng nhập họ và tên của bạn!');
    return;
  }
  if (!comment || comment.length &lt; 5) {
    this.fbErrorMsg.set('Vui lòng nhập nhận xét ít nhất 5 ký tự!');
    return;
  }

  // 2. Tạo đối tượng Feedback mới
  const newFeedback: Feedback = {
    id: Date.now(), // ID duy nhất theo thời gian thực
    userName: name,
    avatar: '😊',
    rating: this.fbRating(),
    productName: this.fbProductName(),
    comment: comment,
    date: 'Vừa xong',
    verified: true
  };

  // 3. Đẩy đánh giá mới lên ĐẦU mảng (data: mảng)
  this.feedbacks.update(list =&gt; [newFeedback, ...list]);

  // 4. Báo thành công và reset form
  this.fbSuccessMsg.set('🎉 Cảm ơn bạn! Đánh giá của bạn đã được xuất bản công khai.');
  this.fbErrorMsg.set('');
  this.fbUserName.set('');
  this.fbComment.set('');
  this.fbRating.set(5);
}</code></pre>
      <div class="explain-card">
        <strong>💡 Giải thích bước làm:</strong>
        1. Dùng Signal quản lý mảng <code>feedbacks</code> để đạt tính phản ứng tức thì.<br>
        2. Hàm <code>submitFeedback()</code> kiểm tra dữ liệu không để trống, tạo ID bằng <code>Date.now()</code> và dùng lệnh <code>this.feedbacks.update(...)</code> chèn đánh giá mới lên đầu mảng.<br>
        3. Nhờ cơ chế Signal, Angular tự động vẽ thêm phần tử mới lên đầu danh sách mà không cần reload trang.
      </div>

      <h3>Bước 3.2: Thiết kế Giao diện Feedback trong app.html</h3>
      <pre><code><!-- src/app/app.html -->
<section class="feedback-section" id="section-feedback">
  <!-- Bảng tóm tắt rating -->
  <div class="feedback-rating-summary">
    <span class="big-score">4.9</span>
    <span class="score-stars">★★★★★</span>
    <span>{{ feedbacks().length }} lượt đánh giá</span>
  </div>

  <!-- Danh sách đánh giá động -->
  <div class="feedback-list">
    @for (fb of feedbacks(); track fb.id) {
      <div class="feedback-card">
        <strong>{{ fb.userName }}</strong>
        <span class="verified-pill">✓ Đã mua hàng</span>
        <div class="feedback-stars">
          @for (star of [1, 2, 3, 4, 5]; track star) {
            <span [class.star-filled]="star &lt;= fb.rating">★</span>
          }
        </div>
        <p>"{{ fb.comment }}"</p>
      </div>
    }
  </div>

  <!-- Form gửi đánh giá mới -->
  <div class="feedback-form-card">
    <input type="text" placeholder="Họ tên của bạn..." [ngModel]="fbUserName()" (ngModelChange)="fbUserName.set($event)" />
    <!-- 5 nút chọn sao trực quan -->
    @for (star of [1, 2, 3, 4, 5]; track star) {
      <button type="button" [class.active]="star &lt;= fbRating()" (click)="setFeedbackRating(star)">★</button>
    }
    <textarea placeholder="Nhận xét chi tiết..." [ngModel]="fbComment()" (ngModelChange)="fbComment.set($event)"></textarea>
    <button type="button" (click)="submitFeedback()">GỬI ĐÁNH GIÁ NGAY ➔</button>
  </div>
</section></code></pre>
      <div class="explain-card">
        <strong>💡 Giải thích bước làm:</strong>
        1. Sử dụng cú pháp mới <code>@for (fb of feedbacks(); track fb.id)</code> thay cho <code>*ngFor</code> cũ.<br>
        2. Dùng <code>[ngModel]</code> và <code>(ngModelChange)</code> liên kết Two-way data binding với Signal.<br>
        3. 5 nút bấm chọn sao có class <code>[class.active]</code> tự đổi màu vàng ngay khi click.
      </div>

      <h2>4. CÁC BƯỚC XÂY DỰNG COMPONENT NEWSLETTER (ĐĂNG KÝ BẢN TIN)</h2>

      <h3>Bước 4.1: Tạo Component độc lập (newsletter.ts)</h3>
      <pre><code>// src/app/shared/components/newsletter/newsletter.ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NEWSLETTER_SUBSCRIBERS } from '../../../data/newsletter.data';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './newsletter.html',
  styleUrl: './newsletter.css'
})
export class Newsletter {
  subscribers = signal&lt;string[]&gt;(NEWSLETTER_SUBSCRIBERS);
  email = signal('');
  isSuccess = signal(false);
  errorMessage = signal('');

  subscribe() {
    const rawEmail = this.email().trim();
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

    // 1. Kiểm tra rỗng
    if (!rawEmail) {
      this.errorMessage.set('Vui lòng nhập địa chỉ email của bạn!');
      return;
    }

    // 2. Kiểm tra định dạng Regex email
    if (!emailRegex.test(rawEmail)) {
      this.errorMessage.set('Địa chỉ email không hợp lệ (Ví dụ: name@gmail.com)!');
      return;
    }

    // 3. Chống đăng ký trùng lặp
    if (this.subscribers().some(sub =&gt; sub.toLowerCase() === rawEmail.toLowerCase())) {
      this.errorMessage.set('Email này đã được đăng ký nhận bản tin trước đó!');
      return;
    }

    // 4. Thêm email mới vào mảng subscribers (data: mảng)
    this.subscribers.update(list =&gt; [rawEmail.toLowerCase(), ...list]);
    this.isSuccess.set(true);
    this.errorMessage.set('');
    this.email.set('');
  }
}</code></pre>
      <div class="explain-card">
        <strong>💡 Giải thích bước làm:</strong>
        1. Tách Newsletter thành Standalone Component riêng biệt trong thư mục <code>src/app/shared/components/newsletter/</code>.<br>
        2. Dùng biểu thức chính quy Regex <code>/^[^\s@]+@[^\s@]+\.[^\s@]+$/</code> để kiểm tra cấu trúc email hợp lệ.<br>
        3. Dùng hàm <code>.some()</code> kiểm tra email đã có trong mảng chưa để chống trùng lặp.
      </div>

      <h3>Bước 4.2: Xây dựng Giao diện Template (newsletter.html)</h3>
      <pre><code><!-- src/app/shared/components/newsletter/newsletter.html -->
<section class="newsletter-section" id="section-newsletter">
  <div class="newsletter-card">
    <div class="newsletter-badge">🎁 VOUCHER 50.000Đ DÀNH RIÊNG CHO BẠN</div>
    <h2 class="newsletter-title">ĐĂNG KÝ NHẬN BẢN TIN CROCS</h2>

    <form class="newsletter-form" (submit)="$event.preventDefault(); subscribe()">
      <div class="newsletter-input-group">
        <input type="email" placeholder="Nhập địa chỉ email..." [ngModel]="email()" (ngModelChange)="email.set($event)" name="newsletterEmail" />
        <button type="submit" class="btn-newsletter-submit">ĐĂNG KÝ</button>
      </div>
    </form>

    @if (isSuccess()) {
      <div class="newsletter-success-box">
        🎉 Đăng ký thành công! Mã ưu đãi &lt;b&gt;CROCSNEW50&lt;/b&gt; (giảm 50.000đ) đã được cấp cho email của bạn.
      </div>
    }

    @if (errorMessage()) {
      <div class="newsletter-error-box">⚠️ {{ errorMessage() }}</div>
    }

    <div class="newsletter-stats">
      👥 Đã có &lt;strong&gt;{{ subscribers().length }}&lt;/strong&gt; khách hàng đăng ký nhận tin
    </div>
  </div>
</section></code></pre>

      <h3>Bước 4.3: Gọi Component vào Trang Chủ app.html</h3>
      <pre><code><!-- src/app/app.html (dòng 359) -->
<app-newsletter />

<!-- src/app/app.ts -->
import { Newsletter } from './shared/components/newsletter/newsletter';

@Component({
  ...
  imports: [Header, ProductCard, BottomNav, DecimalPipe, FormsModule, Newsletter]
})</code></pre>
      <div class="explain-card">
        <strong>💡 Giải thích bước làm:</strong>
        Import component Newsletter vào app.ts và gọi ra giao diện bằng thẻ tùy chỉnh <code>&lt;app-newsletter /&gt;</code>.
      </div>

      <h2>5. HÌNH ẢNH MINH CHỨNG KẾT QUẢ THỰC TẾ TRÊN MÁY (SCREENSHOTS)</h2>

      <div class="figure-box">
        <img src="${b64Img1}" alt="Giao diện Home Mobile" />
        <div class="figure-caption">Hình 1: Toàn bộ giao diện Home Mobile tĩnh hoàn thiện (Khung 430px, Header, Sliders, Products, Feedback, Newsletter, Footer)</div>
      </div>

      <div class="figure-box">
        <img src="${b64Img2}" alt="Feedback & Newsletter" />
        <div class="figure-caption">Hình 2: Cận cảnh 2 thành phần trọng tâm Lab 3: Khu vực Feedback và Component Newsletter</div>
      </div>

      <div class="figure-box">
        <img src="${b64Img3}" alt="Danh sách 12 sản phẩm Crocs" />
        <div class="figure-caption">Hình 3: Danh sách 12 sản phẩm Crocs hiển thị động từ mảng dữ liệu (data: mảng)</div>
      </div>

      <div class="figure-box">
        <img src="${b64Img4}" alt="Tìm kiếm không phân biệt hoa thường" />
        <div class="figure-caption">Hình 4: Tìm kiếm sản phẩm không phân biệt chữ hoa/thường bằng Angular Computed Signal</div>
      </div>

      <h2>6. BẢNG TỔNG HỢP CÁC BƯỚC ĐỂ TRẢ LỜI THẦY CÔ</h2>
      <ul>
        <li><strong>Bước 1:</strong> Khởi tạo mảng dữ liệu mẫu (<code>data: mảng</code>) gồm 3 file: <code>products.data.ts</code>, <code>feedbacks.data.ts</code> và <code>newsletter.data.ts</code>.</li>
        <li><strong>Bước 2:</strong> Xây dựng chức năng Feedback trong <code>app.ts</code> bằng cách dùng Signal <code>feedbacks</code>, viết hàm <code>submitFeedback()</code> kiểm tra dữ liệu và dùng <code>.update(...)</code> chèn đánh giá mới lên đầu mảng.</li>
        <li><strong>Bước 3:</strong> Tách chức năng Newsletter thành Component riêng <code>app-newsletter</code> trong thư mục <code>src/app/shared/components/newsletter/</code>, có hàm <code>subscribe()</code> kiểm tra Regex email và cấp mã giảm giá 50k.</li>
        <li><strong>Bước 4:</strong> Thiết kế template chuẩn Mobile-First 430px, dùng cú pháp mới <code>@for</code> duyệt mảng và gắn sự kiện tương tác mượt mà.</li>
      </ul>

    </div>

  </div>

</body>
</html>`;

fs.writeFileSync(OUTPUT_HTML, htmlContent, 'utf8');
console.log('✓ Successfully created HTML:', OUTPUT_HTML);
