const request = require('supertest');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Node.js backend!' });
});

describe('GET /api/hello', () => {
  it('responds with json containing message', (done) => {
    request(app)
      .get('/api/hello')
      .set('Accept', 'application/json')
      .expect('Content-Type', /json/)
      .expect(200)
      .expect((res) => {
        if (res.body.message !== 'Hello from Node.js backend!') throw new Error('Wrong message');
      })
      .end(done);
  });
});
