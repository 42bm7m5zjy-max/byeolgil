'use strict';
Object.assign(paths,{arrow:'M4 15l8-8 8 8',box:'M3 10V8a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v11H3V10h7m4 0h7M10 8h4v5h-4Z',chat:'M3 4h18v13H10l-5 4v-4H3zM7 9h10M7 12h6',go:'M3 12h17m-6-6 6 6-6 6',gem:'M12 2l7 10-7 10-7-10zM5 12h14'});
const fieldArt=n=>art('field/'+n),sprite=n=>fieldArt('s'+n),dir={u:[0,-1],l:[-1,0],r:[1,0],d:[0,1]};
let roam=null,animID,flushTimer,touchDir='',held=new Set(),padPointer=null;
const newIcons={npc:'chat',box:'box',gate:'go',beast:'cross',seal:'gem',final:'star'};
const verbs={npc:'대화',box:'열기',gate:'이동',beast:'전투',seal:'깨우기',final:'선택'};
const axisKeys={ArrowUp:'u',ArrowLeft:'l',ArrowDown:'d',ArrowRight:'r',KeyW:'u',KeyA:'l',KeyS:'d',KeyD:'r'};
const clamp=(val,min,max)=>Math.min(max,Math.max(min,val));
// An exit leads to the matching end of the new path.
const arrivals={
 '1-0':[480,167,'d'],'9-1':[809,329,'l'],'2-1':[682,459,'u'],
 '3-2':[482,488,'u'],'4-2':[776,275,'l'],'5-4':[515,119,'d'],
 '6-5':[480,232,'d'],'7-6':[710,334,'l'],'8-7':[798,218,'d']
};
function enterArea(id,resume=false,from=-1){
 if(!lands[id]||!openTo(p,id))return;
 if(id===18&&!p.passage)return crossStrait();
 closePopup();lock=false;change('roam',id);if(id>=15)root.classList.add('polar');if(id>=10)root.classList.add('isles','land'+id);
 const t=travel(p),m=lands[id],pos=(resume&&t.area===id&&t.pos)||arrivals[from+'-'+id]||m.start;
 t.area=id;p.at=id===9?1:id;
 if(!t.visited.includes(id))t.visited.push(id);
 const items=visibleObjects(p,id),[x,y]=canStand(id,pos[0],pos[1],items)?pos:m.start;
 roam={id,x,y,face:pos[2]||'d',walk:0,near:null,items,last:0,dirty:false};
 root.innerHTML=`<div class="under" style="background-image:url(${fieldArt(m.bg)})"></div>
  <div id="terrain" style="background-image:url(${fieldArt(m.bg)})">
  <div id="scenery"></div><button id="player" data-a="self" aria-label="${playerName()} · 내 이야기"><b></b><img draggable="false" alt="${playerName()}"></button></div>
  ${id>=10?particles(24):''}<div class="corners"></div><section id="task"></section>
  <aside class="fieldTools">${round('주변 지도 · I','local','compass')}${round('탐험 수첩 · Q','quests','book')}</aside>
  <div id="pad" aria-label="방향판">${Object.keys(dir).map((d,i)=>'<button tabindex="-1" data-dir="'+d+'" aria-label="'+['위','왼쪽','오른쪽','아래'][i]+'">'+ic('arrow')+'</button>').join('')}<i></i></div>
  <div class="keyHelp">방향키로 이동　·　Space로 행동　·　M 전도</div>
  <div class="actions"><button data-a="atlas" class="atlasBtn">${ic('map')}<span>전도</span></button><button id="doIt" data-a="interact"></button></div>`;
 Object.assign(roam,{plane:$('#terrain'),body:$('#player'),img:$('#player img'),action:$('#doIt'),pad:$('#pad')});
 root.scrollTop=root.scrollLeft=0;
 hookPad();repaint();preloadFaces(id);recordPosition();save();
 animID=requestAnimationFrame(walkFrame);
 if(p.points>0)promptGrow();
}
function objectImage(o){
 let t=travel(p);
 if(o.kind==='post'||o.kind==='signal')return sprite(o.s);
 return o.kind==='beast'?art('c'+places[roam.id].sprite):o.kind==='npc'?(o.s===15&&roam.id>=10?art('c14'):sprite(o.s)):o.kind==='box'?sprite(t.opened.includes(o.key)?13:12):o.kind==='seal'?sprite(14):null;
}
function isQuest(o){
 let f=travel(p).flags;
 return (o.role==='master'&&!pathFor(p))||(o.role==='bells'&&!f.festival)||(o.role==='child'&&!f.toyDone)||(o.role==='elder'&&!f.blessing)
}
function objectMarkup(o){
 let t=travel(p),url=objectImage(o),lockIt=locked(p,o),opened=t.opened.includes(o.key),light=o.side&&t.flags[o.side];
 const mark=isQuest(o)?'<i class="questTag">'+((o.role==='bells'?bellCount()===3:o.role==='child'?t.flags.toy:t.flags.jade)?'?':'!')+'</i>':'';
 let desc=o.kind==='box'?'':'<span>'+mark+(o.role==='shop'?ic('gold'):'')+o.name+(light?' ✓':'')+'</span>';
 return `<div id="pt-${o.key}" data-a="target:${o.key}" class="placeObj ${o.kind} ${lockIt?'closed':''} ${opened?'opened':''} ${light?'awake':''}" style="left:${o.x}px;top:${o.y}px;z-index:${Math.floor(o.y)}">${desc}${url?'<img alt="'+o.name+'" draggable="false" src="'+url+'">':'<div class="portal">'+ic(lockIt?'lock':'star')+'</div>'}${o.kind==='box'&&!opened?'<i class="sparkle">'+ic(lockIt?'lock':'star')+'</i>':''}</div>`
}
function repaint(){
 const r=roam;r.items=visibleObjects(p,r.id);
 $('#scenery').innerHTML=r.items.map(objectMarkup).join('');
 r.near=null;r.lastAction=null;refreshTask();renderPlayer(false);aim();
}
function refreshTask(){
 let r=roam,boxes=lands[r.id].objects.filter(o=>o.kind==='box'),count=boxes.filter(o=>travel(p).opened.includes(o.key)).length;
 $('#task').innerHTML=`<button data-a="party"><strong>${ic('compass')}${places[r.id].name}</strong><small>Lv. ${p.level}</small><em>${ic('gold')}${p.gold}</em></button>
 <button data-a="local" class="objectiveLine">${ic('star')}<span>${goalLine(r.id)}</span><small>${ic('box')}${count}/${boxes.length}</small></button>`;
}
function aim(){
 let r=roam,target=null,best=56;
 for(let o of r.items){
  let d=Math.hypot(r.x-o.x,r.y-o.y);
  if(d<best){best=d;target=o}
 }
 if(target===r.near&&r.lastAction)return;
 if(r.near)$('#pt-'+r.near.key)?.classList.remove('inReach');
 r.near=target;
 if(target)$('#pt-'+target.key)?.classList.add('inReach');
 const l=target&&locked(p,target),used=target&&(travel(p).opened.includes(target.key)||travel(p).flags[target.side]);
 let label=l?'잠김':used?'확인':target?verbs[target.kind]:'조사';
 r.action.classList.toggle('ready',!!target&&!l);
 r.action.innerHTML=(target?'<strong class="actionTarget">'+target.name+'</strong>':'')+ic(l?'lock':target?newIcons[target.kind]:'compass')+'<span>'+label+'</span>';
 r.action.setAttribute('aria-label',(target?target.name+' ':'')+label);
 r.lastAction=label;
}
function renderPlayer(moving){
 let r=roam;
 let step=moving&&(Math.floor(r.walk/15)%2===1),face=r.face;
 let pic=face==='d'?(step?1:0):face==='u'?2:3;
 if(r.pic!==pic){r.img.src=sprite(pic);r.pic=pic}
 r.img.style.transform='scaleX('+(face==='l'?-1:1)+') translateY('+(step?-2:0)+'px) rotate('+(moving&&face!=='d'?(step?3:-3):0)+'deg)';
 r.body.style.left=r.x+'px';r.body.style.top=r.y+'px';r.body.style.zIndex=700;
 const w=root.clientWidth,h=root.clientHeight;
 const portrait=w/h<.94;
 const z=portrait&&r.id>=10?clamp(w/524,.72,1.16):portrait?clamp((h-134)/600,.96,1.34):Math.max(Math.min(w/960,Math.max(1.03,h/480)),h/640,.87);
 const W=960*z,H=640*z;
 // Keep the player above the controls, even at a corner of the world.
 const v=h<490?72:100,top=Math.max(v+46*z-r.y*z,0),bottom=Math.min(h-(h<490?85:142)-r.y*z,0);
 let tx=W<=w?(w-W)/2:clamp(w/2-r.x*z,w-W,0);
 let ty=H<=h?(h-H)/2:clamp(h*.53-r.y*z,h-H,0);
 ty=clamp(ty,Math.min((h-H)/2,0)+bottom,Math.max((h-H)/2,0)+top);
 if(r.y*z+ty<v+46*z)ty=v+46*z-r.y*z;
 if(r.y*z+ty>h-(h<490?85:142))ty=h-(h<490?85:142)-r.y*z;
 if(portrait&&r.id>=10&&H<h-198)ty=(h-H)/2-18;
 r.plane.style.transform='translate3d('+tx+'px,'+ty+'px,0) scale('+z+')';
}
function recordPosition(){
 const r=roam;if(!r)return;
 travel(p).pos=[r.x,r.y,r.face];r.dirty=true
}
function commitPosition(){
 clearTimeout(flushTimer);
 if(roam?.dirty){roam.dirty=false;save()}
}
function moveBy(dx,dy,distance){
 const r=roam,len=Math.hypot(dx,dy);if(!len)return;
 r.face=dx?(dx>0?'r':'l'):(dy>0?'d':'u');
 const n=Math.ceil(distance/2),vx=distance*dx/len/n,vy=distance*dy/len/n;
 let moved=false;
 // Follow sloping shores with the four-way controls. Stay on connected ground.
 function slide(){
  if(vx&&vy)return false;
  for(const sign of [-1,1]){
   const sx=vx?0:Math.abs(vy)*sign,sy=vy?0:Math.abs(vx)*sign;
   const ok=(x,y)=>canStand(r.id,x,y,r.items);
   if(ok(r.x+sx,r.y+sy)&&ok(r.x+sx+vx*.6,r.y+sy+vy*.6)){
    r.x+=sx+vx*.6;r.y+=sy+vy*.6;return true
   }
  }
  return false
 }
 for(let k=0;k<n;k++){
  if(vx&&canStand(r.id,r.x+vx,r.y,r.items)){r.x+=vx;moved=true}
  else if(vx&&!floorAt(r.id,r.x+vx,r.y)&&slide())moved=true;
  if(vy&&canStand(r.id,r.x,r.y+vy,r.items)){r.y+=vy;moved=true}
  else if(vy&&!floorAt(r.id,r.x,r.y+vy)&&slide())moved=true;
 }
 if(moved)r.walk+=distance;
 renderPlayer(moved);aim();recordPosition();
 if(!flushTimer)flushTimer=setTimeout(()=>{commitPosition();flushTimer=null},500)
}
function brake(){
 held.clear();touchDir='';padPointer=null;
 if(!roam)return;
 roam.pad?.querySelectorAll('.pressed').forEach(el=>el.classList.remove('pressed'));
 if(mode==='roam'){renderPlayer(false);commitPosition();flushTimer=null}
}
function stopWalking(){brake();cancelAnimationFrame(animID);roam=null}
function walkFrame(now){
 if(!roam||mode!=='roam')return;
 let dt=roam.last?Math.min(40,now-roam.last):0;roam.last=now;
 if(!modal.open&&!document.hidden&&(held.size||touchDir)){
  let directions=touchDir?[touchDir]:[...held].map(code=>axisKeys[code]);
  let dx=0,dy=0;for(let d of directions){dx+=dir[d][0];dy+=dir[d][1]}
  if(dt)moveBy(dx,dy,dt*.185)
 }
 animID=requestAnimationFrame(walkFrame);
}
function hookPad(){
 const pad=roam.pad;
 function steer(e){
  if(e.pointerId!==padPointer)return;
  const rect=pad.getBoundingClientRect(),x=e.clientX-rect.x-rect.width/2,y=e.clientY-rect.y-rect.height/2;
  const d=Math.hypot(x,y)<10?'':Math.abs(x)>Math.abs(y)?(x>0?'r':'l'):(y>0?'d':'u');
  if(d===touchDir)return;
  touchDir=d;
  pad.querySelectorAll('button').forEach(b=>b.classList.toggle('pressed',b.dataset.dir===d));
  if(d)moveBy(...dir[d],9);
 }
 pad.onpointerdown=e=>{if(padPointer!=null||modal.open)return;e.preventDefault();padPointer=e.pointerId;pad.setPointerCapture(padPointer);steer(e)};
 pad.onpointermove=steer;
 pad.onpointercancel=pad.onpointerup=pad.onlostpointercapture=e=>{if(e.pointerId===padPointer)brake()};
 pad.oncontextmenu=e=>e.preventDefault();
}
window.addEventListener('resize',()=>{if(roam)renderPlayer(false)});
window.addEventListener('blur',brake);
window.addEventListener('pagehide',brake);
document.addEventListener('visibilitychange',brake);
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey||lock)return;
 const key=e.code,confirm=['Space','Enter','KeyZ','KeyE'].includes(key);
 if(modal.open){
   if(confirm&&mode==='roam'&&(document.activeElement===modal||document.activeElement?.dataset.a==='close')){
    e.preventDefault();e.stopImmediatePropagation();
    if(!e.repeat)(modal.querySelector('.primary:not(:disabled)')||modal.querySelector('[data-a=close]'))?.click();
   }
   return
 }
 if(mode==='world'&&(key==='Escape'||key==='KeyM')){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)perform('backfield');return}
 if(mode!=='roam')return;
 const d=axisKeys[key],cmd=confirm?'interact':({KeyI:'local',KeyQ:'quests',KeyM:'atlas',KeyB:'party'})[key];
 if(!d&&!cmd)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(e.repeat)return;
 if(d){held.add(key);moveBy(...dir[d],9)}
 else perform(cmd)
},true);
document.addEventListener('keyup',e=>{
 if(held.delete(e.code)&&!held.size&&!touchDir)brake()
},true);
