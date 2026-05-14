const form = document.querySelector(".form-quiz");
let tableauResultats = [];
const reponses = ['c', 'a', 'b', 'a', 'c'];
const titreResultat = document.querySelector(".resultats h2");
const texteResultat = document.querySelector(".note"); // C'est cette variable qu'on utilise
const aideResultat = document.querySelector(".aide");
const toutesLesQuestions = document.querySelectorAll(".question-block");
let verifTableau = [];

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // On récupère les valeurs cochées
    for (let i = 1; i <= 5; i++) {
        const checkedInput = document.querySelector(`input[name="q${i}"]:checked`);
        
        if(checkedInput) {
            tableauResultats.push(checkedInput.value);
        } else {
            // Si aucune réponse n'est cochée, on envoie une valeur vide pour éviter le crash
            tableauResultats.push(""); 
        }
    }
    
    verifFunc(tableauResultats);
    tableauResultats = []; // On vide pour le prochain essai
});

function verifFunc(tabResultats) {
    for (let a = 0; a < 5; a++) {
        if (tabResultats[a] === reponses[a]) {
            verifTableau.push(true);
        } else {
            verifTableau.push(false);
        }
    }
    afficherResultats(verifTableau);
    couleursFonction(verifTableau);
    verifTableau = [];
}

function afficherResultats(tabCheck) {
    const nbDeFautes = tabCheck.filter(el => el !== true).length;
    const score = 5 - nbDeFautes;

    // Mise à jour de la note de manière dynamique
    texteResultat.innerText = `${score}/5`;

    switch (nbDeFautes) {
        case 0:
            titreResultat.innerText = "Bravo, c'est un sans faute !";
            aideResultat.innerText = '';
            break;
        case 1:
            titreResultat.innerText = "Vous y êtes presque !";
            aideResultat.innerText = 'Retentez une autre réponse dans les cases rouges !';
            break;
        // ... tu peux garder tes autres "case" ici
        default:
            titreResultat.innerText = "Peut mieux faire !";
            aideResultat.innerText = 'Retentez une autre réponse dans les cases rouges !';
    }
}

function couleursFonction(tabValBool) {
    for (let j = 0; j < tabValBool.length; j++) {
        if (tabValBool[j] === true) {
            toutesLesQuestions[j].style.background = 'lightgreen'; // Corrigé : lightgreen
        } else {
            toutesLesQuestions[j].style.background = '#ffb8b8';
            toutesLesQuestions[j].classList.add('echec');

            setTimeout(() => {
                toutesLesQuestions[j].classList.remove('echec');
            }, 500);
        }
    }
}

// Reset de la couleur au clic
toutesLesQuestions.forEach(item => {
    item.addEventListener('click', () => {
        item.style.background = "white";
    });
});