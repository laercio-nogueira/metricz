const puppeteer = require('puppeteer');
const { gerarRelatorioCompleto } = require('./format');
const { getK6Data } = require('./k6/k6Parser');
const { getLighthouseData } = require('./lighthouse/lighthouseParser');
const { gerarPdfRelatorio } = require('./pdf');
const config = require('./config');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.goto(config.url);

  const metrics = await page.metrics();

  await browser.close();

  const k6Data = getK6Data();
  const lhData = getLighthouseData();

  const relatorio = gerarRelatorioCompleto(metrics, k6Data, lhData);

  console.log(relatorio);

  await gerarPdfRelatorio(relatorio);
})();