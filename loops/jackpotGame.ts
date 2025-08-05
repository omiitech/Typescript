let jackpot = Math.floor(Math.random() * 10) + 1;
for (let guess = 1; guess <= 3; guess++) {
  let userGuess = Math.floor(Math.random() * 10) + 1;
  console.log(`Guess ${guess}:`, userGuess);
  if (userGuess === jackpot) {
    console.log('🎉 Jackpot Won!');
    break;
  }
}
