"use strict";
const ink='#173e38', paper='#fffdf7', yellow='#ffd16d', tomato='#ef633f', green='#bbefc7';
const rm=x=>'RM '+Math.round(x).toLocaleString('en-US');
const pc=x=>(100*x).toFixed(1)+'%';
function label(x,y,t,size=16,fill=ink,weight=400,anchor='start',font='Arial'){
 return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${t}</text>`;
}
function panel(color,body,aria){
 return `<svg role="img" aria-label="${aria}" viewBox="0 0 480 456" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="456" rx="28" fill="${color}"/>${body}</svg>`;
}
function pets(){
 const bowl=(x,y,c)=>`<g transform="translate(${x} ${y})"><path fill="#bd653b" d="M5 0 Q12 -22 26 -15 Q45 -39 57 -19 Q84 -36 91 -15 Q107 -21 118 0Z"/><path fill="${c}" d="M0 0H124Q119 45 92 46H31Q6 46 0 0Z"/><path d="M-1 6H125" stroke="${ink}" stroke-width="4"/><path fill="${paper}" d="M62 35Q39 22 53 17Q59 15 62 21Q66 14 72 17Q84 23 62 35"/></g>`;
 return panel(yellow,`
 <circle cx="240" cy="299" r="161" fill="#ffe7a7"/>
 <path fill="${ink}" d="M0 367 Q236 331 480 367V428Q480 456 452 456H28Q0 456 0 428Z"/>
 ${label(30,39,'FICTIONAL RESCUE    /    KUALA LUMPUR',12,ink,700)}
 ${label(28,102,'Dinner for two.',55,ink,700,'start','Georgia')}
 ${label(31,135,'Help a foster home cover its food bill.',20)}
 <g stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
 <path fill="${tomato}" d="M237 222 C182 188 218 164 233 188 C250 157 284 185 237 222Z"/>
 <path fill="${paper}" d="M43 240L48 267L65 271L48 276L43 294L38 276L20 271L38 266Z M428 176L433 196L450 201L433 205L428 225L422 205L406 201L422 196Z"/>
 <path fill="${paper}" d="M84 377Q84 344 108 322L199 324Q214 343 222 375Z"/>
 <path fill="${paper}" d="M74 284C71 244 106 208 149 214 C197 207 214 245 215 274 Q246 326 197 344 Q153 365 101 340 Q62 321 74 284Z"/>
 <path fill="${ink}" d="M109 224Q84 191 59 226Q23 271 66 308Q82 313 95 286Z M188 225Q220 204 227 253Q237 281 215 281Z"/>
 <ellipse cx="120" cy="278" rx="23" ry="28" fill="#c77c50" stroke="none"/>
 <path fill="${ink}" d="M135 305Q153 294 169 305Q164 323 152 321Q141 321 135 305Z"/>
 <path fill="#fe8e80" d="M138 327Q148 365 166 331L166 325Q156 328 152 320Z"/>
 <path fill="none" d="M131 321 Q138 334 152 319 Q161 332 173 319"/>
 <path fill="${tomato}" d="M263 377Q253 343 290 317H368L398 375Z"/>
 <path fill="${tomato}" d="M265 286L273 202L312 236Q339 228 357 237L402 207L399 285Q422 351 339 353Q250 359 265 286Z"/>
 <path fill="${paper}" stroke="none" d="M277 322Q300 315 317 283Q332 265 349 292Q366 315 389 324Q375 349 333 349Q295 349 277 322Z"/>
 <path fill="none" d="M284 245L284 226L299 244 M373 244L392 227L390 247 M319 238L323 253M334 235V253M350 237L346 253 M327 308L338 308L333 314ZM333 314Q326 330 316 318M333 314Q341 330 351 318 M280 306L244 298 M281 318L244 322M383 306L423 299M384 317L423 322"/>
 ${[123,180,302,363].map(x=>`<ellipse cx="${x}" cy="282" rx="4" ry="7" fill="${ink}"/>`).join('')}
 ${bowl(86,371,'#76d9b4')}${bowl(272,371,'#eb724f')}
 </g>`,'Two illustrated foster pets with matching food bowls.');
}
function receipt(c,s){
 const pair=s.next>0;
 let lines=[['Your demo gift',s.full?'Closed':rm(c.gift)],['Sponsor adds',rm(s.next)],['For the rescue',rm(s.full?0:c.gift+s.next)]];
 return panel(paper,`
 ${label(30,39,'DEMO INVITE   /   '+(s.full?'CLOSED':'D'+(s.count+1)),13,ink,700)}
 <rect x="301" y="20" width="151" height="30" rx="15" fill="${pair?green:'#f9dfc9'}"/>
 ${label(376,40,s.full?'All used':pair?'1 : 1 match':'No match left',14,ink,700,'middle')}
 ${label(29,106,s.full?'List complete':pair?'A gift, doubled.':'Solo gift only.',40,ink,700,'start','Georgia')}
 ${label(31,139,s.full?'Reset to explore a new case.':pair?'One sponsor matches a whole gift at a time.':'No sponsor top-up for this invite.',17)}
 ${lines.map(([a,b],i)=>label(31,202+i*47,a,i===2?21:18,ink,i===2?700:400)+label(450,202+i*47,b,i===2?25:19,ink,700,'end')).join('')}
 <path d="M31 264H450" stroke="#ccd8d0" stroke-width="1.6"/>
 ${label(31,354,'Sponsor reserve left',16)}${label(449,354,rm(s.left)+' / '+rm(c.pool),16,ink,700,'end')}
 <rect x="31" y="368" width="418" height="12" rx="6" fill="#e5ebe5"/>
 <rect x="31" y="368" width="${c.pool?418*s.left/c.pool:0}" height="12" rx="6" fill="#29805c"/>
 ${label(31,420,s.count+(s.count===1?' demo gift so far':' demo gifts so far'),16)}${label(449,420,rm(s.raised)+' combined',16,ink,700,'end')}`,
 'Demo for '+s.count+(s.count===1?' recorded gift. ':' recorded gifts. ')+rm(s.left)+' sponsor reserve. Next total '+rm(s.full?0:c.gift+s.next)+'.');
}
function plot(c,f){
 const hi=Math.min(f.p.length-1, Math.max(8,Math.ceil(f.high*1.33))), max=Math.max(...f.p), step=414/(hi+1);
 const threshold=Math.min(f.slots+1,hi+1)*step+32;
 const bars=f.p.slice(0,hi+1).map((p,i)=>{
  let h=96*p/max;
  return `<rect x="${32+i*step}" y="${277-h}" width="${step*.86}" height="${h}" rx="1" fill="${i>f.slots?yellow:green}"/>`;
 }).join('');
 return panel(ink,`
 ${label(29,37,'PLANNING SCENARIO   /   NOT A PROMISE',13,green,700)}
 ${label(29,98,rm(f.donor+f.sponsor),48,paper,700,'start','Georgia')}
 ${label(30,131,rm(f.donor)+' donors   +   '+rm(f.sponsor)+' sponsor',18,paper)}
 ${bars}
 <path d="M31 278H448M${threshold} 165V281" stroke="${paper}" stroke-width="1.5" stroke-dasharray="4 3"/>
 ${label(30,302,'0',14,paper)}${label(448,302,hi+' gifts',14,paper,400,'end')}
 ${label(30,333,'Gold = gifts exceed slots',15,yellow,700)}${label(450,333,pc(f.over),18,yellow,700,'end')}
 ${label(30,372,'Middle 90% of gift counts',16,paper)}${label(450,372,f.low+' to '+f.high,17,paper,700,'end')}
 ${label(30,410,'No-match scenario',16,paper)}${label(450,410,rm(f.base),17,paper,700,'end')}
 ${label(30,438,'Bar height shows probability. Far tail omitted.',13,green)}`,
 'Modeled gross '+rm(f.donor+f.sponsor)+'. Chance demand exceeds sponsor slots '+pc(f.over)+'. Middle 90 percent '+f.low+' to '+f.high+' gifts.');
}
if(typeof module!=='undefined') module.exports={pets,receipt,plot,rm,pc,label,ink,yellow,green,paper,tomato};
