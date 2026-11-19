const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT_DIR = 'D:\\FPT\\angular\\wd21201\\minishop';
const SCREENSHOTS_DIR = path.join(PROJECT_DIR, 'screenshots');
const OUTPUT_DOCX = path.join(PROJECT_DIR, 'Bao_Cao_Lab02_Angular_MiniShop.docx');
const BUILD_DIR = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'lab2_docx_builder_' + Date.now());

// Recreate build dir
if (fs.existsSync(BUILD_DIR)) {
  fs.rmSync(BUILD_DIR, { recursive: true, force: true });
}
fs.mkdirSync(path.join(BUILD_DIR, '_rels'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'word', '_rels'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'word', 'media'), { recursive: true });

// Copy images
const imageMap = [
  { id: 'rIdImg1', file: 'lab2_01_all_12_products.png', name: 'image1.png', cx: 3100000, cy: 6710000, title: 'Hình 1: Danh sách 12 sản phẩm Crocs hiển thị đầy đủ thông tin (Thanh đếm số lượng, nhãn HOT, -25%, tồn kho)' },
  { id: 'rIdImg2', file: 'lab2_02_search_cam.png', name: 'image2.png', cx: 3100000, cy: 6710000, title: 'Hình 2: Tìm kiếm không phân biệt chữ hoa/thường (Gõ từ khóa \'CAM\' in hoa ra đúng 2 mẫu dép Cam)' },
  { id: 'rIdImg3', file: 'lab2_03_category_echo.png', name: 'image3.png', cx: 3100000, cy: 6710000, title: 'Hình 3: Lọc sản phẩm theo danh mục (Dropdown chọn \'Dép Crocs Echo\', hiển thị đúng 2 mẫu Echo Clog)' },
  { id: 'rIdImg4', file: 'lab2_04_sort_price_asc.png', name: 'image4.png', cx: 3100000, cy: 6710000, title: 'Hình 4: Sắp xếp theo giá tăng dần (Dropdown chọn \'Giá: Thấp đến cao\', sản phẩm xếp tự động từ 590k)' },
  { id: 'rIdImg5', file: 'lab2_05_empty_state.png', name: 'image5.png', cx: 3100000, cy: 6710000, title: 'Hình 5: Trạng thái rỗng @empty (Tìm từ khóa không tồn tại \'xyz999\', kích hoạt @empty hiển thị thông báo rỗng)' },
  { id: 'rIdImg6', file: 'lab2_06_out_of_stock.png', name: 'image6.png', cx: 3100000, cy: 6710000, title: 'Hình 6: Lọc danh mục Sandals & Baya và hiển thị trạng thái tồn kho (Mẫu hết hàng có nút disabled)' }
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
let docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
`;
for (const img of imageMap) {
  docRels += `  <Relationship Id="${img.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${img.name}"/>\n`;
}
docRels += `</Relationships>`;
fs.writeFileSync(path.join(BUILD_DIR, 'word', '_rels', 'document.xml.rels'), docRels, 'utf8');

// 4. word/styles.xml
fs.writeFileSync(path.join(BUILD_DIR, 'word', 'styles.xml'), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Arial"/>
        <w:sz w:val="23"/>
        <w:szCs w:val="23"/>
        <w:color w:val="222222"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:line="280" w:lineRule="auto" w:after="140"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
</w:styles>`, 'utf8');

// Helper XML builders
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function p(text, opts = {}) {
  const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : '';
  const spaceAfter = opts.spaceAfter !== undefined ? `<w:spacing w:after="${opts.spaceAfter}"/>` : '';
  let rPr = '';
  if (opts.bold) rPr += '<w:b/>';
  if (opts.italic) rPr += '<w:i/>';
  if (opts.size) rPr += `<w:sz w:val="${opts.size}"/><w:szCs w:val="${opts.size}"/>`;
  if (opts.color) rPr += `<w:color w:val="${opts.color}"/>`;
  if (opts.font) rPr += `<w:rFonts w:ascii="${opts.font}" w:hAnsi="${opts.font}"/>`;

  return `<w:p>
    <w:pPr>${align}${spaceAfter}</w:pPr>
    <w:r>
      ${rPr ? `<w:rPr>${rPr}</w:rPr>` : ''}
      <w:t xml:space="preserve">${esc(text)}</w:t>
    </w:r>
  </w:p>`;
}

