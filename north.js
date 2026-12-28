'use strict';
// Northern epilogue. Never mutate the save from which this trip departed.
const northKey='byeolgil-north-v1',northIds=[15,16,17,18,19,20,21,22];
let northRun=load(northKey);
if(!Array.isArray(northRun?.postcards)||!northRun.northern||!eastern(northRun)||!pathFor(northRun)||!Array.isArray(northRun.cleared)||
 !northIds.includes(northRun.at)||northRun.travel?.area!==northRun.at||!Array.isArray(northRun.travel.opened)||
 !Array.isArray(northRun.travel.visited)||!northRun.travel.flags||!openTo(northRun,northRun.at))northRun=null;
Object.assign(likeness,{사나:22,겐지:24});
faceTitles.push('북행 우편배달부','북행 우편배달부','마지막 열차의 차장','마지막 열차의 차장');
Object.assign(newIcons,{post:'book',signal:'star'});
Object.assign(verbs,{post:'읽기',signal:'점등'});
const stations=[
 ['마쓰시마 만',9,'솔섬의 이무기',1400,53,'nhsgnh','해류도','소나무 섬마다 흰 봉투가 매달려 있다. 바닷물이 봉투를 한 장씩 읽고 있다.'],
 ['긴잔 온천',10,'서리 토끼',1520,56,'sghnhn','유리 등피','김 서린 창문에 누군가 손가락으로 내일 날짜를 적었다.'],
 ['아오모리 등불제',10,'불등 무사',1690,59,'hngshg','해협 도항권','등불 행렬이 바다로 향한다. 등 뒤에는 검은 물이 찰랑인다.'],
 ['하코다테항',9,'해저 잠수부',1920,65,'ghnshn','황동 열쇠','바닷속에서 종이 울렸다. 출항을 알리는 신호가 아니다.'],
 ['오타루 운하',10,'태엽 부엉이',2260,78,'sfnghn','멈춘 회중시계','운하의 그림자가 다리보다 꼭 일 분씩 늦게 움직인다.'],
 ['비에이 언덕',11,'꽃뿔 사슴',2650,84,'nfgshnn','말린 꽃갈피','눈길을 오래 걸었더니 한여름의 언덕에 닿았다. 이곳에 누가 여름을 맡겼을까.'],
 ['아바시리 유빙',12,'빙벽의 큰곰',2970,94,'hfnnghs','은빛 검표 가위','유빙 아래에 객차가 한 칸씩 묻혀 있다. 창문마다 빈 도시락 두 개.'],
 ['왓카나이 종착역',12,'잔야의 차장',3840,105,'nghfnns','종착역의 열쇠','차장은 승객이 다 내린 뒤에야 퇴근할 수 있다. 승객 명부의 마지막 한 줄에 내 이름이 있다.']
];
const conversations=[
 [
  [['사나','저 이무기는 편지를 먹고 살아요. 그런데 오늘 아침부터 뭘 삼키지 못하고 있어요.'],['카스미','파도 사이에 붉은 실이 보여. 내가 배표를 묶을 때 쓰던 실이야.'],['연','입을 벌리면 제가 실을 끊을게요. 물살을 좀 돌려 줘요!']],
  [['나','밧줄인 줄 알았는데, 가느다란 실 일곱 겹이었다. 맨 끝에 작은 쇠집게가 달렸다.'],['사나','아버지 검표 가위에 매달던 집게예요. 한번 쥐면 안 놓는 분인데.'],['카스미','실이 냇물을 거슬러 올라가. 같이 가자. 밤에 출발한 배가 어디에 닿았는지 알아야겠어.']]
 ],[
  [['연','저 토끼가 뛰어간 자리에만 눈이 녹아요. 발자국 모양이 꼭 글씨 같아요.'],['사나','“먼저 자라.” 아버진 꼭 저렇게 짧은 편지만 남겼어요. 난 꼬박 새우고도 자는 척했는데.'],['나','등불을 돌려 비추자 벽 위로 토끼의 커다란 그림자가 일어섰다.']],
  [['사나','작은 토끼가 유리 등피 안에서 자고 있었네요. 어미가 입구를 지키고 있었구나.'],['카스미','조심해서 들어 봐. 유리에 비치는 게 여기 풍경이 아니야. 바다 위로 축제 행렬이 지나가.']]
 ],[
  [['카스미','저 등불을 든 무사, 행렬을 벌써 세 번이나 돌고 있어.'],['나','장대 끝마다 사람 대신 빈 외투가 걸려 있다. 왼쪽 소매가 일제히 바다 건너를 가리켰다.'],['사나','맨 뒤 외투가 아버지 거예요. 소매를 제가 잘못 기워서 단추가 안쪽에 달렸거든요!']],
  [['사나','주머니에 표 두 장이 남았어요. 둘 다 쓰가루 해협을 건너요.'],['연','등불을 따라가는 축제 배와 가라앉은 우편물을 건질 작은 배예요. 하나만 탈 수 있겠어요.'],['카스미','북쪽 선착장으로 가자. 뭘 골라도 이 외투는 꼭 챙겨.']]
 ],[
  [['사나','부두 밑에서 누가 사다리를 두드려요. 세 번, 쉬었다가 두 번.'],['나','물에 잠긴 기관실의 창문에 손바닥이 붙었다. 낡은 잠수복이 닻을 끌며 기어올라왔다.'],['카스미','투구 안에 아무도 없어. 저 녀석, 누군가를 아직도 건지러 다니는 거야.']],
  [['나','놋쇠 투구를 열자 바닷물과 함께 작은 열쇠가 쏟아졌다.'],['사나','우편차의 열쇠예요. 이걸 여기 버렸다면 아버지는 대체 어떻게 문을 잠그셨지?'],['연','뒷면에 ‘오타루 보관소’라고 새겨져 있어요.']]
 ],[
  [['사나','보관소에 시계가 하나뿐이에요. 그런데 소리는 두 개가 나요.'],['나','고개를 돌리자 부엉이의 한쪽 눈은 어제, 다른 눈은 오늘을 가리키고 있었다.'],['카스미','눈이 마주치면 기력을 빼앗겨. 급습이 보이면 빠른 베기로 태엽을 끊어!']],
  [['겐지','북행 우편열차 차장 겐지입니다. 사나야, 이번엔 좀 늦을 것 같구나.'],['사나','…아버지?'],['나','회중시계 뚜껑을 닫자 목소리가 끊겼다. 초침 밑에 보랏빛 꽃가루가 끼어 있었다.'],['사나','이제야 알았어요. 두 번째 소리는 초침이 아니었어. 아버지가 말하기 전에 목을 가다듬는 소리였어요.','',23]]
 ],[
  [['카스미','여긴 한여름이잖아. 눈도 없고, 달도 없어.'],['사나','이 언덕에서 아버지와 도시락을 먹기로 했어요. 열차가 멈추기 전날에요.'],['나','사슴이 고개를 들자 뿔에 매달린 수백 개의 여름이 차례로 피어났다.']],
  [['겐지','밥은 식어도 되니까 먼저 먹으렴. 나는 마지막 손님을 기다리마.'],['사나','이 말을 듣고 싶어서 매일 도시락을 두 개나 쌌는데… 이제는 좀 화가 나요.','',23],['카스미','나도 오라버니한테 화가 났어. 날 위해서라며 내일을 통째로 없애 버렸으니까. 만나서 꼭 얘기해.']]
 ],[
  [['연','유빙이 깨질 때마다 객차가 하나씩 떠올라요. 벌써 여섯 칸째예요.'],['사나','일곱 번째 칸에 차장실이 있어요. 저 곰이 가위를 쥔 발로 얼음을 누르고 있어요.'],['나','곰이 발을 드는 순간 얼음 틈으로 가위 한쪽이 번뜩였다.']],
  [['카스미','가위 날에 내 글씨가 찍혀 있어. ‘이 표를 가진 이를 꼭 데려와 주세요.’'],['나','내가 받은 표는 한 장이었어. 설마 나머지 표로도 내가 타야 했던 거야?'],['사나','아버지는 일곱 밤을 전부 운행하셨어요. 매일 한 명씩, 오지 않는 손님을 기다리면서.']]
 ],[
  [['겐지','승객 한 분 미탑승. 금일 막차는 출발을 보류합니다.'],['사나','아버지, 고개 좀 들어 봐요. 제가 누구를 데리고 왔는지.'],['겐지','승객 한 분 미탑승. 금일 막차는…'],['카스미','저 그림자가 같은 안내를 반복하게 만들고 있어. 불빛이 붉어지면 강타가 연달아 올 거야!']],
  [['겐지','…이런. 손님이 바로 앞에 계셨군요. 오래 기다리게 해서 죄송합니다.'],['사나','오래 기다린 사람은 여기 또 있어요.'],['겐지','사나야. 외투 소매가 왜 이렇게 짧아졌니?'],['사나','그건 제 외투예요. 안쪽에 단추를 달아 둔 게 아버지 거고요. 자, 이제 갈아입어요.','',23]]
 ]
];
const letters=[
 ['솔잎','첫날엔 바람이 세서 표 모서리를 솔잎으로 꿰맸다. 손을 찌르지 않게 끝을 잘라 두었다.','이렇게 조심스러운 사람이 사람을 어제 자정에 부른 거야?'],
 ['찬 유리','둘째 날엔 잉크가 얼어서 입김으로 녹였다. 돌아오는 길엔 창가 자리에 앉으세요.','창가라니. 바깥을 볼 때만큼은 무섭지 않았으면 했나 봐.'],
 ['빈 소매','셋째 날엔 표를 외투에 숨겼다. 오라버니가 들키면 뺏어 갈 테니까.','소매를 기운 빨간 실. 사나가 벌써 한 번 도와줬구나.'],
 ['해저의 종','넷째 날, 손님이 도착하면 종을 세 번, 내리면 두 번 울려 달라고 부탁했다.','투구 안에서 들리던 게 그 신호였어. 난 벌써 내렸는데.'],
 ['초침','다섯째 날, 차장님이 물으셨다. 어제 오신 손님이면 오늘도 같은 분이냐고. 대답하지 못했다.','매일 새로 찍힌 표 한 장. 차장님 눈엔 내가 매번 다른 사람이었어.'],
 ['꽃갈피','여섯째 날엔 표를 쓰기 싫었다. 누군가 나를 기다리느라 자기 집에 못 간다는 걸 알았다.','지워진 글씨 밑에 도시락 그림이 둘 있다. 하나는 뚜껑이 열려 있다.'],
 ['뒷면','일곱째 날. 앞면에는 예전처럼 썼다. 뒷면에는 처음으로 적었다. 손님이 오면 차장님도 같이 내려 주세요.','일곱 장을 포개니 빨간 실이 한 줄로 이어진다. 가위가 꼭 한 번 들어갈 만큼.']
];
const signals={
 16:['눈이 먼저 내렸다. 불을 피우자 눈이 녹아 물이 되었다.','201'],
 19:['물에 비친 불빛을 눈이 가렸다. 다시 불이 켜졌다.','1020'],
 21:['물 위로 눈이 두 번, 불빛 너머로 물이 한 번.','12201']
};
const guides=[
 '우체통에 남은 게 있는지 좀 봐 주실래요? 배표 뒷면도 읽어 주세요. 일곱 장을 모으면 아버지를 도울 수 있을 거예요.',
 '오른쪽 신호등에 풍경을 차례로 옮겨 봐요. 물이 얼면 눈이 되고, 눈은 불 앞에서 다시 물이 돼요.',
 '부두의 큰 북이 울리면 먼저 방어해. 세게 내려칠수록 반격할 기회가 커져.',
 '잠긴 투구는 평범한 베기로 열기 힘들어요. 검술로 틈을 벌려 보세요.',
 '운하에 비친 모습은 거꾸로지만, 일어난 일은 순서대로 기억해요. 마지막 불빛까지 꼭 켜 줘요.',
 '어제 생각해 뒀던 말이 있어. 오라버니랑 같이 늦잠도 자고, 가끔은 밥도 태우고 싶다고.',
 '아버지가 가르쳐 주셨어요. 신호에서 같은 빛이 두 번 나와도 한 번을 빼먹으면 안 돼요.',
 '그림자가 폭주하면 강타가 두 번 올 수 있어요. 전에는 제가 저 불빛을 보면서 잠들곤 했는데.'
];
const northEnds=['이번 역에서 내립니다','북행 우편배달부','두 사람의 퇴근길'];
function signalReady(who,i){return !signals[i]||!!travel(who).flags['lit'+i]}
for(const [k,id] of northIds.entries()){
 const [name,stage,enemy,hp,dmg,moves,prize,desc]=stations[k];
 places.push({name,stage,enemy,hp,dmg,moves,prize,desc,quest:enemy+' 격파',prev:id-1,level:14+k,sprite:id});
 stories.push(conversations[k][0]);aftermath.push(conversations[k][1])
}
for(const [k,id] of northIds.entries()){
 const kasumi=k===2||k===5;
 const left=[319,340,324,335,331,292,325,350][k],right=960-left;
 const objects=[NPC(left,322,kasumi?15:21,kasumi?'카스미':'사나',guides[k]),beast(480,213),
  chest(left-32,452,65+k*8,1),chest(right+32,223,45+k*7,k%2+1)];
 if(k<7)objects.push({kind:'post',name:'우체통',side:'mail'+id,s:23,x:right,y:421});
 if(signals[id])objects.push({kind:'signal',name:'신호등',side:'lit'+id,s:24,x:right-28,y:320});
 if(k)objects.push(gate(480,563,id-1));
 objects.push(k<7?gate(480,95,id+1):{kind:'sunrise',name:'검표대',x:480,y:95});
 objects.forEach((o,j)=>{o.key=id+'-'+j;if(o.kind==='beast')o.name=places[id].enemy});
 lands.push({bg:'n'+id,start:[480,483,'u'],ground:[[left-69,155,right+69,522],[431,62,529,586]],objects});
 if(k)arrivals[id+'-'+(id-1)]=[480,154,'d']
}
function stamps(){return northIds.filter(id=>travel(p).flags['mail'+id]).length}
function northGoal(i){
 if(!signalReady(p,i))return '오른쪽 신호등의 암호 풀기';
 if(!done(p,i))return places[i].quest;
 if(i===22)return '검표대에서 마지막 표 고르기';
 return i===17&&!p.passage?'북쪽 선착장에서 배 고르기':'북쪽으로 · '+places[i+1].name
}
function northButton(){
 return btn(northRun?'북방편 이어하기 · Lv. '+northRun.level:expedition?.sunrise?'일행과 북방으로':'북방편 바로 시작 · Lv. 15','north','wide polarBtn','compass')
}
function northEntry(){
 return '<div class="northCover"><small>도호쿠에서 홋카이도까지</small><strong>북방편 · 일곱 장의 배표</strong></div>'+northButton()+
 '<p class="muted small">'+(northRun?'저장 위치 · '+places[northRun.at].name:expedition?.sunrise?'열도 결말을 본 일행과 함께 출발합니다.':'열도 결말 이후의 이야기입니다. 먼저 시작하면 기본 일행으로 출발합니다.')+' 각 여정은 따로 저장됩니다.</p>'+
 (northRun?btn('북방편 새 여정','northreset','plain wide'):'')
}
function departNorth(fresh){
 closePopup();
 if(mode==='roam')stopWalking();
 if(northRun&&!fresh){p=northRun;enterArea(p.at,true);return}
 const inherit=expedition?.sunrise;
 const hero=inherit?JSON.parse(JSON.stringify(expedition)):Object.assign(newPlayer('하진',0),{
  level:15,chapter:2,job:0,hp:254,atk:55,weapon:5,armor:4,gold:230,potions:6,cleared:Array.from({length:15},(_,i)=>i)
 });
 p=hero;p.at=15;p.northern=true;p.travel={area:15,visited:[],opened:[],flags:{}};p.postcards=[];
 p.gold+=120;p.potions+=3;save();
 talk(15,[['나','여덟 번째 아침. 홍월성의 종이 멎고 나서도 누군가 문을 두드렸다.','east/dawn'],['사나','반송 우편입니다. 수취인은… 어머. 여기 계시잖아요?','east/dawn'],['카스미','내가 보낸 배표의 반쪽이야. 검표할 때 떼어 가는 쪽. 뒷면에 누가 이렇게 썼지?'],['나','“손님 한 분을 기다리고 있습니다. 북행 우편열차 차장 겐지.”'],['사나','저희 아버지예요. 일곱 밤 전부터 퇴근을 안 하셨어요. 편지가 떠밀려 온 만까지 같이 가 주실래요?']],()=>enterArea(15),'마쓰시마 만으로')
}
function readPost(id){
 const [title,letter,answer]=letters[id-15],f=travel(p).flags,first=!f['mail'+id];
 if(first){f['mail'+id]=true;save();repaint();effect('win')}
 popup('배표 뒷면 · '+title,'<div class="ticket"><small>제 '+(id-14)+' 야　/　'+places[id].name+'</small><p>'+letter+'</p><b>카스미</b></div><p>'+answer+'</p><p class="center">'+(stamps()===7?'일곱 장 완성 · 종착역의 숨은 선택이 열렸습니다.':'회수한 배표　'+stamps()+' / 7')+'</p>'+btn('우편 수첩','quests','wide','book')+btn('계속 걷기','close','primary wide'))
}
let sequence='';
function signalBoard(input=''){
 const id=roam.id,[clue,code]=signals[id],names=['불','물','눈'];
 if(signalReady(p,id)){toast('신호등이 켜져 있습니다.');return}
 if(!input)sequence='';
 else if(/^[012]$/.test(input))sequence+=input;
 if(sequence===code){
  travel(p).flags['lit'+id]=true;save();repaint();effect('special');
  popup('신호가 닿았다','<img class="loot" src="'+sprite(24)+'" alt=""><p class="center">선로 너머에서 '+places[id].enemy+' 등장!</p>'+btn('계속 걷기','close','wide primary'));return
 }
 const wrong=!code.startsWith(sequence);
 if(wrong)sequence='';
 popup('선로 신호등','<p class="center">'+clue+'</p><div class="signalCode">'+[...code].map((x,i)=>'<span>'+(names[sequence[i]]||'◇')+'</span>').join('')+'</div><p class="center small">'+(wrong?'빛이 꺼졌다. 처음부터 다시 맞춰 보자.':'풍경이 바뀐 순서대로 불빛을 켜세요.')+'</p><div class="signalRow">'+names.map((n,j)=>btn(n,'pulse:'+j,'', ['fire','moon','star'][j])).join('')+'</div>'+btn('처음부터','pulse','plain wide'))
}
function crossStrait(){
 closePopup();
 talk(17,[['사나','어느 배든 새벽에 닿아요. 작은 배를 타면 물에 빠진 편지를 건질 시간이 있어요.'],['카스미','큰 배에선 무사들이 검을 맞대며 길을 열어 준대. 너도 한 수 배울 수 있을걸.']],()=>{
  change('choose',17);
  root.innerHTML='<div class="scene" style="background-image:url('+eastArt(9)+')"></div><div class="overlay"></div><div class="pane result"><span class="tag">아오모리 → 하코다테</span><h1>쓰가루 해협</h1>'+ornament()+btn('우편선 · 체력 +30','ship:1','wide','book')+btn('등불선 · 공격력 +5','ship:2','wide','sword')+'</div>'
 },'배 고르기')
}
function embark(choice){
 if(p.passage||!done(p,17))return;
 p.passage=choice;
 if(choice===1)p.hp+=30;else p.atk+=5;
 save();
 talk(18,choice===1?
  [['연','줄을 잡아요! 물에 빠진 자루가 숨을 쉬고 있어요.'],['나','자루를 건져 열었다. 말라 있던 편지가 한꺼번에 숨을 내쉬자 따뜻한 김이 났다.'],['사나','주소가 다 번져도 알아볼 수 있어요. 제가 직접 쓴 편지들이니까요. 아버지한테 잘 먹고 있다고, 매일.']]:
  [['카스미','검 끝에 불을 달고 흔들어 봐. 파도가 배 옆구리에 부딪칠 때 딱 한 번!'],['나','뱃전에 부딪쳐 흩어진 불꽃이 해협 건너까지 줄을 그었다.'],['사나','저기, 한 개가 돌아와요! 아버지가 차창으로 흔드시던 불빛이에요.']],()=>enterArea(18),'하코다테에 내리기')
}
function northAtlas(){
 popup('북방 노선도','<p class="center small">열린 역을 누르면 이동합니다.　배표 '+stamps()+' / 7</p><div class="routes">'+northIds.map((i,k)=>
  (k===3?'<strong>쓰가루 해협　·　홋카이도</strong>':k===0?'<strong>도호쿠</strong>':'')+
  '<button data-a="ride:'+i+'" style="background-image:linear-gradient(0deg,#061428 5%,#06142811),url('+fieldArt('n'+i)+')" '+(!openTo(p,i)?'disabled':'')+'><small>'+ic(!openTo(p,i)?'lock':done(p,i)?'check':'compass')+(p.at===i?'현재 위치':!openTo(p,i)?'미개통':done(p,i)?'토벌 완료':'이동')+'</small><b>'+places[i].name+'</b></button>').join('')+'</div>'+btn('계속 걷기','close','wide'))
}
function northBook(){
 const t=travel(p);
 popup('북행 우편 수첩','<p>'+northGoal(p.at)+'</p><div class="collect"><span>배표 '+stamps()+'/7</span><span>상자 '+t.opened.length+'/16</span><span>결말 '+p.postcards.length+'/3</span></div><p class="muted small">빨간 우체통에서 배표를 모으세요. 모두 모으면 검표대에서 새 선택이 열립니다. 아래에서 찾은 표를 다시 읽을 수 있습니다.</p>'+
 northIds.slice(0,7).map((i,k)=>btn(places[i].name+' · '+(t.flags['mail'+i]?letters[k][0]:'미수거'),'mail:'+i,'wide',t.flags['mail'+i]?'book':'lock',!t.flags['mail'+i])).join('')+
 (p.passage?'<p>쓰가루 해협　'+(p.passage===1?'우편선 · 체력 +30':'등불선 · 공격력 +5')+'</p>':'')+p.postcards.map(i=>'<p>✦ '+northEnds[i]+'</p>').join('')+btn('북방 노선도','atlas','wide primary','map'))
}
function northFinal(){
 change('choose',22);
 root.innerHTML='<div class="scene" style="background-image:url('+eastArt(12)+')"></div><div class="overlay"></div>'+particles(30)+
 '<div class="pane result"><span class="tag">왓카나이 · 마지막 검표</span><h1>한 번의 가위질</h1>'+ornament()+'<p>겐지가 가위를 건넸다. 어디에 구멍을 낼까?</p>'+
 btn('내 이름을 오린다','punch:0','wide','moon')+btn('차장 칸을 오린다','punch:1','wide','book')+btn(stamps()===7?'일곱 장을 포개어 자른다':'배표가 더 필요하다 · '+stamps()+'/7','punch:2','wide polarBtn','star',stamps()!==7)+btn('돌아가서 더 찾기','explore','plain wide')+'</div>'
}
function punch(i){
 if(!done(p,22)||i===2&&stamps()<7)return;
 const routes=[
  [['나','명부에서 내 이름을 오리자 손바닥에 꼭 내 모양의 빈자리가 남았다.'],['겐지','손님은 여기서 내리시면 됩니다. 남은 여섯 분은 제가 다음 열차로 모시지요.'],['사나','그럼 난 여기 있을래요. 이번엔 아버지가 창밖을 보면 내가 보이게.','',23],['나','기차가 떠났다. 사나 옆에 앉아 도시락 한 개를 둘이 나눠 먹었다.']],
  [['나','차장 칸에 내 이름을 써넣었다. 새 모자는 좀 컸다.'],['사나','첫 배달은 제가 부탁할게요. 주소는 비에이 언덕, 수신인은 작년 여름의 저예요.'],['겐지','내가 불러 주마. “사나야, 늦어서 미안하다. 내일은 내가 도시락을 싸마.”','',25],['카스미','혼자서 다 들겠다고? 줘 봐. 난 이제 편지를 쓰는 쪽보다 전하는 쪽이 좋아.']],
  [['나','배표를 포개고 붉은 실만 잘랐다. 표 일곱 장에 찍힌 이름이 한 줄로 겹쳐졌다.'],['카스미','한 명이야, 차장님. 어제도 오늘도. 그리고 손님이 내리면 차장님도 같이 내려 달라고 썼어요.'],['겐지','그 작은 글씨를 읽으려면 안경이 필요한데, 집에 두고 와서 말이지.','',25],['사나','그럼 집에 가요. 근데 가는 길에 나한테 좀 혼나야 돼요. 아주 많이.','',23],['나','겐지가 딸의 가방을 들어 주었다. 사나는 한 손으로 아버지 소매를 붙들고, 남은 손으로는 그 가방을 다시 반쯤 들었다.'],['연','이상하죠. 저 두 사람 발자국만 벌써 봄이에요.','east/n2']]
 ];
 talk(22,routes[i],()=>{
  if(!p.postcards.includes(i))p.postcards.push(i);save();change('dawn',22);effect('win');
  root.innerHTML='<div class="scene" style="background-image:url('+eastArt(i===2?11:12)+')"></div><div class="overlay"></div>'+particles(30)+
   '<div class="pane result"><span class="tag">북방편 · 일곱 장의 배표</span><h1>'+northEnds[i]+'</h1>'+ornament()+'<div class="eastParty">'+char(0)+char(1)+'<img src="'+sprite(21)+'" alt="사나">'+(i?'<img src="'+sprite(22)+'" alt="겐지">':'')+'</div><p>배표 '+stamps()+'/7　상자 '+travel(p).opened.length+'/16　결말 '+p.postcards.length+'/3</p><p>검표대에서 다른 결말도 볼 수 있습니다.</p>'+btn('종착역으로','explore','wide primary','compass')+btn('제목 화면으로','leave','wide plain')+'</div>'
 },'아침 우편 도착','',false)
}
function northCmd(cmd,z){
 if(cmd==='northreset'){
  popup('북방편을 다시 시작할까요?','<p>북방편의 수집과 결말 기록이 교체됩니다. 1부와 열도 본편 기록은 유지됩니다.</p>'+btn('기록 유지','close','wide primary')+btn(expedition?.sunrise?'열도 일행과 다시 출발':'기본 일행으로 다시 출발','northfresh','wide'));return true
 }
 if(cmd==='north'||cmd==='northfresh'){departNorth(cmd==='northfresh');return true}
 if(!p?.northern)return false;
 if(cmd==='ship'&&mode==='choose'&&['1','2'].includes(z)){embark(+z);return true}
 if(cmd==='punch'&&mode==='choose'&&['0','1','2'].includes(z)){punch(+z);return true}
 if(mode!=='roam')return false;
 if(cmd==='ride'&&northIds.includes(+z)){enterArea(+z,+z===p.at);return true}
 if(cmd==='pulse'&&signals[p.at]){signalBoard(z);return true}
 if(cmd==='mail'&&travel(p).flags['mail'+z]){readPost(+z);return true}
 return false
}
