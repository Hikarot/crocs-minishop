const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const tempDir = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'docx_builder_test');
if (fs.existsSync(tempDir)) {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
fs.mkdirSync(path.join(tempDir, '_rels'), { recursive: true });
fs.mkdirSync(path.join(tempDir, 'word', '_rels'), { recursive: true });

fs.writeFileSync(path.join(tempDir, '[Content_Types].xml'), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`);

fs.writeFileSync(path.join(tempDir, '_rels', '.rels'), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

fs.writeFileSync(path.join(tempDir, 'word', 'document.xml'), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    <w:p><w:r><w:t>Xin chao Poly! Test docx thanh cong!</w:t></w:r></w:p>
  </w:body>
</w:document>`);

const outZip = path.join(tempDir, '..', 'temp_doc.zip');
const outDocx = 'D:\\FPT\\angular\\wd21201\\minishop\\test.docx';
if (fs.existsSync(outZip)) fs.unlinkSync(outZip);
if (fs.existsSync(outDocx)) fs.unlinkSync(outDocx);

execSync(`powershell -Command "Compress-Archive -Path '${tempDir}\\*' -DestinationPath '${outZip}' -Force"`);
fs.copyFileSync(outZip, outDocx);
fs.unlinkSync(outZip);

const stat = fs.statSync(outDocx);
console.log('SUCCESS! Test docx created. Size:', stat.size, 'bytes');
