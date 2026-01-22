function continueGame(){
    const alphabetLetter = getRandomAlphabets()
    const letterDisplay = document.getElementById('letter-display');
    letterDisplay.innerText = alphabetLetter.toUpperCase()
    setBackgroundColor(alphabetLetter)
}

function play(){
    hideElementById('home-screen')
    showElementById('play-ground')
    continueGame()
}