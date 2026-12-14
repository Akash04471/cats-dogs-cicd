const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../server');

function request(server, method, path) {
  return new Promise((resolve, reject) => {
    const { port } = server.address();
    const req = http.request({ hostname: '127.0.0.1', port, path, method }, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, body }));
    });
    req.on('error', reject);
    req.end();
  });
}

test('GET /health returns UP', async () => {
  const server = app.listen(0);
  try {
    const res = await request(server, 'GET', '/health');
    assert.equal(res.status, 200);
    const data = JSON.parse(res.body);
    assert.equal(data.status, 'UP');
  } finally {
    server.close();
  }
});

test('POST /api/vote/cats increments cats vote count', async () => {
  const server = app.listen(0);
  try {
    const res = await request(server, 'POST', '/api/vote/cats');
    assert.equal(res.status, 200);
    const data = JSON.parse(res.body);
    assert.ok(data.cats >= 1);
  } finally {
    server.close();
  }
});

test('POST /api/vote/invalid returns 400', async () => {
  const server = app.listen(0);
  try {
    const res = await request(server, 'POST', '/api/vote/birds');
    assert.equal(res.status, 400);
  } finally {
    server.close();
  }
});

