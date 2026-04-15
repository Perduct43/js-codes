const a = "last one"

function first() {
    console.log("the function is", a)

    if (true) {
        console.log("the block is", a)
    }
}
first()

console.log("the outside is", a)