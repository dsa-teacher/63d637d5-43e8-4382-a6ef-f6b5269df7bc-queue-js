import { describe, it, expect } from 'vitest';
import { Queue } from '../src/queue.js';

describe('Queue - Dequeue', () => {
  it('should remove and return the front element', () => {
    const queue = new Queue();
    queue.enqueue(10);
    queue.enqueue(20);
    expect(queue.dequeue()).toBe(10);
    expect(queue.dequeue()).toBe(20);
    expect(queue.dequeue()).toBeUndefined();
  });

  it('should return undefined for empty queue', () => {
    const queue = new Queue();
    expect(queue.dequeue()).toBeUndefined();
  });
});
