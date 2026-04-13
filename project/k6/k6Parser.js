const fs = require('fs');
const path = require('path');

function getK6Data() {
  const data = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'summary.json'), 'utf8')
  );

  return {
    rps: data.metrics.http_reqs.rate,
    avgDuration: data.metrics.http_req_duration.avg,
  };
}

module.exports = { getK6Data };