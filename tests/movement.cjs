// Run from the repository root with node tests/movement.cjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const events={addEventListener(){}};
const ctx=vm.createContext({assert,console,paths:{},art:x=>x,p:null,load:()=>null,
 window:events,document:events,setTimeout:()=>1,clearTimeout(){}});
for(const name of ['game','lands','walk','portraits','east','north']){
 vm.runInContext(fs.readFileSync(name+'.js','utf8'),ctx,{filename:name+'.js'})
}
vm.runInContext(`
// A complete gait is four frames at 6 fps. The game still steps at
// display rate, so the same route should look alike at 30, 60 and 120 Hz.
assert.equal(walkSpeed,185);
assert.equal(walkFPS,6);
assert.equal(strideColumn(25,false,false),0);
assert.equal(strideColumn(25,true,true),0);
for(const hz of [30,60,120]){
 const poses=[];
 for(let tick=0;tick<hz*2;tick++){
  const col=strideColumn(walkSpeed*(tick+.5)/hz,true,false);
  if(poses.at(-1)!==col)poses.push(col)
 }
 assert.deepEqual(poses,[1,0,3,2,1,0,3,2,1,0,3,2])
}
assert.equal(new Set(compass.map(d=>String(strideRows[d])+d.endsWith('l'))).size,8);
renderPlayer=aim=()=>{};
p={travel:{flags:{},opened:[]}};
const keys=['ArrowUp','Numpad9','KeyD','Numpad3','ArrowDown','Numpad1','KeyA','Numpad7'];
assert.equal(keyDirection(['ArrowUp','KeyW','ArrowRight']),'ur');
assert.equal(keyDirection(['KeyD','KeyA']),'');
assert.equal(keyDirection(['KeyA','KeyS']),'dl');
assert.equal(padDirection(0,0,70,'u'),'');
assert.equal(padDirection(21,-50,70,'u'),'u');
assert.equal(padDirection(21,-50,70,'ur'),'ur');
for(const [i,d] of compass.entries()){
 const [x,y]=dir[d];
 assert.equal(keyDirection([keys[i]]),d);
 assert.equal(padDirection(x*34,y*34,70,''),d);
 roam={id:15,x:480,y:360,items:[],walk:0};
 moveBy(x,y,60);
 assert.equal(roam.face,d);
 assert.ok(Math.abs(roam.walk-60)<1e-8);
 assert.ok(Math.abs(Math.hypot(roam.x-480,roam.y-360)-60)<1e-8)
}
roam={id:15,x:480,y:227,items:lands[15].objects,walk:18};
moveBy(0,-1,5);
assert.equal(roam.walk,0);
assert.equal(roam.y,227);
// Test sustained movement into shorelines, solid objects and narrow exits.
let steps=0;
for(const [id,map] of lands.entries()){
 for(const d of compass){
  const [x,y]=map.start;
  roam={id,x,y,items:map.objects,walk:0};
  assert.ok(canStand(id,x,y,roam.items),'start '+id);
  for(let i=0;i<95;i++){
   const a=roam.x,b=roam.y;
   moveBy(...dir[d],7.4);
   assert.ok(canStand(id,roam.x,roam.y,roam.items),'collision '+id+' '+d);
   assert.ok(Math.hypot(roam.x-a,roam.y-b)<=7.400001);
   steps++
  }
 }
}
console.log(lands.length+' maps, '+compass.length+' headings, '+steps+' collision steps passed');
`,ctx);
