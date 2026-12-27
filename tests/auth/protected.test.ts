import server from '../../src/server.js';
import { describe, test, expect } from 'bun:test';

describe('Protected routes', () => {
  test('POST /configs requires auth', async () => {
    const response = await server.inject({
      method: 'POST',
      path: '/configs',
      payload: {
        name: 't',
        description: 'd',
        config: { GENERAL: {} },
      },
    });
    expect(response.statusCode).toBe(401);
  });
});
