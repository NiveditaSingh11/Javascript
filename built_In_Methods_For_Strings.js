// built in method for strings 

let s="   nivedita Singh   ";
console.log(s.length);
console.log(s);

console.log(s.toUpperCase()); //pura uppercase mein not a deep copy
console.log(s.toLowerCase());
console.log(s);

s.toUpperCase();
console.log(s);

let s2=s.toUpperCase();
console.log(s2);

console.log(s.length);
console.log(s.trim); // this will not affect the original string
console.log(s.length);
let s3=s.trim();
console.log(s3);
console.log(s3.length);

console.log(s.indexOf('n'));
console.log(s.lastIndexOf('n'));

console.log(s2[3]);

s ='nivedita singh';

console.log(s.slice(2)); //iss index ke baad sara kuch
console.log(s.slice(3,7));   //starting index se end index - 1 tak ka string return karega 

s2= s.slice(2,5);
console.log(s,s2);

 s ="nivedita singh is a coder";
console.log(s);

//let arr=["nivedita","singh","is","a","coder"];

let arr =s.split('');
console.log(arr);

let s ="nivedita singh is a coder";
console.log(s);

//let arr=["nivedita","singh","is","a","coder"];

let arr =s.split('');
console.log(arr);

for(const ele of arr){
    console.log(ele);

}