import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '3m', target: 30 },    // subida gradual
    { duration: '15m', target: 30 },   // carga constante (SOAK)
    { duration: '3m', target: 0 },     // enfriamiento
  ],
  thresholds: {
    http_req_duration: ['p(95)<600'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const res = http.get('http://localhost:3000/api/hello');

  check(res, {
    'status 200': (r) => r.status === 200,
  });

  sleep(1);
}
