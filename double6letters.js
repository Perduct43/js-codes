//first homework finished :D//
let fruits = ["banana", "apple", "strawberry", "kiwi", "pineapple"];

for (let i = 0; i < fruits.length; i++) {
    if (fruits[i].length > 6) {
        console.log(fruits[i]);
    }
}

//secondhomework hope i can make it :/

let doublenumber = [1, 2, 3, 1, 4, 5, 2]
let duplicate = []

for (let i = 0; i < doublenumber.length; i++) {
    for (let j = i + 1; j < doublenumber.length; j++) {
        if (doublenumber[i] === doublenumber[j]) {
            duplicate.push(doublenumber[i])
        }
    }
}
console.log(duplicate)