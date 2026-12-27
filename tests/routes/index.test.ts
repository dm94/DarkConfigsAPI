import server from '../../src/server';
import { describe, test, expect } from 'bun:test';

describe('GET /', () => {
  test('Should return hello world', async () => {
    const response = await server.inject({
      method: 'GET',
      path: '/',
    });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ hello: 'world' });
  });
});
