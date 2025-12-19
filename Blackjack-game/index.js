
let player = {
    name: "Per",
    chips: 180
}

let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""

let messageEl = document.getElementById("message-el")
let sumEl = document.querySelector("#sum-el")
let paraEl = document.getElementById("paragraph-el")
let playerEl = document.getElementById("player-el")

playerEl.textContent = player.name + ": $" + player.chips

function getRandomCard() {
    let randomNumber = Math.floor(Math.random() * 13) + 1
    if (randomNumber > 10) {
        return 10
    }
    else if (randomNumber === 1) {
        return 1
    }
    else {
        return randomNumber
    }
}
function startGame() {
    isAlive = true
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard + secondCard
    renderGame()
}

function renderGame() {
    paraEl.textContent = "Cards: "

    for (let i = 0; i < cards.length; i++) {
        paraEl.textContent += cards[i] + " "
    }

    sumEl.textContent = "Sum: " + sum
    if (sum <= 20) {
        message = "Do you want to Draw a new card"
    }
    else if (sum === 21) {
        message = "Wohoo! You've got a black jack!"
        hasBlackJack = true
    } else {
        message = "You're out of the game!"
        isAlive = false
    }


    messageEl.textContent = message

}

function newCard() {
    if (isAlive === true && sum <= 20) {
        let card = getRandomCard()
        sum += card
        cards.push(card)
        renderGame()
    }

}

