// fonction qui inverse une chaîne

function reverseString(str) {
  let inverse = "";
  for (let i = str.length - 1; i >= 0; i--) {
    inverse += str[i];
  }
  return inverse;
}

console.log(reverseString("ExerciceJavascript")); // Affiche "tpircsavaJecisrexE"

// fonction qui compte les caractères dans une chaîne

function countCharacters(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    count++;
  }
  return count;
}

console.log(countCharacters("Tunisia")); // Affiche 7

// fonction qui met en majuscule la première lettre de chaque mot d'une phrase

function capitalizeLetters(str) {
  let resultat = "";
  for (let i = 0; i < str.length; i++) {
    if (i === 0 || str[i - 1] === " ") {
      resultat += str[i].toUpperCase();
    } else {
      resultat += str[i];
    }
  }
  return resultat;
}

console.log(
  capitalizeLetters("Il était une fois, dans un royaume fort lointain."),
); // Affiche "Il Était Une Fois, Dans Un Royaume Fort Lointain."

// fonctions pour trouver les valeurs minimales et maximales d'un tableau de nombres

function maxNumber(numbers) {
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }
  return max;
}

function minNumber(numbers) {
  let min = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < min) {
      min = numbers[i];
    }
  }
  return min;
}

let numbers = [16, 23, 35, 48, 92];
console.log(`Maximum : ${maxNumber(numbers)}`); // Affiche 92
console.log(`Minimum : ${minNumber(numbers)}`); // Affiche 16

// fonction pour calculer la somme de tous les éléments d'un tableau

function sumTable(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

console.log(`Somme : ${sumTable(numbers)}`); // Affiche 214

// fonction qui filtre les éléments d'un tableau en fonction d'une condition donnée

function filtrer(tableau, condition) {
  const resultat = [];
  for (let i = 0; i < tableau.length; i++) {
    if (condition(tableau[i], i, tableau)) {
      resultat.push(tableau[i]);
    }
  }
  return resultat;
}

let tableau = [1, 2, 3, 4, 5, 6];
let tableauFiltre = filtrer(tableau, (element) => element % 2 === 0); // Filtre les éléments pairs
console.log(`Tableau filtré : ${tableauFiltre}`); // Affiche [2, 4, 6]

// fonction qui calcule la factorielle d'un nombre

function factorielle(n) {
  if (n < 0) {
    throw new Error(
      "La factorielle n'est pas définie pour les nombres négatifs.",
    );
  }
  let resultat = 1;
  for (let i = 2; i <= n; i++) {
    resultat *= i;
  }
  return resultat;
}

console.log(`Factorielle de 5 : ${factorielle(5)}`); // Affiche 120
console.log(`Factorielle de 0 : ${factorielle(0)}`); // Affiche 1

// fonction qui vérifie si un nombre est premier

function estPremier(n) {
  if (n < 2) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

console.log(`7 est premier : ${estPremier(7)}`); // Affiche true
console.log(`10 est premier : ${estPremier(10)}`); // Affiche false

// fonction pour générer la suite de Fibonacci jusqu’à un nombre donné de termes

function fibonacci(n) {
  if (n <= 0) {
    return [];
  }
  const suite = [0, 1];
  let a = 0;
  let b = 1;
  for (let i = 2; i < n; i++) {
    suite.push(a);
    [a, b] = [b, a + b];
  }

  return suite;
}

console.log(fibonacci(0)); // Affiche []
console.log(fibonacci(1)); // Affiche [0]
console.log(fibonacci(6)); // Affiche [0, 1, 1, 2, 3, 5]
console.log(fibonacci(10)); // Affiche [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
