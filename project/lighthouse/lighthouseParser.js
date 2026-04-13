const fs = require('fs');
const path = require('path');

function formatTraceMs(ms) {
  if (ms == null || !Number.isFinite(ms)) return null;
  if (ms < 2000) return `${Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(1)} s`;
}

function readObservedRow(data) {
  const items = data.audits?.metrics?.details?.items;
  if (!Array.isArray(items) || !items[0]) return null;
  return items[0];
}

function getLighthouseData() {
  const data = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'report.report.json'), 'utf8')
  );

  const perfScore = data.categories?.performance?.score;
  const audit = (id) => data.audits?.[id];
  const observed = readObservedRow(data);
  const noFcp = data.runtimeError?.code === 'NO_FCP';

  const fcpAudit = audit('first-contentful-paint');
  const lcpAudit = audit('largest-contentful-paint');
  const ttiAudit = audit('interactive');

  const fcp =
    fcpAudit?.displayValue ??
    (observed?.observedFirstVisualChange != null
      ? `${formatTraceMs(observed.observedFirstVisualChange)} (trace: 1ª mudança visual)`
      : null);

  const lcp =
    lcpAudit?.displayValue ??
    (observed?.observedLastVisualChange != null
      ? `${formatTraceMs(observed.observedLastVisualChange)} (trace: última mudança visual)`
      : null);

  const tti =
    ttiAudit?.displayValue ??
    (observed?.observedTraceEnd != null && noFcp
      ? `${formatTraceMs(observed.observedTraceEnd)} (trace: fim do trace — não é TTI oficial)`
      : null);

  return {
    performance: typeof perfScore === 'number' ? Math.round(perfScore * 100) : null,
    lcp,
    fcp,
    tti,
    lighthouseRuntimeError: data.runtimeError?.code ?? null,
  };
}

module.exports = { getLighthouseData };
