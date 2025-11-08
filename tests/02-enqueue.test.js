import { describe, it, expect } from 'vitest';
import { Queue } from '../src/queue.js';

describe('Queue - Enqueue', () => {
  it('should add elements to the queue', () => {
    const queue = new Queue();
    expect(() => queue.enqueue(10)).not.toThrow();
    expect(() => queue.enqueue(20)).not.toThrow();
  });
});
