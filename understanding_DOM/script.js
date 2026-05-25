//console.log("hello viewers");


//for selecting the elements in javascript

//let x = document.querySelector("h1");// for selecting the first  h1
//console.log(x);

//let y= document.querySelectorAll("h1");// for selecting all h1
//console.log(y);

//let z= document.querySelectorAll(".yes");// for selecting all h1 ,h2,h3 using class
//console.log(z);

//let x = document.querySelector("h2");
//setTimeout(function(){
 //   x.style.color ="blue";
//x.style.fontFamily="Gill Sans";
//} , 4000)

//let y=document.querySelector("h1");
//y.style.backgroundColor="yellow";


//setTimeout(function(){
//y.innerHTML ="Changed"; //-> andar ka html ko change kar do !!!
//} , 2000)


// event listeners -> agar main kisi element ko click karoo ya hover karoo ya kisi element se bahar nikalu toh kuch change ho

let x = document.getElementById("ele1");

x.addEventListener("click" ,function(){  // jab mai uss element ko click karu toh ye functions ho jaye 
   x.style.color="yellow";
x.style.backgroundColor="pink";
x.innerHTML="jigglypuff";
})

x.addEventListener("mouseleave" ,function(){
    x.style.color="black";
    x.style.backgroundColor="white";
})
let y=document.getElementById("ele2");
y.addEventListener("mousemove" ,function(){  // jab mai uss element ko hover  karu toh ye functions ho jaye 
   y.style.color="orange";
y.style.backgroundColor="yellow";
y.innerHTML="charmander";
})

y.addEventListener("mouseleave" ,function(){
    y.style.color="black";
    y.style.backgroundColor="white";
})
let z=document.getElementById("ele3"); //selected evee
y.addEventListener("click" ,function(){  // jab mai uss element ko hover  karu toh ye functions ho jaye 
   z.style.color="purple";
z.style.backgroundColor="white";
x.innerHTML="venasaur";
})

z.addEventListener("click" ,function(){
    x.style.color =" green";
    x.style.backgroundColor="blue";
    x.innerHTML="wartortle";
})

