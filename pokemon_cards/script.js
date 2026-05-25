let main=document.getElementById("main");
let s="";
let arr =
["https://i.pinimg.com/736x/69/c3/85/69c3858c81351333126debc83bba0039.jpg" ,
"https://i.pinimg.com/736x/08/88/5e/08885e17830fdf412ec049790c403d98.jpg",
"https://i.pinimg.com/1200x/29/c6/d6/29c6d6717b956147a68703bb4723c54d.jpg",
"https://i.pinimg.com/736x/87/a2/01/87a2016b92d5d9e96cf7bb0cca45dbc4.jpg",
"https://i.pinimg.com/736x/9b/92/e0/9b92e04e2e1e11b1e032ed0eaedab0aa.jpg"]


for(let i=1;i<=55;i++){
   let r=Math.floor(Math.random()*arr.length);
   s += `<div class ="card"><img src= ${arr[r]}></div>` 
   
}

main.innerHTML=s;

