
/*
function somme(...t){
    let s=0;
    for(let i=0; i<t.length; i++){
        s+=t[i];
    }
    return s;
}*/

/*
function somme1(a, ...t){
    let s=0;
    for(let i=0; i<t.length; i++){
       
    }
    return s*a;
}*/

/*
function somme(...t){
    let s=0;
    for(let i in t){
        s+=t[i];
    }    
    return s;
}*/


function somme(...t){
    let s=0;
    for(let x of t){
        s+=x;
    }    
    return s;
}
    

    



console.log(somme(2, 5));//7
console.log(somme(2, 3, 4));//9
console.log(somme(2, 3, 4, 5));//14

let t1=[2, 3, 4, 5];
console.log(somme(...t1));//14