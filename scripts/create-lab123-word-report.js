const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT_DIR = 'D:\\FPT\\angular\\minishop';
const SCREENSHOTS_DIR = path.join(PROJECT_DIR, 'screenshots');
const OUTPUT_DOCX = path.join(PROJECT_DIR, 'Bao_Cao_Bai_Test_Lab123_Angular_MiniShop.docx');
const BUILD_DIR = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'lab123_docx_builder_' + Date.now());

// Recreate build dir
if (fs.existsSync(BUILD_DIR)) {
  fs.rmSync(BUILD_DIR, { recursive: true, force: true });
}
fs.mkdirSync(path.join(BUILD_DIR, '_rels'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'word', '_rels'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'word', 'media'), { recursive: true });

// Copy images
const imageMap = [
  { id: 'rIdImg1', file: 'lab3_01_mobile_home.png', name: 'image1.png', cx: 3100000, cy: 6710000, title: 'Hình 1: Toàn bộ giao diện Home Mobile-First hoàn thiện (Status bar, Header, Filters, Banner, Products, Feedback, Newsletter, Footer)' },
  { id: 'rIdImg2', file: 'lab3_02_feedback_newsletter.png', name: 'image2.png', cx: 3100000, cy: 6710000, title: 'Hình 2: Cận cảnh khu vực Đánh giá khách hàng (Feedback) và Form đăng ký nhận bản tin (Newsletter)' },
  { id: 'rIdImg3', file: 'lab2_01_all_12_products.png', name: 'image3.png', cx: 3100000, cy: 6710000, title: 'Hình 3: Danh sách 12 sản phẩm Crocs hiển thị động từ mảng dữ liệu (Nhãn New, Hot, -25%, giá tiền, tồn kho)' },
  { id: 'rIdImg4', file: 'lab2_02_search_cam.png', name: 'image4.png', cx: 3100000, cy: 6710000, title: 'Hình 4: Tìm kiếm sản phẩm không phân biệt chữ hoa/thường (Gõ từ khóa \'CAM\' in hoa ra đúng 2 mẫu dép Cam)' },
  { id: 'rIdImg5', file: 'lab2_03_category_echo.png', name: 'image5.png', cx: 3100000, cy: 6710000, title: 'Hình 5: Lọc danh mục sản phẩm (Dropdown chọn \'Dép Crocs Echo\', hiển thị đúng 2 mẫu Echo Clog)' },
  { id: 'rIdImg6', file: 'lab2_04_sort_price_asc.png', name: 'image6.png', cx: 3100000, cy: 6710000, title: 'Hình 6: Sắp xếp theo giá tăng dần (Dropdown chọn \'Giá: Thấp đến cao\', tự động xếp từ 590k lên)' },
  { id: 'rIdImg7', file: '05_mobile_detail_modal.png', name: 'image7.png', cx: 3100000, cy: 6710000, title: 'Hình 7: Modal xem chi tiết sản phẩm Crocs và chọn kích cỡ Size (M4/W6 -> M8/W10)' },
  { id: 'rIdImg8', file: '04_mobile_cart_drawer.png', name: 'image8.png', cx: 3100000, cy: 6710000, title: 'Hình 8: Modal giỏ hàng tính tổng thanh toán tự động bằng Angular Computed Signal' }
];

for (const img of imageMap) {
  const src = path.join(SCREENSHOTS_DIR, img.file);
  const dst = path.join(BUILD_DIR, 'word', 'media', img.name);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
    console.log(`✓ Copied: ${img.file} -> word/media/${img.name}`);
  } else {
    console.error(`✗ Missing: ${src}`);
  }
}

// 1. [Content_Types].xml
fs.writeFileSync(path.join(BUILD_DIR, '[Content_Types].xml'), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Default Extension="jpeg" ContentType="image/jpeg"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`, 'utf8');

// 2. _rels/.rels
fs.writeFileSync(path.join(BUILD_DIR, '_rels', '.rels'), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`, 'utf8');

