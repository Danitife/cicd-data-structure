class Node {
    constructor(val){
        this.val = val // value of the node
        this.next = null // pointer, pointing to the next node
    }
}

class SinglyLinkedList {
    constructor(){
        this.head = null
        this.tail = null
        this.lenght = 0
    }

    // methods
    addList(val){
        let newNode = new Node(val);

        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
        }else{
            this.tail.next = newNode
            this.tail = newNode
        }
        this.lenght ++
        
    }
}

let collections = new SinglyLinkedList()

collections.addList("Daniel")
collections.addList("Joshua")

console.log(collections);
