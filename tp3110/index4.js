let t1=[2, 5, 6, 9, 4];
//let [a, b]=t1;
let [a, b, ...reste]=t1;
console.log(`a=${a} b=${b}`);//a=2 b=5
console.log(reste);//[ 6, 9, 4 ]

let t2=[...t1];//copie de t1
let t3=t1;//même reference que t1

t1[0]=20;
console.log("t1=", t1);//t1= [ 20, 5, 6, 9, 4 ]
console.log("t2=", t2);//t2= [ 2, 5, 6, 9, 4 ]
console.log("t3=", t3);//t3= [ 20, 5, 6, 9, 4 ]
