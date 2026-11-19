const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT_DIR = 'D:\\FPT\\angular\\wd21201\\minishop';
const SCREENSHOTS_DIR = path.join(PROJECT_DIR, 'screenshots');
const OUTPUT_DOCX = path.join(PROJECT_DIR, 'Bao_Cao_Lab01_Angular_MiniShop.docx');
const BUILD_DIR = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'lab1_docx_builder_' + Date.now());

// Clean build dir
if (fs.existsSync(BUILD_DIR)) {
  fs.rmSync(BUILD_DIR, { recursive: true, force: true });
}
fs.mkdirSync(path.join(BUILD_DIR, '_rels'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'word', '_rels'), { recursive: true });
fs.mkdirSync(path.join(BUILD_DIR, 'word', 'media'), { recursive: true });

// Copy images to word/media
const imageMap = [
  { id: 'rIdImg1', file: '01_mobile_home_top.png', name: 'image1.png', wInches: 3.1, hInches: 6.7 },
  { id: 'rIdImg2', file: '04_mobile_add_to_cart_success.png', name: 'image2.png', wInches: 3.1, hInches: 6.7 },
  { id: 'rIdImg3', file: '05_mobile_cart_drawer.png', name: 'image3.png', wInches: 3.1, hInches: 6.7 },
  { id: 'rIdImg4', file: '06_mobile_detail_modal.png', name: 'image4.png', wInches: 3.1, hInches: 6.7 },
  { id: 'rIdImg5', file: '07_desktop_responsive.png', name: 'image5.png', wInches: 6.0, hInches: 4.25 },
  { id: 'rIdImg6', file: 'comp_header.png', name: 'image6.png', wInches: 4.5, hInches: 2.16 },
  { id: 'rIdImg7', file: 'comp_bottom_nav.png', name: 'image7.png', wInches: 4.5, hInches: 0.9 }
];

for (const img of imageMap) {
  const srcPath = path.join(SCREENSHOTS_DIR, img.file);
  const destPath = path.join(BUILD_DIR, 'word', 'media', img.name);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${img.file} -> word/media/${img.name}`);
  } else {
    console.warn(`Warning: Image ${srcPath} not found!`);
  }
}

// 1. [Content_Types].xml
const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Default Extension="jpeg" ContentType="image/jpeg"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;
fs.writeFileSync(path.join(BUILD_DIR, '[Content_Types].xml'), contentTypesXml, 'utf8');

// 2. _rels/.rels
const packageRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;
fs.writeFileSync(path.join(BUILD_DIR, '_rels', '.rels'), packageRelsXml, 'utf8');

// 3. word/_rels/document.xml.rels
let docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
`;
for (const img of imageMap) {
  docRelsXml += `  <Relationship Id="${img.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${img.name}"/>\n`;
}
docRelsXml += `</Relationships>`;
fs.writeFileSync(path.join(BUILD_DIR, 'word', '_rels', 'document.xml.rels'), docRelsXml, 'utf8');

// 4. word/styles.xml
const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Arial"/>
        <w:sz w:val="23"/>
        <w:szCs w:val="23"/>
        <w:color w:val="262626"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:line="280" w:lineRule="auto" w:after="140"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
</w:styles>`;
fs.writeFileSync(path.join(BUILD_DIR, 'word', 'styles.xml'), stylesXml, 'utf8');

console.log('Base XML structure initialized.');

