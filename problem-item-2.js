const { ListNode, DoublyLinkedList } = require('./my-helper/cacheHelper');

// initially tried using just a Map. needs LRU ordrng
// const cache = new Map(); // this won't work for LRU

/**
 * LRU Cache with expiration support
 * ref: https://leetcode.com/problems/lru-cache/solutions/
 * @param {number} capacity - max number of items
 * Time: O(1) for get and put operations
 * Space: O (capacity)
 */
class LRUCache {
  constructor(capacity) {
    if(typeof capacity !== 'number' || capacity < 0){
      throw new Error('Must be a non-negative number');
    }
    
    this.capacity = capacity;
    this.cache = new Map();
    this.list = new DoublyLinkedList();
    // console.log('Cache initialized with capacity:', capacity); // debug
  }

  /**
   * get value by key
   * ref from: https://www.geeksforgeeks.org/lru-cache-implementation/
   * @param {*} key 
   * @returns {*} value or -1 if not found/expired
   * Time: O(1)
   */
  get(key) {
    if(!this.cache.has(key)){
      return -1;
    }

    const node = this.cache.get(key);
    
    if(node.expireAt && Date.now() > node.expireAt){
      this.cache.delete(key);
      this.list.removeNode(node);
      return -1;
    }

    this.list.moveToFront(node);
    return node.value;
  }

  /**
   * insert or update key-value pair
   * @param {*} key 
   * @param {*} value 
   * @param {number} ttl - time to live in ms (optional)
   * Time: O(1)
   */
  put(key, value, ttl) {
    if(this.cache.has(key)){
      const node = this.cache.get(key);
      node.value = value;
      
      if(ttl && ttl > 0){
        node.expireAt = Date.now() + ttl;
      }else{
        node.expireAt = null;
      }
      
      this.list.moveToFront(node);
      return;
    }

    if(this.capacity === 0){
      return;
    }

    if(this.cache.size >= this.capacity){
      const lruNode = this.list.removeLRU();
      if(lruNode){
        this.cache.delete(lruNode.key);
      }
    }

    const newNode = new ListNode(key, value);
    if(ttl && ttl > 0){
      newNode.expireAt = Date.now() + ttl;
    }else{
      newNode.expireAt = null;
    }
    
    this.list.addToFront(newNode);
    this.cache.set(key, newNode);
  }
}

// test examples from spec
const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2, 10000); // 10 second TTL

console.log('Orig state:');
console.log('cache.get(1):::', cache.get(1)); // 1
console.log('cache.get(2):::', cache.get(2)); // 2

cache.put(3, 3);
console.log('\nAfter adding key 3 (cache full, evicts LRU):');
console.log('cache.get(1):::', cache.get(1)); // -1 (evicted)
console.log('cache.get(2):::', cache.get(2)); // 2 (still exists)
console.log('cache.get(3):::', cache.get(3)); // 3

// Real-time TTL demo
console.log('--- TTL Expiration test (10 seconds) ---');
console.log('Key 2 will expire in 10 seconds...');
console.log('Checking every 2 seconds:');

let elapsed = 0;
const interval = setInterval(() => {
  elapsed += 2;
  const result = cache.get(2);
  console.log(`After ${elapsed}s: cache.get(2) = ${result}`);
  
  if(result === -1 || elapsed >= 12){
    clearInterval(interval);
    console.log('\n✓ Key 2 has expired!');
  }
}, 2000);

module.exports = { LRUCache };