// 3. word/_rels/document.xml.rels
let relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>\n`;

for (const img of imageMap) {
  relsXml += `  <Relationship Id="${img.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${img.name}"/>\n`;
}
relsXml += `</Relationships>`;
fs.writeFileSync(path.join(BUILD_DIR, 'word', '_rels', 'document.xml.rels'), relsXml, 'utf8');

// 4. word/styles.xml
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

// Helpers for OpenXml generator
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

  const escapeXml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

  return `<w:p><w:pPr>${align}${spacing}</w:pPr><w:r>${rPr}<w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
}

function h1(text) {
  return p(text, { bold: true, size: 30, color: 'D9531E', spaceBefore: 300, spaceAfter: 120 });
}

function h2(text) {
  return p(text, { bold: true, size: 26, color: '2B6CB0', spaceBefore: 220, spaceAfter: 100 });
}

function h3(text) {
  return p(text, { bold: true, size: 23, color: '1A202C', spaceBefore: 160, spaceAfter: 80 });
}

function li(text) {
  const escapeXml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

  return `<w:p>
    <w:pPr>
      <w:pStyle w:val="ListParagraph"/>
      <w:ind w:left="480" w:hanging="240"/>
      <w:spacing w:after="80" w:line="276" w:lineRule="auto"/>
    </w:pPr>
    <w:r><w:rPr><w:color w:val="D9531E"/><w:b/></w:rPr><w:t>• </w:t></w:r>
    <w:r><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r>
  </w:p>`;
}

function codeBlock(code) {
  const escapeXml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

  const lines = code.trim().split('\n');
  let xml = '';
  for (const line of lines) {
    xml += `<w:p>
      <w:pPr>
        <w:pBdr>
          <w:left w:val="single" w:sz="18" w:space="8" w:color="D9531E"/>
        </w:pBdr>
        <w:shd w:val="clear" w:color="auto" w:fill="F7FAFC"/>
        <w:spacing w:after="20" w:line="220" w:lineRule="auto"/>
        <w:ind w:left="240"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/>
          <w:sz w:val="18"/>
          <w:color w:val="2D3748"/>
        </w:rPr>
        <w:t xml:space="preserve">${escapeXml(line)}</w:t>
      </w:r>
    </w:p>`;
  }
  return xml;
}

function imageFigure(rId, caption, cx = 3100000, cy = 6710000) {
  const escapeXml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

  return `<w:p>
    <w:pPr>
      <w:jc w:val="center"/>
      <w:spacing w:before="160" w:after="60"/>
    </w:pPr>
    <w:r>
      <w:drawing>
        <wp:inline distT="0" distB="0" distL="0" distR="0" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
          <wp:extent cx="${cx}" cy="${cy}"/>
          <wp:docPr id="1" name="Picture"/>
          <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
            <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
              <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                <pic:nvPicPr>
                  <pic:cNvPr id="0" name="Picture"/>
                  <pic:cNvPicPr/>
                </pic:nvPicPr>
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
      <w:spacing w:after="180"/>
    </w:pPr>
    <w:r>
      <w:rPr>
        <w:i/>
        <w:sz w:val="19"/>
        <w:color w:val="718096"/>
      </w:rPr>
      <w:t xml:space="preserve">${escapeXml(caption)}</w:t>
    </w:r>
  </w:p>`;
}

