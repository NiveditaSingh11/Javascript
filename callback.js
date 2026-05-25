//callback  -> aisa function hota hai jo ek function ke andar paas hota hota

function Products(a,b,c){
    return a*b*c;
}

console.log(Products(-5,4,7));

function fun (x,y){
    // console.log(x-y);
    let a = x(2,4,5);
    console.log(a-y);
}

fun(Products(3,6,7),7);