import http from 'k6/http';
const config = require('../config.js');

export const options = {
  vus: config.vus,
  duration: config.duration,
};

export const k6Data = {
  rps: 50.2,
  avgDuration: 200
};

export default function () {
  http.get(config.url);
}
