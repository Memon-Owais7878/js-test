var number = parseInt(+prompt("Enter Any Number Convert Into Fictorial Number"))

var fictorial= 1

for(var i = 1; i<=number; i++){
    fictorial*=i
}

document.write(
    `
    <h1>User Input : ${number} </h1>
    <h1> Fictorial Number : ${fictorial} </h1>
    `
)