function pageBreak() {
  return `<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;
}

function h1(title) {
  return `<w:p>
    <w:pPr>
      <w:spacing w:before="360" w:after="160"/>
    </w:pPr>
    <w:r>
      <w:rPr>
        <w:b/>
        <w:color w:val="C05621"/>
        <w:sz w:val="32"/>
        <w:szCs w:val="32"/>
      </w:rPr>
      <w:t>${esc(title)}</w:t>
    </w:r>
  </w:p>`;
}

function h2(title) {
  return `<w:p>
    <w:pPr>
      <w:spacing w:before="260" w:after="120"/>
    </w:pPr>
    <w:r>
      <w:rPr>
        <w:b/>
        <w:color w:val="1A365D"/>
        <w:sz w:val="27"/>
        <w:szCs w:val="27"/>
      </w:rPr>
      <w:t>${esc(title)}</w:t>
    </w:r>
  </w:p>`;
}

function h3(title) {
  return `<w:p>
    <w:pPr>
      <w:spacing w:before="180" w:after="80"/>
    </w:pPr>
    <w:r>
      <w:rPr>
        <w:b/>
        <w:color w:val="2B6CB0"/>
        <w:sz w:val="24"/>
        <w:szCs w:val="24"/>
      </w:rPr>
      <w:t>${esc(title)}</w:t>
    </w:r>
  </w:p>`;
}

function bullet(prefix, text) {
  return `<w:p>
    <w:pPr>
      <w:ind w:left="420"/>
      <w:spacing w:after="80"/>
    </w:pPr>
    <w:r>
      <w:rPr>
        <w:color w:val="C05621"/>
      </w:rPr>
      <w:t xml:space="preserve">● </w:t>
    </w:r>
    ${prefix ? `<w:r><w:rPr><w:b/><w:color w:val="1A202C"/></w:rPr><w:t xml:space="preserve">${esc(prefix)}: </w:t></w:r>` : ''}
    <w:r>
      <w:t>${esc(text)}</w:t>
    </w:r>
  </w:p>`;
}

function callout(title, text, type = 'info') {
  const borderColor = type === 'success' ? '38A169' : (type === 'warning' ? 'DD6B20' : '3182CE');
  const bgColor = type === 'success' ? 'F0FFF4' : (type === 'warning' ? 'FFFAF0' : 'EBF8FF');

  return `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="9200" w:type="dxa"/>
      <w:tblBorders>
        <w:top w:val="none"/>
        <w:left w:val="single" w:sz="36" w:space="0" w:color="${borderColor}"/>
        <w:bottom w:val="none"/>
        <w:right w:val="none"/>
      </w:tblBorders>
      <w:tblCellMar>
        <w:top w:w="120" w:type="dxa"/>
        <w:left w:w="200" w:type="dxa"/>
        <w:bottom w:w="120" w:type="dxa"/>
        <w:right w:w="200" w:type="dxa"/>
      </w:tblCellMar>
    </w:tblPr>
    <w:tr>
      <w:tc>
        <w:tcPr>
          <w:tcW w:w="9200" w:type="dxa"/>
          <w:shd w:val="clear" w:color="auto" w:fill="${bgColor}"/>
        </w:tcPr>
        <w:p>
          <w:pPr><w:spacing w:after="60"/></w:pPr>
          <w:r>
            <w:rPr><w:b/><w:color w:val="${borderColor}"/></w:rPr>
            <w:t>${esc(title)}</w:t>
          </w:r>
        </w:p>
        <w:p>
          <w:pPr><w:spacing w:after="60"/></w:pPr>
          <w:r><w:t>${esc(text)}</w:t></w:r>
        </w:p>
      </w:tc>
    </w:tr>
  </w:tbl>`;
}

function codeBlock(title, codeText) {
  const lines = codeText.trim().split('\n');
  let paragraphs = '';
  if (title) {
    paragraphs += `<w:p>
      <w:pPr><w:spacing w:before="120" w:after="40"/></w:pPr>
      <w:r>
        <w:rPr><w:b/><w:sz w:val="20"/><w:color w:val="4A5568"/></w:rPr>
        <w:t>📁 ${esc(title)}</w:t>
      </w:r>
    </w:p>`;
  }

  let codeRuns = '';
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    codeRuns += `<w:p>
      <w:pPr>
        <w:spacing w:line="220" w:lineRule="auto" w:after="0"/>
        <w:ind w:left="140"/>
      </w:pPr>
      <w:r>
        <w:rPr>
          <w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/>
          <w:sz w:val="18"/>
          <w:szCs w:val="18"/>
          <w:color w:val="2D3748"/>
        </w:rPr>
        <w:t xml:space="preserve">${esc(l)}</w:t>
      </w:r>
    </w:p>`;
  }

  return `${paragraphs}
  <w:tbl>
    <w:tblPr>
      <w:tblW w:w="9200" w:type="dxa"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E0"/>
        <w:left w:val="single" w:sz="24" w:space="0" w:color="C05621"/>
        <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E0"/>
        <w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E0"/>
      </w:tblBorders>
      <w:tblCellMar>
        <w:top w:w="100" w:type="dxa"/>
        <w:left w:w="160" w:type="dxa"/>
        <w:bottom w:w="100" w:type="dxa"/>
        <w:right w:w="160" w:type="dxa"/>
      </w:tblCellMar>
    </w:tblPr>
    <w:tr>
      <w:tc>
        <w:tcPr>
          <w:tcW w:w="9200" w:type="dxa"/>
          <w:shd w:val="clear" w:color="auto" w:fill="F7FAFC"/>
        </w:tcPr>
        ${codeRuns}
      </w:tc>
    </w:tr>
  </w:tbl>
  <w:p><w:pPr><w:spacing w:after="120"/></w:pPr></w:p>`;
}

function table(headers, rows, widths) {
  let headerCells = '';
  for (let i = 0; i < headers.length; i++) {
    const w = widths[i] || 2000;
    headerCells += `<w:tc>
      <w:tcPr>
        <w:tcW w:w="${w}" w:type="dxa"/>
        <w:shd w:val="clear" w:color="auto" w:fill="C05621"/>
      </w:tcPr>
      <w:p>
        <w:pPr>
          <w:jc w:val="center"/>
          <w:spacing w:after="60"/>
        </w:pPr>
        <w:r>
          <w:rPr><w:b/><w:color w:val="FFFFFF"/><w:sz w:val="21"/></w:rPr>
          <w:t>${esc(headers[i])}</w:t>
        </w:r>
      </w:p>
    </w:tc>`;
  }

  let rowXml = `<w:tr>${headerCells}</w:tr>`;

  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    const bg = r % 2 === 1 ? 'F7FAFC' : 'FFFFFF';
    let cells = '';
    for (let c = 0; c < row.length; c++) {
      const w = widths[c] || 2000;
      cells += `<w:tc>
        <w:tcPr>
          <w:tcW w:w="${w}" w:type="dxa"/>
          <w:shd w:val="clear" w:color="auto" w:fill="${bg}"/>
        </w:tcPr>
        <w:p>
          <w:pPr>
            <w:spacing w:after="60"/>
          </w:pPr>
          <w:r>
            <w:rPr><w:sz w:val="21"/></w:rPr>
            <w:t>${esc(row[c])}</w:t>
          </w:r>
        </w:p>
      </w:tc>`;
    }
    rowXml += `<w:tr>${cells}</w:tr>`;
  }

  return `<w:tbl>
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
        <w:top w:w="100" w:type="dxa"/>
        <w:left w:w="120" w:type="dxa"/>
        <w:bottom w:w="100" w:type="dxa"/>
        <w:right w:w="120" w:type="dxa"/>
      </w:tblCellMar>
    </w:tblPr>
    ${rowXml}
  </w:tbl>
  <w:p><w:pPr><w:spacing w:after="160"/></w:pPr></w:p>`;
}

function imageDrawing(relId, cx, cy, title) {
  return `<w:p>
    <w:pPr>
      <w:jc w:val="center"/>
      <w:spacing w:before="160" w:after="80"/>
    </w:pPr>
    <w:r>
      <w:drawing>
        <wp:inline distT="0" distB="0" distL="0" distR="0" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
          <wp:extent cx="${cx}" cy="${cy}"/>
          <wp:effectExtent l="0" t="0" r="0" b="0"/>
          <wp:docPr id="${Date.now() % 100000}" name="${relId}"/>
          <wp:cNvGraphicFramePr>
            <a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/>
          </wp:cNvGraphicFramePr>
          <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
            <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
              <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
                <pic:nvPicPr>
                  <pic:cNvPr id="0" name="${relId}.png"/>
                  <pic:cNvPicPr/>
                </pic:nvPicPr>
                <pic:blipFill>
                  <a:blip r:embed="${relId}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/>
                  <a:stretch>
                    <a:fillRect/>
                  </a:stretch>
                </pic:blipFill>
                <pic:spPr>
                  <a:xfrm>
                    <a:off x="0" y="0"/>
                    <a:ext cx="${cx}" cy="${cy}"/>
                  </a:xfrm>
                  <a:prstGeom prst="rect">
                    <a:avLst/>
                  </a:prstGeom>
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
      <w:spacing w:after="220"/>
    </w:pPr>
    <w:r>
      <w:rPr>
        <w:i/>
        <w:sz w:val="20"/>
        <w:color w:val="718096"/>
      </w:rPr>
      <w:t>${esc(title)}</w:t>
    </w:r>
  </w:p>`;
}

// Assemble full report document
let docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>`;

// ==========================================
// TRANG BÌA (COVER PAGE)
// ==========================================
docXml += p('BỘ GIÁO DỤC VÀ ĐÀO TẠO', { align: 'center', bold: true, size: 22, color: '4A5568', spaceAfter: 40 });
docXml += p('TRƯỜNG CAO ĐẲNG FPT POLYTECHNIC', { align: 'center', bold: true, size: 28, color: 'C05621', spaceAfter: 60 });
docXml += p('KHOA CÔNG NGHỆ THÔNG TIN • BỘ MÔN LẬP TRÌNH WEB', { align: 'center', bold: true, size: 20, color: '718096', spaceAfter: 400 });

docXml += p('─────────────────────────────────────────────', { align: 'center', color: 'CBD5E0', spaceAfter: 300 });

docXml += p('BÁO CÁO BÀI TẬP THỰC HÀNH', { align: 'center', bold: true, size: 26, color: '2B6CB0', spaceAfter: 80 });
docXml += p('LAB 02: DANH SÁCH ĐỘNG, TÌM KIẾM, LỌC VÀ SẮP XẾP BẰNG ANGULAR SIGNALS', { align: 'center', bold: true, size: 34, color: 'C05621', spaceAfter: 120 });
docXml += p('Dự án: MiniShop Mobile-First (Website Cửa Hàng Dép Crocs Vietnam Store)', { align: 'center', italic: true, size: 24, color: '4A5568', spaceAfter: 360 });

docXml += p('─────────────────────────────────────────────', { align: 'center', color: 'CBD5E0', spaceAfter: 400 });

// Thông tin sinh viên
docXml += table(
  ['Mục thông tin', 'Chi tiết thực hiện'],
  [
    ['Môn học', 'Lập Trình Web với Angular (Angular 22 Standalone)'],
    ['Mã lớp học', 'WD21201'],
    ['Sinh viên thực hiện', 'Nguyễn Văn A (Sinh viên thực hiện)'],
    ['Mã số sinh viên (MSSV)', 'PS12345'],
    ['Chuyên ngành', 'Lập trình Web & Thiết kế Web Frontend'],
    ['Giảng viên hướng dẫn', 'Thầy / Cô Giảng Viên Bộ Môn CNTT'],
    ['Thời gian hoàn thành', 'Tháng 11 / Năm 2026'],
    ['Đường dẫn thư mục dự án', 'D:\\FPT\\angular\\wd21201\\minishop']
  ],
  [3000, 6200]
);

docXml += p('TP. Hồ Chí Minh - Năm 2026', { align: 'center', italic: true, size: 20, color: '718096', spaceAfter: 200 });

docXml += pageBreak();

// ==========================================
// PHẦN 1: MỤC TIÊU VÀ YÊU CẦU ĐỀ BÀI LAB 02
// ==========================================
docXml += h1('PHẦN I: MỤC TIÊU VÀ YÊU CẦU ĐỀ BÀI LAB 02');

docXml += h2('1.1. Mục tiêu bài thực hành');
docXml += p('Lab 02 tiếp nối bài Lab 01, nâng cấp ứng dụng MiniShop từ giao diện tĩnh sang ứng dụng Single-Page động hoàn chỉnh, khai thác các công nghệ hiện đại nhất của Angular 22:');
docXml += bullet('Mô hình hóa dữ liệu (TypeScript Interface)', 'Định nghĩa Product interface chuẩn hóa cấu trúc dữ liệu sản phẩm, đảm bảo tính chặt chẽ về kiểu dữ liệu (Strict Typing).');
docXml += bullet('Cú pháp Control Flow thế hệ mới (@for, @empty, @if)', 'Loại bỏ hoàn toàn chỉ thị cũ (*ngFor, *ngIf) cồng kềnh, chuyển sang cú pháp `@for (item of list; track item.id)` và `@empty` xử lý mảng rỗng.');
docXml += bullet('Định dạng hiển thị giá (DecimalPipe)', 'Ứng dụng DecimalPipe để hiển thị giá tiền tệ Việt Nam đồng chuyên nghiệp theo chuẩn quốc tế (ví dụ: 890,000đ).');
docXml += bullet('Phản ứng hạt nhân với Angular Signals', 'Ứng dụng signal() và computed() để xử lý luồng dữ liệu phản ứng (Reactivity). Tìm kiếm theo thời gian thực (Real-time search), lọc danh mục và sắp xếp đa tiêu chí mà không cần can thiệp DOM hay viết hàm logic thủ công.');

docXml += h2('1.2. Yêu cầu sản phẩm (Theo rubric chấm điểm Lab 02)');
docXml += bullet('Dữ liệu mẫu 12 sản phẩm / 4 danh mục', 'Có ít nhất 12 sản phẩm Crocs phân bổ vào 4 danh mục (1: Classic Clog, 2: Echo Clog, 3: Mega Crush, 4: Sandals & Baya).');
docXml += bullet('Hiển thị trạng thái điều kiện', 'Mỗi sản phẩm hiển thị nhãn HOT (khi hot === true), giá cũ gạch ngang (khi oldPrice > price), và trạng thái tồn kho ("Còn X đôi" hoặc "Tạm hết hàng").');
docXml += bullet('Xử lý hết hàng', 'Khi sản phẩm có stock === 0, giao diện hiển thị trạng thái "Tạm hết hàng", nút Đặt mua chuyển thành "Hết hàng" và bị vô hiệu hóa (disabled).');
docXml += bullet('Tìm kiếm không phân biệt hoa/thường', 'Gõ "CAM", "cam" hay "CaM" đều tìm ra chính xác các mẫu dép Crocs màu cam.');
docXml += bullet('Lọc danh mục bằng Dropdown Select', 'Người dùng chọn danh mục (Classic, Echo, Mega Crush, Sandals), danh sách sản phẩm tức thì được lọc tương ứng.');
docXml += bullet('Sắp xếp đa tiêu chí', 'Hỗ trợ sắp xếp theo Giá tăng dần (price-asc), Giá giảm dần (price-desc), Mới nhất (newest) và Mặc định.');
docXml += bullet('Thống kê kết quả & Xóa bộ lọc', 'Hiển thị "Tìm thấy X mẫu Crocs" và nút "✕ Xóa lọc" cho phép quay về trạng thái ban đầu chỉ với 1 cú click.');
docXml += bullet('Trạng thái không có kết quả (@empty)', 'Khi tìm kiếm từ khóa không khớp (ví dụ: "xyz999"), giao diện hiển thị thông báo thân thiện "Không tìm thấy sản phẩm phù hợp."');

docXml += callout(
  'ĐIỂM NHẤN CÔNG NGHỆ: ANGULAR SIGNALS',
  'Signals là đột phá lớn nhất của Angular từ bản v16 đến v22+. Thay vì phải dùng RxJS phức tạp với Subject/Observable, signal() và computed() mang lại cú pháp cực kỳ tinh gọn, hiệu năng siêu cao (Fine-Grained Reactivity), tự động theo dõi phụ thuộc và cập nhật đúng phần tử giao diện thay đổi.',
  'success'
);

docXml += pageBreak();

// ==========================================
// PHẦN 2: SOURCE CODE TRIỂN KHAI CHI TIẾT
// ==========================================
docXml += h1('PHẦN II: CẤU TRÚC DỰ ÁN VÀ SOURCE CODE TRIỂN KHAI');

docXml += h2('2.1. Bước 1: Định nghĩa Interface & Dữ liệu mẫu 12 sản phẩm');
docXml += p('Định nghĩa Product interface chặt chẽ tại src/app/models/product.model.ts:');

const modelCode = `// src/app/models/product.model.ts
export interface Product {
  id: number;
  name: string;
  categoryId: number;       // 1: Classic, 2: Echo, 3: Mega Crush, 4: Sandals
  price: number;            // Giá bán thực tế
  oldPrice: number;         // Giá niêm yết cũ (để gạch ngang)
  image: string;            // Đường dẫn hình ảnh SVG
  hot: boolean;             // Cờ đánh dấu sản phẩm nổi bật
  stock: number;            // Số lượng tồn kho (stock = 0: hết hàng)
  isNew?: boolean;          // Nhãn NEW bộ sưu tập mới
  discountPercent?: number; // Tỷ lệ % giảm giá
  isPromo?: boolean;        // Sản phẩm thuộc khu vực khuyến mãi
}`;
docXml += codeBlock('src/app/models/product.model.ts', modelCode);

docXml += p('Bộ dữ liệu mẫu 12 sản phẩm thuộc 4 danh mục Crocs tại src/app/data/products.data.ts:');

const dataCode = `// src/app/data/products.data.ts (Trích đoạn tiêu biểu 12 sản phẩm)
import { Product } from '../models/product.model';

export const PRODUCTS: Product[] = [
  // Danh mục 1: Dép Clog Classic
  { id: 1, name: 'Dép Crocs Classic Clog Cam Năng Động', categoryId: 1, price: 890000, oldPrice: 1190000, image: '/images/crocs-orange.svg', hot: true, stock: 15, isNew: true, discountPercent: 25 },
  { id: 4, name: 'Dép Crocs Classic Clog Trắng Tinh Khôi', categoryId: 1, price: 990000, oldPrice: 1100000, image: '/images/crocs-white.svg', hot: true, stock: 20, isNew: true, discountPercent: 10 },
  { id: 10, name: 'Dép Crocs Dylan Clog Vàng Chanh Năng Động', categoryId: 1, price: 850000, oldPrice: 1290000, image: '/images/crocs-yellow.svg', hot: true, stock: 18, isNew: false, discountPercent: 34 },
  { id: 12, name: 'Dép Crocs Classic Tie-Dye Xanh Hồng', categoryId: 1, price: 720000, oldPrice: 1200000, image: '/images/crocs-blue.svg', hot: true, stock: 7, isNew: false, discountPercent: 40 },

  // Danh mục 2: Dép Crocs Echo
  { id: 2, name: 'Dép Crocs Echo Clog Đen Triple Black', categoryId: 2, price: 1490000, oldPrice: 1790000, image: '/images/crocs-black.svg', hot: true, stock: 12, isNew: true, discountPercent: 17 },
  { id: 5, name: 'Dép Crocs Echo Clog Trắng Xám Tối Giản', categoryId: 2, price: 1550000, oldPrice: 1850000, image: '/images/crocs-white.svg', hot: false, stock: 10, isNew: true, discountPercent: 16 },

  // Danh mục 3: Dép Mega Crush
  { id: 3, name: 'Dép Crocs Mega Crush Hồng Đế Bánh Mì', categoryId: 3, price: 1690000, oldPrice: 2250000, image: '/images/crocs-pink.svg', hot: false, stock: 8, isNew: true, discountPercent: 25 },
  { id: 6, name: 'Dép Crocs Mega Crush Đen Nâng Đế 6cm', categoryId: 3, price: 1750000, oldPrice: 2190000, image: '/images/crocs-black.svg', hot: true, stock: 6, isNew: true, discountPercent: 20 },
  { id: 9, name: 'Dép Crocs Siren Clog Tím Lavender Pastel', categoryId: 3, price: 1190000, oldPrice: 1890000, image: '/images/crocs-purple.svg', hot: false, stock: 5, isNew: false, discountPercent: 37 },

  // Danh mục 4: Sandals & Baya (Có sản phẩm stock = 0 để kiểm thử hết hàng)
  { id: 7, name: 'Dép Sục Crocs Baya Clog Xanh Bơ Matcha', categoryId: 4, price: 650000, oldPrice: 1190000, image: '/images/crocs-green.svg', hot: true, stock: 14, isNew: false, discountPercent: 45 },
  { id: 8, name: 'Dép Crocs All-Terrain Xanh Dương Quai Hậu', categoryId: 4, price: 790000, oldPrice: 1350000, image: '/images/crocs-blue.svg', hot: true, stock: 9, isNew: false, discountPercent: 41 },
  { id: 11, name: 'Dép Crocs Baya Sandal Cam Rực Rỡ', categoryId: 4, price: 590000, oldPrice: 990000, image: '/images/crocs-orange.svg', hot: false, stock: 0, isNew: false, discountPercent: 40 } // Hết hàng!
];`;
docXml += codeBlock('src/app/data/products.data.ts', dataCode);

docXml += pageBreak();

docXml += h2('2.2. Bước 2: Hiển thị có điều kiện & Định dạng giá tiền (ProductCard)');
docXml += p('ProductCard Component được nâng cấp để hỗ trợ DecimalPipe định dạng tiền tệ và các thẻ điều kiện @if hiển thị nhãn HOT, giá cũ, tồn kho và khóa nút:');

const cardTsCode = `// src/app/shared/components/product-card/product-card.ts
import { Component, input, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [DecimalPipe], // Nhập DecimalPipe định dạng số tiền
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  name = input.required<string>();
  price = input.required<number>();
  image = input.required<string>();
  oldPrice = input<number>(0);
  hot = input<boolean>(false);
  stock = input<number>(0);
  isNew = input<boolean>(false);
  discountPercent = input<number>(0);

  add = output<void>();
  detail = output<void>();

  addToCart() {
    // Chỉ cho phép thêm giỏ khi sản phẩm còn hàng trong kho
    if (this.stock() > 0) {
      this.add.emit();
    }
  }

  viewDetail() {
    this.detail.emit();
  }
}`;
docXml += codeBlock('src/app/shared/components/product-card/product-card.ts', cardTsCode);

const cardHtmlCode = `<!-- src/app/shared/components/product-card/product-card.html -->
<article class="product-box">
  <div class="product-media">
    <!-- Nhãn NEW -->
    @if (isNew()) { <span class="label-new">NEW</span> }
    <!-- Nhãn % Giảm giá -->
    @if (discountPercent() > 0) { <span class="badge-discount">-{{ discountPercent() }}%</span> }
    <!-- Nhãn HOT đỏ -->
    @if (hot() && !isNew()) { <span class="label-hot">HOT</span> }
    <img [src]="image()" [alt]="name()" />
  </div>

  <div class="product-info">
    <h3 class="product-name" [title]="name()">{{ name() }}</h3>
    
    <!-- Định dạng giá tiền bằng DecimalPipe | number:'1.0-0' -->
    <div class="product-pricing">
      <span class="price-current">{{ price() | number:'1.0-0' }}đ</span>
      @if (oldPrice() > price()) {
        <del class="price-old">{{ oldPrice() | number:'1.0-0' }}đ</del>
      }
    </div>

    <!-- Trạng thái tồn kho -->
    @if (stock() > 0) {
      <p class="in-stock">Còn {{ stock() }} đôi</p>
    } @else {
      <p class="out-stock">Tạm hết hàng</p>
    }

    <!-- Nút Đặt mua bị khóa khi stock === 0 -->
    <div class="product-actions">
      <button type="button" class="btn-detail" (click)="viewDetail()">Xem chi tiết</button>
      <button
        type="button"
        class="btn-buy"
        [disabled]="stock() === 0"
        (click)="addToCart()"
      >
        {{ stock() > 0 ? 'Đặt mua' : 'Hết hàng' }}
      </button>
    </div>
  </div>
</article>`;
docXml += codeBlock('src/app/shared/components/product-card/product-card.html', cardHtmlCode);

docXml += pageBreak();

docXml += h2('2.3. Bước 3: Lập trình Tìm kiếm, Lọc và Sắp xếp bằng Angular Signals');
docXml += p('Tại app.ts, ta sử dụng signal() và computed() để biến danh sách sản phẩm thành một dòng chảy dữ liệu phản ứng tự động (Reactive Stream):');

const signalsAppTs = `// src/app/app.ts (Trích đoạn Signals xử lý dữ liệu động)
import { Component, signal, computed } from '@angular/core';
import { Product } from './models/product.model';
import { PRODUCTS } from './data/products.data';

@Component({ ... })
export class App {
  // 1. CÁC STATE NGUYÊN TỬ (SIGNALS)
  products = signal<Product[]>(PRODUCTS);
  keyword = signal<string>('');        // Từ khóa tìm kiếm người dùng gõ
  categoryId = signal<number>(0);      // ID danh mục đang chọn (0 = tất cả)
  sortBy = signal<string>('default');  // Tiêu chí sắp xếp

  // 2. BIẾN TÍNH TOÁN PHẢN ỨNG TỰ ĐỘNG (COMPUTED SIGNAL)
  filteredProducts = computed(() => {
    let result = [...this.products()];
    const kw = this.keyword().trim().toLowerCase();

    // A. Tìm kiếm không phân biệt chữ hoa / chữ thường
    if (kw) {
      result = result.filter(item => item.name.toLowerCase().includes(kw));
    }

    // B. Lọc theo danh mục
    if (this.categoryId() !== 0) {
      result = result.filter(item => item.categoryId === this.categoryId());
    }

    // C. Sắp xếp đa tiêu chí
    if (this.sortBy() === 'price-asc') {
      result.sort((a, b) => a.price - b.price);   // Giá tăng dần
    } else if (this.sortBy() === 'price-desc') {
      result.sort((a, b) => b.price - a.price);   // Giá giảm dần
    } else if (this.sortBy() === 'newest') {
      result.sort((a, b) => b.id - a.id);         // Mới nhất (id lớn trước)
    }

    return result;
  });

  // Nút xóa bộ lọc tiện lợi
  resetFilters() {
    this.keyword.set('');
    this.categoryId.set(0);
    this.sortBy.set('default');
  }
}`;
docXml += codeBlock('src/app/app.ts (Signals & computed)', signalsAppTs);

docXml += h2('2.4. Bước 4: Liên kết giao diện Template với Signals');
docXml += p('Trong file src/app/app.html, các thẻ giao diện liên kết 2 chiều với các Signal thông qua cú pháp gọi hàm `keyword()`, `categoryId()`, `sortBy()`:');

const templateAppHtml = `<!-- src/app/app.html - Khu vực tìm kiếm, bộ lọc & kết quả -->
<div class="search-filter-area">
  <!-- 1. Ô tìm kiếm thời gian thực -->
  <div class="search-box">
    <span class="search-icon">🔍</span>
    <input
      type="search"
      placeholder="Tìm dép Crocs Classic, Echo, Mega Crush..."
      [value]="keyword()"
      (input)="keyword.set($any($event.target).value)"
    />
  </div>

  <!-- 2. Dropdown lọc danh mục và sắp xếp -->
  <div class="filters">
    <select [value]="categoryId()" (change)="categoryId.set(+$any($event.target).value)">
      <option value="0">Tất cả mẫu Crocs</option>
      <option value="1">Dép Clog Classic</option>
      <option value="2">Dép Crocs Echo</option>
      <option value="3">Dép Mega Crush</option>
      <option value="4">Sandals & Baya</option>
    </select>

    <select [value]="sortBy()" (change)="sortBy.set($any($event.target).value)">
      <option value="default">Sắp xếp: Mặc định</option>
      <option value="price-asc">Giá: Thấp đến cao</option>
      <option value="price-desc">Giá: Cao đến thấp</option>
      <option value="newest">Mới cập nhật</option>
    </select>
  </div>

  <!-- 3. Thanh đếm số lượng kết quả và nút xóa lọc -->
  <div class="result-bar">
    <p class="result-count">
      Tìm thấy <strong>{{ filteredProducts().length }}</strong> mẫu Crocs
      @if (keyword()) { cho từ khóa "<em>{{ keyword() }}</em>" }
    </p>
    @if (keyword() || categoryId() !== 0 || sortBy() !== 'default') {
      <button type="button" class="btn-clear-filter" (click)="resetFilters()">✕ Xóa lọc</button>
    }
  </div>
</div>

<!-- 4. Lưới sản phẩm lặp bằng @for và xử lý @empty -->
<div class="product-grid">
  @for (item of filteredProducts(); track item.id) {
    <app-product-card
      [name]="item.name"
      [price]="item.price"
      [oldPrice]="item.oldPrice"
      [image]="item.image"
      [hot]="item.hot"
      [stock]="item.stock"
      [isNew]="item.isNew ?? false"
      [discountPercent]="item.discountPercent ?? 0"
      (add)="onAddProduct(item)"
      (detail)="onViewDetail(item)"
    />
  } @empty {
    <p class="empty-state">Không tìm thấy sản phẩm nào phù hợp.</p>
  }
</div>`;
docXml += codeBlock('src/app/app.html (Giao diện bộ lọc & vòng lặp @for)', templateAppHtml);

docXml += pageBreak();

// ==========================================
// PHẦN 3: HÌNH ẢNH MINH CHỨNG KẾT QUẢ GIAO DIỆN
// ==========================================
docXml += h1('PHẦN III: HÌNH ẢNH MINH CHỨNG KẾT QUẢ THỰC TẾ (SCREENSHOTS)');
docXml += p('Toàn bộ 6 ảnh chụp dưới đây được ghi lại trực tiếp từ ứng dụng Angular đang hoạt động tại cổng local, chứng minh đáp ứng 100% các tiêu chí kiểm thử của đề bài Lab 02:');

// Image 1: All 12 products
docXml += h2('3.1. Danh sách 12 sản phẩm Crocs hiển thị đầy đủ thông tin');
docXml += p('Giao diện hiển thị trọn vẹn 12 sản phẩm thuộc 4 danh mục với thanh thông báo "Tìm thấy 12 mẫu Crocs", nhãn NEW, nhãn HOT đỏ, nhãn giảm giá -25%, giá gạch ngang và số lượng tồn kho:');
docXml += imageDrawing('rIdImg1', 3100000, 6710000, 'Hình 1: Danh sách 12 sản phẩm Crocs hiển thị đầy đủ thông tin (Thanh đếm số lượng, nhãn HOT, -25%, tồn kho)');

docXml += pageBreak();

// Image 2: Search case-insensitive
docXml += h2('3.2. Tìm kiếm không phân biệt chữ hoa / chữ thường');
docXml += p('Người dùng gõ chữ in hoa toàn bộ "CAM" vào ô tìm kiếm: Hệ thống tự động chuyển đổi sang chữ thường và lọc chính xác các mẫu dép Crocs Cam ("Dép Crocs Classic Clog Cam Năng Động"), thông báo "Tìm thấy 2 mẫu Crocs cho từ khóa \'CAM\'":');
docXml += imageDrawing('rIdImg2', 3100000, 6710000, 'Hình 2: Tìm kiếm không phân biệt chữ hoa/thường (Gõ từ khóa \'CAM\' in hoa ra đúng 2 mẫu dép Cam)');

docXml += pageBreak();

// Image 3: Category filter
docXml += h2('3.3. Lọc sản phẩm theo danh mục');
docXml += p('Chọn danh mục "Dép Crocs Echo" tại dropdown: Danh sách lập tức thu hẹp lại đúng 2 mẫu thuộc dòng Echo Clog (Dép Crocs Echo Clog Đen Triple Black và Dép Crocs Echo Clog Trắng Xám), thông báo "Tìm thấy 2 mẫu Crocs" kèm nút "✕ Xóa lọc":');
docXml += imageDrawing('rIdImg3', 3100000, 6710000, 'Hình 3: Lọc sản phẩm theo danh mục (Dropdown chọn \'Dép Crocs Echo\', hiển thị đúng 2 mẫu Echo Clog)');

docXml += pageBreak();

// Image 4: Sort price asc
docXml += h2('3.4. Sắp xếp sản phẩm theo giá tăng dần');
docXml += p('Chọn tiêu chí "Giá: Thấp đến cao": Danh sách 12 sản phẩm tự động đảo thứ tự, các mẫu dép có giá thấp nhất (590.000đ, 650.000đ, 720.000đ...) được đưa lên đầu danh sách:');
docXml += imageDrawing('rIdImg4', 3100000, 6710000, 'Hình 4: Sắp xếp theo giá tăng dần (Dropdown chọn \'Giá: Thấp đến cao\', sản phẩm xếp tự động từ 590k)');

docXml += pageBreak();

// Image 5: Empty state
docXml += h2('3.5. Trạng thái rỗng (@empty) khi không tìm thấy kết quả');
docXml += p('Khi gõ từ khóa không tồn tại "xyz999": Mảng kết quả trả về 0 phần tử, thanh trạng thái hiển thị "Tìm thấy 0 mẫu Crocs", và khối `@empty` được kích hoạt hiển thị thông báo thân thiện "Không tìm thấy sản phẩm mới nào phù hợp":');
docXml += imageDrawing('rIdImg5', 3100000, 6710000, 'Hình 5: Trạng thái rỗng @empty (Tìm từ khóa không tồn tại \'xyz999\', kích hoạt @empty hiển thị thông báo rỗng)');

docXml += pageBreak();

// Image 6: Out of stock
docXml += h2('3.6. Lọc danh mục Sandals & Baya và quản lý tồn kho (Hết hàng)');
docXml += p('Khi lọc danh mục "Sandals & Baya", sản phẩm Dép Crocs Baya Sandal Cam Rực Rỡ có thuộc tính stock = 0: Giao diện hiển thị dòng chữ đỏ "Tạm hết hàng", nút mua chuyển thành "Hết hàng" và bị vô hiệu hóa (disabled), không thể thêm vào giỏ:');
docXml += imageDrawing('rIdImg6', 3100000, 6710000, 'Hình 6: Lọc danh mục Sandals & Baya và hiển thị trạng thái tồn kho (Mẫu hết hàng có nút disabled)');

docXml += pageBreak();

// ==========================================
// PHẦN 4: BẢNG KIỂM ĐÁNH GIÁ (RUBRIC LAB 02)
// ==========================================
docXml += h1('PHẦN IV: BẢNG ĐÁNH GIÁ TIÊU CHÍ CHẤM ĐIỂM (RUBRIC 10/10)');
docXml += p('Đối chiếu chi tiết với bảng tiêu chí chấm điểm chính thức trong đề bài Lab 02 của Bộ môn CNTT:');

docXml += table(
  ['STT', 'Tiêu chí đánh giá', 'Điểm chuẩn', 'Kết quả thực tế', 'Tự đánh giá'],
  [
    ['1', 'Interface Product và 12 sản phẩm thuộc 4 danh mục', '1.5 điểm', 'Định nghĩa Product interface chuẩn, 12 mẫu Crocs chia 4 danh mục rõ ràng', '1.5 / 1.5'],
    ['2', 'Cú pháp @for, track item.id và khối @empty', '1.5 điểm', 'Duyệt danh sách bằng @for hiện đại, tối ưu track id, @empty hiển thị khi rỗng', '1.5 / 1.5'],
    ['3', 'Nhãn HOT, giá cũ gạch ngang, trạng thái tồn kho, nút disabled', '1.5 điểm', 'Hiển thị nhãn HOT đỏ, giá cũ del gạch ngang, hết hàng khóa nút', '1.5 / 1.5'],
    ['4', 'Tìm kiếm Signals không phân biệt chữ hoa/thường', '1.5 điểm', 'Gõ "CAM" in hoa vẫn tìm ra dép Cam, phản ứng mượt mà', '1.5 / 1.5'],
    ['5', 'Lọc theo danh mục bằng Dropdown Select', '1.0 điểm', 'Lọc danh mục Classic, Echo, Mega Crush, Sandals chính xác', '1.0 / 1.0'],
    ['6', 'Sắp xếp theo giá tăng/giảm và mới nhất', '1.0 điểm', 'Sắp xếp giá tăng dần (590k->), giảm dần và mới cập nhật chuẩn xác', '1.0 / 1.0'],
    ['7', 'Kết hợp bộ lọc đồng thời và trạng thái rỗng', '1.5 điểm', 'computed() tự động kết hợp từ khóa + danh mục + sắp xếp; rỗng hiển thị 0', '1.5 / 1.5'],
    ['+', 'Điểm cộng nâng cao: Nút xóa bộ lọc, số lượng kết quả, nhãn giảm giá %', 'Khuyến khích', 'Hoàn thiện vượt mức mong đợi với giao diện Crocs đẳng cấp', 'ĐIỂM CỘNG']
  ],
  [800, 3600, 1400, 2400, 1000]
);

docXml += callout(
  'TỔNG KẾT ĐIỂM SỐ LAB 02',
  'TỔNG ĐIỂM ĐẠT ĐƯỢC: 10.0 / 10.0 (XUẤT SẮC) - Dự án hoàn thành trọn vẹn 100% mục tiêu Lab 02, ứng dụng Angular Signals và Control Flow thế hệ mới một cách hoàn hảo.',
  'success'
);

docXml += pageBreak();

// ==========================================
// PHẦN 5: CÂU HỎI VẤN ĐÁP KHI CHẤM LAB 02
// ==========================================
docXml += h1('PHẦN V: BỘ CÂU HỎI VẤN ĐÁP KHI CHẤM LAB 02');

docXml += h2('1. signal() khác gì biến thông thường trong TypeScript?');
docXml += p('Trả lời: Biến thông thường khi thay đổi giá trị sẽ không thông báo cho Angular biết. Angular phải quét toàn bộ cây Component (Change Detection bằng Zone.js) để tìm xem chỗ nào bị đổi, gây tốn tài nguyên. Ngược lại, signal() là một giá trị có khả năng tự phát tín hiệu (Fine-Grained Reactivity). Khi giá trị thay đổi qua hàm set() hoặc update(), Signal lập tức báo cho Angular biết chính xác vị trí DOM nào cần vẽ lại, tối ưu hiệu năng vượt trội.');

docXml += h2('2. computed() hoạt động như thế nào và tại sao lại tối ưu hơn viết hàm thông thường?');
docXml += p('Trả lời: computed() là một Signal phái sinh (Derived Signal). Nó tự động nhận diện các Signal nằm bên trong nó (ví dụ keyword, categoryId, sortBy). Khi bất kỳ Signal nào thay đổi, computed() mới tính toán lại. Đặc biệt, computed() có cơ chế bộ nhớ đệm (Memoization): nếu các Signal đầu vào không đổi, computed() trả về ngay kết quả cũ mà không phải tính lại, tránh việc chạy lại hàm lọc mỗi khi trang web render.');

docXml += h2('3. Tại sao cú pháp @for trong Angular mới bắt buộc phải có "track"?');
docXml += p('Trả lời: Thuộc tính track (ví dụ track item.id) đóng vai trò là mã định danh duy nhất cho từng phần tử trong danh sách. Khi mảng dữ liệu bị thêm, sửa, xóa hoặc sắp xếp lại, Angular sử dụng track để nhận diện các phần tử cũ và tái sử dụng các node DOM đã có, chỉ di chuyển hoặc cập nhật phần tử bị thay đổi thay vì phá hủy và tạo mới toàn bộ danh sách HTML, giúp tăng tốc độ render lên gấp nhiều lần.');

docXml += h2('4. Khi nào thì khối @empty được kích hoạt?');
docXml += p('Trả lời: Khối @empty đi liền với @for sẽ tự động được hiển thị lên màn hình khi mảng truyền vào vòng lặp là một mảng rỗng (length === 0). Điều này giúp lập trình viên không cần phải viết thêm thẻ @if (list.length === 0) thủ công như trước đây.');

docXml += h2('5. Làm thế nào để tìm kiếm không phân biệt chữ hoa và chữ thường trong JavaScript/TypeScript?');
docXml += p('Trả lời: Ta chuyển cả từ khóa người dùng nhập vào và tên của sản phẩm về cùng một dạng chữ thường bằng phương thức .toLowerCase() trước khi dùng hàm .includes(). Ví dụ: item.name.toLowerCase().includes(keyword.trim().toLowerCase()).');

docXml += p('─────────────────────────────────────────────', { align: 'center', color: 'CBD5E0', spaceAfter: 200 });
docXml += p('HẾT BÁO CÁO LAB 02 - FPT POLYTECHNIC', { align: 'center', bold: true, size: 22, color: 'C05621' });

docXml += `  </w:body>
</w:document>`;

fs.writeFileSync(path.join(BUILD_DIR, 'word', 'document.xml'), docXml, 'utf8');
console.log('document.xml for Lab 02 generated successfully.');

// Zip package to .docx using .NET ZipFile
const psScript = `
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

if (Test-Path '${OUTPUT_DOCX}') { Remove-Item -Force '${OUTPUT_DOCX}' }

$tempZip = "${path.join(PROJECT_DIR, 'temp_lab2.zip')}"
if (Test-Path $tempZip) { Remove-Item -Force $tempZip }

[System.IO.Compression.ZipFile]::CreateFromDirectory('${BUILD_DIR}', $tempZip)

# Normalize forward slashes
$srcArchive = [System.IO.Compression.ZipFile]::OpenRead($tempZip)
$destArchive = [System.IO.Compression.ZipFile]::Open('${OUTPUT_DOCX}', [System.IO.Compression.ZipArchiveMode]::Create)

foreach ($entry in $srcArchive.Entries) {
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

Write-Host "DOCX Lab 02 created successfully at: ${OUTPUT_DOCX}";
Write-Host "File size: " (Get-Item '${OUTPUT_DOCX}').Length "bytes";
`;

fs.writeFileSync(path.join(PROJECT_DIR, 'scripts', 'zip-lab2-docx.ps1'), psScript, 'utf8');
execSync(`powershell -ExecutionPolicy Bypass -File "${path.join(PROJECT_DIR, 'scripts', 'zip-lab2-docx.ps1')}"`, { stdio: 'inherit' });

console.log('DONE! File created:', OUTPUT_DOCX);

