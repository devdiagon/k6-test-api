import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    get_hello: {
      executor: 'ramping-vus',
      exec: 'getHello',
      stages: [
        { duration: '10s', target: 10 },
        { duration: '30s', target: 30 },
        { duration: '10s', target: 0 },
      ],
    },
    post_data: {
      executor: 'ramping-vus',
      exec: 'postData',
      stages: [
        { duration: '10s', target: 10 },
        { duration: '30s', target: 20 },
        { duration: '10s', target: 0 },
      ],
    },
  },
  thresholds: {
    'http_req_duration{method:GET}': ['p(95)<500'],
    'http_req_duration{method:POST}': ['p(95)<800'],
    http_req_failed: ['rate<0.01'],
  },
};

// Escenario GET
export function getHello() {
  const res = http.get('http://localhost:3000/api/hello');

  check(res, {
    'GET status 200': (r) => r.status === 200,
  });

  sleep(1);
}

// Escenario POST
export function postData() {
  const payload = JSON.stringify({
    user: 'test',
    timestamp: Date.now(),
  });

  const headers = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(
    'http://localhost:3000/api/data',
    payload,
    headers
  );

  check(res, {
    'POST status 201': (r) => r.status === 201,
  });

  sleep(1);
}
