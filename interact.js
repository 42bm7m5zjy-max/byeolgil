'use strict';
function goalLine(i){
 if(i>=10)return eastGoal(i);
 const f=travel(p).flags;
 if(i===9)return !done(p,9)?(seals(f)<2?'양쪽 봉인석 깨우기  '+seals(f)+'/2':'북쪽 수호자와 대결'):(f.jade?'남쪽 출구로 돌아가기':'제단의 상자 열기');
 if(i===0&&f.toy&&!f.toyDone)return '소담에게 바람개비 돌려주기';
 if(i===0&&f.jade&&!f.blessing)return '촌장에게 노리개 보여 주기';
 if(!done(p,i))return ['북문 앞 도깨비 물리치기','동쪽 강변의 늑대 물리치기','등대 아래 집게 물리치기','북동쪽 돌지기 물리치기','고갯길의 숲지기 물리치기','광장의 장승 쓰러뜨리기','그림자 검객과 대결','동쪽 설랑 물리치기','백호의 시험 통과하기'][i];
 return ['북문으로 달솔숲 가기','남쪽 안개포구 · 동쪽 청옥굴','동쪽 노을재 · 남쪽 숨비섬','부두에서 안개포구로','북쪽 바람마루로','북쪽 문으로 저문성 가기','동문으로 서리길 가기','북동쪽 하늘못으로','북쪽 별문에서 결말 선택'][i]
}
function fieldMenu(){
 return btn('일행과 장비','party','','bag')+btn('탐험 수첩','quests','','book')+(eastern(p)?btn('전직하기','dojo','','sword'):'')+(p.northern?btn('여행 장터','shop','','gold'):p.sunrise?northButton():'')+btn(p.northern?'북방 노선도':eastern(p)?'열도 전도':'해온 전도','atlas','','map')+
 (done(p,roam.id)?btn('다시 전투 · '+places[roam.id].enemy,'rematch','','cross'):'')+
 (p.points?btn('능력 키우기','levelup','','star'):'')
}
function localMap(){
 const r=roam,t=travel(p),m=lands[r.id];
 let pins=r.items.map(o=>{
  const marked=t.opened.includes(o.key)||t.flags[o.side];
  return `<span class="dot ${o.kind} ${marked?'faded':''}" style="left:${o.x/9.6}%;top:${o.y/6.4}%" title="${o.name}">${ic(locked(p,o)?'lock':marked?'check':newIcons[o.kind])}</span>`;
 }).join('');
 const gates=r.items.filter(o=>o.kind==='gate'||o.kind==='final'||o.kind==='sunrise').map(o=>{
  let dx=o.x-r.x,dy=o.y-r.y;
  const way=Math.hypot(dx,dy)<56?'바로 옆':['동','남동','남','남서','서','북서','북','북동'][(Math.round(Math.atan2(dy,dx)*4/Math.PI)+8)%8]+'쪽';
  return '<div><b>'+ic(locked(p,o)?'lock':'go')+o.name+'</b><span>'+way+(locked(p,o)?' · 잠김':'')+'</span></div>'
 }).join('');
 popup(places[r.id].name+' 주변',`<p class="center">${goalLine(r.id)}</p><div class="mapInset" style="background-image:url(${fieldArt(m.bg)})">${pins}<span class="dot me" style="left:${r.x/9.6}%;top:${r.y/6.4}%">${ic('star')}</span></div>
 <div class="legend"><span>${ic('star')} 나</span><span>${ic('chat')} 주민</span><span>${ic('box')} 상자</span><span>${ic('cross')} 적</span><span>${ic('go')} 출구</span></div>
 <div class="infoList">${gates}</div><p class="muted small">방향판이나 방향키로 가까이 다가간 뒤 금빛 버튼이나 스페이스를 누르세요.</p>${btn('탐험 계속하기','close','wide primary')}`);
}
function fieldBook(){
 if(eastern(p))return eastBook();
 const t=travel(p),f=t.flags;
 const toy=f.toyDone?'완료 · 18냥과 약초 1개':f.toy?'별내나루의 꼬마 소담에게 돌려주자.':f.asked?'별내나루 서쪽, 벚나무 아래의 상자를 찾자.':'별내나루 서쪽에서 꼬마 소담과 이야기하자.';
 const jade=f.blessing?'완료 · 백운의 검결로 공격력 +2':f.jade?'별내나루 촌장 백운에게 노리개를 보여 주자.':done(p,9)?'청옥굴 북쪽 제단 상자에서 노리개를 꺼내자.':t.visited.includes(9)?(seals(f)===2?'북쪽 제단에서 수호자를 물리치자.':'동쪽과 서쪽 봉인석을 깨우자.  '+seals(f)+' / 2'):'달솔숲 동쪽 청옥굴에서 촌장의 노리개를 찾자.';
 const n=lands.slice(0,10).reduce((s,l)=>s+l.objects.filter(o=>o.kind==='box').length,0);
 popup('탐험 수첩',`<div class="collect"><span>${ic('compass')} 방문 ${t.visited.length} / 10</span><span>${ic('box')} 상자 ${t.opened.length} / ${n}</span></div>
 <h3>소담의 바람개비</h3><p>${toy}</p><h3>청옥굴의 약속</h3><p>${jade}</p>
 <div class="infoList">${t.visited.map(a=>{let boxes=lands[a].objects.filter(o=>o.kind==='box');return '<div><b>'+ic(done(p,a)?'check':'compass')+places[a].name+'</b><span>상자 '+boxes.filter(o=>t.opened.includes(o.key)).length+' / '+boxes.length+'</span></div>'}).join('')}</div>
 ${btn('여정 기록 보기','journal','wide','book')}${btn('탐험 계속하기','close','wide primary')}`)
}
function speak(o){
 if(eastern(p))return eastSpeak(o);
 const f=travel(p).flags;
 let line=o.line,bonus='',shopper=o.role==='shop';
 if(o.role==='yun'&&done(p,0))line='강 건너로 은방울 소리가 들리네요. 북문을 따라 달솔숲으로 갈까요?';
 if(o.role==='lost'&&done(p,4))line='다들 무사히 나왔어요! 고마워요. 이젠 눈 감고도 길을 찾을 수 있을 것 같아요.';
 if(o.role==='child'){
  if(f.toyDone)line='봐요! 바람개비가 돌아요. 하나, 둘, 셋… 이젠 바람이 안 불어도 돌아가요!';
  else if(f.toy){
   f.toyDone=true;p.gold+=18;p.potions++;line='엄마가 만들어 준 바람개비예요! 이거 받아요. 제가 심부름하고 모은 거예요.';bonus='의뢰 완료　18냥 · 약초 1개';effect('win')
  }else{f.asked=true;line='내 종이 바람개비 못 봤어요? 서쪽 벚나무 아래 상자에 넣어 뒀는데, 도깨비가 무서워서 못 가겠어요.';bonus='의뢰　소담의 바람개비'}
 }
 if(o.role==='elder'){
  if(f.blessing)line='그 노리개가 자네 손에 돌아오니 나루에도 다시 바람이 부는군. 칼끝으로 바람의 길을 잘 느껴 보게.';
  else if(f.jade){
   f.blessing=true;p.atk+=2;line='이 매듭, 오래전에 떠난 내 제자가 직접 묶었지. 허허, 녀석이 자네와 참 닮았어. 그 아이에게 가르쳐 준 검결을 전하마.';bonus='의뢰 완료　백운의 검결 · 공격력 +2';effect('win')
  }else{f.promise=true;line='달솔숲 동쪽에 청옥굴이 있네. 양쪽의 봉인석을 깨우고 수호자의 시험을 통과하면 노리개를 찾을 수 있지. 내게 가져오면 비전 검결을 알려 주마.';bonus='의뢰　청옥굴의 약속'}
 }
 save();repaint();
 greet(o,line,bonus,shopper)
}
function collect(o){
 const t=travel(p),f=t.flags;
 if(t.opened.includes(o.key)){toast('이미 챙긴 보물입니다.');return}
 if(locked(p,o)){toast('수호자의 시험을 통과해야 열립니다.');return}
 t.opened.push(o.key);p.gold+=o.g;p.potions+=o.h;
 let prize=[o.g&&o.g+'냥',o.h&&'약초 '+o.h+'개'].filter(Boolean),hint='';
 if(o.item==='bell'){prize.push('꽃방울 '+bellCount()+' / 3');hint='꽃방울 세 개를 호타루 거리의 렌에게 전해 주자.'}
 if(o.item==='toy'){f.toy=true;prize.push('종이 바람개비');hint='종이에 작은 글씨로 ‘소담’이라고 적혀 있다.'}
 if(o.item==='jade'){f.jade=true;p.hp+=8;prize.push('청옥 노리개');hint='최대 체력이 8 올랐다. 별내나루의 촌장 백운에게 보여 주자.'}
 save();repaint();effect('win');
 popup('보물 발견','<img class="loot" src="'+sprite(13)+'" alt="열린 보물상자"><div class="bonus">'+prize.join(' · ')+'</div>'+(hint?'<p class="center">'+hint+'</p>':'')+btn('챙기기','close','wide primary','bag'))
}
function awaken(o){
 let f=travel(p).flags;
 if(f[o.side]){toast('이미 깨어난 봉인석입니다.');return}
 f[o.side]=true;effect('special');save();repaint();
 popup(o.name,'<img class="loot" src="'+sprite(14)+'" alt=""><h3 class="center">봉인석 '+seals(f)+' / 2</h3><p class="center">'+(seals(f)===2?'지하가 울린다. 북쪽 제단에서 청옥 수호자가 깨어났다!':'돌 속에서 파란 빛이 흘러나온다. 반대편 통로 끝에서도 같은 빛이 일렁인다.')+'</p>'+btn('탐험 계속하기','close','primary wide'))
}
function useObject(o){
 if(!o){localMap();return}
 brake();
 if(locked(p,o)){toast(o.item==='jade'?'청옥 수호자를 먼저 물리치세요.':places[roam.id].enemy+' 토벌 후 열립니다.');return}
 switch(o.kind){
  case 'npc':speak(o);break;
  case 'box':collect(o);break;
  case 'seal':awaken(o);break;
  case 'gate':enterArea(o.to,false,roam.id);break;
  case 'final':finale();break;
  case 'post':readPost(roam.id);break;
  case 'signal':signalBoard();break;
  case 'sunrise':p.northern?northFinal():eastFinal();break;
  case 'beast':if(eastern(p)&&!pathFor(p)){dojo();return}roam.id===0?fight(0):go(roam.id);break
 }
}
function fieldCmd(cmd,z){
 if(northCmd(cmd,z))return true;
 if(cmd==='eastbook'&&eastern(p)){eastBook();return true}
 if(cmd==='backfield'){closePopup();enterArea(travel(p).area,true);return true}
 if(mode!=='roam')return false;
 switch(cmd){
  case 'dojo':if(eastern(p))dojo();break;
  case 'train':if(eastern(p))train(Number(z));break;
  case 'self':selfTalk();break;
  case 'target':{
   const o=roam.items.find(q=>q.key===z);
   if(o&&(o.kind==='npc'||Math.hypot(roam.x-o.x,roam.y-o.y)<56))useObject(o);
   else toast('방향키나 방향판으로 더 가까이 다가가세요.');break
  }
  case 'interact':useObject(roam.near);break;
  case 'local':localMap();break;
  case 'quests':fieldBook();break;
  case 'atlas':closePopup();world(p.at);break;
  case 'rematch':closePopup();if(done(p,roam.id))fight(roam.id);break;
  case 'levelup':promptGrow();break;
  default:return false
 }
 return true
}