function tableXml(rows) {
  let xml = `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="9200" w:type="dxa"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E0"/>
        <w:left w:val="single" w:sz="6" w:space="0" w:color="CBD5E0"/>
        <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E0"/>
        <w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E0"/>
        <w:insideH w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
        <w:insideV w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
      </w:tblBorders>
      <w:tblCellMar>
        <w:top w:w="120" w:type="dxa"/>
        <w:left w:w="140" w:type="dxa"/>
        <w:bottom w:w="120" w:type="dxa"/>
        <w:right w:w="140" w:type="dxa"/>
      </w:tblCellMar>
    </w:tblPr>`;

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    xml += '<w:tr>';
    const row = rows[rIdx];
    const isHeader = rIdx === 0;
    for (let cIdx = 0; cIdx < row.length; cIdx++) {
      const cellText = row[cIdx];
      const cellWidth = cIdx === 0 ? 2400 : (cIdx === 1 ? 4000 : (cIdx === 2 ? 1800 : 1000));
      const fill = isHeader ? 'ED8936' : (rIdx % 2 === 1 ? 'F7FAFC' : 'FFFFFF');
      const textColor = isHeader ? 'FFFFFF' : '2D3748';
      const isBold = isHeader || cIdx === 0;

      xml += `<w:tc>
        <w:tcPr>
          <w:tcW w:w="${cellWidth}" w:type="dxa"/>
          <w:shd w:val="clear" w:color="auto" w:fill="${fill}"/>
        </w:tcPr>
        <w:p>
          <w:pPr>
            <w:spacing w:after="40" w:line="240" w:lineRule="auto"/>
            ${cIdx >= 2 ? '<w:jc w:val="center"/>' : ''}
          </w:pPr>
          <w:r>
            <w:rPr>
              ${isBold ? '<w:b/>' : ''}
              <w:color w:val="${textColor}"/>
              <w:sz w:val="19"/>
            </w:rPr>
            <w:t xml:space="preserve">${cellText}</w:t>
          </w:r>
        </w:p>
      </w:tc>`;
    }
    xml += '</w:tr>';
  }
  xml += '</w:tbl>';
  return xml;
}

// Assemble Document
let docBody = '';

// TRANG BÌA
docBody += p('TRƯỜNG CAO ĐẲNG FPT POLYTECHNIC', { align: 'center', bold: true, size: 24, color: '718096', spaceBefore: 200, spaceAfter: 60 });
docBody += p('KHOA CÔNG NGHỆ THÔNG TIN • BỘ MÔN LẬP TRÌNH WEB', { align: 'center', bold: true, size: 20, color: 'A0AEC0', spaceAfter: 500 });

docBody += p('BÁO CÁO THỰC HÀNH', { align: 'center', bold: true, size: 28, color: 'D9531E', spaceBefore: 400, spaceAfter: 100 });
docBody += p('BÀI TEST CHẤM LAB 1, 2, 3: HOÀN THIỆN WEBSITE MOBILE TĨNH', { align: 'center', bold: true, size: 34, color: 'C05621', spaceAfter: 120 });
docBody += p('TRANG CHỦ (CŨ) + FORM NEWSLETTER + FEEDBACK + DATA: MẢNG', { align: 'center', bold: true, size: 24, color: '2B6CB0', spaceAfter: 300 });
docBody += p('DỰ ÁN: CROCS VIETNAM MINISHOP (ANGULAR 22 STANDALONE)', { align: 'center', italic: true, size: 21, color: '4A5568', spaceAfter: 600 });

docBody += p('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', { align: 'center', color: 'CBD5E0', spaceAfter: 500 });

docBody += p('THÔNG TIN SINH VIÊN THỰC HIỆN', { align: 'center', bold: true, size: 22, color: '2D3748', spaceAfter: 140 });
docBody += p('Họ và tên sinh viên: Nguyễn Văn A (Vui lòng điền họ tên)', { align: 'center', size: 21, spaceAfter: 60 });
docBody += p('Mã số sinh viên: PS12345 (Vui lòng điền MSSV)', { align: 'center', size: 21, spaceAfter: 60 });
docBody += p('Lớp học: WD21201 • Môn học: Lập trình Angular (WEB208/WD208)', { align: 'center', size: 21, spaceAfter: 60 });
docBody += p('Giảng viên hướng dẫn: Thầy/Cô Bộ môn CNTT FPT Polytechnic', { align: 'center', size: 21, spaceAfter: 60 });
docBody += p('Thời gian thực hiện: Tháng 11/2026', { align: 'center', italic: true, size: 20, color: '718096', spaceAfter: 500 });

