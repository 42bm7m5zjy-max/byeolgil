'use strict';
// A turn is resolved once in game.js. This module only stages its events.
const Combat=(()=>{
 const bank=new Map(), fxFile='art/motion/impact.mp3';
 const clips={swish:[.075,.32,.60],cut:[.70,.325,.72],thump:[2.672,.73,.74],ring:[3.66,.65,.55]};
 let wav=null,buffer=null,loadingAudio=false;
 function warmSound(){
  if(!audible||buffer||loadingAudio)return;
  try{
   ctx ||= new (window.AudioContext||window.webkitAudioContext)();
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});
   loadingAudio=true;
   wav ||= fetch(fxFile).then(resp=>resp.arrayBuffer());
   wav.then(bytes=>ctx.decodeAudioData(bytes.slice(0))).then(b=>buffer=b).catch(()=>{wav=null}).finally(()=>loadingAudio=false)
  }catch{loadingAudio=false}
 }
 function play(k,rate=1,vol=1){
  if(!audible||document.hidden)return;
  if(!ctx||!buffer){warmSound();if(k==='cut'||k==='thump')effect('hit');return}
  try{
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});
   const [from,duration,loudness]=clips[k],s=ctx.createBufferSource(),g=ctx.createGain(),now=ctx.currentTime;
   s.buffer=buffer;s.playbackRate.value=rate;g.gain.setValueAtTime(loudness*vol,now);
   g.gain.setTargetAtTime(0,now+duration/rate*.77,.026);
   s.connect(g);g.connect(ctx.destination);s.start(now,from,duration)
  }catch{}
 }
 function loadPose(key){
  if(bank.has(key))return bank.get(key);
  const im=new Image();im.src='art/motion/'+key+'.webp';
  const entry={im,loaded:im.decode().catch(()=>{})};bank.set(key,entry);return entry
 }
 function list(id){
  const n=places[id].sprite-3;
  if(id>=10)return [...Array.from({length:9},(_,j)=>'h'+j),'e'+id,'k0','k1','s0','s1','s2','s3'];
  return [...Array.from({length:9},(_,j)=>'h'+j),'w'+n,'a'+n,'r'+n,...(done(p,0)?['s0','s1']:[]),...(done(p,3)?['s2','s3']:[])]
 }
 function prepare(id){
  warmSound();list(id).forEach(loadPose);
  for(let el of $$('.arena .unit'))el.style.setProperty('--shade',el.clientHeight*(el.id==='hero'?.91:1.15)+'px')
 }
 const mix=(a,b,q)=>a+(b-a)*q,cut=n=>Math.max(0,Math.min(1,n)),ease=t=>1-(1-t)**3;
 const gold=['#fffce6','#ffeb8b','#ffac2c','#dd501c'],ice=['#ffffff','#a3fffc','#46caff','#3067dc'],mint=['#ffffdd','#9bffbb','#25e395','#057e8e'],red=['#fff7dc','#ffac76','#ff5642','#941634'],purple=['#fffbff','#ebc2ff','#bd62ff','#6717a7'];
 const monsters=[
  ['가시 덩굴',purple],['번개 이빨',ice],['집게 강타',red],['바위 강타',gold],['불꽃 덩굴',red],
  ['산울림',ice],['그림자 베기',purple],['서리 송곳니',ice],['백호의 포효',ice],['청옥 파동',mint],
  ['파도 가르기',ice],['요호의 불꽃',purple],['뇌명 격타',red],['설화의 부채',ice],['홍월참',red],
  ['용의 물결',ice],['빙침',ice],['등불 쪼개기',red],['닻 내려찍기',gold],
  ['자정의 톱니',purple],['꽃바람',mint],['유빙 쇄도',ice],['막차의 기적',gold]
 ];
 // Particle geometry is drawn on an integer grid, scaled with nearest-neighbour sampling.
 function painter(canvas,w,h){
  const g=canvas.getContext('2d'),px=Math.max(1.65,Math.min(w/300,h/120,4));
  canvas.width=Math.round(w/px);canvas.height=Math.round(h/px);g.imageSmoothingEnabled=false;
  function dot(x,y,c,r=1){
   g.fillStyle=c;let s=Math.max(1,Math.round(r));g.fillRect(Math.round(x/px-s/2),Math.round(y/px-s/2),s,s)
  }
  function line(x,y,X,Y,c,thick=1){
   let steps=Math.ceil(Math.max(Math.abs(x-X),Math.abs(y-Y))/px)||1;
   for(let i=0;i<=steps;i++)dot(mix(x,X,i/steps),mix(y,Y,i/steps),c,thick)
  }
  function star(x,y,d,pal){
   for(let k=0;k<4;k++){
    const t=k*Math.PI/2,dx=Math.cos(t),dy=Math.sin(t);
    for(let i=0;i<d;i+=px)dot(x+dx*i,y+dy*i,pal[Math.min(2,Math.floor(i/d*3))],1+(1-i/d)**4*d/px*.39)
   }
   dot(x,y,pal[0],Math.max(1,d*.16/px))
  }
  function ring(x,y,r,pal,q,squash=1){
   const n=Math.max(14,Math.ceil(r*7/px));
   for(let k=0;k<n;k++){
    if(Math.sin(k/n*19+2)*.25+.8<q)continue;
    const a=k/n*6.283;
    dot(x+Math.cos(a)*r,y+Math.sin(a)*r*squash,pal[q<.4?1:2],Math.max(1,(1-q)*2.6))
   }
  }
  function spray(x,y,d,q,pal,angle=0,spread=6.28){
   const t=ease(q);
   for(let i=0;i<22;i++){
    const a=angle+(((i*.618)%1)-.5)*spread,m=(.28+((i*47)%71)/96)*d;
    let dx=Math.cos(a)*m,dy=Math.sin(a)*m*.74;
    let x1=x+dx*t,y1=y+dy*t+q*q*d*.42;
    if(q>.55+(i%5)*.1)continue;
    line(x1,y1,x1-dx*.14*(1-q),y1-dy*.14*(1-q),pal[1+(i%3)],2.5-1.8*q);
    if(i%6===0)star(x1,y1,d*.065*(1-q),pal)
   }
  }
  function arc(x,y,d,q,pal,flip=false,tilt=0){
   const end=cut(q*2.4),start=cut((q-.25)*1.35);
   if(start>=end)return;
   const c=Math.cos(tilt),s=Math.sin(tilt);
   for(let j=0;j<3;j++){
    const n=Math.ceil(5*d/px);
    for(let i=Math.floor(start*n);i<=end*n;i++){
     const a=i/n,b=(-1.62+a*3.55),r=d*(1-.065*j);
     const dx=(Math.cos(b)-.63)*r,dy=(flip?-1:1)*Math.sin(b)*r*.79;
     const width=Math.sin(a*Math.PI)*d/px*[.17,.118,.062][j]*(1-start);
     dot(x+dx*c-dy*s,y+dy*c+dx*s,pal[2-j],width)
    }
   }
  }
  function arrow(x,y,X,Y,d,q,pal){
   const a=mix(x,X,q),b=mix(y,Y,q)-d*.4*Math.sin(q*Math.PI),tail=Math.max(0,q-.28);
   const tx=mix(x,X,tail),ty=mix(y,Y,tail)-d*.4*Math.sin(tail*Math.PI);
   line(tx,ty,a,b,pal[2],3);line(tx,ty,a,b,pal[0]);
   const t=Math.atan2(b-ty,a-tx);
   for(let k of [-.52,.52])line(a,b,a-Math.cos(t+k)*d*.14,b-Math.sin(t+k)*d*.14,pal[1],2);
   star(a,b,d*.085,pal)
  }
  function shield(x,y,d,q){
   const t=1+Math.sin(q*3.14)*.08;
   for(let j=0;j<3;j++){
    let prev=null;
    for(let i=0;i<=6;i++){
     let a=i*Math.PI/3,pt=[x+Math.sin(a)*d*(.28-j*.022)*t,y+Math.cos(a)*d*(.55-j*.03)*t];
     if(prev)line(...prev,...pt,ice[j===1?0:2],2);
     prev=pt
    }
   }
   star(x,y,d*.21,ice)
  }
  function heal(x,y,d,q,pal=mint){
   ring(x,y+d*.4,d*(.25+.35*q),pal,q,.24);
   for(let j=0;j<11;j++){
    let t=(q+j/11)%1,a=x+Math.sin(j*21.8)*d*.52,b=y+d*(.62-t*1.35);
    star(a,b,d*(.04+.08*Math.sin(t*3.14)),pal)
   }
  }
  return {g,dot,line,star,ring,spray,arc,arrow,shield,heal}
 }
 function encounter(b){
  const arena=$('.arena'),w=arena.clientWidth,h=arena.clientHeight;
  const canvas=arena.querySelector('canvas'),ink=painter(canvas,w,h),readout=arena.querySelector('.readout'),veil=arena.querySelector('.veil');
  const actors={},instant=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('reduce');
  for(let el of arena.querySelectorAll('.unit')){
   const rect=el.getBoundingClientRect(),ar=arena.getBoundingClientRect();
   let a=actors[el.id]={el,x:rect.x+rect.width/2-ar.x,y:rect.bottom-ar.y,h:rect.height,pose:'',dx:0,dy:0};
   el.style.setProperty('--shade',a.h*1.06+'px')
  }
  const timer=Impact.clock(instant);
  let track=[],end=0;
  function at(start,length,render){
   end=Math.max(end,start+length);track.push({start,length,render})
  }
  function cue(start,fn){at(start,0,fn)}
  function sprite(who,key='',scale=1){
   if(!who||who.pose===key)return;
   who.el.querySelector('.pose')?.remove();
   who.el.classList.remove('hasPose');who.pose=key;
   if(!key)return;
   const im=bank.get(key)?.im;
   if(!im?.naturalWidth)return;
   const pose=im.cloneNode();pose.className='pose';pose.alt='';pose.style.height=scale*100+'%';
   who.el.append(pose);who.el.classList.add('hasPose')
  }
  function move(a,dx,dy=0){
   if(!a)return;
   a.dx=instant?0:dx;a.dy=instant?0:dy;
   a.el.style.translate=Math.round(a.dx)+'px '+Math.round(a.dy)+'px'
  }
  function title(start,duration,words,cl=''){
   let el;
   cue(start,()=>{
    el=document.createElement('div');el.className='moveTitle '+cl;el.innerHTML=ic('star')+words+ic('star');readout.append(el)
   });
   at(start,duration,q=>{el.style.opacity=String(cut((1-q)*6));el.style.translate='0 '+(instant?0:-6*q)+'px';if(q===1)el.remove()})
  }
  function number(t,x,y,text,color,minor=false,duration=460){
   let el;
   cue(t,()=>{
    el=document.createElement('b');el.className='tally'+(minor?' minor':'');el.textContent=text;
    readout.append(el);
    const margin=el.offsetWidth*.62+8;
    const safeY=$('#foestats').getBoundingClientRect().bottom-arena.getBoundingClientRect().top;
    if(x>w*.49&&y<safeY+el.offsetHeight+Math.min(h*.115,62)+6)y=Math.min(h-6,safeY+el.offsetHeight+Math.min(h*.115,62)+6);
    el.style.cssText='--tint:'+color+';left:'+clamp(x,margin,w-margin)+'px;top:'+y+'px'
   });
   at(t,duration,q=>{
    el.style.opacity=String(cut((1-q)*3.6));
    el.style.translate='0 '+Math.round((instant?0:-Math.min(h*.115,62)*ease(q)))+'px';
    el.style.scale=String(instant?1:1+.18*Math.sin(cut(q*3)*Math.PI));if(q===1)el.remove()
   })
  }
  function mark(t,amount){
   let el;
   cue(t,()=>{
    el=document.createElement('div');el.className='critMark';
    el.innerHTML='<span>크리티컬 히트!</span><strong>−'+amount+'</strong>';
    readout.append(el);
   });
   at(t,490,q=>{
    el.style.opacity=cut((1-q)*3.6);
    if(!instant){
     el.style.translate='0 '+Math.round(-h*.045*ease(q))+'px';
     el.style.scale=1+.09*Math.sin(Math.PI*cut(q*4))
    }
    if(q===1)el.remove()
   })
  }
  function echo(t,a,key,scale,shadow){
   if(instant)return;
   let trail;
   cue(t,()=>{
    const im=bank.get(key)?.im;
    if(!im?.naturalWidth)return;
    trail=im.cloneNode();trail.alt='';trail.className='bladeEcho'+(shadow?' shadow':'');
    trail.style.cssText='height:'+Math.round(a.h*scale)+'px;left:'+Math.round(a.x+a.dx)+'px;top:'+Math.round(a.y+a.dy)+'px';
    arena.querySelector('.units').prepend(trail);
   });
   at(t,shadow?172:108,q=>{
    if(!trail)return;
    trail.style.opacity=(shadow?.56:.33)*(1-q);
    if(q===1)trail.remove()
   })
  }
  function burst(t,x,y,d,pal,power=1,dir=1){
   at(t,330,q=>{
    if(instant){if(q<.6)ink.star(x,y,d*.17,pal);return}
    ink.spray(x,y,d*power,q,pal,dir===1?0:Math.PI,4.9);
    if(q<.72)ink.ring(x,y,d*.6*ease(q/.72),pal,q/.72);
    if(q<.5)ink.star(x,y,d*(.52-q)*power,pal)
   });
   if(!instant)at(t,182,q=>{
    const s=Math.min(7,w*.008)*power*(1-q)**1.6;
    arena.style.translate=Math.round(Math.cos(q*29)*s*dir)+'px '+Math.round(Math.sin(q*38)*s*.54)+'px'
   })
  }
  function run(){
   arena.classList.add('acting');
   const start=performance.now();track.sort((x,y)=>x.start-y.start);
   return new Promise((resolve,reject)=>{
    function frame(now){
     try{
      const elapsed=timer.sample(Math.max(0,now-start));
      if(elapsed===null){requestAnimationFrame(frame);return}
      ink.g.clearRect(0,0,canvas.width,canvas.height);
      for(const e of track){
       if(e.ended||elapsed<e.start)continue;
       const q=e.length?cut((elapsed-e.start)/e.length):1;
       e.render(q);e.ended=q===1
      }
      if(elapsed<end&&arena.isConnected)requestAnimationFrame(frame);
      else resolve()
     }catch(e){reject(e)}
    }
    requestAnimationFrame(frame)
   }).finally(()=>{
    arena.querySelectorAll('.bladeEcho').forEach(el=>el.remove());
    arena.classList.remove('acting','critical');arena.style.translate='';veil.style.opacity='0';
    for(let a of Object.values(actors)){sprite(a);a.el.classList.remove('hitLit');a.el.style.rotate=a.el.style.scale='';move(a,0)}
    readout.replaceChildren();ink.g.clearRect(0,0,canvas.width,canvas.height)
   })
  }
  return {w,h,...actors,instant,ink,veil,at,cue,sprite,move,title,number,burst,timer,mark,echo,run}
 }

 function bar(selector,value,max){
  const el=$(selector);if(!el)return;
  el.querySelector('.val b').firstChild.textContent=value+' ';
  el.querySelector('.bar i').style.width=Math.max(0,value/max*100)+'%'
 }
 async function performTurn(b,action,ev,info,before){
  warmSound();
  await Promise.race([Promise.all(list(b.id).map(key=>loadPose(key).loaded)),new Promise(resolve=>setTimeout(resolve,350))]);
  const {w,h,hero:H,foe:F,yun:Y,fox:M,kasumi:K,instant,ink:I,veil,at,cue,sprite,move,title,number,burst,timer,mark,echo,run}=encounter(b);
  const easternFoe=b.id>=10,kind=easternFoe?[4,1,3,2,4,4,1,4,3,2,4,1,4][b.id-10]:places[b.id].sprite-3,d=H.h,x=F.x-F.h*.17,y=F.y-F.h*.49,gap=F.x-H.x;
  const hX=H.x+d*.14,hY=H.y-d*.53;
  const artMove=action===4,magic=action===1||artMove,counter=ev.critical,heavy=info.move==='h';
  const [foeName,hue]=monsters[b.id],palette=artMove?[red,mint,purple][p.job]:magic&&p.school===1?ice:gold;
  const bowAt=ev.bow||ev.ninja?(counter?444:magic?298:392):0,hitAt=counter?594:magic?418:276;
  let last=0;
  const blocked=action===0&&info.move==='g';
  const tone=counter?gold:blocked?ice:magic?palette:p.weapon>=5?purple:p.weapon>=2?ice:gold;
  const impact=timer.contact;
  function hurt(t,a,from,scale=1){
   let enemy=a===F;
   cue(t,()=>{a.el.classList.add('hitLit');sprite(a,enemy?(easternFoe?'':'r'+kind):'h7',enemy?[1,1.14,1.13,.94,.95,1.12][kind]:.97)});
   cue(t+65,()=>a.el.classList.remove('hitLit'));
   if(!instant)at(t,274,q=>{
    const tilt=(1-q)**3*Math.cos(q*6.28)*scale;
    a.el.style.rotate=(from*tilt*8)+'deg';
    a.el.style.scale=(1-.11*tilt)+' '+(1+.06*tilt)
   });
   if(!instant)at(t+20,244,q=>{
    const force=q<.32?ease(q/.32):1-ease((q-.32)/.68);
    move(a,from*force*Math.min(a.h*.16,w*.048)*scale,-Math.sin(q*Math.PI)*a.h*.067)
   });
   cue(t+282,()=>{sprite(a);a.el.style.rotate=a.el.style.scale='';move(a,0)})
  }
  if(ev.restore||ev.fox||action===3){
   if(M&&ev.fox){
    cue(0,()=>sprite(M,'s2',.94));cue(122,()=>sprite(M,'s3',.96));
    at(110,348,q=>move(M,d*.18*Math.sin(q*Math.PI),-d*.37*Math.sin(q*Math.PI)));
    at(127,190,q=>I.arrow(M.x,M.y-M.h,H.x,hY,d*.63,q,mint));cue(463,()=>sprite(M))
   }
   let t=M&&ev.fox?265:magic?hitAt:125;
   if(action===3)title(0,445,'약초','aqua');
   cue(t,()=>{effect('heal');if(ev.restore)bar('#health',before.hp+ev.restore,maxHP(p))});
   if(ev.restore)number(t,H.x-d*.3,hY,'+'+ev.restore,'#96ffbf',true);
   at(t,355,q=>I.heal(H.x+H.dx,hY+H.dy,d,q,action===3||ev.fox?mint:ice));
   last=t+300
  }
  if(Y&&ev.bow){
   cue(0,()=>sprite(Y,'s0',1));cue(94,()=>sprite(Y));
   cue(188,()=>{sprite(Y,'s1');play('swish',1.82,.65)});
   at(185,180,q=>move(Y,-Math.sin(q*Math.PI)*Y.h*.075));
   impact(bowAt,'bow');
   at(188,bowAt-188,q=>Impact.missile(I,Y.x+Y.h*.42,Y.y-Y.h*.56,x,y-F.h*.18,d,q,mint));
   if(!instant)at(bowAt,147,q=>Impact.slash(I,x,y-F.h*.18,d*.45,q,.06,mint));
   cue(bowAt,()=>{
    play('cut',1.62,.66);bar('#foestats',Math.max(0,before.foe-ev.bow-(ev.hit&&hitAt<bowAt?ev.hit:0)),places[b.id].hp)
   });
   if(!ev.hit)hurt(bowAt,F,1,.72);
   number(bowAt,F.x+F.h*.25,F.y-F.h*.62,'−'+ev.bow,'#80ffd4',true);
   burst(bowAt,x,y-F.h*.18,d*.6,mint,.62);
   cue(bowAt+48,()=>sprite(Y));last=Math.max(last,bowAt+260)
  }
  if(K&&ev.ninja){
   cue(0,()=>sprite(K,'k0',.77));
   cue(129,()=>{sprite(K,'k1',.9);play('swish',1.5,.72)});
   at(62,398,q=>move(K,d*.76*Math.sin(q*Math.PI),-d*.6*Math.sin(q*Math.PI)));
   impact(bowAt,'kunai');
   at(152,bowAt-152,q=>{
    for(let j=-1;j<=1;j++){
     Impact.missile(I,K.x+d*.65,K.y-d*.87+j*d*.27,x,y+j*d*.13,d,q,purple,j)
    }
   });
   if(!instant)at(bowAt,134,q=>{
    for(let j=-1;j<=1;j++)Impact.slash(I,x,y+j*d*.13,d*.31,q,j*.35,purple)
   });
   cue(460,()=>sprite(K));
   cue(bowAt,()=>{
    play('cut',1.45,.74);
    bar('#foestats',Math.max(0,before.foe-ev.ninja-(ev.hit&&hitAt<bowAt?ev.hit:0)),places[b.id].hp)
   });
   if(!ev.hit)hurt(bowAt,F,1,.75);
   number(bowAt,F.x+F.h*.27,F.y-F.h*.58,'−'+ev.ninja,'#eec2ff',true);
   burst(bowAt,x,y,d*.68,purple,.77);last=Math.max(last,bowAt+265)
  }
  function strike(){
   const reach=Math.max(gap*.32,x-H.x-d*.48),base=counter?370:0;
   if(magic){
    title(0,565,artMove?technique(p).name:skillInfo(p).name,(artMove?p.job:p.school)===1?'aqua':'');
    at(0,690,q=>{veil.style.opacity=(instant?.14:.74)*Math.min(1,q*4,(1-q)*4)});
    cue(0,()=>{effect('special');sprite(H,'h0',1.06)});
    if(!instant)at(0,246,q=>{
     I.ring(H.x,H.y-d*.35,d*(.7-q*.53),palette,.2,.88);
     for(let j=0;j<7;j++){let a=j*.897+q*2,r=d*(.85-.64*q);I.star(H.x+Math.sin(a)*r,hY+Math.cos(a)*r,d*.071,palette)}
    });
    cue(167,()=>sprite(H,'h1',.78));cue(266,()=>sprite(H,'h2',1.13));
    if(!instant)at(176,222,q=>{
     const cx=H.x+reach*q;
     for(let j=0;j<8;j++){const sy=hY-d*.34+Math.sin(j*23)*d*.3;I.line(cx-q*d*.8,sy,cx,sy,palette[j%3],j%2+1)}
    });
    if(instant){
     at(hitAt,174,()=>I.star(x,y,d*.15,tone))
    }else if(artMove){
     at(225,395,q=>{
      for(let j=0;j<5;j++){
       const a=j*1.256+q*2.8,r=d*(.2+Math.abs(q-.5)*1.7);
       I.star(x+r*Math.cos(a),y+r*Math.sin(a),.14*d,palette);
       if(p.job===0)I.line(x+Math.cos(a)*r,y+Math.sin(a)*r,x,y,palette[j%3],2)
      }
      if(p.job===1)I.ring(x,y,d*ease(q),mint,q);
      if(p.job===2)I.arc(x-d*.16,y,d*.88,q,purple,true,2.42)
     })
    }else if(p.school===0){
     at(hitAt-193,201,q=>{let ax=mix(x+d*.83,x,q),ay=mix(y-d*1.82,y,q);I.line(ax,ay,ax+d*.33,ay-d*.72,gold[2],4);I.star(ax,ay,d*.2,gold)});
    }else{
     at(hitAt-92,302,q=>{I.ring(x,y,d*(.33+q*.5),ice,q);I.arc(x-d*.12,y,d*.77,q,ice,true,.8)})
    }
   }else{
    if(action===0&&info.move==='f')title(base,hitAt-base+90,'급습 차단','aqua');
    if(counter)title(base,hitAt-base,'반격','aqua');
    cue(base,()=>sprite(H,'h0',1.06));
    cue(base+87,()=>sprite(H,'h1',.84))
   }
   const launch=magic?168:base+90;
   cue(launch,()=>play('swish',magic?.93:1.36,.79));
   at(launch,hitAt-launch,q=>{
    const curve=q*q*(3-2*q);
    move(H,reach*curve,-Math.sin(q*Math.PI)*d*(magic?.61:.13));
    if(q<.78&&!instant)I.spray(H.x,H.y,d*.42,q,gold,3.6,1.1)
   });
   impact(hitAt,counter?'critical':blocked?'block':magic?'skill':'cut');
   const shadow=artMove&&p.job===2;
   echo(launch+33,H,'h1',.84,shadow);
   echo(hitAt-89,H,magic?'h2':'h1',magic?1.13:.84,shadow);
   echo(hitAt-48,H,'h3',.96,shadow);
   cue(hitAt-83,()=>sprite(H,'h3',.96));
   cue(hitAt-29,()=>sprite(H,'h4',.88));
   if(blocked)at(hitAt-85,235,q=>I.shield(x-d*.13,y,d,q));
   // Track the sword point from wind-up into the contact arc.
   if(!instant)at(hitAt-118,105,q=>{
    const r=d*(.48+.13*q),a=-1.39+1.93*q;
    const sx=H.x+H.dx+d*.15,sy=hY+H.dy;
    for(let j=0;j<4;j++){
     const angle=a-j*.19;
     const tx=sx+r*Math.cos(angle),ty=sy+r*Math.sin(angle);
     I.line(sx+r*.62*Math.cos(angle),sy+r*.62*Math.sin(angle),tx,ty,tone[j],j?1:2);
     if(!j)I.star(tx,ty,d*.083,tone)
    }
   });
   if(!instant)at(hitAt-71,259,q=>I.arc(x-d*.21,y,d*(magic?1.18:.85),q,tone,false,-.36));
   if(counter){
    mark(hitAt,ev.hit);
    if(!instant){
     cue(hitAt-54,()=>F.el.closest('.arena').classList.add('critical'));
     cue(hitAt+224,()=>F.el.closest('.arena').classList.remove('critical'));
     at(hitAt-54,376,q=>{veil.style.opacity=.89*Math.min(1,q*7,(1-q)*1.7)});
     at(hitAt,254,q=>{
      Impact.slash(I,x,y,d*1.28,q,-.65,gold);
      Impact.slash(I,x,y,d*.96,q,.88,ice);
      Impact.flash(I,x,y,d,q,gold)
     })
    }
   }else if(!instant){
    if(artMove&&p.job===1)at(hitAt-150,440,q=>Impact.seal(I,x,y,d,q,mint));
    else if(shadow)for(let j=0;j<3;j++)at(hitAt+j*56,167,q=>Impact.slash(I,x,y,d,q,-.84+j*.76,purple));
    else if(artMove)at(hitAt,280,q=>{Impact.slash(I,x,y,d*1.5,q,-.11,red);I.spray(x,y,d*1.19,q,red,-1.33,1.2)});
    else if(!blocked)at(hitAt,172,q=>Impact.slash(I,x,y,d*(magic?1.08:.71),q,magic&&p.school===0?-1.12:.76,tone));
   }
   if(!instant&&(magic||counter))at(hitAt+15,249,q=>I.arc(x-d*.1,y,d*.92,q,magic?palette:ice,true,.68));
   cue(hitAt,()=>{
    if(counter){play('cut',.82,.8);play('thump',.89,.74);play('ring',1.57,.72)}
    else if(blocked)play('ring',.85,.78);
    else {play('cut',shadow?1.42:magic?.86:1);if(magic)play('thump',1.24,.75)}
    bar('#foestats',Math.max(0,before.foe-ev.hit-(bowAt&&bowAt<hitAt?ev.bow+ev.ninja:0)),places[b.id].hp)
   });
   hurt(hitAt,F,1,counter?1.65:blocked?.32:magic?1.36:1);
   burst(hitAt,x,y,d,tone,counter?1.53:blocked?.38:magic?1.28:.83);
   if(!counter)number(hitAt,x-F.h*.18,F.y-F.h*.76,'−'+ev.hit,blocked?'#afeaff':magic?palette[1]:'#fff6cc');
   cue(hitAt+65,()=>sprite(H,'h5',.87));
   cue(hitAt+140,()=>sprite(H,'h8',.86));
   at(hitAt+139,158,q=>move(H,reach*(1-ease(q)),-d*.16*Math.sin(Math.PI*q)));
   cue(hitAt+305,()=>{sprite(H);move(H,0)});
   last=Math.max(last,hitAt+311)
  }
  function assault(start){
   let guard=ev.guard,wind=heavy?259:187,t=start+wind;
   const dist=gap-Math.min(gap*.65,F.h*[.55,.6,.61,.54,.6,.63][kind]+d*.27);
   const contact=H.x+d*(guard?.34:.12),shade=guard?ice:hue;
   if(heavy||info.move==='s'||info.move==='f')title(start,wind+142,info.move==='f'?'급습':info.move==='s'?'별빛 흡수':foeName,'foeTitle');
   cue(start,()=>{sprite(F,easternFoe?'':'w'+kind,[.91,.97,1.17,1.08,1.04,1][kind]);if(guard)sprite(H,'h6',.95)});
   at(start,wind*.42,q=>move(F,d*.11*Math.sin(q*Math.PI)));
   cue(t-119,()=>{sprite(F,easternFoe?'e'+b.id:'a'+kind,[.97,.89,.94,.9,.87,.9][kind]);play('swish',heavy?.9:1.38,.59)});
   at(t-117,117,q=>move(F,-dist*ease(q),-Math.sin(q*Math.PI)*F.h*[.02,.27,.035,.16,.13,.24][kind]));
   if(guard)at(start,wind+80,q=>I.shield(H.x+d*.38,hY,d,q));
   if(!instant)at(t-48,220,q=>{
    if(kind===1||kind===5){
     for(let j=-1;j<=1;j++)I.arc(contact-d*.04+j*d*.125,hY,d*.59,q,shade,true,-.66)
    }else if(kind===3){
     I.ring(contact,H.y,d*.9*ease(q),shade,q,.24);I.spray(contact,H.y,d*.77,q,shade,4.7,2.4)
    }else if(kind===2){
     I.arc(contact-d*.24,hY,d*.57,q,shade,true,-.71);I.arc(contact-d*.24,hY,d*.57,q,shade,false,.71)
    }else if(kind===4)I.arc(contact-d*.21,hY,d*.87,q,shade,true,1.07);
    else{
     for(let j=0;j<8;j++)I.star(contact+q*d*.84-j*d*.1,hY+Math.sin(j*.8+q*3)*d*.26,d*.078,shade)
    }
   });
   if(info.move==='s')at(t+20,258,q=>I.arrow(contact,hY,F.x,y,d,q,purple));
   if(!ev.dodge)impact(t,guard?'guard':heavy?'heavy':'enemy');
   cue(t,()=>{
    if(!ev.dodge)play(guard?'ring':heavy?'thump':'cut',guard?1.23:heavy?.87:.92);
    if(ev.damage)bar('#health',b.hp,maxHP(p));
   });
   if(ev.damage)number(t,hX-d*.16,H.y-d*.91,'−'+ev.damage,guard?'#9af4ff':'#ff9e83',guard,counter?310:460);
   if(!guard&&!ev.dodge)hurt(t,H,-1);
   if(ev.dodge){number(t,H.x,hY,'회피','#eccaff');at(t-108,289,q=>{move(H,-Math.sin(q*Math.PI)*d*.62,-Math.sin(q*Math.PI)*d*.48);if(!instant)I.spray(H.x,hY,d*.68,q,purple)})}
   if(!ev.dodge)burst(t,contact,hY,d,shade,guard?.73:heavy?1.29:.84,-1);
   at(t+72,145,q=>move(F,-dist*(1-ease(q)),-F.h*.14*Math.sin(q*Math.PI)));
   cue(t+221,()=>{sprite(F);move(F,0)});
   if(guard&&!counter)cue(t+223,()=>sprite(H));
   last=Math.max(last,t+280)
  }
  if(counter){
   // A fatal counter still has an incoming wind-up, but the game awards no damage.
   assault(0);strike()
  }else{
   if(ev.hit)strike();
   if(ev.damage||ev.dodge)assault(Math.max(95,last-12));
   else if(ev.guard){cue(0,()=>sprite(H,'h6',.95));at(0,356,q=>I.shield(hX,hY,d,q))}
  }
  if(!b.foe){
   const t=Math.max(bowAt,ev.hit?hitAt:0)+142;
   cue(t,()=>{F.el.classList.add('defeated');play('ring',1.55,.47)});
   at(t,342,q=>{
    F.el.style.opacity=1-q;
    if(!instant)I.spray(F.x,y,d*1.2,q,hue);
    for(let k=0;k<8;k++)I.star(F.x+Math.sin(k*2.1)*F.h*.37,y+Math.cos(k*1.1)*F.h*.25-q*d*.74,d*.12*(1-q),gold)
   })
  }
  await run()
 }
 return {prepare,performTurn,warmSound}
})();
