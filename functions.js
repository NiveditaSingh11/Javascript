// functions 



function oneToN(n){
    
    for(let i=1;i<=n;i++){
        console.log(i);
    }
    console.log();
}

oneToN(10);
oneToN(8);

function eqn(a,b){
    return (Math.abs(a*a*a) + Math.abs(b*b*b)); // Math.abs gives the absolute value after the computation 
}

console.log(eqn(-5,2));