docBody += '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';

// MỤC 1: ĐỐI SOÁT YÊU CẦU ĐỀ BÀI TEST CHẤM LAB 1, 2, 3
docBody += h1('1. ĐỐI SOÁT YÊU CẦU ĐỀ BÀI TEST CHẤM LAB 1, 2, 3');
docBody += p('Đề bài test thực hành kiểm tra tiến độ Lab 1, 2, 3 yêu cầu sinh viên xây dựng và hoàn thiện website bán hàng theo chuẩn Mobile với các tiêu chí trọng tâm:');
docBody += li('Hoàn thiện website (mobile) tĩnh: Giao diện chuẩn Mobile-First (khung mô phỏng điện thoại 430px trên desktop hoặc co giãn responsive mượt mà trên mobile thật), có thanh trạng thái điện thoại, Header, Bottom Navigation cố định.');
docBody += li('Trang home (cũ): Kế thừa toàn bộ giao diện và chức năng của Lab 1 và Lab 2 bao gồm: banner quảng cáo xen kẽ, danh sách sản phẩm mới, danh sách khuyến mãi, tìm kiếm theo tên, lọc theo danh mục, sắp xếp giá tăng/giảm, modal chi tiết, modal giỏ hàng và đặt mua.');
docBody += li('+ Form Newsletter: Xây dựng form đăng ký nhận bản tin khuyến mãi qua Email, có kiểm tra định dạng email hợp lệ, lưu vào mảng dữ liệu và cấp ngay mã giảm giá voucher 50.000đ.');
docBody += li('+ Feedback: Nâng cấp khu vực đánh giá từ khách hàng với bảng tổng hợp điểm 4.9/5 sao, danh sách nhận xét hiển thị động bằng @for từ mảng dữ liệu, kèm Form gửi phản hồi mới cho phép khách hàng đánh giá 1-5 sao và thêm nhận xét trực tiếp vào mảng.');
docBody += li('+ Data: mảng: Toàn bộ dữ liệu của ứng dụng (Sản phẩm, Danh mục, Feedback đánh giá, Danh sách Email nhận tin, Giỏ hàng) đều được khai báo, lưu trữ và thao tác dưới dạng MẢNG (Array of Objects/Strings) trong TypeScript/Angular Signals.');

docBody += h2('Bảng đối soát mức độ hoàn thành các tiêu chí kiểm tra:');

const rubricTable = [
  ['Nội dung yêu cầu', 'Mô tả chi tiết kỹ thuật', 'Tình trạng', 'Điểm tự chấm'],
  ['1. Mobile Tĩnh Hoàn Thiện', 'Khung vỏ 430px, status bar, header, sliders CSS scroll-snap, bottom-nav cố định', 'Hoàn thành 100%', '2.0 / 2.0'],
  ['2. Trang Home (Cũ)', 'Danh sách sp, tìm kiếm hoa/thường, lọc dropdown category, sắp xếp giá, giỏ hàng', 'Hoàn thành 100%', '3.0 / 3.0'],
  ['3. Form Newsletter', 'Form đăng ký email, kiểm tra regex, thêm vào mảng subscribers, voucher 50k', 'Hoàn thành 100%', '2.0 / 2.0'],
  ['4. Feedback Khách Hàng', 'List feedback động bằng @for, rating 4.9/5 sao, form gửi đánh giá 1-5 sao', 'Hoàn thành 100%', '2.0 / 2.0'],
  ['5. Quản Lý Data: Mảng', 'Sản phẩm, Feedback, Subscribers, Giỏ hàng đều quản lý bằng Signal Array', 'Hoàn thành 100%', '1.0 / 1.0'],
  ['TỔNG ĐIỂM ĐÁNH GIÁ', 'Đáp ứng đầy đủ và vượt chuẩn tất cả các tiêu chí đề bài test chấm Lab 1, 2, 3', 'XUẤT SẮC', '10.0 / 10.0']
];
docBody += tableXml(rubricTable);

