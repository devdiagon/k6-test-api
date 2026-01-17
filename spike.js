import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '5s', target: 5 },    // tráfico normal
    { duration: '5s', target: 100 },  // SPIKE
    { duration: '20s', target: 100 }, // mantener pico
    { duration: '10s', target: 5 },   // recuperación
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<800'],
    http_req_failed: ['rate<0.05'],
  },
};

export default function () {
  const res = http.get('http://localhost:3000/api/hello');

  check(res, {
    'status 200': (r) => r.status === 200,
  });

  sleep(0.5);
}
