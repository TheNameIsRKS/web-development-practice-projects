const number = document.getElementById("num")
const convBtn = document.getElementById("convert-btn")
const paraLeEL = document.getElementById("para-le-el")
const paraVoEL = document.getElementById("para-vo-el")
const paraMaEL = document.getElementById("para-ma-el")

convBtn.addEventListener("click", function (){
    valueToLength()
    valueToVolume()
    valueToMass()
})
// 1meter = 3.281feet , 1 liter = 0.264 gallon, 1kg = 2.204 pound 

function valueToLength() {
    let meters = Number(number.value)
    let feet = meters * 3.281
    let metersFromFeet = meters / 3.281
    let result = `<p>${number.value} meters = ${feet} feet | ${number.value} feet = ${metersFromFeet} meters</p>`
    return paraLeEL.innerHTML = result

}

function valueToVolume() {
    let liters = Number(number.value)
    let gallons = liters * 0.264
    let gallonsFromLiters = liters / 0.264
    let result1 = `<p>${number.value} liters = ${gallons} gallons | ${number.value} gallons = ${gallonsFromLiters} liters</p>`
    return paraVoEL.innerHTML = result1

}

function valueToMass() {
    let kilogram = Number(number.value)
    let pound = kilogram * 2.204
    let kilogramFromPound = kilogram / 2.204
    let result2 = `<p>${number.value} kilos = ${pound} pounds | ${number.value} pounds = ${kilogramFromPound}} kilos</p>`
    return paraMaEL.innerHTML = result2

}


function logAnswer(name, points) {
    console.log(`The answer is ${name} ${points}`)
}
console.log('What is the capital: ')

setTimeout(logAnswer, 3000, 'lima', 10)