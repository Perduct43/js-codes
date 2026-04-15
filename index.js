let p=9000
let r=3
let t=3

let si=(p*r*t)/100
console.log(si)

let a=423809
let b=4273980
let c=745877

let d=(a+b)*c
console.log(d)


let storeroom = "apple";

if (storeroom === "apple") {
    console.log('We have an apple')
}else {
    console.log('we dont have an apple')
}

function votevalid(age) {
    if(age>18){
        return console.log('You can vote')
    }
    else{
        return console.log('You cannot vote')
    }
    }

    votevalid(10)
    votevalid(20)