function guessNumberGame() {
    
    const targetNumber = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;
    let guessed = false;

    while (!guessed) {
        let userInput = prompt("Вгадайте число від 1 до 100:");

        
        if (userInput === null) {
            alert("Гру скасовано.");
            return;
        }

        let userGuess = Number(userInput);
        attempts++;

        if (isNaN(userGuess)) {
            alert("Будь ласка, введіть коректне число!");
        } else if (userGuess === targetNumber) {
            alert(`Вітаю! Ви вгадали число ${targetNumber} за ${attempts} спроб.`);
            guessed = true;
        } else if (userGuess < targetNumber) {
            alert("Загадане число більше. Спробуйте ще раз!");
        } else {
            alert("Загадане число менше. Спробуйте ще раз!");
        }
    }
}
