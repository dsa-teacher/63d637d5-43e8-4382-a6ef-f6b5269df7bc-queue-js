import { describe, it, expect } from 'vitest';
import { Queue } from '../src/queue.js';

describe('Queue - Front', () => {
  it('should return front element without removing it', () => {
    const queue = new Queue();
    queue.enqueue(10);
    queue.enqueue(20);
    expect(queue.front()).toBe(10);
    expect(queue.dequeue()).toBe(10);
    expect(queue.front()).toBe(20);
  });

  it('should return undefined for empty queue', () => {
    const queue = new Queue();
    expect(queue.front()).toBeUndefined();
  });
});
