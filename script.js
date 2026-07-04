const calculDisplay = document.querySelector('.calcul'); 
const resultDisplay = document.querySelector('.result');
const boutons = document.querySelectorAll('.btn');

let currentInput = '0';
let operator = null;
let firstValue = null;
let calcul = ''; 
let shouldReset = false;

function updateDisplay(){
  resultDisplay.textContent = currentInput;
  calculDisplay.textContent = calcul;
}
updateDisplay();

boutons.forEach(btn => {
  btn.addEventListener('click', () => {
    const valeur = btn.textContent.trim();

    if(btn.classList.contains('number') || valeur === '.'){
      if(currentInput === '0' || shouldReset){
        currentInput = valeur;
        calcul = shouldReset ? valeur : calcul + valeur;
        shouldReset = false;
      } else {
        if(valeur === '.' && currentInput.includes('.')) return;
        currentInput += valeur;
        calcul += valeur; 
      }
    }

    if(btn.classList.contains('clear')){
      currentInput = '0';
      calcul = '';
      firstValue = null;
      operator = null;
    }

    if(btn.classList.contains('delete')){
      currentInput = currentInput.slice(0, -1);
      calcul = calcul.slice(0, -1);
      if(currentInput === '') currentInput = '0';
      if(calcul === '') calcul = '';
    }

    if(btn.classList.contains('operator')){
      firstValue = parseFloat(currentInput);
      operator = valeur;
      calcul += ` ${valeur} `; 
      shouldReset = true;
    }

    if(btn.classList.contains('equal')){
      if(operator === null) return;
      calcul += ` = `; 
      const secondValue = parseFloat(currentInput);
      let resultat;

      try{
        if(operator === '+') resultat = firstValue + secondValue;
        if(operator === '-') resultat = firstValue - secondValue;
        if(operator === '*') resultat = firstValue * secondValue;
        if(operator === '/') {
          if(secondValue === 0) throw "Erreur";
          resultat = firstValue / secondValue;
        }
        if(operator === '%') resultat = firstValue % secondValue;
        
        currentInput = resultat.toString();
        operator = null;
        shouldReset = true;

      } catch(error){
        calculDisplay.innerHTML = '⚠️ Erreur';
        resultDisplay.textContent = '';
        setTimeout(() => {
          currentInput = '0';
          calcul = '';
          operator = null;
          firstValue = null;
          updateDisplay();
        }, 1500);
        return;
      }
    }
    
    updateDisplay();
  });
});