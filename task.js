function reverseWords() {
    'Use-Strict'

    const word = require("prompt-sync")
    const reverseWord = word()

    let words = reverseWord('Enter a word: ').trim()
    let enter_word = words.replace(/\s/g, ' ')

    reverse_word = enter_word.split(' ').map(wordi => wordi.split('').reverse().join('')).join(' ')

    console.log(reverse_word)
}

reverseWords()