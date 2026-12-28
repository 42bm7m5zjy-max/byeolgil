'use strict';
// Visual time is separate from combat resolution. Sample the exact contact frame
// even if an animation frame would otherwise step across it.
const Impact=(()=>{
 const stops={cut:42,skill:65,critical:108,bow:22,kunai:26,guard:36,heavy:75,enemy:40,block:18};
 function clock(reduced){
  const events=new Map();
  let held=0,until=-1;
  function contact(time,kind){
   if(!reduced)events.set(time,Math.max(events.get(time)||0,stops[kind]));
  }
  function sample(now){
   if(now<until)return null;
   const elapsed=now-held;
   let next=Infinity;
   for(const time of events.keys())if(time<=elapsed&&time<next)next=time;
   if(!Number.isFinite(next))return elapsed;
   until=now+events.get(next);
   held=until-next;
   events.delete(next);
   return next;
  }
  return {contact,sample}
 }
 // Hand-pixelled steel blades, drawn in local coordinates along the flight path.
 function missile(I,x,y,X,Y,d,t,P,knife=null){
  const k=knife!==null,arch=k ? .19 : .39;
  const ax=x+(X-x)*t,ay=y+(Y-y)*t-d*arch*Math.sin(t*Math.PI);
  const a=Math.atan2(Y-y-Math.PI*d*arch*Math.cos(t*Math.PI),X-x)+(k ? .16*knife : 0);
  const co=Math.cos(a)*d/44,si=Math.sin(a)*d/44;
  const pt=(u,v=0)=>[ax+u*co-v*si,ay+u*si+v*co];
  const seg=(u,v,U,V,c,n=1)=>I.line(...pt(u,v),...pt(U,V),c,n);
  const len=k?11:20;
  seg(-len-10,0,-2,0,P[3],3);seg(-len-7,0,-2,0,P[1]);
  seg(-len,0,-2,0,'#172033',3);seg(-len,0,-2,0,k?'#ffcc80':'#ffdf99');
  for(const side of [-1,1]){
   seg(-len+4,0,-len,side*2,P[2],2);
   seg(0,0,k?-7:-4,side*2.4,P[2],2);
   seg(0,0,k?-7:-4,side*1.4,side>0?P[1]:P[0]);
  }
  seg(-6,0,0,0,P[0],1.6);
  if(k)I.ring(...pt(-len),d*.045,P,.2);
 }
 function slash(I,x,y,d,q,angle,P){
  const dx=Math.cos(angle)*d,dy=Math.sin(angle)*d;
  const start=-1+q*q*2,end=Math.min(1,.45+q*3);
  for(let j=0;j<3;j++){
   const wide=(1-q)*[.07,.043,.017][j];
   for(let i=0;i<=40;i++){
    const u=start+(end-start)*i/40;
    I.line(x+dx*u,y+dy*u,x+dx*u-dy*wide*(1-Math.abs(u)),y+dy*u+dx*wide*(1-Math.abs(u)),P[2-j],j===0?2:1)
   }
  }
 }
 function seal(I,x,y,d,q,P){
  const r=d*(.28+.47*Math.sin(Math.PI*q));
  for(let j=0;j<6;j++){
   const a=j*Math.PI/3+q*.9,b=a+Math.PI*2/3;
   I.line(x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(b)*r,y+Math.sin(b)*r,P[j%2+1]);
   I.star(x+Math.cos(a)*r,y+Math.sin(a)*r,d*.065,P)
  }
 }
 function flash(I,x,y,d,q,P){
  const r=d*(1-q)**2;
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6-.22,ray=r*(j%3===0?.85:j%2?.48:.3);
   const dx=ray*Math.cos(a),dy=ray*Math.sin(a);
   I.line(x,y,x+dx,y+dy,P[2],3);
   I.line(x,y,x+dx*.9,y+dy*.9,P[0],1)
  }
  I.star(x,y,r*.33,P)
 }
 return {clock,missile,slash,seal,flash}
})();
