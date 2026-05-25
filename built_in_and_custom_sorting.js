//sorting

let arr =[1,-9,2,7,4,-5,6,2,8];
console.log(arr);
// arr=arr.sort((a,b));  //-ve number  wala sort nhi hoga !!galat orting deta h 
// console.log(arr);

arr=arr.sort((a,b)=> a-b); // now it's correct !!
console.log(arr);

// arr = arr.sort( (a,b)=>b-a);
// console.log(arr);