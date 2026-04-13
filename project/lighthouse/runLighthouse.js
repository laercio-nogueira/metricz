const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const config = require('../config');

const outDir = __dirname;

function launchArgs() {
  console.log('Carregando argumentos de lançamento...');
  return [
    '--disable-background-timer-throttling',
    '--disable-backgrounding-occluded-windows',
    '--disable-renderer-backgrounding',
    '--disable-dev-shm-usage',
    '--window-size=1920,1080',
    '--window-position=0,0',
  ];
}

async function resolveChromeExecutable() {
  try {
    const { getChromePath } = await import('chrome-launcher');
    try {
      return getChromePath();
    } catch {
      return undefined;
    }
  } catch {
    return undefined;
  }
}

async function main() {
  const { default: lighthouse } = await import('lighthouse');
  const { default: desktopConfig } = await import(
    'lighthouse/core/config/desktop-config.js'
  );

  const executablePath = await resolveChromeExecutable();

  const browser = await puppeteer.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: 1 },
    args: launchArgs(),
  });

  const warmup = await browser.newPage();
  await warmup
    .goto(config.url, { waitUntil: 'networkidle2', timeout: 120000 })
    .catch(() => {});
  await warmup.close();

  const page = await browser.newPage();

  const flags = {
    logLevel: 'error',
    output: ['html', 'json'],
  };

  const lhConfig = {
    ...desktopConfig,
    settings: {
      ...desktopConfig.settings,
      maxWaitForFcp: 120000,
      maxWaitForLoad: 120000,
      throttlingMethod: 'provided',
      screenEmulation: { disabled: true },
    },
  };

  const result = await lighthouse(config.url, flags, lhConfig, page);
  await browser.close();

  if (!result?.report) {
    throw new Error('Lighthouse did not produce a report');
  }

  const reports = Array.isArray(result.report) ? result.report : [result.report];
  const html = reports[flags.output.indexOf('html')];
  const json = reports[flags.output.indexOf('json')];

  fs.writeFileSync(path.join(outDir, 'report.report.html'), html);
  fs.writeFileSync(path.join(outDir, 'report.report.json'), json);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
