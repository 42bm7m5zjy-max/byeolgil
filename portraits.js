'use strict';
const likeness={
 '나':0,'연':1,'궁수 연':1,'촌장 백운':2,'상인 단비':3,'대장장이 돌쇠':4,
 '꼬마 소담':5,'뱃사공':6,'뱃사공 나루':6,'길 잃은 아이':7,'솔숲지기':8,
 '등대지기':9,'해녀 월하':10,'순찰대 무진':11,'성문장 무진':11,'산지기 설화':12,
 '정찰병 강':13,'봉인술사 아라':14,'미르':15
};
const facePath=id=>'art/faces/'+id+'.webp';
const faceTitles=['이계의 방랑자','별내나루의 명궁','나루의 어른','떠돌이 장사꾼','별철의 장인','바람을 쫓는 아이','물길의 안내자','매듭의 주인','고목의 파수꾼','첫 등불의 수호자','숨비섬의 물숨','왕실 수비대','설산의 예언자','북녘의 척후병','청옥의 무녀','별길을 걷는 여우'];
function portrait(id,name,kind=''){
 return '<span class="portrait '+kind+'"><img alt="'+name+' 초상화" draggable="false" src="'+facePath(id)+'"></span>'
}
function portraitDialog(id,name,line,extra='',actions=''){
 brake();
 modal.innerHTML=`<section class="talkCard">${round('닫기','close','x')}
 ${portrait(id,name,'largeFace')}
 <div class="talkCopy">
 <div class="byline">${ic('star')}${faceTitles[id]}</div>
 <h2>${name}</h2>
 <div class="portraitRule"></div><p>${line}</p>
 ${extra?'<div class="benefit">'+ic('star')+extra+'</div>':''}
 <div class="talkActions">${actions}${btn('계속 걷기','close',actions?'':'primary','go')}</div></div></section>`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function selfTalk(){
 const area=roam.id,f=travel(p).flags;
 const lines=[
 '분명 한강을 건너고 있었는데… 저 강 건너에도 서울이 있을까? 돌아갈 길을 찾으려면 우선 이곳 사람들 이야기를 들어 보자.',
 '바람이 지나가면 나뭇잎 사이에서 방울 소리가 난다. 동쪽 동굴 안에서도 들린 것 같은데.',
 '등대가 길을 밝혀 주면 나처럼 길을 잃은 사람들도 다시 집에 갈 수 있겠지.',
 '조수에 쓸려 온 유리병에 종이가 들어 있다. 저건… 서울 지하철 노선도잖아?',
 '붉은 잎사귀가 목도리에 붙었다. 오늘은 어디까지 걸어갈 수 있을까.',
 '얼음 위에 비친 내 옆에 누군가 서 있었다. 뒤를 돌아봤지만 발자국은 하나뿐이다.',
 '이 성에 들어선 순간부터 낯익은 발소리가 나를 따라온다.',
 '주머니 속에 넣어 둔 승차권은 얼음길에서도 따뜻하다.',
 '물 위로 불빛이 이어진다. 막차의 창문처럼 하나씩.',
 f.jade?'노리개가 손안에서 뛴다. 이 온기를 백운 어르신께도 전하고 싶다.':'발밑에서 낮은 울림이 들린다. 저 푸른 돌들이 서로를 부르고 있는 걸까?'
 ];
 portraitDialog(0,playerName(),lines[area]||places[area].desc,'Lv. '+p.level+'　'+skillInfo(p).name+'　·　'+places[area].name,btn('일행과 장비','party','primary','bag'))
}
function greet(o,line,bonus,shopper){
 let id=likeness[o.name];
 portraitDialog(id,o.name,line,bonus,shopper?btn('장터 열기','shop','primary','gold'):'')
}
function whoFace(speaker,name){
 const id=likeness[speaker];
 return id==null?'':portrait(id,name,'lineFace')
}
function preloadFaces(id){
 const faces=new Set([0,...lands[id].objects.filter(o=>o.kind==='npc').map(o=>likeness[o.name])]);
 for(let f of faces){let im=new Image();im.src=facePath(f)}
}
