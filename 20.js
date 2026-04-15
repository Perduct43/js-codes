{const a = "last one"}

function first() {
    console.log("the function is", a)

    if (true) {
        console.log("the block is", a)
        if (true) {        
            console.log("the 2nd block", a)
        }
    }
}
first()

console.log("the outside is", a)