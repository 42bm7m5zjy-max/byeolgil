'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=$('#screen'),modal=$('#modal'),tools=$('#tools');
const art=n=>'art/'+n+'.webp',char=(id,alt='',cl='')=>'<img class="actor '+cl+'" draggable="false" alt="'+alt+'" src="'+art('c'+id)+'">';
const paths={
 sound:'M3 9h4l5-4v14l-5-4H3z M15.5 8.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m-5 0 5-5',full:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5',exit:'M3 9h5V4m8 0v5h5m0 6h-5v5m-8 0v-5H3',x:'M5 5l14 14M5 19 19 5',
 book:'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
 sword:'m7 14 11-11 3-.4-.5 4-11 10M5 13l6 6M3 21l5-5',cross:'M3 3l5 1 9 10-3 3L4 8zM13 18l5-5m-2 3 5 5M3 21l5-5m-3-3 6 6M14 8l3-4 4-1-1 5-4 4m-6 2-3 3',
 shield:'M12 2c3 2 6 3 9 3v5c0 6-5 10-9 12-4-2-9-6-9-12V5c3 0 6-1 9-3zM12 6v11',
 leaf:'M4 21 17 8M6 19C2 14 3 7 11 6c4-.5 7-1 9-4 3 11-2 20-14 17Z',
 bag:'M5 8 8 4h8l3 4 2 10-2 3H5l-2-3zM9 4V2h6v2M4 12h16M10 12v3h4v-3',
 gold:'M4 7a8 4 0 1 1 16 0 8 4 0 1 1-16 0v10c0 5 16 5 16 0V7m0 5c0 5-16 5-16 0',
 star:'m12 1.5 2.6 7.9 7.9 2.6-7.9 2.6-2.6 7.9-2.6-7.9L1.5 12l7.9-2.6Z',
 house:'m2 11 10-8 10 8M5 9v11h14V9M10 20v-7h4v7',moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12z',
 mountain:'m2 19 8-15 5 9 3-5 5 11zM7 10l3 2 3-2',tree:'m12 2-6 8h3l-5 7h16l-5-7h3zM12 17v5',anchor:'M12 9a3 3 0 1 1 0-6 3 3 0 1 1 0 6v12m-5-9h10M3 14q1 6 9 7 8-1 9-7',
 castle:'M3 20V6h4v4h3V4h4v6h3V6h4v14zM10 20v-5h4v5',paw:'M4 10l1-1 1 1-1 1zM9 6l1-1 1 1-1 1zM14 6l1-1 1 1-1 1zM19 10l1-1 1 1-1 1zM6 18q6-13 12 0c0 4-4 1-6 1s-6 3-6-1Z',
 check:'m4 12 5 5L20 6',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 7l-3 7-7 3 3-7z',map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15M15 6v15',menu:'M3 6h18M3 12h18M3 18h18',fire:'M8 11c1-4 6-5 4-10 7 3 10 11 8 16a9 9 0 0 1-16-5l2-6z'
};
function ic(n){return '<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="'+(n==='star'?'currentColor':'none')+'"><path d="'+paths[n]+'"/></svg>'}
function btn(label,action,cl='',icon='',disabled=false){return '<button class="btn '+cl+'" data-a="'+action+'" '+(disabled?'disabled':'')+'>'+(icon?ic(icon):'')+'<span>'+label+'</span></button>'}
function round(label,a,icon){return '<button class="round" data-a="'+a+'" title="'+label+'" aria-label="'+label+'">'+ic(icon)+'</button>'}
function ornament(){return '<div class="divider">'+ic('star')+'</div>'}
let p=null,mode='home',battle=null,selected=0,frame=0,dialogue=null,lock=false,rewards=null,travelTimer,toastTimer,firstChoice=0;
const key='byeolgil-v1';
let storage=true;
function load(k){try{return JSON.parse(localStorage.getItem(k))}catch{storage=false;return null}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{storage=false}}
p=load(key);
if(!p||!Array.isArray(p.cleared)||!Number.isInteger(p.at)||!places[p.at]||typeof p.name!=='string')p=null;
const playerName=()=>p.name.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function save(){if(p?.northern){northRun=p;write(northKey,p)}else if(eastern(p)){expedition=p;write(eastKey,p)}else{original=p;write(key,p)}if(!storage)toast('저장 공간을 사용할 수 없어 이 창에서만 진행됩니다.')}
function toast(text){let n=$('#note');n.textContent=text;n.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.classList.remove('on'),2400)}
let audible=load('bgm')!==false,ctx;
function effect(type='touch'){
 if(!audible)return;
 try{
 ctx ||= new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;
 const [a,b,d,w]=({touch:[880,510,.06,.045],hit:[155,39,.17,.16],special:[320,1200,.23,.07],heal:[510,830,.24,.08],win:[560,1180,.54,.07]})[type];
 o.type=type==='hit'?'triangle':'sine';o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(w,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+d)
 }catch{}
}
function drawTools(){
 tools.innerHTML=(mode==='home'?'<button class="round musicRoom" data-a="album">'+ic('music')+'음악실</button>':'')+round(audible?'소리 끄기':'소리 켜기','sound',audible?'sound':'mute')+
 (mode==='home'?(document.fullscreenEnabled?round(document.fullscreenElement?'전체 화면 종료':'전체 화면','full',document.fullscreenElement?'exit':'full'):round('화면 설정','display','menu')):round('게임 메뉴','menu','menu'));
 Score.paintSound()
}
document.addEventListener('fullscreenchange',drawTools);
function change(v,area){if(mode==="roam")stopWalking();root.scrollTop=root.scrollLeft=0;mode=v;root.className=v;drawTools();Score.sceneChange(v,area)}
function particles(n=32){
 return '<div class="motes" aria-hidden="true">'+Array.from({length:n},(_,i)=>'<i style="left:'+(i*53.3%100)+'%;top:'+(i*7.32%105)+'%;animation-delay:-'+(i*1.25%11)+'s;animation-duration:'+(5+i%8)+'s"></i>').join('')+'</div>'
}
function home(){
 clearTimeout(travelTimer);lock=false;change('home');p=original;
 root.innerHTML='<div class="sunset"></div><div class="shade"></div>'+particles(54)+'<div class="shoot"></div>'+
 '<div class="titleBox"><h1><img src="'+art('logo')+'" alt="별길"></h1><div class="subtitle"><i></i>이계의 방랑자<i></i></div>'+
 '<nav class="start">'+(p?btn('1부 이어하기','continue','primary','compass'):'')+
 btn('1부 새 여정','new',p?'':'primary','sword')+btn('2부 · 붉은 달의 열도','east','eastBtn','anchor')+btn('모험 안내','guide','','book')+'</nav></div>';
}
function popup(title,content){
 if(mode==="roam")brake();
 modal.innerHTML='<div class="inside">'+round('닫기','close','x')+'<h2>'+title+'</h2>'+ornament()+content+'</div>';
 if(!modal.open)modal.showModal();
 modal.scrollTop=0
}
function closePopup(){if(modal.open)modal.close()}
function guide(){
 popup('모험 안내','<div class="help"><h3>'+ic('map')+'마을과 던전 탐험</h3><p>방향키나 WASD 두 개를 함께 누르면 대각선으로 걸어요. 숫자 키패드의 7·9·1·3도 쓸 수 있어요. 휴대폰에서는 왼쪽 방향판을 누른 채 원하는 방향으로 밀어 보세요. 인물을 직접 누르거나 가까이 가서 스페이스·Enter 또는 오른쪽 금빛 버튼을 누르면 대화하거나 상자를 엽니다. 출구에서도 같은 버튼으로 이동합니다.</p><h3>2부 · 붉은 달의 열도</h3><p>제목 화면에서 2부를 고르세요. 사쿠라항의 다이고에게 전직하고, 전투 중 기력 4를 모아 5번으로 직업 기술을 씁니다. 기록은 1부와 별도로 저장됩니다.</p><h3>길 찾기</h3><p>나침반(I)으로 이곳의 지형과 목표를 확인하세요. 책(Q)은 의뢰와 보물을 기록합니다. 전도(M)에서 열린 지역으로 빠르게 이동할 수 있어요. 달솔숲 동쪽 청옥굴과 남쪽 숨비섬에는 특별한 보상이 있습니다.</p>'+
 '<h3>'+ic('cross')+'턴제 전투</h3><p>베기는 기력 1을 채우고, 검술은 기력 3을 씁니다. 강타 예고에 맞춰 방어하면 피해를 줄이고 공격력의 1.4배로 크리티컬 반격을 합니다. 약초는 체력의 55%를 회복합니다.</p>'+
 '<h3>'+ic('star')+'성장과 저장</h3><p>전투를 마치면 체력이 가득 찹니다. 경험치 100마다 능력을 키우고, 장터에서 장비를 강화하세요. 진행 상황은 이 브라우저에 자동 저장됩니다.</p>'+
 '<p class="muted">선택은 방향키와 Enter, 전투는 숫자 1~4와 전직 후 5, 메뉴는 Esc로 조작할 수 있습니다.</p></div>'+btn('확인','close','primary wide'))
}
function setup(reset=false){
 if(p&&!reset){popup('새로운 여정','<p>시작하면 '+playerName()+'의 1부 기록이 새 여정으로 교체됩니다.</p><div class="choices">'+btn('기존 여정 유지','close')+btn('새로 시작','reset','primary')+'</div>');return}
 firstChoice=0;
 popup('방랑자의 이름','<div class="namebox">'+char(0)+'<div><label for="pname">이름</label><input id="pname" maxlength="8" value="하진" placeholder="하진" autocomplete="off" spellcheck="false"></div></div>'+
 '<h3>처음 익힐 검술</h3><div class="schools">'+schools.map((s,i)=>'<button class="school '+(i?'':'selected')+'" data-a="school:'+i+'" aria-pressed="'+!i+'">'+ic(i?'moon':'star')+'<span><b>'+s.name+'</b><small>'+s.desc+'</small></span></button>').join('')+'</div>'+btn('여정 시작','begin','primary wide'))
}
function menu(){
 popup('여정 메뉴','<div class="vstack">'+btn('게임으로 돌아가기','close','primary','compass')+ (mode==='roam'?fieldMenu():'')+(mode==='fight'?btn('전투에서 물러나기','flee','','map'):'')+
 (!eastern(p)&&p?.entries?.length&&mode==='roam'?btn('2부로 출항','east','','anchor'):'')+btn('음악실','album','','music')+btn('모험 안내','guide','','book')+btn('화면 설정','display','','star')+(document.fullscreenEnabled?btn(document.fullscreenElement?'전체 화면 종료':'전체 화면','full','','full'):'')+
 btn('제목 화면으로','leave','','house')+'</div><p class="muted small">'+(storage?'이 브라우저에 자동 저장됩니다. 전투 중 나가면 해당 전투를 처음부터 진행합니다.':'현재 브라우저에 저장할 수 없습니다.')+'</p>')
}
function talk(id,lines,then,last='전투 시작',bg='',allowSkip=true){
 change('story',lines===stories[0]||(!allowSkip&&id<10)?null:id);frame=0;dialogue={id,lines,then,last,bg,allowSkip};showLine()
}
function showLine(){
 let {id,lines,last,bg,allowSkip}=dialogue;
 let line=lines[frame],who=line[0]==='나'?playerName():line[0],image=line[2]||bg||eastScene(places[id].stage);
 if(lines===stories[0]&&frame===3)Score.sceneChange('story',id);
 const isTrain=image==='train',isLast=frame===lines.length-1;
 const whoId=({'나':0,'연':1,'미르':2,'백호':8,'검객':7,'돌지기':6})[line[0]];
 let face=line[3]!=null?portrait(line[3],who,"lineFace"):whoFace(line[0],who),actor=face||whoId==null||isTrain||image==='title'?'':char(whoId,'','speaker');
 let scene=$('.scene');
 if(!$('#storyUI')||!scene||scene.dataset.bg!==image){
 root.innerHTML='<div class="scene '+(isTrain?'train':'')+'" data-bg="'+image+'" style="background-image:url('+art(image)+')"></div><div class="fadeBottom"></div>'+particles(isTrain?17:31)+'<div id="storyUI"></div>'}
 $('#storyUI').innerHTML=(allowSkip&&!isLast?btn('건너뛰기','skip','plain skip'):'')+actor+
 '<button class="message pane '+(face?'illustrated':'')+'" data-a="next">'+face+'<span class="narrator">'+ic('star')+who+'</span><span class="line">'+line[1]+'</span><span class="foot"><span>'+lines.map((_,i)=>'<i class="'+(i<=frame?'lit':'')+'"></i>').join('')+'</span><b>'+(isLast?last:'다음')+ic('star')+'</b></span></button>';
}
function next(){if(frame+1<dialogue.lines.length){frame++;showLine()}else dialogue.then()}
function go(id){if(!done(p,id)){talk(id,stories[id],()=>fight(id))}else fight(id)}
function journey(){if(!p.travel&&!done(p,0))talk(0,stories[0],()=>enterArea(0),'마을 탐험');else enterArea(travel(p).area,true)}
function buttonGrid(){if(eastern(p))return '<div class="menurow">'+btn('복귀','backfield','','compass')+btn('장터','shop','','gold')+btn('수첩','eastbook','','book')+'</div>';return '<div class="menurow">'+btn('복귀','backfield','','compass')+btn('장터','shop','','gold')+btn('기록','journal','','book')+'</div>'}
const statusBar=(name,v,max,c)=>'<div class="val"><span>'+name+'</span><b>'+v+' <small>/ '+max+'</small></b></div><div class="bar '+c+'"><i style="width:'+Math.min(100,v/max*100)+'%"></i></div>';
function teamPreview(){
 return '<div class="roster">'+char(0,playerName())+char(1,'연')+(done(p,3)?char(2,'미르'):'')+'</div>'+
 '<h2>'+playerName()+' <small>Lv. '+p.level+'</small></h2>'+statusBar('경험치',p.xp,100,'xp')+
 '<div class="stats"><span>'+ic('sword')+power(p)+'</span><span>'+ic('shield')+maxHP(p)+'</span><span>'+ic('gold')+p.gold+'</span></div>'
}
function questInfo(i){
 let site=places[i],cleared=done(p,i),ready=openTo(p,i);
 let objective=(cleared&&i===8)?'결말을 다시 선택할 수 있다.':cleared?'이 지역의 이야기를 마쳤다.':ready?site.quest:places[site.prev].name+'의 이야기를 먼저 마치자.';
 let action=travel(p).area===i?'탐험으로 복귀':'이곳으로 이동';
 return '<div class="placeArt" style="background-image:url('+eastArt(site.stage)+')">'+(i?char(site.sprite,site.enemy):'')+'</div><div class="placeInner">'+
 '<div class="placeTitle"><h2>'+site.name+'</h2><small>'+(cleared?'답사 완료':i===3?'선택 여정':'권장 Lv. '+site.level)+'</small></div>'+
 '<p class="description">'+site.desc+'</p><div class="objective">'+ic(ready?'star':'lock')+'<span>'+objective+'</span></div>'+
 '<div class="prize">'+(i!==0?site.enemy+'  ·  ':'')+(cleared?(i===0?'장터 이용 가능':i===8?'여정 완료':'경험치 +25'):site.prize)+'</div>'+
 btn(ready?action:'잠긴 지역',ready?'depart:'+i:'','primary wide',ready?'compass':'lock',!ready)+'</div>'
}
function pin(i){
 let s=places[i],ready=openTo(p,i),cleared=done(p,i),goal=i===nextGoal(p)&&!cleared;
 return '<button aria-label="'+s.name+(cleared?' 완료':ready?' 이동 가능':' 잠김')+'" class="pin '+(ready?'':'locked ')+(cleared?'completed ':'')+(goal?'goal ':'')+(i===selected?'chosen ':'')+'" data-a="mark:'+i+'" style="top:'+s.y+'%;left:'+s.x+'%"><b>'+ic(!ready?'lock':cleared&&i!==0?'check':s.icon)+'</b><span>'+s.name+'</span></button>'
}
function createAtlas(){
 let routes=places.slice(1,9).map((s,i)=>{let from=places[s.prev];return '<path class="'+(done(p,i+1)?'past':openTo(p,i+1)?'available':'')+'" d="M'+from.x+' '+from.y+' L'+s.x+' '+s.y+'"/>'}).join('');
 return '<svg class="roads" viewBox="0 0 100 100" preserveAspectRatio="none">'+routes+'</svg>'+
 places.slice(0,9).map((_,i)=>pin(i)).join('')+'<div id="walker" style="top:'+places[p.at].y+'%;left:'+places[p.at].x+'%">'+char(0,'현재 위치')+'</div>'
}
function world(id=nextGoal(p)){
 if(p.northern)return northAtlas();
 if(eastern(p)){eastAtlas(id>=10?id:p.at);return}
 lock=false;change('world');selected=id;
 let light=[2,5,7].filter(i=>done(p,i)).length;
 root.innerHTML='<div class="atlasbg"></div><div class="atlas" role="group" aria-label="해온 지도">'+createAtlas()+'</div>'+
 '<div class="mapHeading"><h1>해온 전도</h1><span>'+ic('star')+'별빛 '+light+' / 3</span></div>'+
 '<aside class="team pane">'+teamPreview()+buttonGrid()+'</aside>'+
 '<aside id="place" class="pane">'+questInfo(selected)+'</aside><div class="mobileMenus">'+buttonGrid()+'</div>';
 if(p.points>0)promptGrow()
}
function mark(id){
 selected=id;$$('.pin').forEach((el,k)=>el.classList.toggle('chosen',id===(eastern(p)?k+10:k)));
 $('#place').innerHTML=questInfo(id)
}
function depart(id){
 if(!openTo(p,id))return;
 lock=true;
 let w=$('#walker');w.style.left=places[id].x+'%';w.style.top=places[id].y+'%';w.classList.add('moving');
 travelTimer=setTimeout(()=>{
 lock=false;enterArea(id,id===travel(p).area)
 },id===p.at?100:650)
}
function party(){
 const s=skillInfo(p);
 popup('일행과 장비','<section class="party"><div class="partyHeadline">'+portrait(0,playerName())+'<div><small>'+(pathFor(p)?.name||'이계의 방랑자')+'</small><h2>'+playerName()+' <small>Lv. '+p.level+'</small></h2>'+statusBar('경험치',p.xp,100,'xp')+'</div></div><div class="stats"><span>'+ic('sword')+power(p)+'</span><span>'+ic('shield')+maxHP(p)+'</span><span>'+ic('gold')+p.gold+'</span></div>'+'</section><div class="infoList">'+
 (pathFor(p)?'<div><b>'+ic(pathFor(p).icon)+technique(p).name+'</b>피해 '+technique(p).damage+' · 기력 4</div><p class="muted small">'+pathFor(p).desc+'</p>':'')+
 (done(p,10)?'<div><b>'+portrait(16,'카스미','badgeFace')+'카스미</b>홀수 턴에 '+kunai(p)+' 피해</div>':'')+
 '<div><b>'+ic('star')+s.name+'</b><span>피해 '+s.damage+(s.heal?' · 회복 '+s.heal:'')+'</span></div><div><b>별철 검 +'+p.weapon+'</b>공격력 +'+p.weapon*3+'</div>'+
 '<div><b>두루마기 +'+p.armor+'</b>체력 +'+p.armor*12+'</div><div><b>약초</b>'+p.potions+'개</div>'+
 (travel(p).flags.jade?'<div><b>청옥 노리개</b>체력 +8</div>':'')+(travel(p).flags.blessing?'<div><b>백운의 검결</b>공격력 +2</div>':'')+
 (done(p,0)?'<div><b>'+portrait(1,'연','badgeFace')+'궁수 연</b>짝수 턴에 '+Math.round(4+p.level*1.7)+' 피해</div>':'')+
 (done(p,3)?'<div><b>'+portrait(15,'미르','badgeFace')+'별여우 미르</b>3턴마다 체력 12% 회복</div>':'<div><b>숨비섬</b>만나지 못한 동료가 있다.</div>')+
 '</div>'+btn('확인','close','primary wide'))
}
function shop(){
 popup('여행 장터','<div class="statTop">'+ic('gold')+'소지금 '+p.gold+' 냥</div><p class="muted">장비를 강화하면 바로 적용됩니다.</p><div class="vstack">'+
 goods.map((name,k)=>{let c=cost(p,k);return '<button data-a="buy:'+k+'" class="shopItem" '+(p.gold<c?'disabled':'')+'>'+ic(['sword','shield','leaf'][k])+'<span>'+name+'<small>'+['공격력 +3 · 현재 +'+p.weapon+'단계','체력 +12 · 현재 +'+p.armor+'단계','체력 55% 회복 · 보유 '+p.potions+'개'][k]+'</small></span><b>'+(isFinite(c)?c+' 냥':'최고 단계')+'</b></button>'}).join('')+'</div><p class="muted small">지나온 지역에서 다시 싸우면 경험치와 돈을 더 얻습니다.</p>'+btn('장터 나가기','close','wide'))
}
function journal(){
 if(eastern(p)){eastBook();return}
 let next=nextGoal(p);let completed=p.ending!=null,site=places[next];
 popup('여정 기록','<h3 class="center">'+(completed?'결말 · '+ends[p.ending].name:'다음 행선지 · '+site.name)+'</h3>'+
 '<p class="muted center">'+(completed?'하늘못에서 다른 결말을 볼 수 있습니다.':site.quest)+'</p>'+
 '<div class="infoList">'+places.slice(0,10).map((s,i)=>'<div class="'+(done(p,i)?'':'muted')+'"><b>'+ic(done(p,i)?'check':openTo(p,i)?'compass':'lock')+s.name+'</b>'+(done(p,i)?s.prize:openTo(p,i)?'방문 가능':'미개방')+'</div>').join('')+'</div>'+
 btn('지도에서 보기','show:'+next,'primary wide','map'))
}
