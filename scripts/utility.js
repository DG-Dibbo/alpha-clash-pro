function hideElementById(elementID){
    const hideElement = document.getElementById(elementID)
    hideElement.classList.add('hidden')
}

function showElementById(elementID){
    const showElement = document.getElementById(elementID);
    showElement.classList.remove('hidden');
}

function getRandomAlphabets(){
    const alphabetstring = 'abcdefghijklmnopqrstuvwxyz';
    const alphabetSplit = alphabetstring.split('');
    const index = Math.round(Math.random()*25);
    
    return alphabetLetter = alphabetSplit[index];
}

function setBackgroundColor(elementID){
    const element = document.getElementById(elementID);
    element.classList.add('bg-orange-300');
}

// function getRandomAlphabets(){
//     // get or create in alphabets array
//     const alphabetstring = 'abcdefghijklmnopqrstuvwxyz';
//     const alphabets = alphabetstring.split('')
//     const letterDisplay = document.getElementById('letter-display');
//     // generate random alphabets
//     const index =Math.round(Math.random()*25);  
    
//     const alphabet = alphabets[index];
//     letterDisplay.innerText = alphabet
// }