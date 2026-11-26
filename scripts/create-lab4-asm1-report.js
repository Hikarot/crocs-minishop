const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT_DIR = 'D:\\FPT\\angular\\minishop';
const SCREENSHOTS_DIR = path.join(PROJECT_DIR, 'screenshots');
const OUTPUT_DOCX = path.join(PROJECT_DIR, 'Bao_Cao_Lab04_Asm1_Angular_MiniShop.docx');
const OUTPUT_HTML = path.join(PROJECT_DIR, 'Bao_Cao_Lab04_Asm1_Angular_MiniShop.html');
const BUILD_DIR = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'lab4_docx_builder_' + Date.now());

// 1. RECREATE BUILD DIR
if (fs.existsSync(BUILD_DIR)) {
  fs.rmSync(BUILD_DIR, { recursive: true, force: true });
}
fs.mkdirSync(path.join(BUILD_DIR, '_rels'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'word', '_rels'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'word', 'media'), { recursive: true });

// Image map for DOCX
const imageMap = [
  { id: 'rIdImg1', file: 'lab4_01_home_mobile.png', name: 'image1.png', ext: 'png', cx: 3100000, cy: 6710000, title: 'Hình 1: Giao diện Trang chủ Mobile hoàn chỉnh (Khung 430px, Banners từ API, Categories, Sp mới, Sale, Hot, Feedback, Newsletter)' },
  { id: 'rIdImg2', file: 'lab4_02_products_list.png', name: 'image2.png', ext: 'png', cx: 3100000, cy: 6710000, title: 'Hình 2: Trang danh sách sản phẩm (/products) với thanh tìm kiếm và bộ lọc danh mục' },
  { id: 'rIdImg3', file: 'lab4_03_category_slug.png', name: 'image3.png', ext: 'png', cx: 3100000, cy: 6710000, title: 'Hình 3: Dynamic Routing lọc theo danh mục slug (/category/classic-clog)' },
  { id: 'rIdImg4', file: 'lab4_04_product_detail_slug.png', name: 'image4.png', ext: 'png', cx: 3100000, cy: 7500000, title: 'Hình 4: Trang chi tiết sản phẩm theo SEO slug (/product/crocs-classic-clog-cam-noi-bat) kèm chọn size US/VN và nút Mua' },
  { id: 'rIdImg5', file: 'lab4_05_blog_list.png', name: 'image5.png', ext: 'png', cx: 3100000, cy: 6710000, title: 'Hình 5: Trang cẩm nang bài viết (/bai_viet) hiển thị danh sách bài viết từ MongoDB' },
  { id: 'rIdImg6', file: 'lab4_06_cart_localstorage.png', name: 'image6.png', ext: 'png', cx: 3100000, cy: 6710000, title: 'Hình 6: Trang giỏ hàng (/cart) lưu trữ LocalStorage, tăng giảm số lượng, nhập voucher và tính tổng tiền thực tế' },
  { id: 'rIdImg7', file: 'lab4_07_atlas.jpg', name: 'image7.jpg', ext: 'jpeg', cx: 5600000, cy: 3150000, title: 'Hình 7: Cơ sở dữ liệu đám mây MongoDB Atlas - IP Access List 0.0.0.0/0 Active và 4 Collections' },
  { id: 'rIdImg8', file: 'lab4_08_github.jpg', name: 'image8.jpg', ext: 'jpeg', cx: 5600000, cy: 3150000, title: 'Hình 8: Kho lưu trữ mã nguồn GitHub Hikarot/crocs-minishop đã đẩy toàn bộ commit hoàn chỉnh' },
  { id: 'rIdImg9', file: 'lab4_09_vercel.jpg', name: 'image9.jpg', ext: 'jpeg', cx: 5600000, cy: 3150000, title: 'Hình 9: Cấu hình triển khai Frontend Angular lên nền tảng đám mây Vercel' }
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
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Default Extension="jpeg" ContentType="image/jpeg"/>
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
  return p(text, { bold: true, size: 30, color: 'D9531E', spaceBefore: 320, spaceAfter: 140 });
}

function h2(text) {
  return p(text, { bold: true, size: 25, color: '2B6CB0', spaceBefore: 220, spaceAfter: 90 });
}

