var a = window.prompt("enter a number")
if (a>0) {
    alert("you are positive")
}
else {
    alert("you are negitive")
}


var a2 = window.prompt("enter a number")
var b2 = window.prompt("enter a number")
if (a2<b2) {
    alert("the 2nd no. is bigger")
}
else {
    alert("the 1st no. is bigger")
}


var b = window.prompt("enter the day today")
if (b=="saterday"||b=="sunday") {
    alert("It's the weekend! Stay home!")
} else {
    alert("It's a weekday. Go to school")
}

var num = window.prompt("enter a number")
if (num%2==0) {
    alert("you are even")
} else {
    alert("you are odd") 
}

num=109
r= num%10
r=9
console.log(r)

var ar = window.prompt("enter a number")
r2=ar%10
if (r2%3==0) {
    alert ("you are divisible")
} else {
    alert ("you are not divisible")

}


var bruh = window.prompt("enter your favourite city (1=Delhi,2=Mumbai,3=Pune)")
if (bruh==1) {
    alert ("Qutub Minar, India Gate, Red Fort, and Humayun's Tomb")
}
if (bruh==2) {
    alert ("the Gateway of India, Chhatrapati Shivaji Maharaj Terminus (formerly Victoria Terminus), and the Elephanta Caves")
}
if (bruh==3) {
    alert ("Shaniwar Wada, Aga Khan Palace, Lal Mahal, and Sinhagad Fort")
}