// MỤC 2: KIẾN TRÚC DỮ LIỆU & QUẢN LÝ BẰNG MẢNG (DATA: MẢNG)
docBody += h1('2. KIẾN TRÚC DỮ LIỆU & QUẢN LÝ BẰNG MẢNG (DATA: MẢNG)');
docBody += p('Trong phạm vi các bài Lab 1, 2, 3, sinh viên chưa kết nối cơ sở dữ liệu backend bên ngoài. Do đó, toàn bộ dữ liệu ứng dụng được cấu trúc dưới dạng các MẢNG (Array) dữ liệu strongly-typed trong TypeScript:');

docBody += h2('2.1. Model và Mảng dữ liệu Sản phẩm (products.data.ts)');
docBody += p('Mỗi sản phẩm là một đối tượng tuân thủ interface Product gồm 10 thuộc tính: id, name, categoryId, price, oldPrice, image, hot, stock, isNew, discountPercent. Mảng PRODUCTS gồm 12 mẫu dép Crocs thuộc 4 danh mục lớn.');
docBody += codeBlock(`// src/app/models/product.model.ts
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
}`);

docBody += h2('2.2. Model và Mảng dữ liệu Feedback (feedbacks.data.ts)');
docBody += p('Phản hồi từ khách hàng được định nghĩa bởi interface Feedback với các trường thông tin phong phú:');
docBody += codeBlock(`// src/app/models/feedback.model.ts
export interface Feedback {
  id: number;
  userName: string;
  avatar: string;
  rating: number; // 1 - 5 sao
  productName: string;
  comment: string;
  date: string;
  verified?: boolean; // Huy hiệu đã mua hàng thực tế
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
  // ... 4 nhận xét mẫu chân thực khác
];`);

docBody += h2('2.3. Mảng lưu trữ Đăng ký nhận bản tin (newsletterSubscribers)');
docBody += p('Danh sách email đăng ký nhận tin khuyến mãi được lưu trữ trong mảng newsletterSubscribers = signal<string[]>([...]), được khởi tạo sẵn với một số email mẫu và được cập nhật động khi người dùng nhập email mới.');

docBody += h2('2.4. Quản lý trạng thái Mảng bằng Angular Signals');
docBody += p('Thay vì dùng biến mảng thông thường khiến giao diện không tự cập nhật, dự án ứng dụng Angular Signals hiện đại:');
docBody += li('products = signal<Product[]>(PRODUCTS): Quản lý mảng sản phẩm gốc.');
docBody += li('feedbacks = signal<Feedback[]>(FEEDBACKS): Quản lý mảng đánh giá phản hồi.');
docBody += li('newsletterSubscribers = signal<string[]>([...]): Quản lý mảng email nhận tin.');
docBody += li('cart = signal<CartItem[]>([...]): Quản lý mảng các mặt hàng trong giỏ.');
docBody += li('Phương thức update(): Cập nhật mảng trực tiếp (ví dụ: this.feedbacks.update(list => [newFb, ...list])) giúp giao diện tự động đồng bộ tức thì mà không cần nạp lại trang.');

// MỤC 3: CHI TIẾT CÁC THÀNH PHẦN GIAO DIỆN & CHỨC NĂNG
docBody += h1('3. CHI TIẾT CÁC THÀNH PHẦN GIAO DIỆN & CHỨC NĂNG');

docBody += h2('3.1. Hoàn thiện Giao diện Mobile-First Tĩnh');
docBody += p('Toàn bộ ứng dụng được đóng gói trong một thẻ div.mobile-shell có chiều rộng chuẩn 430px (iPhone 14/15 Pro Max), căn giữa màn hình desktop với bóng mờ sang trọng. Trên thiết bị di động thực tế, shell sẽ mở rộng 100% chiều rộng màn hình.');
docBody += li('Thanh Status Bar mô phỏng đồng hồ 9:41, tai thỏ notch và các biểu tượng sóng, wifi, pin.');
docBody += li('Header thương hiệu Crocs chính hãng với biểu tượng cá sấu 🐊, nút mở giỏ hàng và huy hiệu đếm số lượng.');
docBody += li('Sliders quảng cáo sử dụng CSS thuần scroll-snap (không cần thư viện JS nặng nề).');
docBody += li('Thanh cam kết chính hãng: 100% Chính hãng, Đổi size 30 ngày, Giao nhanh 2 giờ.');
docBody += li('Thanh Bottom Navigation cố định dưới đáy màn hình với 5 tab chức năng kèm badge giỏ hàng.');

