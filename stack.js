class Stack {
    constructor(){
        this.items = []
        this.lenght = 0
    }

    isEmpty(){
        if(this.lenght === 0) return
    }

    addStack(val){
        // console.log(items);
        
        this.items.push(val)
        this.lenght++;

        return this;
    }

    removeStack(){
        if(this.isEmpty()) return
        this.items.pop() // O1
        this.lenght--;
        return this;
    }


}

let plates = new Stack();
plates.addStack("Blue plate");
plates.addStack("Red plate");
plates.addStack("Green plate");

plates.removeStack();
console.log(plates);

console.log("Daniel".split(""));

// ( => ), { => }; console.log(((func)))

function balanceParanthesis(val){ // sh())){}}}
    let prt = {
        ")": "(",
        "}": "{"
    }
    let taye = [];
    for(vv of val){
        if( vv === "(" || vv === "{"){
            taye.push(vv);
        }else if(vv == ")" || vv === "}"){
            if(taye.length == 0) return "Not balanced"
            taye.pop()
        }
    }
    return taye.length === 0 ? "The parenthesis is balanced" : "Not balanced"

}

console.log(balanceParanthesis("sh())){}}}"));
console.log(balanceParanthesis("{d}P((FF)FF)"));
