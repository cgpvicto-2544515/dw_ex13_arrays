console.log("-- Partie 1 - Afficher toutes les notes");
console.log("Résultat des étudiants");
let notes = [
  [85, 72, 90, 85], // Étudiant 1
  [60, 68, 75, 80], // Étudiant 2
  [95, 88, 90, 91], // Étudiant 3
  [45, 52, 60, 65], // Étudiant 4
];


for (let i = 0; i < notes.length; i++){
    let allNotes = "Étudiant " + [i+1] + ": ";
    for (let j = 0; j < 4; j++){
        allNotes = allNotes + notes[i][j]
        if (j < notes.length - 1) {
        allNotes = allNotes + " - "
        }
    }
console.log(allNotes)
}


console.log(" ")
console.log("-- Partie 2 - Calculer la moyenne de chaque étudiant");
console.log("Moyenne des étudiants");
function CalculerMoyenne(notes) {
  let moyenne = 0;
  for (let i = 0; i < notes.length; i++){
      moyenne += notes[i];
  }
  return moyenne / notes.length;
}


for (let i = 0; i < notes.length; i++){
    let moyNotes = "Étudiant " + [i+1] + ": ";
        moyNotes = moyNotes + CalculerMoyenne(notes[i]);
console.log(moyNotes)
}


console.log(" ")
console.log("-- Partie 3 - Suivi de la réussite des étudiants");
let reussite = new Array();
let echec = new Array();
for (let i = 0; i < notes.length; i++){
    let moyenne = CalculerMoyenne(notes[i]);
    if(moyenne >= 60)
    {
        reussite.push(i+1);
    }
    else
    {
        echec.push(i+1);
    }
}
let congrats = "Étudiants ayant réussi : ";
let failures = "Étudiants en situation d'échec : "
for (let i = 0; i < reussite.length; i++){
    congrats = congrats + reussite[i]
    if (i < reussite.length - 1) {
        congrats = congrats + ", "
    }
}
for (let i = 0; i < echec.length; i++){
    failures = failures + echec[i]
        if (i < echec.length - 1) {
        failures = failures + ", "
    }
}
console.log(congrats);
console.log(failures);


console.log(" ")
console.log("-- Partie 4 - Calculer la moyenne par cours");
let moyenneCours = new Array();
for  (let i = 0; i < notes.length; i++){
    moyenneCours[i] = 0;
    for  (let j = 0; j < notes.length; j++){
        moyenneCours[i] += notes[j][i];
    }
    moyenneCours[i] = moyenneCours[i] / notes.length;
}
let Outils = "Outils informatiques : " + moyenneCours[0] + "%";
let Fonc = "Fonctionnement de l'ordinateur : " + moyenneCours[1] + "%";
let Web = "Design Web : " + moyenneCours[2] + "%";
let Prog = "Programmation 1 : " + moyenneCours[3] + "%";
console.log(Outils);
console.log(Fonc);
console.log(Web);
console.log(Prog);
