// complete binary Tree

class Node{
    constructor(data,left=null,right=null){
        this.data = data
        this.left = left
        this.right = right
    }
}

const node5 = new Node(5,new Node(7),null)
const node2 = new Node(2,new Node(4), node5)
const node3 = new Node(3,null,new Node(6))
const root = new Node(1,node2,node3)
