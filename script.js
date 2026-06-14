const colorMap = {
    'Rouge': 'die-red',
    'Orange': 'die-orange',
    'Jaune': 'die-yellow',
    'Vert': 'die-green',
    'Bleu': 'die-blue',
    'Violet': 'die-purple'
};

const rollBtn = document.getElementById('roll-btn');
const diceContainer = document.getElementById('dice-container');
const diceCountSelect = document.getElementById('dice-count');

function getAvailableColors() {
    const checkboxes = document.querySelectorAll('.checkbox-container input:checked');
    let activeColors = [];
    checkboxes.forEach(cb => activeColors.push(cb.value));
    return activeColors;
}

function rollDice() {
    const activeColors = getAvailableColors();
    
    if (activeColors.length === 0) {
        alert("Wsh bg, tu dois garder au moins une couleur cochée !");
        return;
    }

    // On bloque le bouton pendant l'animation
    rollBtn.disabled = true;
    rollBtn.textContent = "ROULEMENT...";

    const count = parseInt(diceCountSelect.value);
    diceContainer.innerHTML = ''; 
    const diceElements = [];

    // 1. Générer les dés EN GRIS et avec l'animation de TREMBLEMENT directement
    for (let i = 0; i < count; i++) {
        const die = document.createElement('div');
        
        // On met la classe 'die-grey' et 'rolling' dès la création
        die.className = 'die die-grey rolling';
        
        const pip = document.createElement('span');
        pip.className = 'pip';
        die.appendChild(pip);
        
        diceContainer.appendChild(die);
        diceElements.push(die);
    }

    // 2. Attendre 800ms, enlever le gris/tremblement et afficher la vraie couleur
    setTimeout(() => {
        diceElements.forEach(die => {
            // Choix aléatoire de la couleur finale
            const finalColor = activeColors[Math.floor(Math.random() * activeColors.length)];
            
            // On remplace toutes les classes par la couleur finale (ça enlève le gris et le rolling)
            die.className = `die ${colorMap[finalColor]}`;
            
            // Petit effet de pop quand la couleur apparait
            die.style.transform = 'scale(1.15)';
            setTimeout(() => {
                die.style.transform = 'scale(1)';
            }, 150);
        });

        // On réactive le bouton
        rollBtn.disabled = false;
        rollBtn.textContent = "LANCER ENCORE !";
    }, 800); // 800 millisecondes de tremblement gris
}

rollBtn.addEventListener('click', rollDice);
diceCountSelect.addEventListener('change', rollDice);

// Lancer au chargement de la page pour ne pas avoir un écran vide
window.addEventListener('DOMContentLoaded', rollDice);