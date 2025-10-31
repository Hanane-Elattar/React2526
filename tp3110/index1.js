let personne={
    nom:"Ahmed",
    age:21
}

console.log(personne.nom);//Ahmed

//let {nom}=personne;//nom=personne.nom
//console.log(nom);//Ahmed

let {nom, age}=personne;//nom=personne.nom age=personne.age
console.log(`nom=${nom} age=${age}`);