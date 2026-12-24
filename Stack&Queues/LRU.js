class Node{
    constructor(key,value){
        this.key = key
        this.value = value
        this.next = null
        this.prev = null
    }
}

class LRUCache{
    constructor(capacity){
        this.capacity = capacity
        this.map = new Map()
        this.head = new Node(-1,-1)
        this.tail = new Node(-1,-1)
        this.head.next = this.tail
        this.tail.prev = this.head
    }

    removeNode(node){
        let prevNode = node.prev
        let nextNode = node.next

        prevNode.next = nextNode
        nextNode.prev = prevNode
    }
    addToFront(node){
        let firstNode = this.head.next
        node.next = firstNode
        firstNode.prev = node
        this.head.next = node
        node.prev = this.head
    }
    get(key){
        if(!this.map.has(key)){
            return -1
        }
        let node = this.map.get(key)
        this.removeNode(node)
        this.addToFront(node)
        return node.value
    }
    put(key,value){
        if(this.map.has(key)){
            let node = this.map.get(key)
            node.value = value
            this.removeNode(node)
            this.addToFront(node)
            return;
        }
        if(this.map.size === this.capacity){
            let lruNode = this.tail.prev
            this.removeNode(lruNode)
            this.map.delete(lruNode.key)
        }
        let node = new Node(key,value)
            this.addToFront(node)
            this.map.set(key,node)
    }
}