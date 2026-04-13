const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const config = require('./config');

function textoParaPdf(s) {
  try {
    return s.replace(/\p{Extended_Pictographic}/gu, '');
  } catch {
    return s;
  }
}

function gerarPdfRelatorio(relatorioTexto, destino) {
  const arquivo = destino ?? path.join(__dirname, `${config.url.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`);

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      margin: 48,
      size: 'A4',
      info: { Title: 'Relatório de performance', Author: 'k6-metrics' },
    });
    const stream = fs.createWriteStream(arquivo);
    doc.pipe(stream);

    const texto = textoParaPdf(relatorioTexto.trim());
    const largura = doc.page.width - doc.page.margins.left - doc.page.margins.right;

    doc.font('Helvetica').fontSize(11).fillColor('#111');
    doc.text(texto, {
      width: largura,
      align: 'left',
      lineGap: 3,
    });

    doc.end();
    stream.on('finish', () => resolve());
    stream.on('error', reject);
  });
}

module.exports = { gerarPdfRelatorio, textoParaPdf };
