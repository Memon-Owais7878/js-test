var num = +prompt("enter any decimal number")

var round = Math.round(num)
console.log(round)

var decimalPlaces = num.toFixed(2)
console.log(decimalPlaces)

document.write(
    `
    <h1>Rounded Number Is : ${round}</h1>
    <h1>2 Decimal places Is : ${decimalPlaces} </h1>
    `
)
