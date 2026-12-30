function fight(i){
 change('fight',i);battle=begin(p,i);
 let s=places[i];root.innerHTML='<div class="field" style="background-image:url('+eastArt(s.stage)+')"><div class="topgradient"></div>'+particles(25)+
 '<div class="fightTop"><span>'+ic('compass')+s.name+'</span><span id="turn"></span></div>'+
 '<div class="opponent pane" id="foestats"></div>'+
 '<div class="arena"><div class="veil"></div><div class="units">'+(done(p,0)?'<div id="yun" class="unit">'+char(1,'연')+'</div>':'')+
 (done(p,3)?'<div id="fox" class="unit">'+char(2,'미르')+'</div>':'')+
 (done(p,10)?'<div id="kasumi" class="unit">'+char(14,'카스미')+'</div>':'')+
 '<div id="hero" class="unit">'+char(0,playerName())+'</div>'+
 '<div id="foe" class="unit enemy'+i+'">'+char(s.sprite,s.enemy)+'</div></div><canvas aria-hidden="true"></canvas><div class="readout" aria-hidden="true"></div></div></div>'+
 '<section class="controls"><div id="health"></div><div id="orders"></div></section>';
 renderFight();Combat.prepare(i)
}
function renderFight(){
 const b=battle,s=places[b.id],t=tell(b),skill=skillInfo(p);
 $('#turn').textContent=b.turn+' 턴';
 $('#foestats').innerHTML=statusBar(s.enemy,b.foe,s.hp,'enemy')+'<div class="intent '+(t.move==='h'||t.move==='f'?'warning':'')+'">'+ic(t.move==='h'?'fire':t.move==='g'?'shield':'sword')+t.text+' · '+t.d+' 피해</div>';
 $('#health').innerHTML='<div class="identity"><b>'+playerName()+'</b><span>Lv. '+p.level+'</span></div>'+
 statusBar('체력',b.hp,maxHP(p),'life')+'<div class="mp"><span>기력</span><div>'+[1,2,3,4,5].map(n=>'<i class="'+(n<=b.mp?'filled':'')+'"></i>').join('')+'</div><small>'+b.mp+' / 5</small></div>';
 const extra=technique(p);
 let hints=['피해 '+power(p)+' · 기력 +1','피해 '+skill.damage+' · 기력 −3',t.move==='h'?'반격 '+counterDamage(p)+' · 기력 +2':'피해 감소 · 기력 +2','회복 '+Math.ceil(maxHP(p)*.55)+' · '+b.pots+'개'];
 const labels=['베기',skill.name,'방어','약초'];
 if(extra){
  labels.push(extra.name);hints.push('피해 '+extra.damage+' · 기력 −4')
 }
 $('#orders').innerHTML='<div class="log" aria-live="polite">'+(b.log||'전투 시작 · 적의 다음 행동을 살피세요.')+'</div><div class="advice '+(t.move==='h'||t.move==='f'?'warning':'')+'">'+t.tip+'</div>'+
 '<div class="acts">'+labels.map((a,i)=>btn(a+'<small>'+hints[i]+'</small>','act:'+i,'act '+((i===2&&t.move==='h'||i===0&&t.move==='f')?'recommended':''),['sword','star','shield','leaf',pathFor(p)?.icon][i],(i===4&&b.mp<4)||(i===1&&b.mp<3)||(i===3&&(!b.pots||b.hp>=maxHP(p))))).join('')+'</div>'
}
async function act(a){
 if(lock||mode!=='fight'||battle.finished)return;
 const info=tell(battle),before={hp:battle.hp,foe:battle.foe};
 const ev=exchange(p,battle,a);if(!ev)return;
 lock=true;
 try{
  $('.acts').dataset.locked='1';
  $$('.act').forEach((el,i)=>{el.disabled=true;el.classList.toggle('executing',i===a)});
  try{await Combat.performTurn(battle,a,ev,info,before)}
  catch(e){console.warn('전투 연출을 건너뜁니다.',e)}
  if(battle.finished){
   if(!battle.foe){rewards=reward(p,battle);save();victory()}
   else loss()
  }else renderFight()
 }finally{lock=false}
}
function result(title,html,kind=''){
 let s=places[battle.id];change(kind==='loss'?'lost':'won',battle.id);
 root.innerHTML='<div class="scene" style="background-image:url('+eastArt(s.stage)+')"></div><div class="overlay"></div>'+particles(40)+
 '<div class="pane result '+kind+'"><span class="tag">'+s.name+'</span><h1>'+title+'</h1>'+ornament()+html+'</div>'
}
function victory(){
 let r=rewards,s=places[battle.id];effect('win');
 result('승리','<div class="spoils"><span>경험치 +'+r.xp+'</span><span>'+ic('gold')+r.gold+' 냥</span></div>'+
 (r.first?'<div class="earned">'+ic('star')+s.prize+'</div>':'')+
 (r.up?'<h3>레벨 상승　Lv. '+(p.level-1)+' → '+p.level+'</h3><p>'+(eastern(p)?'공격력 +4　 체력 +18':'공격력 +2　 체력 +10')+'</p><p class="muted">추가로 키울 능력을 선택하세요.</p>'+growButtons():btn('탐험 계속하기','after','wide primary','compass')))
}
function growButtons(){return '<div class="choices">'+btn('공격력 +2','grow:0','','sword')+btn('체력 +14','grow:1','','shield')+'</div>'}
function promptGrow(){popup('남은 성장 기회','<p>추가로 키울 능력을 선택하세요.</p>'+growButtons())}
function afterFight(){
 let id=battle.id;
 if(!rewards.first){enterArea(id,true);return}
 let tail=()=>id===8?finale():id===14?eastFinal():id===22?northFinal():enterArea(id,true);
 talk(id,aftermath[id],tail,id===8?'선택의 순간':id===14?'새벽의 종 울리기':id===22?'승강장으로':'탐험 계속하기')
}
function loss(){
 result('잠시 숨을 고르며','<p>강타를 예고하면 방어하세요. 기력을 모으고 반격할 수 있습니다.</p><p class="muted">사용한 약초와 체력이 모두 복구됩니다.</p>'+
 btn('다시 도전','retry','primary wide','cross')+btn('탐험으로 복귀','flee','wide','compass'),'loss')
}
function finale(){
 change('choose');root.innerHTML='<div class="scene" style="background-image:url('+art('stage3')+')"></div><div class="overlay"></div>'+particles(55)+
 '<div class="pane result"><span class="tag">하늘못</span><h1>마지막 별길</h1>'+ornament()+
 '<p>호수 너머로 막차가 들어온다.<br>나는 어디로 가야 할까?</p><div class="vstack">'+
 ends.map((v,i)=>btn(i===2&&!done(p,3)?'숨비섬의 인연이 필요하다':v.choice,'ending:'+i,'', ['house','moon','paw'][i],i===2&&!done(p,3))).join('')+
 '</div>'+btn('탐험으로 복귀','flee','plain wide')+'</div>'
}
function ending(i){
 if(i===2&&!done(p,3))return;
 let v=ends[i];talk(8,v.lines,()=>{
 p.ending=i;if(!p.entries.includes(i))p.entries.push(i);save();change('end');
 root.innerHTML='<div class="scene" style="background-image:url('+art(v.bg)+')"></div><div class="overlay"></div>'+particles(38)+
 '<div class="pane result"><span class="tag">여정의 끝</span><h1>'+v.name+'</h1>'+ornament()+
 '<div class="roster">'+char(0)+char(1)+(done(p,3)?char(2):'')+'</div>'+
 '<h3>'+playerName()+' · Lv. '+p.level+'</h3><p class="muted">승리 '+p.won+'회　토벌 '+p.cleared.length+'/10　결말 '+p.entries.length+'/3</p>'+
 btn('2부 · 붉은 달의 열도','east','wide eastBtn','anchor')+btn('계속 탐험하기','explore','primary wide','map')+btn('제목 화면으로','leave','plain wide')+'</div>'
 },'여정 마치기',v.bg,false)
}
function perform(action){
 let [cmd,z]=action.split(':'),i=Number(z);
 if(cmd==='playerMode'){Score.changePlayer();return}
 if(cmd==='sound'){Score.toggle();return}
 if(cmd==='album'&&!lock){Score.room();return}
 if(cmd==='song'){Score.listen(z);return}
 if(cmd==='listen'){Score.listen();return}
 if(cmd==='full'){
  let task=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
  task?.catch(()=>toast('이 환경에서는 전체 화면을 사용할 수 없습니다.'));return
 }
 if(lock)return;
 if(cmd!=='act')effect();
 if(fieldCmd(cmd,z))return;
 switch(cmd){
 case 'close':closePopup();break;
 case 'guide':guide();break;
 case 'menu':menu();break;
 case 'display':popup('화면 설정',btn('움직임 줄이기 '+(document.body.classList.contains('reduce')?'끄기':'켜기'),'motion','wide','star')+btn('닫기','close','wide primary'));break;
 case 'motion':write('byeolgil-reduce',document.body.classList.toggle('reduce'));closePopup();break;
 case 'east':eastStart();break;
 case 'sail':sail(z);break;
 case 'new':setup();break;
 case 'reset':setup(true);break;
 case 'school':firstChoice=i;$$('.school').forEach((el,k)=>{el.classList.toggle('selected',k===i);el.setAttribute('aria-pressed',String(k===i))});break;
 case 'begin':p=newPlayer($('#pname').value.trim()||'하진',firstChoice);save();closePopup();journey();break;
 case 'continue':journey();break;
 case 'leave':closePopup();home();break;
 case 'next':next();break;
 case 'skip':dialogue.then();break;
 case 'party':party();break;
 case 'shop':shop();break;
 case 'journal':journal();break;
 case 'buy':if(purchase(p,i)){save();shop();toast(goods[i]+' 완료');if(mode==='roam')refreshTask();else if($('.team'))$('.team').innerHTML=teamPreview()+buttonGrid()}break;
 case 'mark':mark(i);break;
 case 'show':closePopup();world(i);break;
 case 'depart':depart(i);break;
 case 'act':act(i);break;
 case 'grow':grow(p,i);save();if(mode==='won')afterFight();else{closePopup();if(mode==='roam')refreshTask();else world(selected)}break;
 case 'after':afterFight();break;
 case 'retry':fight(battle.id);break;
 case 'flee':closePopup();enterArea(travel(p).area,true);break;
 case 'ending':ending(i);break;
 case 'explore':enterArea(travel(p).area,true);break
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');if(el&&!el.disabled)perform(el.dataset.a);
 else if(e.target===modal)closePopup();
 else if(!modal.open&&mode==='story'&&!e.target.closest('#tools'))perform('next')
});
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.metaKey||e.altKey||e.ctrlKey||e.repeat)return;
 if(e.key==='Escape'){
  if(modal.open)return;
  if(mode!=='home'&&!lock){e.preventDefault();menu()}return
 }
 if(e.target.tagName==='INPUT'){if(e.target.id==='pname'&&e.key==='Enter'){e.preventDefault();perform('begin')}return}
 if(lock)return;
 if(!modal.open&&mode==='fight'&&/^[1-5]$/.test(e.key)){e.preventDefault();perform('act:'+(+e.key-1));return}
 let what=modal.open?modal:root;
 const options=[...what.querySelectorAll('button:not(:disabled)')].filter(b=>b.offsetHeight);
 if(!options.length)return;
 let idx=options.indexOf(document.activeElement);
 if(e.key.startsWith('Arrow')){
  e.preventDefault();const down=['ArrowRight','ArrowDown'].includes(e.key);
  options[idx<0?0:(idx+(down?1:-1)+options.length)%options.length].focus()
 }else if((e.key==='Enter'||e.key===' ')&&idx===-1&&document.activeElement.tagName!=='BUTTON'){
  e.preventDefault();(what.querySelector('.message, .primary:not(:disabled)')||options[0]).click()
 }
});
document.body.classList.toggle('reduce',load('byeolgil-reduce')===true);
home();
