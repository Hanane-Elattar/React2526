let personne={
    nom:"Ahmed",
    age:21
}

let {nom:nom1}=personne;
console.log(`nom=${nom1}`);//nom=Ahmed

let personne1={
    nom:"Ahmed",
    age:21,
    adresse:{rue:"rue Tanger", ville:"casa"}
}

console.log(`rue=${personne1.adresse.rue}`);//rue=rue Tanger

let {adresse:{rue:rue1}}=personne1;
console.log(`rue=${rue1}`);//rue=rue Tanger