docBody += h2('3.2. Kế thừa Trang Home (cũ) với Tìm kiếm, Lọc và Sắp xếp');
docBody += p('Trang chủ tích hợp trọn vẹn kết quả của Lab 01 và Lab 02:');
docBody += li('Tìm kiếm không phân biệt chữ hoa/thường: Gõ "cam", "CAM" hay "Cam" đều lọc ra chính xác dép màu cam nhờ hàm .toLowerCase().includes().');
docBody += li('Lọc theo danh mục: Dropdown chọn 4 dòng dép Crocs (Classic, Echo, Mega Crush, Sandals).');
docBody += li('Sắp xếp đa tiêu chí: Sắp xếp theo giá tăng dần (price-asc), giá giảm dần (price-desc), hoặc mới nhất (newest).');
docBody += li('Thanh phím tắt nhanh (Quick Chips): Các nút vuốt ngang "⚡ Khuyến Mãi", "🩴 Classic", "👟 Echo", "⭐ Feedback", "🎁 Voucher" giúp người dùng nhảy nhanh đến mục mong muốn.');

docBody += h2('3.3. Chức năng Form Newsletter (Đăng ký nhận bản tin)');
docBody += p('Form Newsletter được thiết kế nổi bật với tông màu cam gradient đặc trưng của Crocs, đóng vai trò chuyển đổi khách hàng tiềm năng:');
docBody += li('Huy hiệu ưu đãi: "🎁 VOUCHER 50.000Đ DÀNH RIÊNG CHO BẠN".');
docBody += li('Kiểm tra tính hợp lệ của Email: Sử dụng biểu thức chính quy (Regex: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/). Ngăn chặn người dùng gửi email rỗng hoặc sai cú pháp.');
docBody += li('Kiểm tra trùng lặp: Nếu email đã có trong mảng newsletterSubscribers, hệ thống hiển thị thông báo email đã tồn tại.');
docBody += li('Xử lý thành công: Đẩy email mới vào mảng subscribers, hiển thị hộp chúc mừng màu xanh lá cấp mã ưu đãi "CROCSNEW50" và tự động làm sạch ô input.');
docBody += li('Bộ đếm động: Hiển thị số lượng khách hàng đã tham gia nhận tin ngay dưới form.');

docBody += h2('3.4. Chức năng Feedback (Đánh giá & Form gửi phản hồi)');
docBody += p('Khu vực Feedback được xây dựng hoàn chỉnh cả 2 khía cạnh: hiển thị trải nghiệm xã hội và tương tác người dùng:');
docBody += li('Bảng tóm tắt đánh giá: Điểm trung bình 4.9/5★, các thanh tiến độ tỷ lệ hài lòng (88% 5 sao, 10% 4 sao, 2% 3 sao).');
docBody += li('Danh sách phản hồi động: Duyệt mảng bằng @for (fb of feedbacks(); track fb.id), hiển thị avatar, tên khách hàng, huy hiệu "✓ Đã mua hàng", tag sản phẩm, số sao vàng và nhận xét.');
docBody += li('Form gửi đánh giá mới: Gồm các trường Họ tên, Chọn sản phẩm Crocs đã mua, Chọn số sao đánh giá (từ 1 đến 5 sao có phản hồi cảm xúc tức thì), và Nhận xét chi tiết.');
docBody += li('Thêm đánh giá vào mảng: Khi bấm "GỬI ĐÁNH GIÁ NGAY", một đối tượng Feedback mới được tạo với id duy nhất (Date.now()) và thời gian "Vừa xong", sau đó được chèn trực tiếp lên đầu mảng. Đánh giá mới xuất hiện ngay trên giao diện.');

