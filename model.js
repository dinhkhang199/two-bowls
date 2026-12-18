"use strict";
// Counts ordered by arm (no match, 1:1), then prior gifts (one, repeat).
// Reproduced in Evidence.ipynb, Karlan & List (2007). No personal attributes.
const counts = [[[28,3939],[270,12748]], [[26,2752],[205,8381]]];
function check(c){
  const ranges={once:[0,2000],repeat:[0,2000],gift:[1,300],pool:[0,50000]};
  for(const [k,[lo,hi]] of Object.entries(ranges))
    if(!Number.isSafeInteger(c[k])||c[k]<lo||c[k]>hi)throw Error(k+' must be a whole number between '+lo+' and '+hi+'.');
  if(c.once+c.repeat<1||c.once+c.repeat>2000)throw Error('Use 1 to 2,000 invitations in total.');
  return c;
}
// Beta-binomial predictive PMF. Normalize the adjacent-weight recurrence in log space.
function pmf(n,[hits,total]){
  const a=hits+0.5,b=total-hits+0.5;
  let w=[0],peak=0;
  for(let k=0;k<n;k++){
    let v=w[k]+Math.log((n-k)*(k+a)/((k+1)*(n-k-1+b)));
    peak=Math.max(v,peak); w.push(v);
  }
  w=w.map(v=>Math.exp(v-peak));
  let z=w.reduce((s,t)=>s+t,0);
  return w.map(v=>v/z);
}
function distribution(c,arm){
  check(c);
  let x=pmf(c.once, counts[arm][0]), y=pmf(c.repeat, counts[arm][1]);
  let p=Array(x.length+y.length-1).fill(0);
  x.forEach((v,i)=>y.forEach((u,j)=>{p[i+j]+=v*u;}));
  return p;
}
function forecast(c){
  const profile=c.pool>=c.gift?1:0;
  const p=distribution(c,profile), ref=distribution(c,0);
  const slots=Math.floor(c.pool/c.gift);
  let donor=0, sponsor=0, over=0, base=0,cdf=0;
  const q=[];
  p.forEach((v,k)=>{
    donor+=v*k*c.gift; sponsor+=v*Math.min(k,slots)*c.gift;
    base+=ref[k]*k*c.gift;
    if(k>slots)over+=v;
    cdf+=v;
    while(q.length<3 && cdf>=[.05,.90,.95][q.length])q.push(k);
  });
  return {p,donor,sponsor,base,slots,over,low:q[0],reserve:q[1]*c.gift,high:q[2],profile};
}
// Sandbox only. Balances in whole MYR. A repeated ID cannot mint a second gift.
function ledger(c){
  check(c);const seen=new Set(), entries=[];
  const gift=c.gift,pool=c.pool,max=c.once+c.repeat;
  let balance=pool;
  const state=()=>({count:entries.length,left:balance,raised:entries.length*gift+pool-balance,used:pool-balance,full:entries.length>=max,next:balance>=gift&&entries.length<max?gift:0});
  return {state,pay(id){
    if(typeof id!=='string'||!/^D[1-9][0-9]{0,3}$/.test(id)||Number(id.slice(1))>max)throw Error('Unknown demo invite');
    if(seen.has(id))return false;
    const match=state().next;
    balance-=match;seen.add(id);
    entries.push({id,gift,match,total:gift+match,left:balance});
    return true;
  },rows:()=>entries.map(x=>({...x}))};
}
if(typeof module!=='undefined')module.exports={check,pmf,distribution,forecast,ledger,counts};
