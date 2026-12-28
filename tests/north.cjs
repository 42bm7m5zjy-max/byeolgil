// Node.js, no dependencies. Run from the repository root.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({p:null,load:()=>null,arrivals:{},newIcons:{},verbs:{},assert,console});
for(const f of ['game','lands','portraits','east','north']){
 vm.runInContext(fs.readFileSync(f+'.js','utf8'),ctx,{filename:f+'.js'});
}
vm.runInContext(`
const turns=[];
assert.equal(places.length,23);
for(const id of northIds){
 const t={flags:{}};
 const scout={northern:true,travel:t,cleared:[14]};
 assert.equal(openTo(scout,id),id===15);
 assert.equal(openTo(scout,14),false);
 const beastShown=()=>visibleObjects(scout,id).some(o=>o.kind==='beast');
 if(signals[id]){
  assert.ok(!beastShown());
  t.flags['lit'+id]=true;
 }
 assert.ok(beastShown());
 // Flood the walkable ground and check every interaction radius.
 const items=visibleObjects(scout,id),q=[[480,483]],seen=new Set();
 let pending=new Set(items);
 for(let j=0;j<q.length&&pending.size;j++){
  const [x,y]=q[j],key=x+1000*y;
  if(seen.has(key))continue;
  seen.add(key);
  if(!canStand(id,x,y,items))continue;
  for(const o of pending)if(Math.hypot(x-o.x,y-o.y)<48)pending.delete(o);
  q.push([x+6,y],[x-6,y],[x,y+6],[x,y-6]);
 }
 assert.equal(pending.size,0);
}
for(let job=0;job<3;job++)for(let school=0;school<2;school++)for(let fox=0;fox<2;fox++)for(let ship=0;ship<2;ship++){
 const hero=Object.assign(newPlayer('테스트',school),{level:15,hp:254,atk:55,weapon:5,armor:4,chapter:2,northern:true,job,potions:9,cleared:[0,4,10,12,14,...fox?[3]:[]]});
 for(const id of northIds){
  assert.ok(openTo(hero,id));
  if(id===18){if(ship)hero.hp+=30;else hero.atk+=5}
  const b=begin(hero,id);
  while(!b.finished&&b.turn<70){
   const t=tell(b);
   const a=t.move==='h'?2:t.move==='f'?0:b.hp<t.d+98&&b.pots?3:b.mp>=4?4:t.move==='s'?2:t.move==='g'&&b.mp>=3?1:0;
   const ev=exchange(hero,b,a);
   assert.ok(ev);
   if(t.move==='f')assert.equal(ev.damage,0);
   if(t.move==='h')assert.ok(ev.critical);
  }
  assert.equal(b.foe,0);assert.ok(b.hp>0);
  if(id===22)turns.push(b.turn-1);
  reward(hero,b);grow(hero,0);
 }
}
console.log('Routes',turns.length,'Boss turns',Math.min(...turns),Math.max(...turns));
`,ctx);
