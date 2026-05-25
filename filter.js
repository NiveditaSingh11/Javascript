//filter 

//filter out(remove) even elements\\

// function fun(ele){
//     if(ele%2 != 0) return true;
//     else false;
// }
let arr =[1,9,2,7,4,5,6,2,8];
console.log(arr);

// let brr=arr.filter(function (ele){
//     if(ele%2 != 0) return true;
//      else false;
//  });

let brr=arr.filter((ele)=>{
    if(ele%2 != 0) return true;
     else false;
 });
 console.log(brr);

 let crr=arr.filter((ele)=>{
    if(ele > 5) return true;
     else false;
 });
 console.log(crr);
 let drr=arr.filter((ele)=>{
   return  (ele > 5) ;
   // return  (ele > 5) ? true :false; --> ternary operator
 })
 
 
console.log(drr);