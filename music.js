'use strict';
// Area numbers match places, including the optional jade cave at index 9.
const Score=(()=>{
 const titles=[
  ['나루의 아침','북문 소동'],
  ['달을 매단 솔가지','푸른 갈기의 추격'],
  ['안개 속 뱃노래','뒤집힌 파도'],
  ['흰여우의 발자국','현무암의 맹세'],
  ['노을빛 매듭','불타는 덩굴'],
  ['구름 위 행진','산이 눈뜰 때'],
  ['그림자의 궁정','두 번째 목도리'],
  ['눈 위의 달','그믐의 질주'],
  ['별이 잠든 호수','백호의 시험'],
  ['옥빛 메아리','봉인의 수호자'],
  ['벚꽃 뱃길','파도를 베다'],['대숲의 발소리','여우불의 춤'],['일곱 밤의 축제','천둥 북소리'],
  ['눈 내리는 참배길','서리꽃'],['붉은 달의 그림자','가면을 가르는 검']
 ];
 const tracks=new Map();
 function add(key,name,place,kind,artwork,file='music/'+key){
  tracks.set(key,{name,place,kind,artwork,url:'art/'+file+'.mp3'})
 }
 add('title','막차 너머','별길','제목',art('title'),'journey');
 add('atlas','해온을 걷다','해온 전도','여정',art('map'));
 add('east','여덟 번째 아침','아카츠키 열도','전도',art('east/chart'));
 titles.forEach(([field,duel],i)=>{
  const site=places[i],picture=fieldArt(lands[i].bg);
  add('f'+i,field,site.name,'탐험',picture);
  add('b'+i,duel,site.name,'전투',picture,i===9?'fight':'music/b'+i)
 });
 add('n0','소나무 섬의 편지','도호쿠','탐험',fieldArt('n15'));
 add('n1','얼음 위의 소인','홋카이도','탐험',fieldArt('n21'));
 add('n2','자정의 차장','북방편','전투',fieldArt('n22'));
 const cache=new Map(),positions=new Map();
 const saved=load('byeolgil-music-volume');
 let volume=Number.isInteger(saved)&&saved>=0&&saved<=100?saved:60;
 let scene='title',preview=null,paused=false,hidden=document.hidden;
 let output=null,current=null,pending=null,failed=null,warmTimer,previewTime=0;
 // Prefer Web Audio for gapless loops and crossfades. A reused media
 // element also works where the graph cannot run or decode a track.
 let direct=load('byeolgil-music-direct')===true,media=null,started=false;
 let watchdog,observed,resumeTimer;
 let requested=false,ownedSession=null;
 const choice=()=>preview||scene;
 const allowed=()=>!hidden&&!paused&&audible&&volume>0;
 const level=()=>volume*.007;
 function gainTo(value){
  if(!output)return;
  const now=ctx.currentTime;
  output.gain.cancelScheduledValues(now);
  output.gain.setTargetAtTime(value,now,.012)
 }
 // Ask for music playback only after an explicit sound action. Give the
 // session back on mute, pause or page exit without changing other sessions.
 function playbackSession(on){
  try{
   if(on&&requested){
    const session=navigator.audioSession;
    if(session&&session.type==='auto'){
     session.type='playback';ownedSession=session
    }
   }else if(ownedSession){
    if(ownedSession.type==='playback')ownedSession.type='auto';
    ownedSession=null
   }
  }catch{} // Older and embedded browsers may disallow changing the session.
 }
 function activate(){
  requested=true;
  if(!audible){audible=true;write('bgm',true)}
  if(!volume){volume=60;write('byeolgil-music-volume',volume)}
  paused=false
 }
 function unlock(){
  if(!allowed())return;
  playbackSession(true);started=true;
  if(direct){sync();return}
  try{
   ctx ||= new (window.AudioContext||window.webkitAudioContext)();
   if(ctx.state==='closed')return fallback();
   if(ctx!==observed){
    observed=ctx;
    ctx.addEventListener('statechange',()=>{
     if(ctx.state==='running')clearResumeTimer();
     if(direct||!allowed())return;
     if(ctx.state==='closed'){fallback();return}
     paint()
    })
   }
   if(ctx.state!=='running'){
    // Some browsers leave resume() pending without ever rejecting it.
    resumeTimer??=setTimeout(()=>{
     resumeTimer=null;
     if(allowed()&&!direct&&ctx.state!=='running')fallback()
    },2000);
    ctx.resume().catch(()=>{if(allowed()&&!direct&&ctx.state!=='running')fallback()})
   }
   if(!output){
    output=ctx.createGain();output.gain.value=level();output.connect(ctx.destination)
   }
  }catch{return fallback()}
  sync()
 }
 // Keep a small decoded working set. Cache in-flight loads as well as ready ones.
 function bufferFor(key){
  let entry=cache.get(key);
  if(entry)cache.delete(key);
  else{
   entry=fetch(tracks.get(key).url).then(r=>{
    if(!r.ok)throw Error('music '+r.status);
    return r.arrayBuffer()
   }).then(bytes=>ctx.decodeAudioData(bytes));
   entry.catch(()=>{if(cache.get(key)===entry)cache.delete(key)})
  }
  cache.set(key,entry);
  while(cache.size>3)cache.delete(cache.keys().next().value);
  return entry
 }
 function stop(fade=0){
  if(!current)return;
  if(current.media){
   const {key,sample}=current,at=media.currentTime||0;
   if(!sample)positions.set(key,at);
   else if(preview===key)previewTime=at;
   current=null;media.pause();return
  }
  const {source,gain,key,start,offset,sample}=current,now=ctx.currentTime;
  const elapsed=(offset+now-start)%source.buffer.duration;
  if(!sample)positions.set(key,elapsed);
  else if(preview===key)previewTime=elapsed;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(gain.gain.value,now);
  gain.gain.linearRampToValueAtTime(0,now+fade);
  source.stop(now+fade);
  current=null
 }
 function primeBattle(){
  clearTimeout(warmTimer);
  if(direct||mode!=='roam'||preview||navigator.connection?.saveData)return;
  const field=scene;
  warmTimer=setTimeout(()=>{
   if(allowed()&&mode==='roam'&&field===scene&&!preview)bufferFor(field.startsWith('n')?'n2':'b'+field.slice(1)).catch(()=>{})
  },800)
 }
 function clearResumeTimer(){
  clearTimeout(resumeTimer);resumeTimer=null
 }
 function cancel(){
  clearTimeout(watchdog);clearTimeout(warmTimer);
  if(pending?.media)media.pause();
  pending=null
 }
 function fallback(){
  if(direct)return;
  clearResumeTimer();cancel();stop();gainTo(0);
  direct=true;sync()
 }
 function fail(job){
  if(pending!==job&&current!==job)return;
  cancel();stop();playbackSession(false);failed=job.key;paint();
  if(!modal.open)toast('음악을 재생할 수 없어요. 스피커를 눌러 다시 시도하세요.')
 }
 function watch(job){
  clearTimeout(watchdog);
  watchdog=setTimeout(()=>{
   if(pending!==job||!allowed())return;
   if(job.media)fail(job);else fallback()
  },12000)
 }
 function mediaLevel(){
  // Some mobile browsers reserve media volume for the device controls.
  try{media.volume=level()}catch{}
 }
 function playMedia(job){
  try{
   media ||= new Audio();
   job.media=true;
   media.loop=true;mediaLevel();
   const file=tracks.get(job.key).url;
   media.onpause=()=>{if(current===job&&media.paused)paint()};
   media.onerror=()=>{if(media.error)fail(job)};
   if(media.getAttribute('src')!==file||media.error)media.src=file;
   const offset=job.sample?previewTime:positions.get(job.key)||0;
   const seek=()=>{if(pending===job&&Number.isFinite(media.duration)&&media.duration>0)media.currentTime=offset%media.duration};
   if(media.readyState)seek();else media.onloadedmetadata=seek;
   watch(job);
   media.play().then(()=>{
    if(pending!==job)return;
    clearTimeout(watchdog);current=job;pending=null;failed=null;paint()
   }).catch(()=>fail(job))
  }catch{fail(job)}
 }
 function sync(){
  if(!allowed()||!started){
   clearResumeTimer();cancel();gainTo(0);stop(.025);playbackSession(false);paint();return
  }
  playbackSession(true);
  const key=choice(),sample=preview!==null;
  const same=voice=>voice&&voice.key===key&&voice.sample===sample;
  if(direct&&media)mediaLevel();
  if(!direct)gainTo(level());
  if(same(current)&&(!direct||!media.paused)){
   cancel();failed=null;paint();return
  }
  if(same(pending))return;
  cancel();
  if(direct)stop();
  const job=pending={key,sample};failed=null;paint();
  if(direct){playMedia(job);return}
  watch(job);
  bufferFor(key).then(buffer=>{
   // Later scene changes, fast previews or mute always supersede this request.
   if(pending!==job||!allowed())return;
   const source=ctx.createBufferSource(),gain=ctx.createGain();
   const offset=(sample?previewTime:(positions.get(key)||0))%buffer.duration;
   const start=ctx.currentTime,fade=sample ? .15 : key.startsWith('b') ? .13 : .48;
   source.buffer=buffer;source.loop=true;
   source.connect(gain);gain.connect(output);
   source.onended=()=>{source.disconnect();gain.disconnect()};
   gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(1,start+fade);
   stop(fade);source.start(start,offset);
   current={key,source,gain,start,offset,sample};pending=null;
   clearTimeout(watchdog);
   primeBattle();paint()
  }).catch(()=>{if(pending===job)fallback()})
 }
 function sceneChange(next,id){
  const key=id>=15?(next==='fight'?'n2':id<=17?'n0':'n1'):next==='fight'?'b'+id:next==='dawn'?'east':next==='world'?(id>=10?'east':'atlas'):
   next==='choose'?'f8':['roam','story','won','lost'].includes(next)&&id!=null?'f'+id:'title';
  if(key!==scene){
   if(next==='fight'||next==='roam'&&scene!=='b'+id&&scene!=='atlas'&&scene!=='east')positions.delete(key);
   scene=key
  }
  sync();
  if(current?.key===scene)primeBattle()
 }
 function needsStart(){
  return !audible||!volume||!started||failed!==null||
   (direct?!!current&&media.paused:ctx?.state!=='running')
 }
 function paintSound(){
  const el=tools.querySelector('[data-a="sound"]');
  if(!el)return;
  const start=needsStart(),label=!audible?'소리 켜기':!volume?'음악 켜기':failed?'다시 재생':start?'음악 시작':'소리 끄기';
  const icon=!audible||!volume?'mute':start?'play':'sound';
  if(el.title===label&&el.dataset.icon===icon)return;
  el.dataset.icon=icon;el.title=label;el.setAttribute('aria-label',label);
  el.classList.toggle('soundStart',mode==='home');
  el.innerHTML=ic(icon)+(mode==='home'?'<span>'+label+'</span>':'')
 }
 function toggle(){
  if(needsStart()){
   activate();unlock();
   if(mode==='fight')Combat.warmSound()
  }else{
   audible=false;write('bgm',false);sync()
  }
  paint()
 }
 function changePlayer(){
  clearResumeTimer();cancel();stop();gainTo(0);direct=!direct;
  write('byeolgil-music-direct',direct);activate();unlock();paint()
 }
 function visibility(on){
  hidden=!on;
  if(on&&started&&allowed())unlock();else sync()
 }
 document.addEventListener('visibilitychange',()=>visibility(!document.hidden));
 window.addEventListener('pagehide',()=>visibility(false));
 window.addEventListener('pageshow',()=>visibility(!document.hidden));
 window.addEventListener('online',()=>{if(failed&&allowed())unlock()});
 // A sound-button gesture belongs to the button itself, never toggle twice.
 function gesture(e){
  if(e.target.closest?.('[data-a="sound"],[data-a="listen"],[data-a^="song:"],[data-a="playerMode"],.songLevel'))return;
  if(allowed()&&needsStart()&&!failed)unlock()
 }
 for(const event of ['click','keydown','touchend'])document.addEventListener(event,gesture,true);
 Object.assign(paths,{music:'M9 18V5l12-3v13M9 9l12-3M9 18a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0M21 15a3.5 2.6 0 1 1-7 0 3.5 2.6 0 1 1 7 0',play:'M7 4l12 8-12 8Z',pause:'M9 5v14M15 5v14'});
 function row(key){
  const t=tracks.get(key);
  return '<button data-a="song:'+key+'" aria-label="'+t.place+' '+t.kind+' · '+t.name+'"><small>'+t.kind+'</small><span>'+t.name+'</span></button>'
 }
 function room(){
  let list='<div class="albumPair">'+row('title')+row('atlas')+'</div>';
  for(const id of [0,1,9,2,3,4,5,6,7,8,...eastIds]){
   if(id===10)list+='<div class="albumPair regionTitle"><b>제2부 · 붉은 달의 열도</b>'+row('east')+'</div>';
   list+='<div class="albumPair"><b>'+places[id].name+'</b>'+row('f'+id)+row('b'+id)+'</div>'
  }
  list+='<div class="albumPair regionTitle"><b>북방편 · 일곱 장의 배표</b>'+row('n2')+'</div><div class="albumPair">'+row('n0')+row('n1')+'</div>';
  popup('별길 음악실','<section id="album"><div class="songArt"><div aria-live="polite"><small></small><h3></h3></div>'+
   '<button class="round" data-a="listen"></button></div>'+
   '<label class="songLevel">'+ic('music')+'배경음<input aria-label="배경음 음량" type="range" min="0" max="100" step="1" value="'+volume+'"><output></output></label>'+
   '<button class="playMode" data-a="playerMode"></button>'+
   '<div class="trackList">'+list+'</div></section>');
  const slider=$('#album input');
  slider.oninput=()=>{
   volume=Number(slider.value);write('byeolgil-music-volume',volume);
   if(volume){activate();unlock()}else sync();paint()
  };
  paint();
  const scroller=$('.trackList'),rowEl=$('#album [aria-pressed="true"]');
  if(rowEl)scroller.scrollTop=rowEl.parentElement.offsetTop-scroller.clientHeight*.33
 }
 function paint(){
  paintSound();
  if(!modal.open||!$('#album'))return;
  const key=choice(),track=tracks.get(key),card=$('.songArt'),play=card.querySelector('button');
  const running=allowed()&&!needsStart()&&(current?.key===key||pending?.key===key);
  const state=!audible?'소리 꺼짐':!volume?'음량 0':failed===key?'재생 실패':pending?.key===key?'준비 중':running?'재생 중':'멈춤';
  $('#album input').value=volume;
  $('#album .playMode').textContent=direct?'호환 모드 사용 중 · 기본 재생으로 전환':'안 들리면 호환 모드로 재생';
  card.style.backgroundImage='linear-gradient(90deg,#041126ed,#07132663),url('+track.artwork+')';
  card.querySelector('small').textContent=track.place+' · '+track.kind+'  /  '+state;
  card.querySelector('h3').textContent=track.name;
  play.setAttribute('aria-label',running?'일시 정지':'재생');
  play.innerHTML=ic(running?'pause':'play');
  $('#album output').textContent=volume+'%';
  $$('.albumPair button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a==='song:'+key)))
 }
 function listen(key=choice()){
  if(!tracks.has(key))return;
  if(key===choice()&&allowed()&&!needsStart()&&(pending?.key===key||current?.key===key)){
   paused=true;sync()
  }else{
   activate();
   if(preview!==key)previewTime=0;
   preview=key===scene?null:key;unlock()
  }
  paint()
 }
 modal.addEventListener('close',()=>{
  if(preview===null&&!paused)return;
  preview=null;previewTime=0;paused=false;sync()
 });
 return {sceneChange,toggle,room,listen,changePlayer,paintSound}
})();
