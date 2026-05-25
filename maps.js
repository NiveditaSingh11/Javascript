// map -> agar mujhe ek array se ek ur array banana h ussi se related with some specific changes 

let arr =[1,-6,3,-8];
console.log(arr);

let brr =[];

for(const ele of arr){
    brr.push(ele*2);
}
console.log(brr);

for(const ele of arr){
    brr.push(Math.abs(ele));
}
console.log(brr);

function twice(e){
    return 2*e;
}

function square(ele){
     return ele*ele;
}

function add10(ele){
  return  ele+10;
}
let arr =[1,-6,3,-8];
console.log(arr);

let brr =arr.map(function (ele){
  return  ele+10;
});

console.log(brr);
 arr =arr.map((ele)=>{
    return ele*ele*ele;
});
console.log(arr);

let crr= arr.map(ele => ele*ele);
console.log(crr);