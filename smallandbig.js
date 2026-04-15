let numbers = [2, 7 , 8 , 1 , 0]

let min = numbers[0]

for (let i = 0; i < numbers?.length; i++) {
    if (min < numbers[i]) {
        min = numbers[i]
    }
}

console.log(min)