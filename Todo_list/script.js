const form = document.querySelector('form');
const liste = document.querySelector('ul');
const input = document.querySelector('form input');

let toutesLesTaches = [];

form.addEventListener('submit', event=>{
    event.preventDefault();

    const text = input.value.trim();
    //Vérifier si le champ est vide avant d'ajouter la tâche. Vider aussi le champ d'input après que l'utilisateur clique sur ajouter
    if(text !==''){
        rajouterTache(text);
        input.value='';
    }
})

//Créer un nouvel objet avec deux attributs : text (nom de la tâche) et un ID qui est la date de création
function rajouterTache(text){

    const todo={
        text, 
        
        id: Date.now()
    }
    afficherListe(todo);
}

function afficherListe(todo){

    const item = document.createElement('li');
    item.setAttribute('data-key', todo.id);

    const input = document.createElement('input');
    input.setAttribute('type', 'checkbox');
    input.addEventListener('click', tacheFaite);
    item.appendChild(input);

    const txt = document.createElement('span');
    txt.innerText = todo.text;
    item.appendChild(txt);

    const btn = document.createElement('button');
    btn.addEventListener('click', supprimerTache);
    const img = document.createElement('img');
    img.setAttribute('src', 'fermer.png');
    btn.appendChild(img);
    item.appendChild(btn);

    liste.appendChild(item);
    toutesLesTaches.push(item);
}

function tacheFaite(e){
    e.target.parentNode.classList.toggle('finDeTache');
}

function supprimerTache(e){
    toutesLesTaches.forEach(el =>{

        if(e.target.parentNode.getAttribute('data-key') === el.getAttribute('data-key')){
            el.remove();
        toutesLesTaches = toutesLesTaches.filter(li=> li.dataset.key !== el.dataset.key);
        }
    })
}