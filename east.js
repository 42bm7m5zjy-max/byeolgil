'use strict';
// 2부의 진행은 출항 당시의 1부 기록을 복사한 별도 슬롯에 남긴다.
const eastKey='byeolgil-east-v1', eastern=who=>who?.chapter===2;
let original=p,expedition=load(eastKey);
if(!eastern(expedition)||!Array.isArray(expedition.cleared)||!Array.isArray(expedition.travel?.opened)||!(expedition.at>=10&&expedition.at<=14))expedition=null;
const eastIds=[10,11,12,13,14],eastCount=()=>eastIds.filter(i=>done(p,i)).length;
const islandNames=['사쿠라항','츠키 대숲','호타루 거리','유키 신사','홍월성'];
const people=['카스미','다이고','하나','렌','유키','아카츠키'];
people.forEach((n,i)=>likeness[n]=16+i);
faceTitles.push('밤길을 걷는 쿠노이치','파도를 벤 검성','벚꽃 여관의 주인','불꽃 장인','첫눈을 읽는 무녀','홍월성의 성주');
const easternSites=[
 ['harbor',15,74,'anchor','갑파 해적',570,36,'nhgns','다이고에게 전직 후 해적 격파','카스미 합류','배표에 찍힌 이곳의 날짜는 어제다. 부두 건너편에서 낯선 닌자가 손짓한다.'],
 ['bamboo',32,55,'tree','불여우 요호',720,40,'snhgh','북쪽 요호에게서 종을 되찾자','새벽의 종','세 번 길을 틀어도 같은 여우상이 보인다. 대나무 사이로 종소리가 샌다.'],
 ['festival',49,62,'fire','북치는 오니',875,43,'ghnsh','축제의 북을 멈추자','전직 기술 각성','축제가 일곱 밤째 끝나지 않는다. 북소리가 멎는 순간을 노려라.'],
 ['snow',68,43,'moon','서리 설녀',1040,47,'hsngnh','신사 계단의 설녀와 대결','새벽의 불씨','신사의 눈은 바닥에서 하늘로 오른다. 무녀는 눈 속에 묻힌 새벽을 지킨다.'],
 ['keep',82,16,'castle','홍월의 쇼군',1290,51,'nhgshnh','성주의 가면을 베어라','아침을 잇는 자','붉은 달이 떠 있는 동안 성주가 막아 온 것은 침입자가 아니었다.']
];
const eastObjects=[
 [NPC(371,352,16,'다이고','바다를 건넌 검이구나. 지금까지 배운 검술에 네가 걸어갈 길을 하나 더 얹어 주마. 마음이 바뀌거든 다시 오너라.','master'),NPC(652,300,17,'하나','이 항구는 어제부터 손님이 안 나가요. 그런데 손님들은 벌써 일주일이 지났대요.','shop'),NPC(586,379,15,'카스미','배표 좀 보여 줘. 역시 내 것과 같은 날짜야. 북문을 지키는 녀석부터 같이 쫓아내자.'),chest(202,404,55,2),chest(749,225,32,1,'bell')],
 [NPC(300,327,15,'카스미','기척이 세 갈래야. 가운데 놈을 맡아 줘. 홀수 턴마다 내가 쿠나이로 틈을 만들게.'),NPC(681,446,16,'다이고','대숲은 칼을 쥔 손이 떨리는 이유까지 소리로 들려주지.','master'),chest(720,258,60,2),chest(222,447,40,1)],
 [NPC(327,306,18,'렌','우리 누나가 좋아하던 불꽃을 쏠 거야. 그림이 그려진 방울 세 개를 모아 줘. 항구와 이 거리, 설산에 하나씩 있어.','bells'),NPC(658,371,17,'하나','방에 누우면 이 북소리가 들려요. 내일 아침엔 꼭 주먹밥을 만들어 드리고 싶은데.','shop'),NPC(573,419,15,'카스미','저 북소리… 오라버니가 어릴 때 내게 가르쳐 준 출발 신호야.'),chest(208,406,75,2),chest(681,263,45,1,'bell')],
 [NPC(349,286,19,'유키','새벽을 깨울 불씨는 설녀가 품고 있어요. 손이 얼어도 놓지 못한 채로.'),NPC(673,394,15,'카스미','오라버니를 마주치면 한마디만 해 주고 싶어. 이제 집에 가자고.'),chest(230,436,80,2,'bell'),chest(713,236,75,2)],
 [NPC(296,325,15,'카스미','성주의 가면에 금이 갔어. 검을 높이 들면 먼저 막아. 그다음 한 번에 끝내자.'),NPC(681,326,16,'다이고','달이 반쯤 기울면 검이 빨라질 게다. 싸우기 전에 마지막으로 길을 고르겠느냐?','master'),NPC(592,415,17,'하나','첫 배로 달려왔어요. 다들 무사히 돌아올 거죠?','shop'),chest(199,438,120,3),chest(750,202,70,2)]
];
const eastGround=[
 [[230,126,719,126,784,198,807,380,667,494,270,494,128,389,160,225],[434,52,524,168],[422,480,538,593]],
 [[244,176,692,174,812,288,763,428,670,514,260,514,164,419,148,272],[434,85,526,212],[430,497,530,594]],
 [[300,117,660,117,846,407,691,528,282,528,110,431],[434,48,525,176],[405,510,555,597]],
 [[282,146,668,146,812,261,767,452,650,535,300,535,167,444,162,297],[432,49,530,178],[413,508,546,599]],
 [[143,154,810,452],[429,88,530,189],[425,432,538,599]]
];
for(const [k,id] of eastIds.entries()){
 const [bg,x,y,icon,enemy,hp,dmg,moves,quest,prize,desc]=easternSites[k];
 places.push({name:islandNames[k],x,y,prev:id-1,stage:[4,6,7,8,5][k],icon,enemy,sprite:9+k,hp,dmg,moves,level:9+k,quest,prize,desc})
}
for(const [k,id] of eastIds.entries()){
 const objects=[...eastObjects[k],beast(480,k===1?240:209)];
 if(k)objects.push(gate(480,568,id-1));
 objects.push(k<4?gate(480,k===1||k===4?115:97,id+1):{kind:'sunrise',name:'새벽의 종',x:480,y:109});
 objects.forEach((o,j)=>{o.key=id+'-'+j;if(o.kind==='beast')o.name=places[id].enemy});
 lands.push({bg:easternSites[k][0],start:[480,492,'u'],ground:eastGround[k],objects});
 if(k)arrivals[id+'-'+(id-1)]=[478,151,'d']
}
newIcons.sunrise='star';verbs.sunrise='울리기';
stories.push(
 [['카스미','배를 댈 때마다 저 녀석이 뱃삯을 뜯어 가. 지난 일곱 번을 전부 기억하는 건 나뿐이지만.'],['나','여덟 번째는 내가 기억해 줄게.']],
 [['카스미','내 발자국을 따라와. 이 숲에선 다른 사람 목소리로 여우가 길을 물어.'],['연','아까부터 네 목소리로 누가 자꾸 내 이름을 불러. 저기, 종을 문 하얀 녀석이야!']],
 [['렌','해 뜨기 직전에 마지막 불꽃을 쏘려고 했어요. 근데 아무리 기다려도 밤이 안 끝나요.'],['카스미','오니가 같은 장단을 반복할 때마다 한 시간이 지워져. 다음 박자에 뛰어!']],
 [['유키','쇼군이 시간을 묶은 건 누이의 죽음을 되돌리기 위해서였어요. 눈보라 속에 뛰어든 첩자의 이름은…'],['카스미','나야. 그날 밤부터 나는 몇 번을 죽어도 아침이 오기 전으로 돌아가.']],
 [['아카츠키','저 종을 울리면 내 누이는 다시 눈 속에 쓰러질 것이다. 그 꼴을 두 번 보라는 거냐?'],['카스미','그때는 나 혼자였어. 이번에는 나를 붙잡아 줄 손이 셋이나 돼.'],['나','가면이 당신을 놓아주지 않는다면, 내가 잘라 내겠어.']]
);
aftermath.push(
 [['카스미','내 이름은 카스미. 악몽 같은 이 밤을 끝내러 성에 잠입할 거야. 함께 갈래?'],['연','내가 화살을 쉬는 사이를 부탁해요.'],['카스미','좋아. 첫 수는 내게 맡겨. 대숲에서 새벽의 종부터 되찾자.']],
 [['나','종 안에 혀가 없어. 흔들어도 소리가 안 나는데?'],['카스미','호타루 거리야. 저 멀리 들리는 북소리 안에 이 종의 울림이 갇혀 있어.']],
 [['렌','북이 찢어지자 금빛 쇳조각이 떨어졌어요. 어라, 그 종에 꼭 맞네요.'],['나','손잡이를 쥐니 검도 함께 울린다. 다이고가 말한 마지막 자세가 이제야 보여.']],
 [['연','이번엔 활시위를 네 허리에 묶어 뒀어요. 아무리 멀리 미끄러져도 당겨 올 수 있게요.'],['카스미','…이상해. 내가 그날 밤을 살아서 넘겼어. 불씨도 아직 따뜻해. 오라버니에게 보여 주자.']],
 [['아카츠키','가면 아래에선 늘 네 마지막 비명만 들렸다. 이렇게 가까이 와 있었구나.'],['카스미','오라버니. 문 좀 열어 줘. 우린 다 같이 해 뜨는 걸 보러 갈 거야.']]
);
const pathsEast=[
 {name:'검성',skill:'홍련일섬',atk:19,hp:42,ratio:4.4,desc:'불꽃으로 적의 방어를 뚫는다.',icon:'sword'},
 {name:'음양사',skill:'월화결계',atk:10,hp:76,ratio:3.25,desc:'공격하며 최대 체력의 30%를 회복한다.',icon:'moon'},
 {name:'그림자무사',skill:'잔영난무',atk:15,hp:53,ratio:3.55,desc:'그림자로 공격하고 다음 일격을 피한다.',icon:'star'}
];
const pathFor=who=>eastern(who)?pathsEast[who.job]:null;
function eastScene(stage){return stage>=9?'east/n'+(stage-9):stage>=4?'east/'+['dawn','moon','grove','lanterns','shrine'][stage-4]:'stage'+stage}
function eastArt(stage){return art(eastScene(stage))}
function eastStart(){
 const cleared=original?.entries?.length>0;
 const resume=expedition?btn('2부 이어하기 · Lv. '+expedition.level,'sail:resume','primary wide','compass'):'';
 const desc=expedition?'저장 위치 · '+places[expedition.travel.area].name:cleared?'1부의 이름과 레벨, 검술, 동료와 장비를 그대로 이어받습니다.':'1부를 마치지 않아도 레벨 10의 하진으로 바로 시작할 수 있습니다.';
 popup('붉은 달의 열도','<div class="eastCover"><span>제2부　·　아카츠키 열도</span></div><p>'+desc+'</p>'+resume+
 btn(cleared?'1부 기록으로 출항':expedition?'2부 새로 시작':'2부 바로 시작','sail:'+(expedition?'confirm':'start'),(expedition?'':'primary ')+'wide','anchor')+
 northEntry())
}
function sail(which){
 if(which==='confirm'){
  popup('다시 출항할까요?','<p>현재 2부 진행 기록이 새 여정으로 교체됩니다. 1부 기록은 그대로 남습니다.</p>'+btn('기존 기록 유지','close','primary wide')+btn('2부 새로 시작','sail:start','wide'));return
 }
 if(mode==='roam')stopWalking();
 if(which==='resume'&&expedition){closePopup();p=expedition;enterArea(travel(p).area,true);return}
 const from=original?.entries?.length>0;
 const hero=from?JSON.parse(JSON.stringify(original)):Object.assign(newPlayer('하진',0),{level:10,hp:164,atk:35,weapon:3,armor:2,cleared:[0,1,2,3,4,5,6,7,8]});
 hero.chapter=2;hero.at=10;hero.job=null;hero.travel={area:10,opened:[],flags:{},visited:[]};
 hero.potions+=5;hero.gold+=160;
 closePopup();expedition=p=hero;save();
 const opening=from?['서울 막차의 손잡이에 젖은 배표가 매달려 있었다.','별내나루에서 띄운 종이배가 낯선 배표 한 장을 싣고 돌아왔다.','미르가 연 두 세계의 첫차에 낯선 행선지가 하나 늘었다.'][p.ending]:'해온의 세 등불을 밝힌 날, 내 주머니에 낯선 배표 한 장이 생겼다.';
 talk(10,[['나',opening+' 목적지는 아카츠키 열도. 출항 시각은 어제 자정.'],['연','일출을 보러 온 배가 일주일째 돌아오지 않아요. 저기, 부두에서 누가 손을 흔들고 있어요.'],['카스미','이제야 왔네. 일곱 번이나 배표를 보냈는데. 나는 카스미야. 먼저 항구의 검성 다이고를 만나 봐.']],()=>enterArea(10),'사쿠라항에 내리기')
}
function dojo(){
 const old=pathFor(p);
 popup('다이고의 도장','<p class="center">'+(old?'현재 직업 · '+old.name+'　전직은 무료입니다.':'한 길을 고르세요. 원래 검술도 계속 쓸 수 있습니다.')+'</p><div class="vstack">'+
 pathsEast.map((v,i)=>'<button class="school '+(p.job===i?'selected':'')+'" data-a="train:'+i+'">'+ic(v.icon)+'<span><b>'+v.name+'　·　'+v.skill+'</b><small>공격력 +'+v.atk+'　체력 +'+v.hp+'　기력 4</small><small>'+v.desc+'</small></span></button>').join('')+'</div><p class="muted small">전직하면 이전 직업의 보너스가 교체됩니다. 축제 거리에서 오니를 꺾으면 직업 기술이 각성합니다.</p>')
}
function train(i){
 if(!pathsEast[i])return;
 p.job=i;save();closePopup();effect('win');refreshTask();toast(pathFor(p).name+' 전직 · '+pathFor(p).skill+' 습득')
}
function bellCount(){
 const t=travel(p);
 return eastObjects.flat().filter(o=>o.item==='bell'&&t.opened.includes(o.key)).length
}
function eastSpeak(o){
 let line=o.line,bonus='',action='';
 if(o.role==='master')action=btn('전직하기','dojo','primary','sword');
 if(o.role==='shop')action=btn('장터 열기','shop','primary','gold');
 if(o.name==='카스미'&&roam.id===10&&done(p,10))line='이제 내 차례야. 첫 턴부터 한 턴씩 번갈아 가며 연과 내가 엄호할게.';
 if(o.role==='bells'){
  const f=travel(p).flags;
  if(bellCount()===3&&!f.festival){f.festival=true;p.hp+=25;p.atk+=5;save();effect('win');bonus='세 방울의 약속 완료　공격력 +5 · 체력 +25'}
  if(f.festival){repaint();line='저 불꽃 보여요? 세 송이 꽃이 하늘에서 피었어요. 이제 누나도 길을 찾겠죠.'}
  else bonus='꽃방울 '+bellCount()+' / 3　·　사쿠라항, 호타루 거리, 유키 신사'
 }
 portraitDialog(likeness[o.name],o.name,line,bonus,action)
}
function eastGoal(i){
 if(i>=15)return northGoal(i);
 if(!pathFor(p))return '검성 다이고와 대화해 전직하기';
 if(!done(p,i))return i===10?'북문 앞 갑파 해적 격파':places[i].quest;
 return i===14?'성문 앞 새벽의 종 울리기':'북쪽 길로 '+places[i+1].name+' 이동'
}
function eastBook(){
 if(p.northern)return northBook();
 const f=travel(p).flags,t=travel(p);
 popup('열도 탐험 수첩','<h3>세 방울의 약속　'+bellCount()+' / 3</h3><p>'+(f.festival?'축제의 불꽃을 보았다. 공격력 +5 · 체력 +25':bellCount()===3?'호타루 거리의 렌에게 돌아가자.':'사쿠라항과 호타루 거리, 유키 신사의 상자에서 꽃방울을 찾아 렌에게 전하자.')+'</p>'+
 '<div class="infoList">'+eastIds.map(i=>'<div><b>'+ic(done(p,i)?'check':openTo(p,i)?'compass':'lock')+places[i].name+'</b><span>'+lands[i].objects.filter(o=>o.kind==='box'&&t.opened.includes(o.key)).length+'/2　'+(done(p,i)?places[i].prize:places[i].enemy)+'</span></div>').join('')+'</div>'+(mode==='world'?'':btn('열도 전도','atlas','primary wide','map'))+btn('계속 걷기','close','wide'))
}
function eastFinal(){
 const lines=[['카스미','한 번만 더 잡아 줘. 이번엔 내 손 말고 이 종에 묶인 끈을.'],['나','다 같이 줄을 당겼다. 한 번 울린 종소리에 항구의 아침과 서울의 첫차가 동시에 깨어났다.'],['아카츠키','카스미. 오늘이 며칠이냐?'],['카스미','몰라. 내일이 있다는 것만 알아.']];
 if(travel(p).flags.festival)lines.push(['렌','누나가 돌아왔어요! 저기, 불꽃이 꺼진 자리에 첫 햇살이 보여요.']);
 talk(14,lines,()=>{
  p.sunrise=true;save();change('dawn',14);
  root.innerHTML='<div class="scene" style="background-image:url('+eastArt(4)+')"></div><div class="overlay"></div>'+particles(42)+
   '<div class="pane result"><span class="tag">제2부 · 붉은 달의 열도</span><h1>여덟 번째 아침</h1>'+ornament()+
   '<div class="eastParty">'+char(0)+char(1)+char(14)+(done(p,3)?char(2):'')+'</div><p>'+playerName()+' · '+pathFor(p).name+' Lv. '+p.level+'</p><p>열도 토벌 '+eastCount()+'/5　보물상자 '+travel(p).opened.length+'/10</p>'+
   northButton()+btn('열도 계속 탐험','explore','wide','compass')+btn('제목 화면으로','leave','plain wide')+'</div>'
 },'아침을 맞이한다','east/dawn',false)
}
function eastAtlas(id){
 change('world',id);selected=id;root.classList.add('eastern');
 const lines=eastIds.slice(1).map(i=>{
  const a=places[i-1],b=places[i];return '<path class="'+(done(p,i)?'past':openTo(p,i)?'available':'')+'" d="M'+a.x+' '+a.y+' L'+b.x+' '+b.y+'"/>'
 }).join('');
 root.innerHTML='<div class="atlasbg"></div><div class="eastMap" role="group" aria-label="아카츠키 열도 지도"><svg class="roads" viewBox="0 0 100 100" preserveAspectRatio="none">'+lines+'</svg>'+
 eastIds.map(pin).join('')+'<div id="walker" style="top:'+places[p.at].y+'%;left:'+places[p.at].x+'%">'+char(0)+'</div></div>'+
 '<div class="mapHeading"><h1>아카츠키 열도</h1><span>'+ic('star')+'토벌 '+eastCount()+' / 5</span></div>'+
 '<aside id="place" class="pane">'+questInfo(id)+'</aside><div class="eastNav">'+buttonGrid()+'</div>';
 if(p.points>0)promptGrow()
}
