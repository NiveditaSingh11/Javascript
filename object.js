
// object is a kind of like map/dictionary where we have key-value pairs

 let x={ //x is the object
     name: "nivedita",
     age:19,
     pecentage:92.6,
     isMarried: false
     
 };
 
//  console.log(x);
//  console.log(x['age']);
// x['age']=30;
// console.log(x);
// x.age=40;
// console.log(x);


// for in loop

for(const key in x){
    if(Object.hasOwnProperty.call(x,key)){
        console.log(key  ,x[key]);
    }
}

for(const key in x){
    
        console.log(key  ,x[key]);
    
}
 //this will also work !!