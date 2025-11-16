'use strict';

let currentScore;
let activePlayer;
let scores;
let play;

// selecting elements
const score1 = document.querySelector(`#score--0`);
const score2 = document.querySelector(`#score--1`);
const current0 = document.getElementById(`current--0`);
const current1 = document.getElementById(`current--1`);
const dice = document.querySelector(`.dice`);
const btnNew = document.querySelector(`.btn--new`);
const btnRoll = document.querySelector(`.btn--roll`);
const btnHold = document.querySelector(`.btn--hold`);
const player1 = document.querySelector(`.player--0`);
const player2 = document.querySelector(`.player--1`);



const init = function () {
  currentScore = 0;
  activePlayer = 0;
  scores = [0, 0];
  play = true;

  
  score1.textContent = 0;
  score2.textContent = 0;
  current0.textContent = 0;
  current1.textContent = 0;
  player1.classList.remove(`player--winner`);
  player2.classList.remove(`player--winner`);
  player2.classList.remove(`player--active`);
  player1.classList.add(`player--active`);
};

init();


function switchPlayer() {
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player1.classList.toggle(`player--active`);
  player2.classList.toggle(`player--active`);
  document.getElementById(`current--${activePlayer}`).textContent = 0;

}

btnRoll.addEventListener(`click`, function () {
  if (play) {
    //generate random roll
    const diceRoll = Math.trunc(Math.random() * 6) + 1;
    //make dice visible again
    dice.classList.remove(`hidden`);
    dice.src = `dice-${diceRoll}.png`;
    //chek if it is 1
    if (diceRoll !== 1) {
      //add score
      currentScore = currentScore + diceRoll;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      //switch to other player
      document.getElementById(`current--${activePlayer}`).textContent = 0;

      switchPlayer();
    }
  }
});

btnHold.addEventListener(`click`, function () {
  if (play) {
    scores[activePlayer] += currentScore;
    document.querySelector(`#score--${activePlayer}`).textContent =
      scores[activePlayer];

    document.querySelector(`#current--${activePlayer}`).textContent = 0;

    if (scores[activePlayer] >= 100) {
      play = false;
      dice.classList.add(`hidden`);
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add(`player--winner`);
    } else {
      switchPlayer();
    }
  }
});

btnNew.addEventListener(`click`, init);
