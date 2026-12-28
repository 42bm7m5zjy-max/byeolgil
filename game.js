'use strict';
// A journey is a graph. The island is an optional detour.
const places=[
  {name:'별내나루',x:36,y:51,prev:-1,stage:0,icon:'house',enemy:'가시 도깨비',sprite:3,hp:36,dmg:7,moves:'nhn',level:1,desc:'처음 눈을 뜬 나루터. 강가에 작은 주막과 대장간이 있다.',quest:'낯선 궁수를 도와 도깨비를 물리치자.',prize:'궁수 연 합류'},
  {name:'달솔숲',x:39,y:65,prev:0,stage:1,icon:'tree',enemy:'푸른 갈기 늑대',sprite:4,hp:76,dmg:12,moves:'nhnn',level:2,desc:'솔바람 사이로 짐승의 울음이 들린다. 늑대 발밑에서 작은 종이 빛난다.',quest:'늑대가 지키는 은방울을 찾자.',prize:'은방울'},
  {name:'안개포구',x:24,y:78,prev:1,stage:2,icon:'anchor',enemy:'쇠갑옷 집게',sprite:5,hp:123,dmg:15,moves:'ghnn',level:3,desc:'간조에만 열리는 바닷길. 거대한 게가 등대의 불씨를 삼켜 버렸다.',quest:'포구의 등대에 다시 불을 켜자.',prize:'첫 번째 별빛'},
  {name:'숨비섬',x:18,y:94,prev:2,stage:2,icon:'paw',enemy:'현무암 돌지기',sprite:6,hp:158,dmg:18,moves:'nhghn',level:4,desc:'파도에 갇힌 흰여우가 구슬픈 울음을 낸다. 은방울이 그 소리에 맞춰 떨린다.',quest:'돌지기에게서 흰여우를 구하자.',prize:'별여우 미르 합류'},
  {name:'노을재',x:63,y:76,prev:2,stage:1,icon:'mountain',enemy:'붉은 숲지기',sprite:3,hp:194,dmg:20,moves:'nghn',level:4,desc:'낙엽이 불씨처럼 날리는 고개. 뒤엉킨 덩굴 속에서 누군가 길을 잃었다.',quest:'여행자들을 가둔 덩굴을 걷어 내자.',prize:'별빛 검술 각성'},
  {name:'바람마루',x:62,y:48,prev:4,stage:3,icon:'mountain',enemy:'천년 바위장승',sprite:6,hp:255,dmg:23,moves:'hnngh',level:5,desc:'동쪽 산맥 가장 높은 봉우리. 백 년을 잠들었던 장승의 눈이 열린다.',quest:'산등성이에 두 번째 등불을 밝히자.',prize:'두 번째 별빛'},
  {name:'저문성',x:29,y:32,prev:5,stage:0,icon:'castle',enemy:'그림자 검객',sprite:7,hp:306,dmg:26,moves:'nhnsh',level:6,desc:'한낮에도 그림자가 사라지지 않는 옛 도읍. 낯익은 붉은 목도리가 보인다.',quest:'붉은 목도리를 두른 자를 쫓자.',prize:'반쪽 승차권'},
  {name:'서리길',x:56,y:25,prev:6,stage:3,icon:'moon',enemy:'그믐의 설랑',sprite:4,hp:386,dmg:29,moves:'snhgh',level:7,desc:'마지막 등불이 묻힌 눈길. 고요한 설원에 발자국이 하나씩 늘어난다.',quest:'눈 속에 잠든 마지막 등불을 깨우자.',prize:'세 번째 별빛'},
  {name:'하늘못',x:62,y:9,prev:7,stage:3,icon:'star',enemy:'별문지기 백호',sprite:8,hp:527,dmg:33,moves:'nhsghnh',level:8,desc:'북녘의 흰 산 꼭대기. 세 줄기 별빛이 호수 위로 돌아갈 문을 그린다.',quest:'백호의 시험을 통과하고 길을 선택하자.',prize:'별길의 열쇠'}
];
const stories=[
 [
 ['서울 · 막차','한강을 건너는 막차 안. 잠깐 눈을 붙였다가, 휴대폰 진동에 눈을 떴다.','train'],
 ['발신자  ·  나','다음 역에서 내려. 누가 네 이름을 부르면, 꼭 대답해 줘.','train'],
 ['차내 방송','이번 역은…… 별내나루. 내리실 문은 하늘입니다.','train'],
 ['???','들려요? 제발, 아무나 좋으니 대답해 줘요!'],
 ['나','…여기요!\n발밑의 물이 걷혔다. 전동차도, 선로도 없었다.'],
 ['연','제가 부른 건 산신님인데… 일단 이 칼부터 받아요! 저 녀석이 아이들을 쫓고 있어요.']
 ],
 [['연','이 숲에 사는 여우가 별길을 안내했대요. 그런데 벌써 세 번째 달이 뜰 때까지 방울 소리가 안 들려요.'],['나','잠깐, 저 늑대 발밑에… 방울에 새겨진 별이 내 휴대폰에 찍힌 무늬랑 같아.']],
 [['등대지기','사흘째 배가 못 들어와. 저놈이 불씨를 먹어 버린 뒤로 바닷길이 사라졌거든.'],['연','저 등대가 세 등불 중 하나예요. 집으로 돌아가는 길도 여기서 시작돼요.']],
 [['나','여우에게 닿으려는 순간, 검은 바위가 길을 막았다. 여우의 목에 은방울을 달았던 끈이 남아 있다.'],['돌지기','길잡이는 섬을 떠날 수 없다. 돌이 품은 맹세를 깰 수 있다면 데려가라.']],
 [['길 잃은 아이','아저씨도 집에 못 가요? 그럼 이 실 좀 잡아 줘요. 뒤에 애들이 더 있어요.'],['나','수풀 밖으로 뻗은 실을 손목에 묶었다. 줄이 팽팽해지더니 덩굴이 움직였다.']],
 [['연','제가 나루에서 빌었던 소원, 사실은 하나 더 있어요. 먼저 소환됐다가 사라진 사람을 찾게 해 달라고요.'],['나','그 순간 두 번째 등불을 받치던 바위에 푸른 눈이 떠졌다.']],
 [['검객','아직도 그 낡은 목도리를 두르고 있군. 집에 가고 싶은가? 그럼 내 자리를 대신해라.'],['나','그의 손에 들린 건 서울에서 쓰던 교통카드였다. 모서리가 깨진 자리까지 내 것과 똑같다.']],
 [['연','그 사람도 처음엔 나루에 떨어졌어요. 우리를 살리고는, 아무에게도 작별 인사를 못 했죠.'],['나','사라진 발자국 위에 내 신발을 포갰다. 눈앞의 흰 입김이 짐승의 형상으로 굳어졌다.']],
 [['백호','두 세계가 맞닿는 순간마다 한 명의 길잡이가 여기에 남는다. 네 그림자가 그 자리를 오래 지켜 왔지.'],['나','나를 이곳으로 보낸 문자는… 다른 시간에 남겨진 내가 보낸 거였구나.'],['백호','그림자를 거두려거든 먼저 네가 길을 선택할 자격이 있음을 보여라.']]
];
const aftermath=[
 [['연','고마워요. 저는 나루의 궁수 연이에요. 여긴 해온. 당신이 살던 곳으로 가려면 세 등불을 밝혀 북쪽 하늘못을 열어야 해요.'],['나','유리창처럼 금이 간 휴대폰에 지도가 떠올랐다. 서쪽의 굽이진 해안, 동쪽의 긴 산맥. 분명 아는 모양인데, 이름이 전혀 다르다.'],['연','달솔숲부터 가요. 저도 함께할게요. 이번엔 제가 뒤를 지킬 차례예요.']],
 [['나','작은 은방울을 주웠다. 바닷바람도 없는 숲에서 짭짤한 파도 냄새가 났다. 남쪽으로 가라는 신호 같다.']],
 [['연','첫 등불이 켜졌어요! 노을재로 가면 두 번째 등불이 있는 산으로 갈 수 있어요.'],['뱃사공','섬에도 잠깐 들러 보겠나? 남쪽 숨비섬에 그 방울 주인이 살지. 뱃삯은 됐네.']],
 [['미르','…이제야 찾았네. 그 방울, 원래 네가 내 목에 달아 준 거야.'],['나','말하는 여우도 놀랍지만, 처음 만난 여우가 나를 기억한다는 게 더 이상했다.']],
 [['길 잃은 아이','다신 길 잃지 말라고 이 매듭을 묶어 줄게요. 아저씨도 꼭 집에 가요.'],['나','칼자루에 매듭을 묶자 손끝이 따뜻해졌다. 별빛이 검을 타고 더 멀리 뻗는다.']],
 [['연','두 번째 등불도 밝혔네요. 저쪽 저문성에 붉은 목도리를 두른 검객이 나타났대요. 내가 찾던 사람일지도 몰라요.']],
 [['검객','난 집으로 가는 문을 열고도 돌아서야 했어. 길을 지킬 이가 없었거든. 이번엔… 다르게 해 봐.'],['나','그가 건넨 승차권에는 내 이름이 반쯤 적혀 있었다. 뒷면엔 낯익은 필체로 한 줄. “다음 역에서 내려.”']],
 [['연','세 불빛이 모였어요. 하늘못이 밤하늘을 비추기 전에 가요.'],['나','꺼진 줄 알았던 휴대폰이 켜졌다. 메시지 창엔 ‘받는 사람  ·  나’가 떠 있었다.']],
 [['백호','네 그림자를 거두겠다. 이제 저 문을 지나면 서울의 막차로 돌아간다. 여기 남는다면 네가 새 길잡이다.'],['연','이번엔 내가 대답할게요. 어디로 가든, 당신이 부르면 꼭 대답할게요.']]
];
const ends=[
 {name:'막차의 끝',choice:'서울로 돌아간다',bg:'train',lines:[['나','“다음 역에서 내려.” 전송을 누르고 문을 넘었다. 서울의 막차 안, 내 손에 은방울이 하나 들려 있었다.'],['휴대폰','연 님이 위치를 공유했습니다.\n별내나루까지의 거리를 계산할 수 없습니다.','train']]},
 {name:'새로운 길잡이',choice:'해온에 남는다',bg:'stage0',lines:[['나','승차권을 접어 작은 배를 만들었다. 물살을 따라 흘러간 종이배가 서울의 한강에 닿기를 빌었다.'],['연','신임 길잡이님, 첫 의뢰예요. 나루에 이상한 옷을 입은 사람이 또 떨어졌대요. 이번엔 자전거도 같이요!']]},
 {name:'두 세계의 첫차',choice:'미르와 새 길을 연다',bg:'title',lines:[['미르','길잡이가 꼭 하나여야 한다고 누가 그래? 네가 저쪽 끝을 잡아. 난 이쪽 끝을 잡을게.'],['나','두 장의 반쪽 승차권을 맞대자, 별길이 고리처럼 이어졌다. 막차가 떠난 자리에 첫차가 들어왔다.'],['차내 방송','다음 역은 별내나루, 별내나루입니다. 이번 역에서 달솔숲 방면으로 갈아타실 수 있습니다.']]}
];
const schools=[{name:'유성검',desc:'별빛으로 큰 피해를 준다.',ratio:2.35,heal:0},{name:'달빛검',desc:'공격하며 최대 체력의 20%를 회복한다.',ratio:1.7,heal:0.2}];
function newPlayer(name,school){return {name,school,level:1,xp:0,hp:46,atk:9,gold:0,weapon:0,armor:0,potions:3,points:0,cleared:[],at:0,ending:null,won:0,entries:[]}}
const done=(p,i)=>p.cleared.includes(i), openTo=(p,i)=>p.northern?i>=15&&i<=22&&(i===15||done(p,i-1)):i>=15?false:i>=10?eastern(p)&&(i===10||done(p,places[i].prev)):!eastern(p)&&(i===0||done(p,places[i].prev));
function nextGoal(p){return [0,1,2,4,5,6,7,8].find(i=>!done(p,i))??(!done(p,3)?3:8)}
function power(p){return p.atk+p.weapon*3+(pathFor(p)?.atk||0)}
function maxHP(p){return p.hp+p.armor*12+(pathFor(p)?.hp||0)}
function skillInfo(p){const s=schools[p.school];return {name:(done(p,4)?'진 · ':'')+s.name,damage:Math.round(power(p)*(s.ratio+(done(p,4)?.45:0))),heal:Math.ceil(maxHP(p)*s.heal)}}
function technique(p){
 const job=pathFor(p);if(!job)return null;
 const awake=done(p,12);
 return {name:(awake?'극 · ':'')+job.skill,damage:Math.round(power(p)*(job.ratio+(awake?.85:0))),heal:p.job===1?Math.ceil(maxHP(p)*.3):0}
}
function kunai(p){return Math.round(8+p.level*1.65)}
function begin(p,id){let e=places[id];return {id,hp:maxHP(p),mp:eastern(p)?4:3,pots:p.potions,foe:e.hp,turn:1,log:'',finished:false}}
function tell(b){
 const e=places[b.id],late=b.id===22&&b.foe<e.hp*.45,moves=late?'hhfnsn':e.moves,move=moves[(b.turn-1)%moves.length],factor=(b.id===8||b.id===14||late)&&b.foe<e.hp*.45?1.2:1;
 const d=Math.ceil(e.dmg*factor*({n:1,f:1.8,h:2.1,g:.55,s:.85})[move]);
 return {move,d,text:(late?'폭주 · ':'')+{f:'급습 예고',n:'일반 공격',h:'강타 예고',g:'철벽 방어',s:'별빛 흡수'}[move],tip:{f:'베기로 급습을 끊으면 피해 없이 기력 +1!',n:'공격하거나 검술을 사용하세요.',h:'지금 방어하면 크리티컬 반격!',g:'검술은 적의 방어를 무시합니다.',s:'방어하지 않으면 기력을 2 잃습니다.'}[move]}
}
// Resolve one exchange first, then play its events. Only a win commits resources.
const counterDamage=who=>Math.round(power(who)*1.4);
function exchange(p,b,a){
 if(b.finished||a<0||a>4||a===4&&(!pathFor(p)||b.mp<4)||a===1&&b.mp<3||a===3&&(!b.pots||b.hp>=maxHP(p)))return null;
 const info=tell(b),m=info.move,s=a===4?technique(p):skillInfo(p),atk=power(p),guard=a===2;
 const critical=guard&&m==='h';
 let hit=[atk,s.damage,critical?counterDamage(p):0,0,s.damage][a],heal=[0,s.heal,0,Math.ceil(maxHP(p)*.55),s.heal][a];
 if(a===0&&m==='g')hit=Math.ceil(hit*.25);
 if(a===3)b.pots--;
 b.mp=Math.min(5,b.mp+[1,-3,2,0,-4][a]);
 const bow=done(p,0)&&b.turn%2===0?Math.round(4+p.level*1.7):0;
 const fox=done(p,3)&&b.turn%3===0?Math.round(maxHP(p)*.12):0;
 const ninja=done(p,10)&&b.turn%2?kunai(p):0;
 b.foe=Math.max(0,b.foe-hit-bow-ninja);
 const dodge=a===4&&p.job===2&&b.foe>0;
 const interrupt=m==='f'&&a===0;
 let damage=b.foe>0&&!dodge&&!interrupt?(guard?Math.ceil(info.d*.15):info.d):0;
 const restore=Math.min(maxHP(p)-b.hp,heal+fox);
 b.hp=Math.max(0,b.hp+restore-damage);
 if(m==='s'&&!guard&&damage)b.mp=Math.max(0,b.mp-2);
 const pieces=[[interrupt?'급습 차단':'베기',s.name,critical?'크리티컬 반격':'방어','약초',s.name][a]+(hit?' '+hit:''),ninja?'카스미 '+ninja:'',dodge?'회피':'',bow?'연의 화살 '+bow:'',fox?'미르의 축복':'',restore?'회복 +'+restore:'',damage?'받은 피해 '+damage:''];
 b.log=pieces.filter(Boolean).join('  ·  ');
 b.turn++;b.finished=!b.hp||!b.foe;
 return {hit,critical,bow,fox,ninja,dodge,damage,restore,guard}
}
function reward(p,b){
 let i=b.id,first=!done(p,i),xp=first?100:25,gold=first?20+10*places[i].level:12+places[i].level;
 if(first)p.cleared.push(i);
 p.won++;p.potions=b.pots;p.xp+=xp;p.gold+=gold;p.at=i===9?1:i;
 const up=p.xp>=100;
 if(up){p.xp-=100;p.level++;p.hp+=eastern(p)?18:10;p.atk+=eastern(p)?4:2;p.points++}
 return {first,up,gold,xp}
}
function grow(p,k){if(p.points<1)return;p.points--;if(k===0)p.atk+=2;else p.hp+=14}
const goods=['별철 검 강화','두루마기 강화','약초 한 포기'];
function cost(p,k){return k===2?12:(eastern(p)?[35,70,110,150,170,190,210,230]:[35,70,110,150])[k?p.armor:p.weapon]??Infinity}
function purchase(p,k){let price=cost(p,k);if(p.gold<price)return false;p.gold-=price;p[['weapon','armor','potions'][k]]++;return true}
