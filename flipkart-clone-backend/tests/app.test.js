process.env.JWT_SECRET = 'test-secret';
const request = require('supertest');
const app = require('../src/app');

describe('app', () => {
    test('health check responds', async () => {
        const res = await request(app).get('/health');
        expect(res.status).toBe(200);
        expect(res.body.status).toBe('OK');
    });

    test('unknown routes return 404 JSON', async () => {
        const res = await request(app).get('/api/v1/nope');
        expect(res.status).toBe(404);
        expect(res.body.status).toBe('fail');
    });

    test('protected routes reject missing token with 401', async () => {
        const res = await request(app).get('/api/v1/cart');
        expect(res.status).toBe(401);
    });

    test('signup validation returns 400 with messages', async () => {
        const res = await request(app).post('/api/v1/auth/signup').send({ email: 'bad' });
        expect(res.status).toBe(400);
        expect(res.body.message).toMatch(/valid email/);
    });
});