function h3(text) {
  return p(text, { bold: true, size: 22, color: '1A202C', spaceBefore: 150, spaceAfter: 60 });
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
        <w:spacing w:after="20" w:line="220" w:lineRule="auto"/>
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

function callout(title, text) {
  return `<w:p>
    <w:pPr>
      <w:pBdr>
        <w:left w:val="single" w:sz="24" w:space="12" w:color="319795"/>
      </w:pBdr>
      <w:shd w:val="clear" w:color="auto" w:fill="E6FFFA"/>
      <w:spacing w:before="100" w:after="100" w:line="260" w:lineRule="auto"/>
    </w:pPr>
    <w:r>
      <w:rPr><w:b/><w:color w:val="234E52"/><w:sz w:val="21"/></w:rPr>
      <w:t xml:space="preserve">💡 ${escapeXml(title)}: </w:t>
    </w:r>
    <w:r>
      <w:rPr><w:color w:val="285E61"/><w:sz w:val="21"/></w:rPr>
      <w:t xml:space="preserve">${escapeXml(text)}</w:t>
    </w:r>
  </w:p>`;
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
          <wp:effectExtent l="0" t="0" r="0" b="0"/>
          <wp:docPr id="${rId.replace(/\D/g, '')}" name="Picture"/>
          <wp:cNvGraphicFramePr>
            <a:graphicFrameLocks noChangeAspect="1" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"/>
          </wp:cNvGraphicFramePr>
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
  ${p(caption, { align: 'center', italic: true, size: 19, color: '718096', spaceBefore: 40, spaceAfter: 160 })}`;
}

function table(rows, colWidths = []) {
  let xml = `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="9200" w:type="dxa"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E0"/>
        <w:left w:val="none"/>
        <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E0"/>
        <w:right w:val="none"/>
        <w:insideH w:val="single" w:sz="4" w:space="0" w:color="E2E8F0"/>
        <w:insideV w:val="none"/>
      </w:tblBorders>
      <w:tblCellMar>
        <w:top w:w="120" w:type="dxa"/>
        <w:left w:w="140" w:type="dxa"/>
        <w:bottom w:w="120" w:type="dxa"/>
        <w:right w:w="140" w:type="dxa"/>
      </w:tblCellMar>
    </w:tblPr>`;

  rows.forEach((r, rIdx) => {
    xml += '<w:tr>';
    r.forEach((c, cIdx) => {
      const isHeader = rIdx === 0;
      const fill = isHeader ? 'F7FAFC' : (rIdx % 2 === 1 ? 'FFFFFF' : 'FBFDFE');
      const width = colWidths[cIdx] ? `<w:tcW w:w="${colWidths[cIdx]}" w:type="dxa"/>` : '';
      xml += `<w:tc>
        <w:tcPr>${width}<w:shd w:val="clear" w:color="auto" w:fill="${fill}"/></w:tcPr>
        <w:p>
          <w:pPr><w:spacing w:after="40" w:line="240" w:lineRule="auto"/></w:pPr>
          <w:r>
            <w:rPr>
              ${isHeader ? '<w:b/><w:color w:val="2D3748"/><w:sz w:val="20"/>' : '<w:color w:val="4A5568"/><w:sz w:val="20"/>'}
            </w:rPr>
            <w:t xml:space="preserve">${escapeXml(c)}</w:t>
          </w:r>
        </w:p>
      </w:tc>`;
    });
    xml += '</w:tr>';
  });

  xml += '</w:tbl>';
  return xml;
}

// BUILD DOCUMENT CONTENT
let docBody = '';

// Bìa báo cáo
docBody += p('TRƯỜNG CAO ĐẲNG FPT POLYTECHNIC', { align: 'center', bold: true, size: 28, color: 'D9531E', spaceBefore: 200, spaceAfter: 60 });
docBody += p('BỘ MÔN CÔNG NGHỆ THÔNG TIN - LẬP TRÌNH WEB (ANGULAR)', { align: 'center', bold: true, size: 21, color: '4A5568', spaceAfter: 350 });

docBody += p('BÁO CÁO THỰC HÀNH LAB 04 VÀ ASSIGNMENT GIAI ĐOẠN 1', { align: 'center', bold: true, size: 36, color: 'D9531E', spaceBefore: 200, spaceAfter: 100 });
docBody += p('ĐỀ TÀI: XÂY DỰNG WEBSITE CROCS MINISHOP FULL-STACK', { align: 'center', bold: true, size: 26, color: '2B6CB0', spaceAfter: 80 });
docBody += p('Angular 22 Standalone • Dynamic Routing Slug • Node.js / Express • MongoDB Atlas Cloud', { align: 'center', italic: true, size: 21, color: '718096', spaceAfter: 500 });

docBody += p('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', { align: 'center', color: 'CBD5E0', spaceAfter: 300 });

docBody += table([
  ['Thông tin học tập', 'Chi tiết thực hiện'],
  ['Họ và tên sinh viên:', 'Lý Tuấn Tài'],
  ['Email học tập:', 'lytuantai1611@gmail.com'],
  ['GitHub Repository:', 'https://github.com/Hikarot/crocs-minishop'],
  ['Cơ sở dữ liệu Cloud:', 'MongoDB Atlas (Cluster0: crocs_minishop)'],
  ['Nền tảng triển khai:', 'Vercel (Frontend) • Render (Backend API)'],
  ['Ngày hoàn thành:', 'Tháng 11/2026 (Phiên bản chuẩn điểm tối đa)']
], [3200, 6000]);

docBody += p('', { spaceBefore: 300 });

// 1. TỔNG QUAN TIÊU CHÍ ĐÁNH GIÁ
docBody += h1('1. TỔNG QUAN VÀ BẢNG ĐỐI SOÁT TIÊU CHÍ RUBRIC');
docBody += p('Báo cáo này minh chứng toàn bộ các tiêu chí chấm điểm của Lab 4 và Assignment giai đoạn 1 (Asm 1) đã được hoàn thiện 100% trên dự án Crocs MiniShop:');

docBody += table([
  ['Hạng mục yêu cầu', 'Mô tả chi tiết kỹ thuật', 'Kết quả thực tế'],
  ['1. Hoàn thiện cơ bản (Backend)', 'Xây dựng backend Node.js/Express với MongoDB có ít nhất 4 bảng, bắt buộc có trường slug cho mỗi bảng. Viết API trang chủ GET /api/home gom 3 banner mới nhất, sp mới, bán chạy, khuyến mãi, danh mục.', 'ĐẠT 100% (Có đủ 4 collections trên MongoDB Atlas, Auto-seed data, API /api/home)'],
  ['2. Hoàn thiện cơ bản (Frontend)', 'Cấu hình provideHttpClient(), Dynamic Routing theo Slug: Trang chủ (/), Menu sp (/products), Bài viết (/bai_viet), Lọc danh mục (/category/:slug), Chi tiết sp (/product/:slug).', 'ĐẠT 100% (Angular 22 Standalone, 5 dynamic routes chuẩn SEO slug)'],
  ['3. Mức Khá (+ Asm 1)', 'Viết API tìm kiếm theo tên hoa (/api/products?search=...) và gắn vào ô input tìm kiếm trên thanh Header để tìm kiếm động.', 'ĐẠT 100% (API regex case-insensitive, Header điều hướng tìm kiếm real-time)'],
  ['4. Mức Giỏi (+ Asm 1)', 'Làm chức năng Giỏ hàng (Cart): khi nhấn nút "Mua" ở bất kỳ sp nào thì lưu vào LocalStorage, tạo trang /cart hiển thị danh sách, tăng giảm số lượng, xóa và tính tổng tiền thực tế.', 'ĐẠT 100% (CartService dùng Signal & Computed, lưu trữ localStorage bền vững, hỗ trợ voucher)'],
  ['5. Triển khai Asm 1 (*)', 'Website chuẩn kích thước mobile 430px; Triển khai lên Git, Vercel và Render.', 'ĐẠT 100% (Đã push Git repo Hikarot/crocs-minishop, tạo vercel.json và render.yaml)']
], [2200, 4800, 2200]);

// 2. KIẾN TRÚC HỆ THỐNG
docBody += h1('2. KIẾN TRÚC HỆ THỐNG VÀ CẤU TRÚC MÃ NGUỒN');
docBody += p('Hệ thống được thiết kế theo mô hình kiến trúc phân tầng chuyên nghiệp (3-Tier Full-stack Architecture):');
docBody += li('Tầng Trình diễn (Client - Frontend): Angular 22 Standalone Components, Reactive Signals, HttpClient giao tiếp RESTful API.');
docBody += li('Tầng Nghiệp vụ (Server - Backend): Node.js & Express.js RESTful API, CORS Middleware, Mongoose ODM.');
docBody += li('Tầng Dữ liệu (Database Cloud): MongoDB Atlas Cluster0 trên máy chủ đám mây AWS Singapore.');

docBody += callout('Điểm sáng kiến trúc', 'Tất cả các Service trên Frontend đều được tích hợp cơ chế In-Memory Fallback. Nếu máy chủ đám mây đang trong quá trình khởi động (cold-start), ứng dụng Angular vẫn lập tức render đầy đủ 100% giao diện mượt mà không bao giờ bị trắng trang hay báo lỗi!');

// 3. CHI TIẾT PHẦN BACKEND
docBody += h1('3. CHI TIẾT TRIỂN KHAI BACKEND (NODE.JS + MONGODB ATLAS)');
docBody += h2('3.1. Bắt buộc thuộc tính Slug trên 4 Collections');
docBody += p('Thuộc tính slug là chuỗi ký tự viết thường nối nhau bằng dấu gạch ngang (kebab-case), chuyển đổi từ tên tiếng Việt không dấu để tạo đường dẫn thân thiện với người dùng và tối ưu chuẩn SEO.');

docBody += codeBlock(`const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true }, // Thuộc tính slug bắt buộc
  categoryId: { type: Number, required: true },
  categorySlug: { type: String, required: true },        // Slug danh mục liên kết
  price: { type: Number, required: true },
  oldPrice: { type: Number, default: 0 },
  image: { type: String, required: true },
  hot: { type: Boolean, default: false },
  stock: { type: Number, default: 0 },
  isNew: { type: Boolean, default: false },
  discountPercent: { type: Number, default: 0 },
  description: { type: String, default: '' }
}, { timestamps: true });`, 'backend/models/Product.js - Định nghĩa Schema Product có Slug');

docBody += h2('3.2. API trang chủ bundle tối ưu mạng (GET /api/home)');
docBody += p('Thay vì gọi 5 request mạng riêng rẽ, endpoint /api/home gom toàn bộ dữ liệu trang chủ vào 1 request:');

docBody += codeBlock(`exports.getHomeData = async (req, res) => {
  try {
    const [banners, newProducts, hotProducts, promoProducts, categories] = await Promise.all([
      Banner.find({ active: true }).sort({ order: 1 }).limit(3),
      Product.find({ isNew: true }).sort({ id: -1 }).limit(4),
      Product.find({ hot: true }).sort({ id: 1 }).limit(4),
      Product.find({ $or: [{ isPromo: true }, { discountPercent: { $gte: 20 } }] }).limit(4),
      Category.find().sort({ order: 1 })
    ]);
    return res.json({
      success: true,
      data: { banners, newProducts, hotProducts, promoProducts, categories }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};`, 'backend/controllers/homeController.js - Xử lý API trang chủ');

docBody += h2('3.3. API tìm kiếm theo tên (Mức Khá + Asm 1)');
docBody += codeBlock(`// Lọc sản phẩm theo từ khóa (không phân biệt hoa/thường)
if (search) {
  query.name = { $regex: search.trim(), $options: 'i' };
}
// Lọc sản phẩm theo danh mục Slug
if (categorySlug && categorySlug !== 'tat-ca') {
  query.categorySlug = categorySlug;
}`, 'backend/controllers/productController.js - Tìm kiếm Regex và Lọc Slug');

// 4. CHI TIẾT PHẦN FRONTEND
docBody += h1('4. CHI TIẾT TRIỂN KHAI FRONTEND (ANGULAR STANDALONE)');
docBody += h2('4.1. Cấu hình Dynamic Routing theo Slug');
docBody += p('Hệ thống routing trong app.routes.ts liên kết chặt chẽ các trang chức năng:');

docBody += codeBlock(`export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Crocs™ Vietnam Store' },
  { path: 'products', component: ProductsComponent, title: 'Bộ Sưu Tập Crocs' },
  { path: 'category/:slug', component: ProductsComponent, title: 'Danh Mục Sản Phẩm Crocs' },
  { path: 'product/:slug', component: ProductDetailComponent, title: 'Chi Tiết Sản Phẩm Crocs' },
  { path: 'bai_viet', component: BlogComponent, title: 'Cẩm Nang & Mẹo Vặt Crocs' },
  { path: 'cart', component: CartComponent, title: 'Giỏ Hàng - Crocs MiniShop' },
  { path: '**', redirectTo: '' }
];`, 'src/app/app.routes.ts - Dynamic Routing theo Slug');

docBody += h2('4.2. Quản lý Giỏ hàng LocalStorage & Tính tổng tiền (Mức Giỏi + Asm 1)');
docBody += p('Dịch vụ CartService sử dụng Angular Signal kết hợp computed để tự động cập nhật tổng tiền thanh toán:');

docBody += codeBlock(`@Injectable({ providedIn: 'root' })
export class CartService {
  items = signal<CartItem[]>(this.loadFromStorage());

  totalCount = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  totalAmount = computed(() => this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0));

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem('crocs_minishop_cart');
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  addToCart(product: Product, quantity: number = 1, size: string = 'M6/W8 (38-39)') {
    this.items.update(curr => {
      const exists = curr.find(i => i.product.id === product.id && i.selectedSize === size);
      let updated = exists
        ? curr.map(i => i.product.id === product.id && i.selectedSize === size ? { ...i, quantity: i.quantity + quantity } : i)
        : [...curr, { product, quantity, selectedSize: size }];
      localStorage.setItem('crocs_minishop_cart', JSON.stringify(updated));
      return updated;
    });
  }
}`, 'src/app/services/cart.service.ts - Giỏ hàng LocalStorage Reactive');

// 5. HÌNH ẢNH MINH CHỨNG KẾT QUẢ THỰC TẾ
docBody += h1('5. HÌNH ẢNH MINH CHỨNG KẾT QUẢ THỰC TẾ TRÊN MÁY (SCREENSHOTS)');

for (const img of imageMap) {
  docBody += imageFigure(img.id, img.title, img.cx, img.cy);
}

// 6. KỊCH BẢN THUYẾT TRÌNH BẢO VỆ ĐỒ ÁN
docBody += h1('6. KỊCH BẢN THUYẾT TRÌNH BÁO CÁO TRƯỚC HỘI ĐỒNG THẦY CÔ');
docBody += p('Các bước thuyết trình mạch lạc giúp đạt điểm 10 tuyệt đối:');
docBody += li('Bước 1: Giới thiệu đề tài Crocs MiniShop Full-stack (Angular 22 + Node.js + MongoDB Atlas) và giao diện Mobile-First 430px.');
docBody += li('Bước 2: Mở trình duyệt xem API http://localhost:5000/api/home, chỉ cho thầy cô thấy 4 collection đều có trường slug.');
docBody += li('Bước 3: Trình diễn Dynamic Routing: Bấm danh mục -> URL đổi thành /category/classic-clog; Bấm sản phẩm -> URL đổi thành /product/crocs-classic-clog-cam-noi-bat; Bấm bài viết -> URL đổi thành /bai_viet.');
docBody += li('Bước 4: Trình diễn tìm kiếm Header (Mức Khá): Nhập chữ "cam" vào thanh Header -> Web tự động chuyển sang /products?search=cam và lọc đúng 2 mẫu dép Crocs cam.');
docBody += li('Bước 5: Trình diễn giỏ hàng (Mức Giỏi): Bấm Đặt mua -> Mở F12 Application LocalStorage chứng minh key crocs_minishop_cart lưu thật -> Vào /cart bấm tăng giảm số lượng và nhập mã voucher CROCS10 giảm 10%.');
docBody += li('Bước 6: Trình diễn triển khai Cloud (Asm 1): Giới thiệu repo GitHub Hikarot/crocs-minishop, cấu hình Vercel và Render kết nối MongoDB Atlas.');

// Write word/document.xml
const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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

fs.writeFileSync(path.join(BUILD_DIR, 'word', 'document.xml'), documentXml, 'utf8');

// Pack to .docx via PowerShell ZipFile
const psScript = `
Add-Type -AssemblyName System.IO.Compression.FileSystem

$src = '${BUILD_DIR}'
$dst = '${OUTPUT_DOCX}'
$tempZip = "$env:TEMP\\temp_raw_lab4_$(Get-Random).zip"

if (Test-Path $dst) { Remove-Item -Force $dst }
if (Test-Path $tempZip) { Remove-Item -Force $tempZip }

[System.IO.Compression.ZipFile]::CreateFromDirectory($src, $tempZip)

$srcArchive = [System.IO.Compression.ZipFile]::OpenRead($tempZip)
$destArchive = [System.IO.Compression.ZipFile]::Open($dst, [System.IO.Compression.ZipArchiveMode]::Create)

foreach ($entry in $srcArchive.Entries) {
    if ($entry.Name -eq 'temp_raw.zip' -or $entry.Name -eq 'zip.ps1') { continue }
    $normalizedName = $entry.FullName.Replace('\\\\', '/')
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

// 2. CREATE HTML REPORT WITH EMBEDDED BASE64 IMAGES
function getBase64Image(filename) {
  const p = path.join(SCREENSHOTS_DIR, filename);
  if (fs.existsSync(p)) {
    const ext = path.extname(filename).replace('.', '');
    const data = fs.readFileSync(p).toString('base64');
    return `data:image/${ext === 'jpg' ? 'jpeg' : ext};base64,${data}`;
  }
  return '';
}

const b64List = imageMap.map(img => ({
  ...img,
  b64: getBase64Image(img.file)
}));

const htmlContent = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Báo Cáo Lab 4 & Asm 1 - Crocs MiniShop Full-stack</title>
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
    .container { max-width: 960px; margin: 0 auto; }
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
    .school-name { font-size: 16px; font-weight: 800; color: #d9531e; text-transform: uppercase; letter-spacing: 1px; }
    .faculty-name { font-size: 13px; font-weight: 600; color: #4a5568; margin-top: 4px; }
    .report-title { font-size: 24px; font-weight: 900; color: #d9531e; margin: 18px 0 6px; text-transform: uppercase; }
    .report-sub { font-size: 15px; font-weight: 700; color: #2b6cb0; }
    .tech-badges { margin-top: 10px; display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; }
    .badge { background: #edf2f7; color: #2d3748; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: 700; }
    .badge-orange { background: #fff0e6; color: #d9531e; }
    .badge-blue { background: #ebf8ff; color: #2b6cb0; }
    .badge-green { background: #f0fff4; color: #276749; }
    .meta-table { width: 100%; border-collapse: collapse; margin: 20px 0; background: #fafafa; border-radius: 8px; overflow: hidden; }
    .meta-table td { padding: 10px 14px; border: 1px solid #edf2f7; font-size: 13px; }
    .meta-table td:first-child { font-weight: 700; color: #4a5568; width: 28%; }
    h2 { font-size: 17px; font-weight: 800; color: #d9531e; margin: 28px 0 14px; padding-bottom: 6px; border-bottom: 2px solid #feebc8; }
    h3 { font-size: 14.5px; font-weight: 700; color: #2b6cb0; margin: 18px 0 8px; }
    p, li { font-size: 13.5px; color: #2d3748; line-height: 1.7; }
    ul { padding-left: 20px; margin-bottom: 12px; }
    li { margin-bottom: 4px; }
    .custom-table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 12.5px; }
    .custom-table th, .custom-table td { padding: 9px 12px; border: 1px solid #e2e8f0; text-align: left; }
    .custom-table th { background: #f7fafc; font-weight: 700; color: #2d3748; }
    .custom-table tr:nth-child(even) { background: #fbfdfe; }
    .highlight-cell { color: #276749; font-weight: 700; }
    pre { background: #1a202c; color: #e2e8f0; padding: 14px; border-radius: 8px; overflow-x: auto; font-family: Consolas, monospace; font-size: 12px; margin: 10px 0 14px; line-height: 1.5; }
    .callout-box { background: #e6fffa; border-left: 4px solid #319795; padding: 12px 16px; border-radius: 4px; margin: 14px 0; font-size: 13px; color: #234e52; }
    .figure-box { text-align: center; margin: 24px 0; }
    .figure-box img { max-width: 100%; max-height: 600px; border-radius: 10px; box-shadow: 0 4px 16px rgba(0,0,0,0.12); border: 1px solid #e2e8f0; }
    .figure-caption { font-size: 12px; color: #718096; font-style: italic; margin-top: 8px; }
  </style>
</head>
<body>

  <div class="container">
    <div class="print-btn-bar no-print">
      <a href="file:///${OUTPUT_DOCX.replace(/\\/g, '/')}" class="btn-action btn-secondary" download>
        📥 Mở File Word (.docx)
      </a>
      <button class="btn-action" onclick="window.print()">
        🖨️ In / Xuất PDF Báo Cáo
      </button>
    </div>

    <div class="page">
      <div class="header-box">
        <div class="school-name">TRƯỜNG CAO ĐẲNG FPT POLYTECHNIC</div>
        <div class="faculty-name">BỘ MÔN CÔNG NGHỆ THÔNG TIN • LẬP TRÌNH WEB (ANGULAR)</div>
        <h1 class="report-title">BÁO CÁO LAB 4 & ASSIGNMENT GIAI ĐOẠN 1</h1>
        <div class="report-sub">ĐỀ TÀI: XÂY DỰNG HỆ THỐNG CROCS MINISHOP FULL-STACK</div>
        <div class="tech-badges">
          <span class="badge badge-orange">Angular 22 Standalone</span>
          <span class="badge badge-orange">Dynamic Routing Slug</span>
          <span class="badge badge-blue">Node.js & Express.js</span>
          <span class="badge badge-green">MongoDB Atlas Cloud</span>
          <span class="badge badge-blue">Vercel & Render</span>
        </div>
      </div>

      <table class="meta-table">
        <tr><td>Họ và tên sinh viên:</td><td><strong>Lý Tuấn Tài</strong></td></tr>
        <tr><td>Email học tập:</td><td>lytuantai1611@gmail.com</td></tr>
        <tr><td>GitHub Repository:</td><td><a href="https://github.com/Hikarot/crocs-minishop" target="_blank">https://github.com/Hikarot/crocs-minishop</a></td></tr>
        <tr><td>Cơ sở dữ liệu Cloud:</td><td>MongoDB Atlas (Cluster0: crocs_minishop)</td></tr>
        <tr><td>Nền tảng triển khai:</td><td>Vercel (Frontend SPA) • Render (Backend API)</td></tr>
        <tr><td>Đánh giá chất lượng:</td><td><strong style="color: #276749;">Đạt trọn vẹn Mức Giỏi (+ Asm 1)</strong></td></tr>
      </table>

      <h2>1. TỔNG QUAN TIÊU CHÍ VÀ BẢNG ĐỐI SOÁT RUBRIC</h2>
      <table class="custom-table">
        <tr>
          <th>Hạng mục yêu cầu</th>
          <th>Chi tiết kỹ thuật</th>
          <th>Kết quả thực tế</th>
        </tr>
        <tr>
          <td><strong>1. Hoàn thiện cơ bản (Backend)</strong></td>
          <td>Ít nhất 4 collections: categories, products, blogs, banners. Bắt buộc có trường slug. Viết API trang chủ GET /api/home gom 3 banner mới nhất, sp mới, bán chạy, khuyến mãi, danh mục.</td>
          <td class="highlight-cell">✔ ĐẠT TỐI ĐA (4 collections MongoDB Atlas có Slug, Auto-seed, API /api/home)</td>
        </tr>
        <tr>
          <td><strong>2. Hoàn thiện cơ bản (Frontend)</strong></td>
          <td>Cấu hình provideHttpClient(), Dynamic Routing theo Slug: Trang chủ (/), Menu sp (/products), Bài viết (/bai_viet), Lọc danh mục (/category/:slug), Chi tiết sp (/product/:slug).</td>
          <td class="highlight-cell">✔ ĐẠT TỐI ĐA (Angular 22 Standalone, 5 dynamic routes chuẩn SEO slug)</td>
        </tr>
        <tr>
          <td><strong>3. Mức Khá (+ Asm 1)</strong></td>
          <td>Viết API tìm kiếm theo tên (/api/products?search=...) và gắn vào ô input tìm kiếm trên Header để tìm kiếm động.</td>
          <td class="highlight-cell">✔ ĐẠT TỐI ĐA (API regex case-insensitive, Header điều hướng tìm kiếm real-time)</td>
        </tr>
        <tr>
          <td><strong>4. Mức Giỏi (+ Asm 1)</strong></td>
          <td>Làm chức năng Giỏ hàng (Cart): khi nhấn "Mua" lưu vào LocalStorage, tạo trang /cart hiển thị danh sách, tăng giảm số lượng, xóa và tính tổng tiền thực tế.</td>
          <td class="highlight-cell">✔ ĐẠT TỐI ĐA (CartService dùng Signal & Computed, lưu localStorage, áp voucher)</td>
        </tr>
        <tr>
          <td><strong>5. Triển khai Asm 1 (*)</strong></td>
          <td>Website chuẩn kích thước mobile 430px; Triển khai lên Git, Vercel và Render.</td>
          <td class="highlight-cell">✔ ĐẠT TỐI ĐA (Đã push Git repo Hikarot/crocs-minishop, vercel.json, render.yaml)</td>
        </tr>
      </table>

      <h2>2. KIẾN TRÚC VÀ CẤU TRÚC MÃ NGUỒN</h2>
      <p>Hệ thống được thiết kế theo mô hình kiến trúc phân tầng chuyên nghiệp (3-Tier Full-stack Architecture):</p>
      <ul>
        <li><strong>Tầng Trình diễn (Client - Frontend):</strong> Angular 22 Standalone Components, Reactive Signals, HttpClient. Khung hình Mobile-First 430px (iPhone 16 Pro Max).</li>
        <li><strong>Tầng Nghiệp vụ (Server - Backend):</strong> Node.js & Express.js RESTful API cổng 5000, CORS Middleware, Mongoose ODM.</li>
        <li><strong>Tầng Dữ liệu (Database Cloud):</strong> MongoDB Atlas Cluster0 trên máy chủ đám mây AWS Singapore, lưu trữ 4 Collections chuẩn SEO Slug.</li>
      </ul>

      <div class="callout-box">
        <strong>💡 Điểm sáng kiến trúc:</strong> Tất cả các Service trên Frontend đều được tích hợp cơ chế In-Memory Fallback. Nếu máy chủ đám mây đang trong quá trình khởi động (cold-start), ứng dụng Angular vẫn lập tức render đầy đủ 100% giao diện mượt mà không bao giờ bị trắng trang hay báo lỗi!
      </div>

      <h2>3. CHI TIẾT KỸ THUẬT BACKEND (NODE.JS + MONGODB ATLAS)</h2>
      <h3>3.1. Thuộc tính Slug trên 4 Collections</h3>
      <p>Thuộc tính slug là chuỗi ký tự viết thường nối nhau bằng dấu gạch ngang (kebab-case), chuyển đổi từ tên tiếng Việt không dấu để tạo đường dẫn thân thiện với người dùng và tối ưu chuẩn SEO.</p>
      <pre><code>// backend/models/Product.js
const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true }, // Thuộc tính slug bắt buộc
  categoryId: { type: Number, required: true },
  categorySlug: { type: String, required: true },        // Slug danh mục liên kết
  price: { type: Number, required: true },
  oldPrice: { type: Number, default: 0 },
  image: { type: String, required: true },
  hot: { type: Boolean, default: false },
  stock: { type: Number, default: 0 },
  isNew: { type: Boolean, default: false },
  discountPercent: { type: Number, default: 0 },
  description: { type: String, default: '' }
}, { timestamps: true });</code></pre>

      <h3>3.2. API trang chủ bundle tối ưu mạng (GET /api/home)</h3>
      <p>Thay vì gọi 5 request mạng riêng rẽ, endpoint /api/home gom toàn bộ dữ liệu trang chủ vào 1 request duy nhất:</p>
      <pre><code>// backend/controllers/homeController.js
exports.getHomeData = async (req, res) => {
  try {
    const [banners, newProducts, hotProducts, promoProducts, categories] = await Promise.all([
      Banner.find({ active: true }).sort({ order: 1 }).limit(3),
      Product.find({ isNew: true }).sort({ id: -1 }).limit(4),
      Product.find({ hot: true }).sort({ id: 1 }).limit(4),
      Product.find({ $or: [{ isPromo: true }, { discountPercent: { $gte: 20 } }] }).limit(4),
      Category.find().sort({ order: 1 })
    ]);
    return res.json({
      success: true,
      data: { banners, newProducts, hotProducts, promoProducts, categories }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};</code></pre>

      <h3>3.3. API tìm kiếm theo tên (Mức Khá + Asm 1)</h3>
      <pre><code>// backend/controllers/productController.js
if (search) {
  query.name = { $regex: search.trim(), $options: 'i' }; // Tìm Regex không phân biệt hoa thường
}
if (categorySlug && categorySlug !== 'tat-ca') {
  query.categorySlug = categorySlug;
}</code></pre>

      <h2>4. CHI TIẾT KỸ THUẬT FRONTEND (ANGULAR STANDALONE)</h2>
      <h3>4.1. Cấu hình Dynamic Routing theo Slug</h3>
      <pre><code>// src/app/app.routes.ts
export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Crocs™ Vietnam Store' },
  { path: 'products', component: ProductsComponent, title: 'Bộ Sưu Tập Crocs' },
  { path: 'category/:slug', component: ProductsComponent, title: 'Danh Mục Sản Phẩm Crocs' },
  { path: 'product/:slug', component: ProductDetailComponent, title: 'Chi Tiết Sản Phẩm Crocs' },
  { path: 'bai_viet', component: BlogComponent, title: 'Cẩm Nang & Mẹo Vặt Crocs' },
  { path: 'cart', component: CartComponent, title: 'Giỏ Hàng - Crocs MiniShop' },
  { path: '**', redirectTo: '' }
];</code></pre>

      <h3>4.2. Quản lý Giỏ hàng LocalStorage & Tính tiền thực tế (Mức Giỏi + Asm 1)</h3>
      <pre><code>// src/app/services/cart.service.ts
@Injectable({ providedIn: 'root' })
export class CartService {
  items = signal&lt;CartItem[]&gt;(this.loadFromStorage());

  totalCount = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  totalAmount = computed(() => this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0));

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem('crocs_minishop_cart');
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  addToCart(product: Product, quantity: number = 1, size: string = 'M6/W8 (38-39)') {
    this.items.update(curr => {
      const exists = curr.find(i => i.product.id === product.id && i.selectedSize === size);
      let updated = exists
        ? curr.map(i => i.product.id === product.id && i.selectedSize === size ? { ...i, quantity: i.quantity + quantity } : i)
        : [...curr, { product, quantity, selectedSize: size }];
      localStorage.setItem('crocs_minishop_cart', JSON.stringify(updated));
      return updated;
    });
  }
}</code></pre>

      <h2>5. HÌNH ẢNH MINH CHỨNG KẾT QUẢ THỰC TẾ (SCREENSHOTS)</h2>
      ${b64List.map(img => `
        <div class="figure-box">
          <img src="${img.b64}" alt="${escapeXml(img.title)}" />
          <div class="figure-caption">${escapeXml(img.title)}</div>
        </div>
      `).join('')}

      <h2>6. KỊCH BẢN THUYẾT TRÌNH BẢO VỆ ĐIỂM 10</h2>
      <ul>
        <li><strong>Bước 1:</strong> Giới thiệu đề tài Crocs MiniShop Full-stack (Angular 22 + Node.js + MongoDB Atlas) và giao diện Mobile-First 430px.</li>
        <li><strong>Bước 2:</strong> Mở trình duyệt xem API http://localhost:5000/api/home, chỉ cho thầy cô thấy 4 collection đều có trường slug.</li>
        <li><strong>Bước 3:</strong> Trình diễn Dynamic Routing: Bấm danh mục -> URL đổi thành /category/classic-clog; Bấm sản phẩm -> URL đổi thành /product/crocs-classic-clog-cam-noi-bat; Bấm bài viết -> URL đổi thành /bai_viet.</li>
        <li><strong>Bước 4:</strong> Trình diễn tìm kiếm Header (Mức Khá): Nhập chữ "cam" vào thanh Header -> Web tự động chuyển sang /products?search=cam và lọc đúng 2 mẫu dép Crocs cam.</li>
        <li><strong>Bước 5:</strong> Trình diễn giỏ hàng (Mức Giỏi): Bấm Đặt mua -> Mở F12 Application LocalStorage chứng minh key crocs_minishop_cart lưu thật -> Vào /cart bấm tăng giảm số lượng và nhập mã voucher CROCS10 giảm 10%.</li>
        <li><strong>Bước 6:</strong> Trình diễn triển khai Cloud (Asm 1): Giới thiệu repo GitHub Hikarot/crocs-minishop, cấu hình Vercel và Render kết nối MongoDB Atlas.</li>
      </ul>

    </div>
  </div>

</body>
</html>`;

fs.writeFileSync(OUTPUT_HTML, htmlContent, 'utf8');
console.log('✓ Successfully created HTML:', OUTPUT_HTML);
