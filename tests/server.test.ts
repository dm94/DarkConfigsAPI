import server from '../src/server.js';
import { test, describe, expect } from 'bun:test';


describe('Server', () => {
  test('Should return server instance', async () => {
    expect(typeof server).toBe('object');
  });
});
