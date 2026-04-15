function additions(num1 , num2 ) {
    return (num1+num2)
}

additions(5 , 7)

function subtractions(num3, num4) {
    return (num3-num4)
}

subtractions(20 , 8)

function multipications(num5 , num6 ) {
    return (num5*num6)
}

multipications(4 , 6)

function divisions(num7 , num8 ) {
    return (num7/num8)
}

console.log(divisions(40 , 5))

function PositiveOrNegative(number) {
    if (number > 0) {
        return console.log('Positive')
    } else {
        return console.log('Negatieve')
    }
}

PositiveOrNegative(1)
PositiveOrNegative(0)

function witchisbigget(bigger) {
    if(bigger > 15) {
        return console.log('10 is biggest')
    } else {
        return console.log('15 is biggest')
    }
}

witchisbigget(15)

function gradechecker(school) {
    if (school > 50) {
        return console.log('You passed')
    } else {
        return console.log('Your failed')
    }
}

gradechecker(60)

function agecheker(age) {
    if (age > 18) {
        return console.log('You can play the game')
    } else {
        return console.log('You cannot play the game')
    }
}

agecheker(20)