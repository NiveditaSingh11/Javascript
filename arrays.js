//arrays 

arr=[1,4,6,8];
console.log(arr);
n= arr.length;
console.log(n);

for(let i=0;i<n;i++){
    console.log(arr[i]);
}

arr.push(9);// add from back 
arr.push(12);
console.log(arr);
arr.pop();//  remove from back
console.log(arr);

arr.unshift(3); //add from front
console.log(arr);

arr.shift();// remove from front
console.log(arr);
