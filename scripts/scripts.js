
function keyboardPressHandler(event) {
    const press = event.key
    const pressKey = event.key.toLowerCase();
    const letterAlphabet = document.getElementById('letter-display');
    const expectedAlpha = letterAlphabet.innerText.toLowerCase();
    // game over if you press Esc
    if (press === 'Escape') {
        gameOver()
    }
    if (pressKey === expectedAlpha) {



        // update score
        const currentValue = getValueTextById('current-score');
        const updatedScore = currentValue + 1;
        setValueTextById('current-score', updatedScore);

        // continue game
        removeBackgroundColor(expectedAlpha);
        continueGame();
    }
    else {
        const currentLive = getValueTextById('current-live');
        const updatedLive = currentLive - 1;
        if (updatedLive === 0) {
            console.log('Game Over');
            gameOver();
        }
        setValueTextById('current-live', updatedLive);
        // else
        // {
        //     removeBackgroundColor(expectedAlpha);
        //     hideElementById('home-screen');
        // }
    }
}

document.addEventListener('keyup', keyboardPressHandler);




function continueGame() {
    const alphabetLetter = getRandomAlphabets()
    const letterDisplay = document.getElementById('letter-display');
    letterDisplay.innerText = alphabetLetter.toUpperCase()
    setBackgroundColor(alphabetLetter)
    return alphabetLetter
}

function play() {
    // hidden element by Id and show play ground
    hideElementById('home-screen')
    showElementById('play-ground')
    hideElementById('score-list')

    // Reset live and score 
    setValueTextById('current-live', 5);
    setValueTextById('current-score', 0);
    continueGame()
}

function gameOver() {
    hideElementById('play-ground')
    showElementById('score-list')

    const lastScore = getValueTextById('current-score');
    setValueTextById('result-score', lastScore);

    // reset alphabet bg after end game
    const currentAphabet = getElementTextById('letter-display');
    console.log(currentAphabet);
    removeBackgroundColor(currentAphabet.toLowerCase());
}
