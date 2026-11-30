class Node {
    constructor(val){
        this.val = val
        this.prev = null
        this.next = null
    }
}

class DLinkedList {
    constructor(){
        this.lenght = 0
        this.head = null
        this.tail = null
    }

    // methods
    push(val){
        let newNode = new Node(val)
        if(!this.head){
            this.head = newNode
            this.tail = newNode
        }else{
            this.tail.next = newNode
            newNode.prev = this.tail
            this.tail = newNode
        }
        this.lenght ++
        return this;
    }
}

console.log(null ? true : false);
console.log(0 ? true: false);

