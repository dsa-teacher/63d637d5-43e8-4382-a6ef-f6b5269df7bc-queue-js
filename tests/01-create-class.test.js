import { describe, it, expect } from 'vitest';
import { Queue } from '../src/queue.js';

describe('Queue - Create Class', () => {
  it('should create a new queue instance', () => {
    const queue = new Queue();
    expect(queue).toBeInstanceOf(Queue);
  });
});
