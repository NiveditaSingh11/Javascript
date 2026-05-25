brr=[8,9,6,4,5]; for(let i=0;i<brr.length;i++){
    brr[i] *= 2;
}
console.log(brr);

 for(let ele of brr){
     ele *=2;
     console.log(ele);
 }

console.log(brr);

brr=[8,9,6,0,4,5];

brr.forEach((ele,i,brr)=>{
    console.log(ele,i,brr);
}) //for each loop

brr=[8,9,6,0,4,5];
console.log(brr);
brr.forEach((ele,i,brr)=>{
   // console.log(ele,i,brr);
   ele *= 2;
})

console.log(brr);