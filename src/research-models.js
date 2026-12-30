// Toy models. Pure functions shared by the website, print build and validation.
const bioModels = (() => {
 function rng(seed) {
   let n=seed>>>0
   return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}
 }
 function contacts(grid) {
   let c=0
   for(let j=0;j<256;j++) if(grid[j]){
    if(j%16<15 && grid[j+1])c++
    if(j<240 && grid[j+16])c++
   }
   return c
 }
 function draw(n,group,r){
   const b=new Uint8Array(256)
   const order=Array.from({length:256},(_,i)=>i)
   const near=Math.round(n*group/100)
   if(near){
    order.sort((i,j)=>((i%16-7.5)**2+((i>>4)-7.5)**2)-((j%16-7.5)**2+((j>>4)-7.5)**2)||i-j)
   }
   for(let k=0;k<n;k++){
    if(k>=near){
     const u=k+Math.floor((256-k)*r())
     ;[order[k],order[u]]=[order[u],order[k]]
    }
    b[order[k]]=1
   }
   return b
 }
 function space(n=32,group=50,seed=73){
   const tissue=draw(n,group,rng(seed)), observed=contacts(tissue)
   const random=rng(seed+104729),runs=499,scores=[]
   let control
   for(let i=0;i<runs;i++){
    let b=draw(n,0,random)
    if(i===0) control=b
    scores.push(contacts(b))
   }
   scores.sort((a,b)=>a-b)
   const k=scores.filter(t=>t>=observed).length
   const expected=480*n*(n-1)/(256*255)
   return {observed,expected,range:[scores[12],scores[486]],p:(1+k)/(runs+1),k,ratio:observed/expected,control:Array.from(control),controlScore:contacts(control),grid:Array.from(tissue),scores,seed,n,group,runs}
 }
 function population(per1000=10,se=80,sp=97){
   const size=10000, positives=per1000*10
   const tp=Math.round(positives*se/100),fp=Math.round((size-positives)*(100-sp)/100)
   const fn=positives-tp,tn=size-positives-fp
   return {tp,fp,fn,tn,size,flag:tp+fp,ppv:100*tp/(tp+fp),npv:100*tn/(tn+fn),positives,se,sp,per1000}
 }
 function shift(rate=80,external=35){
   const measure=(a)=>{
    const casesA=10*a,casesB=1000-casesA,negA=casesB,negB=casesA
    const concordant=casesA*negB,tied=casesA*negA+casesB*negB
    return {casesA,casesB,negA,negB,concordant,tied,auc:(concordant+tied*.5)/1000000}
   }
   return {pooled:measure(rate),held:measure(external),local:.5,rate,external}
 }
 return {space,population,shift}
})()
if(typeof module!=='undefined' && module.exports)module.exports=bioModels

