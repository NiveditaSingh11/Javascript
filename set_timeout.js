//print 1 to 10 but with delay of 1 sec after each number gets printed
//setTIMEOUT


function h(){
    console.log("hello");
}

function m(){
    console.log("mello");
}

// setTimeout(h,2*1000 );  //2*1000 -> 2 seconds


// setTimeout(m,1*1000);

setTimeout(function(){
    console.log("hello");
} , 2*1000);

setTimeout(function(){
    console.log("mello");
} , 1*1000)



 setTimeout(function(){
     console.log("nivedita")
 } , 4*1000 );

for(let i=1;i<=10;i++){
    setTimeout(function(){
        console.log(i)
    }, i*1000)
}

for(let i=1;i<=10;i++){
    setTimeout(function(){
        console.log(11-i)
    }, i*1000)
}//for backward counting