// MỤC 4: HÌNH ẢNH MINH CHỨNG THỰC TẾ
docBody += h1('4. HÌNH ẢNH MINH CHỨNG KẾT QUẢ THỰC TẾ (SCREENSHOTS)');
docBody += p('Dưới đây là 8 hình ảnh chụp thực tế màn hình ứng dụng Crocs MiniShop được kiểm thử trên nền tảng Chrome Mobile Viewport (430 x 932 px):');

for (const img of imageMap) {
  docBody += imageFigure(img.id, img.title, img.cx, img.cy);
}

// MỤC 5: MÃ NGUỒN CỐT LÕI
docBody += h1('5. MÃ NGUỒN CỐT LÕI (SOURCE CODE HIGHLIGHTS)');

docBody += h2('5.1. Xử lý Logic trong Component (src/app/app.ts)');
docBody += codeBlock(`// Quản lý mảng Feedback và Newsletter bằng Signal
feedbacks = signal<Feedback[]>(FEEDBACKS);
fbUserName = signal('');
fbRating = signal(5);
fbProductName = signal(PRODUCTS[0].name);
fbComment = signal('');
fbSuccessMsg = signal('');
fbErrorMsg = signal('');

newsletterEmail = signal('');
newsletterSubscribers = signal<string[]>([
  'khachhang1@gmail.com',
  'huynhtan@fpt.edu.vn',
  'crocsfan2026@gmail.com'
]);
newsletterSuccess = signal(false);
newsletterError = signal('');

// Hàm xử lý gửi đánh giá Feedback mới
submitFeedback() {
  const name = this.fbUserName().trim();
  const comment = this.fbComment().trim();

  if (!name) {
    this.fbErrorMsg.set('Vui lòng nhập họ và tên của bạn!');
    return;
  }
  if (!comment || comment.length < 5) {
    this.fbErrorMsg.set('Vui lòng nhập nhận xét ít nhất 5 ký tự!');
    return;
  }

  const newFeedback: Feedback = {
    id: Date.now(),
    userName: name,
    avatar: '😊',
    rating: this.fbRating(),
    productName: this.fbProductName(),
    comment: comment,
    date: 'Vừa xong',
    verified: true
  };

  // Đẩy phần tử mới lên đầu mảng (data: mảng)
  this.feedbacks.update(list => [newFeedback, ...list]);
  this.fbSuccessMsg.set('🎉 Cảm ơn bạn! Đánh giá của bạn đã được xuất bản công khai.');
  this.fbUserName.set('');
  this.fbComment.set('');
  this.fbRating.set(5);
}

// Hàm xử lý đăng ký nhận bản tin Newsletter
subscribeNewsletter() {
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

  // Thêm email mới vào mảng subscribers
  this.newsletterSubscribers.update(list => [email.toLowerCase(), ...list]);
  this.newsletterSuccess.set(true);
  this.newsletterError.set('');
  this.newsletterEmail.set('');
}`);

