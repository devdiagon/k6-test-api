import http from 'k6/http';
import { check, sleep } from 'k6';

// Configuración del test
export let options = {
  // etapas
  stages: [
    { duration: '10s', target: 10 },   // Subir a 10 usuarios en 10 segundos - CALENTAMIENTO
    { duration: '30s', target: 300 },   // Mantener 50 usuarios por 30 segundos - CARGA SOSTENIDA
    { duration: '10s', target: 0 }     // Ningún usuario por 10 segundos - ENFRIAMIENTO
  ],
  // umbrales de rendimiento (cuando falla y cuando pasa)
  thresholds: {
    // 95% de las peticiones deben completarse en menos de 500ms
    http_req_duration: ['p(95)<500'],
    // La tasa de errores no debe superar el 1% (a lo mucho falla el 1%)
    http_req_failed: ['rate<0.01']
  }
};


// Función principal
export default function () {
  const res = http.get('http://localhost:3000/api/hello');

  check(res, {
    'status es 200': (r) => r.status === 200,
    'respuesta en < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1); // Esperar 1 segundo antes de que el mismo usario haga otra petición
}
