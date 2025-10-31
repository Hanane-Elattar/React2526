let t1=[2,5,6,9,4];
// let [a]=t1;
let [a,b, ...reste]=t1;
console.log(`a=${a} b=${b}`); //a=2 b=5
console.log(reste); //[6,9,4]
