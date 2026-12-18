const assert=require('node:assert/strict');
const {check,pmf,forecast,ledger,counts}=require('./model.js');
let n=0;
function close(a,b){assert(Math.abs(a-b)<1e-7, a+' vs '+b);n++}
const c={once:320,repeat:480,pool:300,gift:20};
for (const once of [0,1,320,1000,1999])for(const repeat of [0,1,3,480,1000,2000]) {
 if(once+repeat<1||once+repeat>2000)continue;
 for (let pool of [0,1,20,101,300,50000]){
   const z={...c,pool,once,repeat}, f=forecast(z);
   close(f.p.reduce((s,t)=>s+t),1);
   close(f.donor,20*counts[f.profile].reduce((t,[y,k],i)=>t+(i?repeat:once)*(y+.5)/(k+1),0));
   assert(f.p.every(v=>v>=0)&&f.sponsor<=pool+1e-6&&f.sponsor<=f.donor+1e-6);
   assert(f.low<=f.reserve/20&&f.reserve/20<=f.high);
   close(f.over,f.p.slice(f.slots+1).reduce((a,b)=>a+b,0));
   const l=ledger(z);
   for(let i=1;i<=once+repeat;i++){
    assert(l.pay('D'+i));assert(!l.pay('D'+i));
    const s=l.state(); assert.equal(s.used,Math.min(i,f.slots)*20); assert.equal(s.left+s.used,pool);
    assert.equal(s.raised,s.used+i*20);
   }
   assert(l.state().full);assert.throws(()=>l.pay('D'+(once+repeat+1)));
   n++;
 }
}
for(const z of [{once:-1},{once:0,repeat:0},{once:1.1},{pool:NaN},{gift:''},{gift:0},{repeat:1900},{pool:50001}]){
 assert.throws(()=>forecast({...c,...z}));n++;
}
close(pmf(1,[1,2])[0],.5);
// Independent notebook benchmarks and a sponsor pool with a partial remainder.
const boundaryCases = [
  [300, 0.417], [400, 0.081]
];
for (const [pool,expected] of boundaryCases) {
  const f=forecast({...c,pool});
  close(Math.round(f.over*1000)/1000,expected);
  close(f.reserve,400);
}
const demo=ledger({...c,pool:29});
assert.throws(()=>demo.pay('D0'));
assert.throws(()=>demo.pay('D01'));
demo.pay('D1');
assert.equal(demo.state().next,0);
assert.equal(demo.pay('D1'),false);
demo.pay('D2');
close(demo.state().raised,60);
close(demo.state().left,9);
const tiny=forecast({once:1,repeat:0,pool:20,gift:20});
close(tiny.reserve,0);
close(tiny.over,0);
const t=forecast(c);delete t.p;console.log(JSON.stringify({checks:n,scenario:t}));