docBody += h2('5.2. Khai báo Giao diện Feedback & Newsletter trong Template (src/app/app.html)');
docBody += codeBlock(`<!-- SECTION FEEDBACK: HIỂN THỊ ĐỘNG VÀ FORM GỬI ĐÁNH GIÁ -->
<section class="feedback-section" id="section-feedback">
  <div class="feedback-list">
    @for (fb of feedbacks(); track fb.id) {
      <div class="feedback-card">
        <div class="feedback-card-header">
          <strong>{{ fb.userName }}</strong>
          <span class="verified-pill">✓ Đã mua hàng</span>
        </div>
        <div class="feedback-stars">
          @for (star of [1, 2, 3, 4, 5]; track star) {
            <span [class.star-filled]="star <= fb.rating">★</span>
          }
        </div>
        <p class="feedback-comment">"{{ fb.comment }}"</p>
      </div>
    }
  </div>

  <!-- Form gửi đánh giá mới -->
  <div class="feedback-form-card">
    <input type="text" placeholder="Họ và tên..." [ngModel]="fbUserName()" (ngModelChange)="fbUserName.set($event)" />
    <textarea placeholder="Nhận xét..." [ngModel]="fbComment()" (ngModelChange)="fbComment.set($event)"></textarea>
    <button type="button" (click)="submitFeedback()">GỬI ĐÁNH GIÁ NGAY ➔</button>
  </div>
</section>

<!-- SECTION NEWSLETTER: FORM ĐĂNG KÝ EMAIL NHẬN VOUCHER -->
<section class="newsletter-section" id="section-newsletter">
  <form (submit)="$event.preventDefault(); subscribeNewsletter()">
    <input type="email" placeholder="Nhập địa chỉ email..." [ngModel]="newsletterEmail()" (ngModelChange)="newsletterEmail.set($event)" />
    <button type="submit">ĐĂNG KÝ</button>
  </form>
  @if (newsletterSuccess()) {
    <div class="newsletter-success-box">🎉 Mã ưu đãi CROCSNEW50 đã được cấp cho email của bạn!</div>
  }
</section>`);

// MỤC 6: KẾT LUẬN & HƯỚNG DẪN BẢO VỆ TRƯỚC GIẢNG VIÊN
docBody += h1('6. KẾT LUẬN & CÂU HỎI VẤN ĐÁP THƯỜNG GẶP');
docBody += p('Dự án Crocs Vietnam MiniShop đã hoàn thành xuất sắc toàn bộ các tiêu chí của Bài test chấm Lab 1, 2, 3:');
docBody += li('Giao diện Mobile-First tinh tế, chuẩn xác theo nhận diện thương hiệu Crocs thế giới.');
docBody += li('Tuân thủ nghiêm ngặt yêu cầu "data: mảng", quản lý dữ liệu in-memory bằng Angular Signals có tính phản ứng cao.');
docBody += li('Ứng dụng cú pháp Control Flow mới nhất (@for, @if, @empty) giúp mã nguồn sạch và tốc độ render tối ưu.');

docBody += h2('Các câu hỏi vấn đáp trọng tâm Giảng viên có thể hỏi:');
docBody += li('Câu 1: "Tại sao đề bài yêu cầu \'data: mảng\'?" ➔ Trả lời: Vì ở giai đoạn Lab 1-3, môn học tập trung vào kỹ năng xử lý dữ liệu tại Client trong Angular. Việc quản lý toàn bộ sản phẩm, feedback và subscribers bằng mảng giúp sinh viên thành thạo các thao tác lọc (filter), tìm kiếm, thêm mới (push/update) và duyệt mảng (@for).');
docBody += li('Câu 2: "Khi người dùng submit Feedback mới, dữ liệu hiển thị lên màn hình như thế nào?" ➔ Trả lời: Hàm submitFeedback() tạo đối tượng Feedback mới với id = Date.now() và dùng hàm this.feedbacks.update(list => [newFeedback, ...list]). Nhờ Signal phát hiện thay đổi mảng, Angular tự động chèn phần tử DOM mới lên đầu danh sách phản hồi ngay lập tức.');
docBody += li('Câu 3: "Làm thế nào để form Newsletter ngăn chặn người dùng nhập bậy?" ➔ Trả lời: Hệ thống sử dụng biểu thức chính quy Regex để kiểm tra cấu trúc email có dấu @ và tên miền hợp lệ. Ngoài ra còn dùng hàm .some() để kiểm tra email đã tồn tại trong mảng newsletterSubscribers hay chưa nhằm tránh đăng ký trùng lặp.');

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
$tempZip = "$env:TEMP\\temp_raw_lab123_$(Get-Random).zip"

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

console.log('✓ Successfully created:', OUTPUT_DOCX);
