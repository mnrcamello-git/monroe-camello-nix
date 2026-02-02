// tried array at first to compare result
// const items = [];

// doubly linked list node for LRU cache
// ref: https://www.geeksforgeeks.org/doubly-linked-list/
class ListNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
    this.expireAt = null;
  }
}

/**
 * list to maintain LRU order
 * Recent at head, least recent on tail
 * ref on: https://leetcode.com/problems/lru-cache/solutions/
 */
class DoublyLinkedList {
  constructor(){
    this.head = new ListNode(0, 0);
    this.tail = new ListNode(0, 0);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  /***
   * add node right after head (most recent position)
   * Time: O(1)
   */
  addToFront(node){
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next.prev = node;
    this.head.next = node;
  }

  /**
   * remove a node from list
   * Time: O(1)
   */
  removeNode(node){
    const prevNode = node.prev;
    const nextNode = node.next;
    prevNode.next = nextNode;
    nextNode.prev = prevNode;
  }

  /**
   * move existing node to front (mark as recently used)
   * Time: O(1)
   */
  moveToFront(node){
    this.removeNode(node);
    this.addToFront(node);
  }

  /**
   * remove and return least recently used node (tail.prev)
   * Time: O(1)
   */
  removeLRU(){
    const lruNode = this.tail.prev;
    if(lruNode === this.head){
      return null;
    }
    this.removeNode(lruNode);
    return lruNode;
  }
}

module.exports = { ListNode, DoublyLinkedList };
