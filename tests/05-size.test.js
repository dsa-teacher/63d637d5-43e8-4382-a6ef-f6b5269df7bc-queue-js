import { describe, it, expect } from 'vitest';
import { Queue } from '../src/queue.js';

describe('Queue - Size', () => {
  it('should return the number of elements', () => {
    const queue = new Queue();
    expect(queue.size()).toBe(0);
    queue.enqueue(10);
    expect(queue.size()).toBe(1);
    queue.enqueue(20);
    expect(queue.size()).toBe(2);
    queue.dequeue();
    expect(queue.size()).toBe(1);
  });
});

