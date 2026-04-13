function gerarRelatorioCompleto(metrics, k6Data, lhData) {
    const memoriaMB = metrics.JSHeapUsedSize / 1024 / 1024;
    const scriptMs = metrics.ScriptDuration * 1000;
  
    return `
  RELATÓRIO COMPLETO DE PERFORMANCE

  Ferramentas utilizadas:
  - Puppeteer
  - K6 (https://k6.io/)
  - Lighthouse
  
  ================ FRONTEND (BROWSER) ================
  
  Memória:
  - ${(memoriaMB).toFixed(2)} MB
  
  JavaScript:
  - ${scriptMs.toFixed(0)} ms
  
  DOM:
  - ${metrics.Nodes} elementos
  
  ================ BACKEND (k6) ======================
  
  ⚡ Throughput:
  - ${k6Data.rps.toFixed(2)} req/s
  
  ⏱ Latência média:
  - ${k6Data.avgDuration.toFixed(2)} ms
  
  ================ UX (LIGHTHOUSE) ===================
  
  LCP:
  - ${lhData.lcp ?? '—'}
  
  FCP:
  - ${lhData.fcp ?? '—'}
  
  ⚡ TTI:
  - ${lhData.tti ?? '—'}
  `;
  }
  
  module.exports = { gerarRelatorioCompleto };