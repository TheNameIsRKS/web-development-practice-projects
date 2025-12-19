// Select score elements
let homeScoreEl = document.querySelector("#home-score");
let guestScoreEl = document.querySelector("#guest-score");

// Keep track of scores
let homeScore = 0;
let guestScore = 0;

// Functions to update score
function updateHome(points) {
    homeScore += points;
    homeScoreEl.textContent = homeScore;
}

function updateGuest(points) {
    guestScore += points;
    guestScoreEl.textContent = guestScore;
}
