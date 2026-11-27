// Kata JS 6 : Traducteur de morse
// Complète ce fichier étape par étape. Les identifiants HTML sont déjà prêts.

// Éléments de la page (utile pour l'étape 5)
const latinInput = document.querySelector("#latin-input");
const morseOutput = document.querySelector("#morse-output");
const encodeBtn = document.querySelector("#encode-btn");

const morseInput = document.querySelector("#morse-input");
const latinOutput = document.querySelector("#latin-output");
const decodeBtn = document.querySelector("#decode-btn");

const latinToMorse = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
};

// Étape 1 : getLatinCharacterList
function getLatinCharacterList(texte) {
  const caracteres = texte.split("");
  return caracteres;
}

console.log(getLatinCharacterList("Hello, world"));

// Étape 2 : dictionnaire latinToMorse (annexe 1) et translateLatinCharacter

function translateLatinCharacter (texte){
    const mot = texte.toUpperCase()
    return latinToMorse[mot] 
}

console.log(translateLatinCharacter("H"))

// Étape 3 : encode




// Étape 4 : dictionnaire morseToLatin (annexe 2), getMorseCharacterList,
// translateMorseCharacter et decode

// Étape 5 : écouteurs de clic sur les deux boutons
