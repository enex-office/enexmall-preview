/* 시즌 스킨 + 관리자 화면 (시안). 설정은 이 브라우저(localStorage)에만 저장된다. */
(function(){
var SKINS={
  basic:{nm:"기본",ds:"사계절 쓰는 상시 판매 화면",title:"",sub:"",flake:null,sw:"linear-gradient(135deg,#FAF7F3 55%,#A6353C)"},
  xmas:{nm:"크리스마스",ds:"눈 내리는 몽환적인 겨울밤",title:"Merry Office-mas",sub:"연말 사무실 새 단장 특별전",flake:["#ffffff","#bcd0ff","#ffd98a","#e7c6ff"],sw:"linear-gradient(135deg,#141a3d,#5b3a86 60%,#ffd98a)"},
  spring:{nm:"봄 새단장",ds:"꽃잎이 흩날리는 화사한 화면",title:"Spring New Office",sub:"신학기·상반기 입주 준비전",flake:["#f6a9c0","#ffd1dc","#f8bfd0"],sw:"linear-gradient(135deg,#fff3f6,#f6a9c0 70%,#b7dcb0)"}
};
var KEY="mallskin",DEFAULT="basic"; /* 관리자에서 저장하기 전의 기본 스킨 */
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));return true}catch(e){return false}}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function h(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function preview(){var m=(location.search+location.hash).match(/[?&]skin=([a-z]+)/);return m&&SKINS[m[1]]?m[1]:""}
function current(){
  var p=preview();if(p)return p;
  var c=load();if(!SKINS[c.active])return DEFAULT;
  if((c.from&&today()<c.from)||(c.to&&today()>c.to))return"basic";
  return c.active;
}

var cv=document.createElement("canvas");cv.id="fx";cv.setAttribute("aria-hidden","true");document.body.appendChild(cv);
var cx=cv.getContext("2d"),flakes=[],raf=0;
function size(){cv.width=innerWidth;cv.height=innerHeight}
window.addEventListener("resize",size);
function particles(colors){
  cancelAnimationFrame(raf);size();flakes=[];cx.clearRect(0,0,cv.width,cv.height);
  if(!colors||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var n=innerWidth<760?35:80;
  for(var i=0;i<n;i++)flakes.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1.2+Math.random()*3.2,v:.25+Math.random()*.7,p:Math.random()*6.28,c:colors[i%colors.length]});
  var t0=Date.now();
  (function step(){
    var age=Date.now()-t0;
    if(age>11000){cx.clearRect(0,0,cv.width,cv.height);return}
    cv.style.opacity=age>10000?String(Math.max(0,1-(age-10000)/1000)):"1";
    cx.clearRect(0,0,cv.width,cv.height);
    flakes.forEach(function(f){
      f.y+=f.v;f.p+=.012;f.x+=Math.sin(f.p)*.4;
      if(f.y>cv.height+6){f.y=-6;f.x=Math.random()*cv.width}
      cx.globalAlpha=.85;cx.shadowBlur=8;cx.shadowColor=f.c;cx.fillStyle=f.c;
      cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);cx.fill();
    });
    raf=requestAnimationFrame(step);
  })();
}

/* 크리스마스 배너 그림(직접 그린 SVG, 계속 움직임) */
function deer(x,y,nose,d){
  return '<g transform="translate('+x+' '+y+')"><g class="dr" style="animation-delay:'+d+'s">'+
  '<g stroke="#8a5a34" stroke-width="6" stroke-linecap="round" fill="none">'+
  '<path class="lg a" d="M16 54 L4 74 L-8 78"/><path class="lg b" d="M26 56 L20 78 L10 86"/>'+
  '<path class="lg c" d="M58 54 L76 68 L90 66"/><path class="lg d" d="M50 56 L66 76 L78 80"/></g>'+
  '<ellipse cx="38" cy="46" rx="32" ry="17" fill="#b07a48"/>'+
  '<path d="M6 40 q-10 -6 -8 -14 q8 2 14 10z" fill="#f3e3cc"/>'+
  '<path d="M56 40 L70 14 L84 20 L70 52 Z" fill="#b07a48"/>'+
  '<ellipse cx="82" cy="17" rx="17" ry="11" transform="rotate(14 82 17)" fill="#b07a48"/>'+
  '<path d="M70 10 L58 0 L72 3 Z" fill="#8a5a34"/>'+
  '<path d="M76 8 C72 -8 62 -14 56 -26 M70 -10 L58 -12 M64 -18 L68 -30 M82 8 C86 -6 94 -12 94 -26 M87 -8 L99 -12 M92 -17 L84 -28" stroke="#f0d7a8" stroke-width="3.5" fill="none" stroke-linecap="round"/>'+
  '<circle cx="83" cy="14" r="2.4" fill="#2a1a10"/>'+
  (nose?'<circle class="nose" cx="98" cy="22" r="6" fill="#ff3b30"/>':'<circle cx="97" cy="22" r="3.6" fill="#3a2414"/>')+
  '<path d="M60 34 L72 46" stroke="#c4313a" stroke-width="5"/><circle cx="68" cy="44" r="3.5" fill="#ffd36b"/></g></g>';
}
function santa(){
  return '<svg viewBox="0 -40 560 190" aria-hidden="true">'+
  '<path d="M150 80 Q230 100 290 68 T 500 50" stroke="#ffd36b" stroke-width="2" fill="none"/>'+
  /* 선물 자루 */
  '<path d="M26 74 C6 40 30 16 52 28 C58 12 80 20 74 34 C96 40 92 66 84 78 Z" fill="#2f7d55"/><path d="M50 30 q10 8 24 4" stroke="#ffd36b" stroke-width="4" fill="none"/>'+
  '<rect x="30" y="36" width="20" height="20" rx="3" fill="#ffd36b" transform="rotate(-14 40 46)"/>'+
  /* 산타 */
  '<path d="M84 80 C82 48 96 40 112 40 C130 40 138 56 138 80 Z" fill="#d3303b"/>'+
  '<path d="M128 56 L158 66" stroke="#d3303b" stroke-width="12" stroke-linecap="round"/><circle cx="160" cy="67" r="7" fill="#2a1a10"/>'+
  '<circle cx="114" cy="28" r="15" fill="#f6cfae"/>'+
  '<path d="M100 32 C98 56 116 62 126 52 C134 46 132 36 128 32 C120 40 108 38 100 32 Z" fill="#fff"/>'+
  '<path d="M99 22 C102 0 124 0 130 18 Z" fill="#d3303b"/><path d="M104 8 C88 4 80 12 78 24 C88 16 96 16 102 18 Z" fill="#d3303b"/><circle cx="78" cy="26" r="6" fill="#fff"/>'+
  '<rect x="97" y="17" width="35" height="7" rx="3.5" fill="#fff"/><circle cx="121" cy="27" r="2" fill="#2a1a10"/>'+
  /* 썰매 */
  '<path d="M10 70 C14 62 30 66 36 76 L132 78 C146 78 150 62 166 62 C176 62 176 76 164 78 C162 104 146 112 126 112 L46 112 C24 112 12 94 10 70 Z" fill="#a6202c" stroke="#ffd36b" stroke-width="4"/>'+
  '<path d="M52 112 L48 126 M126 112 L130 126" stroke="#ffd36b" stroke-width="5"/>'+
  '<path d="M16 126 L150 126 C176 126 184 108 172 100" stroke="#ffd36b" stroke-width="6" fill="none" stroke-linecap="round"/>'+
  deer(215,36,false,0)+deer(325,26,false,-.25)+deer(440,16,true,-.5)+'</svg>';
}
function scene(){
  var st="",i,seed=7;
  function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
  for(i=0;i<46;i++)st+='<i style="left:'+(rnd()*100).toFixed(1)+'%;top:'+(rnd()*72).toFixed(1)+'%;animation-delay:'+(-rnd()*3).toFixed(2)+'s"></i>';
  return '<div class="scene" aria-hidden="true">'+st+'<b class="moon"></b>'+
  '<div class="sled"><div class="bob">'+santa()+'</div></div>'+
  '<svg class="hill" viewBox="0 0 1200 160" preserveAspectRatio="none"><path d="M0 96 C200 40 380 130 620 96 S 1010 40 1200 88 L1200 160 L0 160Z" fill="#8f9bd0" opacity=".45"/><path d="M0 128 C240 84 420 150 700 124 S 1040 96 1200 130 L1200 160 L0 160Z" fill="#eef0ff"/></svg></div>';
}

/* 상시 화면: 실제 치수 배치 놀이. 1칸=200mm, 이동은 100mm(반 칸) 단위. 치수 단위 mm */
var CELL=200,SNAP=100;
var SIM={walls:[],wallMode:false,n:11,mix:"bal",table:true,part:true,w:8000,d:7000,locked:false,objs:[],sel:-1,seq:0,msg:"",shape:"rect",voids:{},paint:false};
var BLK=1000; /* 방 모양은 1m 칸 단위로 잘라 낸다 */
/* w,h = 바닥에서 차지하는 가로·세로. guess=상품표에 규격이 없어 임시로 잡은 값 */
var KIND={
  "desk-b":{w:1200,h:700,t:"desk",c:"#D9B98F",s:"베이직 1200"},
  "desk-stay":{w:1200,h:700,t:"desk",c:"#B58B66",s:"스탠다드 1200"},
  "d1400":{w:1400,h:700,t:"desk",c:"#C9A57F",s:"책상 1400",nm:"책상 1400 (크기 비교용)"},
  "d1600":{w:1600,h:700,t:"desk",c:"#C9A57F",s:"책상 1600",nm:"책상 1600 (크기 비교용)"},
  "prem-desk":{w:2000,h:1600,t:"exec",c:"#7E262C",s:"중역 세트",guess:1},
  "chair-b":{w:600,h:600,t:"chair",c:"#5C534E",s:"의자 베이직",guess:1},
  "chair-core":{w:700,h:600,t:"chair",c:"#2F2A28",s:"의자 스탠다드"},
  "chair-exec":{w:700,h:700,t:"chair",c:"#5a2b22",s:"중역 의자",guess:1},
  "chair-hive":{w:600,h:600,t:"chair",c:"#A6353C",s:"회의 의자"},
  "table-meet":{w:2400,h:1000,t:"table",c:"#B99C7C",s:"회의테이블 2400"},
  "table-4":{w:1400,h:800,t:"table",c:"#C9B091",s:"4인 테이블"},
  "table-round":{w:900,h:900,t:"round",c:"#C9B091",s:"원형 900"},
  "part-b":{w:1200,h:100,t:"part",c:"#3E8FC4",s:"파티션 베이직"},
  "part-30":{w:1200,h:100,t:"part",c:"#1F5F99",s:"파티션 스탠다드"}
};
function snap(v){return Math.round(v/SNAP)*SNAP}
function dim(o){var k=KIND[o.id];return o.r%2?[k.h,k.w]:[k.w,k.h]}
function mk(id,x,y,r){return {id:id,x:x,y:y,r:r||0,k:SIM.seq++}}
/* 책상과 의자는 같은 묶음(g)이라 함께 옮기고 돌아간다 */
function group(o){return o.g?SIM.objs.filter(function(x){return x.g===o.g}):[o]}
function bbox(a){var x=1e9,y=1e9,X=-1e9,Y=-1e9;a.forEach(function(o){var s=dim(o);x=Math.min(x,o.x);y=Math.min(y,o.y);X=Math.max(X,o.x+s[0]);Y=Math.max(Y,o.y+s[1])});return {x:x,y:y,w:X-x,h:Y-y}}
function shift(a,dx,dy){ /* 방 밖으로는 못 나간다 */
  var b=bbox(a);
  dx=Math.max(-b.x,Math.min(dx,SIM.w-b.w-b.x));dy=Math.max(-b.y,Math.min(dy,SIM.d-b.h-b.y));
  a.forEach(function(o){o.x+=dx;o.y+=dy});
  return dx||dy;
}
function rotate(a){
  var b=bbox(a),cx=b.x+b.w/2,cy=b.y+b.h/2;
  a.forEach(function(o){var s=dim(o),mx=o.x+s[0]/2,my=o.y+s[1]/2;o.r=(o.r+1)%4;s=dim(o);o.x=cx-(my-cy)-s[0]/2;o.y=cy+(mx-cx)-s[1]/2});
  shift(a,0,0);
}
/* 방 모양 */
function presetVoids(){
  if(SIM.shape==="free")return;
  SIM.voids={};
  if(SIM.shape==="rect")return;
  var nx=Math.ceil(SIM.w/BLK),ny=Math.ceil(SIM.d/BLK),i,k,cw=Math.max(1,Math.round(nx*.4));
  var y0=SIM.shape==="L"?0:Math.round(ny*.33),y1=SIM.shape==="L"?Math.round(ny*.4):Math.round(ny*.67);
  for(i=nx-cw;i<nx;i++)for(k=y0;k<y1;k++)SIM.voids[i+","+k]=1;
}
function inVoid(x,y,w,h){
  return Object.keys(SIM.voids).some(function(key){var p=key.split(","),vx=p[0]*BLK,vy=p[1]*BLK;return vx<SIM.w&&vy<SIM.d&&x<vx+BLK&&vx<x+w&&y<vy+BLK&&vy<y+h});
}
/* 인원·구성으로 자동 배치: 대표실(가벽) → 팀 T자(팀장 1 + 팀원 4) → 회의테이블 순으로 빈 곳에 놓는다 */
function units(){
  var set=mkPack(SIM.n,SIM.mix),desks=[],list=[],i,k;
  ["desk-stay","desk-b"].forEach(function(id){for(var i=0;i<(set[id]||0);i++)desks.push(id)});
  for(i=0;i<(set["prem-desk"]||0);i++)list.push({w:3000,h:3200,mw:400,mh:600,from:0,name:i?"임원실":"대표실",items:[["prem-desk",500,600,0]],
    walls:[[3000,0,3000,3200],[0,3200,1800,3200],[2800,3200,3000,3200]]});
  function chair(id){return id==="desk-stay"?"chair-core":"chair-b"}
  for(i=0;i<desks.length;i+=5){
    var team=desks.slice(i,i+5),lead=team[0],g="s"+(SIM.seq++);
    /* 팀장: 위쪽 가로 책상 */
    var items=[[chair(lead),snap(700+(1200-KIND[chair(lead)].w)/2),0,0,g],[lead,700,600,0,g]];
    /* 팀원: 두 줄이 마주 보고 팀장 책상 아래로 붙는다 */
    team.slice(1).forEach(function(id,m){
      var left=m%2===0,y=1300+Math.floor(m/2)*1200,g="s"+(SIM.seq++),r=left?3:1;
      items.push([id,left?600:1400,y,r,g],[chair(id),left?0:2100,y+200,r,g]);
    });
    for(k=0;SIM.part&&k<Math.ceil((team.length-1)/2);k++){
      var pid=team.slice(1+k*2,3+k*2).indexOf("desk-stay")>=0?"part-30":"part-b";
      items.push([pid,1300,1300+k*1200,1]);
    }
    list.push({w:2700,h:team.length>1?1300+Math.ceil((team.length-1)/2)*1200:1300,mw:600,mh:800,items:items});
  }
  var chairs=set["chair-hive"]||0,tables=SIM.table?Math.max(1,Math.round(SIM.n/10)):0;
  for(k=0;k<tables;k++){
    var t=[["table-meet",0,600,0]];
    for(i=0;i<6&&chairs>0;i++,chairs--)t.push(["chair-hive",200+(i%3)*700,i<3?0:1600,i<3?0:2]);
    list.push({w:2400,h:2200,mw:600,mh:400,items:t});
  }
  while(chairs-->0)list.push({w:600,h:600,mw:100,mh:100,items:[["chair-hive",0,0,0]]});
  return list;
}
function pack(list){
  var done=[],out=[],walls=[],names=[],miss=0;
  list.forEach(function(u){
    var spot=null,x,y,from=u.from===0?0:200;
    for(y=from;!spot&&y+u.h<=SIM.d;y+=200)for(x=from;x+u.w<=SIM.w;x+=200){
      if(!inVoid(x-(from?100:0),y-(from?100:0),u.w+(from?200:0),u.h+(from?200:0))&&!done.some(function(p){return x<p.x+p.w+p.mw&&p.x<x+u.w+u.mw&&y<p.y+p.h+p.mh&&p.y<y+u.h+u.mh})){spot={x:x,y:y};break}
    }
    var ok=!!spot;
    if(ok)done.push({x:spot.x,y:spot.y,w:u.w,h:u.h,mw:u.mw,mh:u.mh});else{miss+=u.items.length;spot={x:0,y:0}}
    u.items.forEach(function(it){var o=mk(it[0],spot.x+it[1],spot.y+it[2],it[3]);if(it[4])o.g=it[4];out.push(o)});
    if(ok&&u.walls){
      var X=spot.x,Y=spot.y,add=function(a){walls.push({x1:X+a[0],y1:Y+a[1],x2:X+a[2],y2:Y+a[3],auto:1})};
      u.walls.forEach(add);
      if(X>0)add([0,0,0,u.h]);if(Y>0)add([0,0,u.w,0]);
      names.push({t:u.name,x:X+u.w/2,y:Y+u.h-450});
    }
  });
  return {out:out,miss:miss,walls:walls,names:names};
}
function auto(){
  var list=units(),res,cnt=0;
  if(!SIM.locked&&SIM.shape!=="free"){SIM.w=SIM.n<=15?10000:SIM.n<=25?13000:16000;SIM.d=4000}
  for(;;){
    presetVoids();res=pack(list);
    if(SIM.locked||SIM.shape==="free"||!res.miss||SIM.d>=40000||cnt++>200)break;
    SIM.d+=200;
  }
  SIM.objs=res.out;SIM.sel=-1;SIM.objs.forEach(function(o){shift([o],0,0)});
  /* 직접 그린 가벽은 남기고, 자동으로 세운 대표실 벽만 새로 만든다 */
  SIM.walls=res.walls.concat(SIM.walls.filter(function(l){return !l.auto&&l.x2<=SIM.w&&l.y2<=SIM.d}));
  SIM.names=res.names;
  SIM.msg=res.miss?"이 방에는 "+SIM.n+"명이 다 안 들어갑니다. 겹친 가구가 있으니 방을 키우거나 인원을 줄여 주세요.":"";
}
function counts(){var c={};SIM.objs.forEach(function(o){c[o.id]=(c[o.id]||0)+1});return c}
function priced(){var c=counts(),o={};Object.keys(c).forEach(function(k){if(item(k))o[k]=c[k]});return o}
/* 책상·테이블·파티션끼리 겹치거나, 무엇이든 방 밖에 걸치면 빨간 테두리 */
function clash(){
  var bad={},a=SIM.objs.filter(function(o){return KIND[o.id].t!=="chair"});
  a.forEach(function(p,i){var s=dim(p);a.slice(i+1).forEach(function(q){var t=dim(q);
    if(p.x<q.x+t[0]&&q.x<p.x+s[0]&&p.y<q.y+t[1]&&q.y<p.y+s[1]){bad[p.k]=1;bad[q.k]=1}})});
  SIM.objs.forEach(function(o){var s=dim(o);if(inVoid(o.x,o.y,s[0],s[1])||SIM.walls.some(function(l){return o.x<l.x2+50&&l.x1-50<o.x+s[0]&&o.y<l.y2+50&&l.y1-50<o.y+s[1]}))bad[o.k]=1});
  return bad;
}
function shape(id){
  var k=KIND[id],w=k.w,h=k.h,r=function(x,y,a,b,rx,f,cls){return '<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+rx+'" fill="'+f+'"'+(cls?' class="'+cls+'"':'')+'/>'};
  if(k.t==="desk")return r(10,10,w-20,h-20,50,k.c,"body")+r(w/2-220,h-140,440,70,20,"#2b2624");
  if(k.t==="exec")return r(0,0,w,h,60,"rgba(126,38,44,.1)","body")+r(0,500,w,900,50,k.c)+'<circle cx="'+w/2+'" cy="250" r="240" fill="#2b2624"/>'+r(w/2-260,600,520,90,20,"#2b2624");
  if(k.t==="chair")return r(70,120,w-140,h-160,150,k.c,"body")+r(90,20,w-180,110,55,"#1d1917");
  if(k.t==="table")return r(10,10,w-20,h-20,h/3,k.c,"body");
  if(k.t==="round")return '<circle class="body" cx="'+w/2+'" cy="'+h/2+'" r="'+(w/2-10)+'" fill="'+k.c+'"/>';
  return r(0,0,w,h,30,k.c,"body"); /* 파티션: 실제 30T보다 두껍게 표시 */
}
function node(o,i,bad){
  var k=KIND[o.id],s=dim(o),label="";
  if(k.t==="desk"&&o.r%2) /* 세로 책상: 글자도 세로로, 모니터 반대(의자) 쪽 */
    label='<text transform="translate('+(s[0]/2+(o.r===3?-60:60))+' '+s[1]/2+') rotate(-90)" y="80">'+k.w+'</text>';
  else if(k.t==="desk"||k.t==="table")label='<text x="'+s[0]/2+'" y="'+(s[1]/2+(k.t==="desk"?(o.r===0?-30:130):50))+'">'+Math.max(k.w,k.h)+'</text>';
  return '<g class="it'+(i===SIM.sel?' sel':'')+(bad[o.k]?' bad':'')+'" tabindex="0" data-i="'+i+'" aria-label="'+h(k.s)+'" transform="translate('+o.x+' '+o.y+')">'+
    '<rect class="hit" x="0" y="'+(k.t==="part"&&!(o.r%2)?-80:0)+'" width="'+s[0]+'" height="'+(k.t==="part"&&!(o.r%2)?s[1]+160:s[1])+'"/>'+
    '<g transform="translate('+s[0]/2+' '+s[1]/2+') rotate('+o.r*90+') translate('+(-k.w/2)+' '+(-k.h/2)+')">'+shape(o.id)+'</g>'+label+
    '</g>';
}
function room(){
  var W=SIM.w,D=SIM.d,v="",wall="",nx=Math.ceil(W/BLK),ny=Math.ceil(D/BLK),i,k;
  function out(i,k){return i<0||k<0||i>=nx||k>=ny||!!SIM.voids[i+","+k]}
  for(i=0;i<nx;i++)for(k=0;k<ny;k++){
    var x=i*BLK,y=k*BLK,x2=Math.min(W,x+BLK),y2=Math.min(D,y+BLK);
    if(out(i,k)){v+='<rect class="void" x="'+x+'" y="'+y+'" width="'+(x2-x)+'" height="'+(y2-y)+'"/>';continue}
    if(out(i-1,k))wall+="M"+x+" "+y+"V"+y2;
    if(out(i+1,k))wall+="M"+x2+" "+y+"V"+y2;
    if(out(i,k-1))wall+="M"+x+" "+y+"H"+x2;
    if(out(i,k+1))wall+="M"+x+" "+y2+"H"+x2;
  }
  return v+'<path class="wall" d="'+wall+'"/>';
}
function plan(){
  var W=SIM.w,D=SIM.d,bad=clash(),g="",i,f=Math.max(W,D)/42,pad=f*2;
  for(i=0;i<=W;i+=CELL)g+='<path class="'+(i%1000?'g':'g m')+'" d="M'+i+' 0V'+D+'"/>';
  for(i=0;i<=D;i+=CELL)g+='<path class="'+(i%1000?'g':'g m')+'" d="M0 '+i+'H'+W+'"/>';
  /* 파티션은 항상 위에 그린다 */
  var order=SIM.objs.map(function(o,i){return i}).sort(function(a,b){var r=function(i){var t=KIND[SIM.objs[i].id].t;return i===SIM.sel?3:t==="part"?2:t==="chair"?1:0};return r(a)-r(b)});
  var ring="",cur=SIM.objs[SIM.sel];
  if(cur){var b=bbox(group(cur));ring='<rect class="ring" x="'+(b.x-40)+'" y="'+(b.y-40)+'" width="'+(b.w+80)+'" height="'+(b.h+80)+'"/>'}
  var walls=SIM.walls.map(function(l){return '<path class="iw" d="M'+l.x1+' '+l.y1+'L'+l.x2+' '+l.y2+'"/>'}).join("")+
    (SIM.names||[]).filter(function(n){return SIM.walls.some(function(l){return l.auto})}).map(function(n){return '<text class="rname" x="'+n.x+'" y="'+n.y+'">'+n.t+'</text>'}).join("");
  return '<svg class="'+(SIM.paint?'painting':SIM.wallMode?'walling':'')+'" viewBox="'+(-pad)+' '+(-pad)+' '+(W+pad*1.3)+' '+(D+pad*1.3)+'" style="--f:'+f+'px" role="group" aria-label="가로 '+W+' 세로 '+D+'밀리미터 배치도">'+
    '<rect width="'+W+'" height="'+D+'" fill="#fff"/>'+g+room()+
    '<text class="dimt" x="'+W/2+'" y="'+(-f*.6)+'">가로 '+(W/1000).toFixed(1)+'m · '+W/CELL+'칸</text>'+
    '<text class="dimt" transform="translate('+(-f*.6)+' '+D/2+') rotate(-90)">세로 '+(D/1000).toFixed(1)+'m · '+D/CELL+'칸</text>'+
    order.map(function(i){return node(SIM.objs[i],i,bad)}).join("")+walls+ring+'</svg>';
}
function cells(mm){return +(mm/CELL).toFixed(1)}
function info(){
  if(SIM.paint)return '<span><b>모눈을 누르거나 끌면</b> 1m 칸씩 방에서 빠지고, 다시 누르면 살아납니다. 끝나면 [모양 고치기 끝]을 누르세요.</span>';
  if(SIM.wallMode)return '<span><b>모눈 위를 끌면</b> 가로·세로 가벽이 20cm 칸에 맞춰 세워지고, <b>가벽을 누르면</b> 지워집니다. 끝나면 [가벽 그리기 끝]을 누르세요.</span>';
  var o=SIM.objs[SIM.sel];
  if(!o)return SIM.msg?'<span class="warn">'+h(SIM.msg)+'</span>':'<span>가구를 <b>누르면</b> 크기·가격이 보이고, <b>끌면</b> 반 칸씩 움직입니다</span>';
  var k=KIND[o.id],it=item(o.id),set=group(o).length>1;
  var size=k.t==="part"?'폭 1200mm = '+cells(1200)+'칸':k.w+' × '+k.h+'mm = '+cells(k.w)+' × '+cells(k.h)+'칸';
  var key=function(c){return ' <kbd>'+c+'</kbd>'};
  return '<div class="tipbox"><div class="card2"><div class="nm"><b>'+h(it?it.nm:k.nm)+'</b><small>'+size+(k.guess?' (크기 임시값)':'')+(k.t==="part"?' · 그림은 실제보다 두껍게':'')+(set?' · 책상+의자 세트':'')+'</small></div>'+
    (it?pHTML(it)+'<a href="#/item/'+it.id+'">상품 보기 ›</a>':'<span class="pr">가격 [확인필요] · 합계 제외</span>')+'</div>'+
    '<div class="acts"><button type="button" data-fp="rot">↻ 회전'+key("R")+'</button><button type="button" data-fp="left" aria-label="왼쪽">←</button><button type="button" data-fp="up" aria-label="위">↑</button><button type="button" data-fp="down" aria-label="아래">↓</button><button type="button" data-fp="right" aria-label="오른쪽">→</button><button type="button" data-fp="copy">하나 더'+key("A")+'</button><button type="button" data-fp="del">빼기'+key("M")+'</button>'+(set?'<button type="button" data-fp="split">세트 풀기</button>':'')+'</div></div>';
}
function paintSim(){
  var q=function(s){return ribbon.querySelector(s)};
  if(!q(".sim"))return;
  if(!SIM.objs.length&&!SIM.started){SIM.started=true;auto()}
  q("#simN").textContent=SIM.n;q("#simR").value=SIM.n;
  q("#simW").value=(SIM.w/1000).toFixed(1);q("#simD").value=(SIM.d/1000).toFixed(1);
  q("#simPlan").innerHTML=plan();
  ribbon.querySelectorAll("[data-sm]").forEach(function(b){b.classList.toggle("on",b.dataset.sm===SIM.mix)});
  ribbon.querySelectorAll("[data-st]").forEach(function(b){b.classList.toggle("on",SIM[b.dataset.st]);b.setAttribute("aria-pressed",SIM[b.dataset.st])});
  var c=priced(),t=total(c),tc=ctotal(c),all=counts(),extra=(all.d1400||0)+(all.d1600||0);
  q("#simPrice").innerHTML=(ORG?'<s>'+man(tc)+'</s> ':'')+'<b>'+man(t)+'</b>';
  q("#simExtra").textContent=extra?"가격 미정 책상 "+extra+"개는 합계에서 뺐습니다":"";
  q("#simTip").innerHTML=info();
  ribbon.querySelectorAll("[data-shape]").forEach(function(b){b.classList.toggle("on",b.dataset.shape===SIM.shape)});
  var pb=q("[data-fp=paint]");pb.classList.toggle("on",SIM.paint);pb.textContent=SIM.paint?"모양 고치기 끝":"모양 직접 고치기";
  var wb=q("[data-fp=wall]");wb.classList.toggle("on",SIM.wallMode);wb.textContent=SIM.wallMode?"가벽 그리기 끝":"✏️ 가벽 그리기";
}
/* 상시 화면 첫 배너: 행사 문구 자리(시즌별로 갈아 끼움). 그림은 직접 그린 SVG */
function art(id){
  function c(x,y,r,f,cls,d){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(cls?' class="'+cls+'"':'')+(d?' style="animation-delay:'+d+'s"':'')+'/>'}
  function r(x,y,w,h,f,rx){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||4)+'" fill="'+f+'"/>'}
  var g="",i;
  if(id==="basic")g=c(300,70,46,"#ffd36b","flt")+r(40,26,150,120,"#fff",8)+'<path d="M115 26V146M40 86H190" stroke="#e8d9c8" stroke-width="6"/>'+
    r(90,176,250,16,"#8a5a34")+r(104,192,10,62,"#6b4426")+r(316,192,10,62,"#6b4426")+r(170,112,92,56,"#2b2624",6)+r(209,168,14,8,"#2b2624")+
    r(286,150,26,26,"#a6353c")+'<path class="swy" d="M299 150C270 120 280 96 296 116C300 86 330 96 312 122C344 112 336 144 299 150Z" fill="#4f8a5b"/>'+
    r(40,160,52,66,"#a6353c",18)+r(34,214,66,16,"#7e262c",8)+r(63,230,8,24,"#2b2624")+r(0,254,380,6,"#cdb9a5");
  if(id==="newyear"){g=c(200,230,96,"#ffcf5c","flt")+'<path d="M0 220Q100 170 200 215T380 205V260H0Z" fill="#7e262c"/><path d="M0 244Q130 205 250 238T380 232V260H0Z" fill="#5a1b20"/>';
    [[80,60,"#ffe9a8"],[300,48,"#ffb3c7"],[210,30,"#bfe3ff"]].forEach(function(f,n){var p="";for(i=0;i<10;i++){var a=i*Math.PI/5;p+="M"+(f[0]+12*Math.cos(a)).toFixed(0)+" "+(f[1]+12*Math.sin(a)).toFixed(0)+"L"+(f[0]+36*Math.cos(a)).toFixed(0)+" "+(f[1]+36*Math.sin(a)).toFixed(0)}
      g+='<path class="pop2" style="animation-delay:'+(-n*.7)+'s" d="'+p+'" stroke="'+f[2]+'" stroke-width="4" stroke-linecap="round"/>'})}
  if(id==="summer")g=c(300,62,44,"#ffd84d","flt")+'<path class="wav" d="M-40 190q30 -22 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0V270H-40Z" fill="#3aa6c9"/><path class="wav b" d="M-40 215q30 -20 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0V270H-40Z" fill="#1f7fa8"/>'+
    '<path d="M122 88L150 200" stroke="#fff" stroke-width="7"/><path d="M52 108C60 40 160 22 198 80C170 74 156 82 150 94C130 80 112 84 100 100C86 90 68 94 52 108Z" fill="#e4575f"/>';
  if(id==="holiday"){g=c(290,70,54,"#ffe9a8","flt")+c(60,50,3,"#fff","tw")+c(130,28,2,"#fff","tw",-1)+c(200,66,2.5,"#fff","tw",-2)+'<path d="M0 236Q190 200 380 236V260H0Z" fill="#2a2147"/>';
    [[70,160,90,70,"#a6353c"],[170,138,104,92,"#d99a3d"],[284,174,70,56,"#4f8a5b"]].forEach(function(b){g+=r(b[0],b[1],b[2],b[3],b[4],8)+r(b[0]+b[2]/2-7,b[1],14,b[3],"#fff2c4",0)+'<path d="M'+(b[0]+b[2]/2)+' '+b[1]+'c-34 -34 -44 8 0 0c44 8 34 -34 0 0" fill="none" stroke="#fff2c4" stroke-width="6"/>'})}
  return '<svg viewBox="0 0 380 260" aria-hidden="true">'+g+'</svg>';
}
var SLIDES=[
  {id:"basic",tab:"상시",tag:"ENEX OFFICE",h:"일하는 하루가<br>달라지는 자리",p:"책상 한 개부터 한 층 전체까지, 에넥스 오피스"},
  {id:"newyear",tab:"신년",tag:"신년 기획전",h:"새해,<br>새 자리에서 시작",p:"신년 사무실 새 단장을 한 번에 준비하세요"},
  {id:"summer",tab:"여름휴가",tag:"여름휴가 기획전",h:"휴가 다녀오면<br>달라진 사무실",p:"자리를 비우는 동안 바꾸는 사무공간"},
  {id:"holiday",tab:"명절",tag:"명절 감사 기획전",h:"고마운 마음,<br>편안한 자리로",p:"함께 일하는 분들을 위한 자리 선물"}
];
var slide=0,hold=false;
/* 두 번째 시안: 실사. [큰 사진, 앞에 겹치는 작은 사진] */
var PHOTO={basic:["prod_desk","prod_chair"],newyear:["hero_office","case_s15_1"],summer:["case_s14_1","prod_meeting"],holiday:["case_office_lounge2","case_s2_1"]};
var artMode=/[?&]art=photo/.test(location.search)?"photo":"illust";
function photo(id){
  var p=PHOTO[id];
  return '<div class="stage" aria-hidden="true"><div class="rig"><img class="main" src="a/'+p[0]+'.jpg" alt=""><img class="sub" src="a/'+p[1]+'.jpg" alt=""></div></div>';
}
function showSlide(i){
  slide=(i+SLIDES.length)%SLIDES.length;
  ribbon.querySelectorAll(".hs").forEach(function(e,n){e.classList.toggle("on",n===slide)});
  ribbon.querySelectorAll("[data-slide]").forEach(function(b,n){b.classList.toggle("on",n===slide);b.setAttribute("aria-pressed",n===slide)});
}
function heroHTML(org,title,sub){
  var who=org?h(org)+(/협회$/.test(org)?" 회원사":" 임직원"):"";
  return '<div class="mhero '+artMode+'">'+SLIDES.map(function(s,n){
    var head=n===0&&title?h(title):s.h,desc=n===0&&sub?h(sub):s.p;
    return '<div class="hs '+s.id+(n===slide?' on':'')+'"><div class="in"><div class="copy">'+
      (who?'<span class="who">🔒 '+who+' 전용 특별링크</span>':'')+'<span class="etag">'+s.tag+'</span>'+
      '<strong>'+(who?h(org)+'<br>특별 혜택':head)+'</strong><span class="desc">'+(who?(n===0?'회원사 특별가가 적용된 화면입니다':s.tag+' · 회원사 특별가가 함께 적용됩니다'):desc)+'</span>'+
      '<div class="cta"><a class="btn btn-primary" href="#/quote">3분 견적받기</a><a class="btn btn-line" href="#/quote?chat=1">대화로 견적</a></div></div>'+art(s.id)+photo(s.id)+'</div></div>';
  }).join("")+'<div class="htabs"><b>행사 배너 바꿔 보기 👉</b>'+SLIDES.map(function(s,n){return '<button type="button" data-slide="'+n+'" class="'+(n===slide?'on':'')+'">'+s.tab+'</button>'}).join("")+'<i></i><b>그림 👉</b>'+[["illust","일러스트"],["photo","실사"]].map(function(m){return '<button type="button" data-art="'+m[0]+'" class="'+(m[0]===artMode?'on':'')+'">'+m[1]+'</button>'}).join("")+'</div></div>';
}
setInterval(function(){if(!hold&&!document.hidden&&!matchMedia("(prefers-reduced-motion: reduce)").matches)showSlide(slide+1)},6000);

function simHTML(small,big){
  return '<div class="wrap split sim"><div class="tx"><span>'+h(small)+'</span><em>'+big+'</em>'+
  '<div class="ctl"><div class="num"><button type="button" data-step="-1" aria-label="한 명 줄이기">−</button><p><b id="simN"></b>명</p><button type="button" data-step="1" aria-label="한 명 늘리기">＋</button></div>'+
  '<input type="range" id="simR" min="5" max="40" aria-label="인원">'+
  '<div class="chips">'+["val","bal","mix"].map(function(k){return '<button type="button" data-sm="'+k+'">'+MIXES[k]+'</button>'}).join("")+'</div>'+
  '<div class="chips"><button type="button" data-st="part">파티션</button><button type="button" data-st="table">회의테이블</button></div>'+
  '<div class="room"><label>가로(m)<input type="number" id="simW" min="3" max="30" step="0.2" inputmode="decimal"></label><span>×</span><label>세로(m)<input type="number" id="simD" min="3" max="40" step="0.2" inputmode="decimal"></label><button type="button" data-fp="auto">자동 배치</button></div></div>'+
  '<div class="sum"><small>예상 금액 (시안용 임시값 · VAT 별도)</small><p id="simPrice"></p><small id="simExtra"></small></div>'+
  '<div class="cta"><button type="button" class="btn btn-primary" id="simGo">이 구성으로 견적받기</button><a class="btn btn-line" href="#/quote?chat=1">대화로 견적</a></div></div>'+
  '<div class="board"><div class="shapes"><b>방 모양</b>'+[["rect","직사각형"],["L","ㄱ자"],["U","ㄷ자"]].map(function(s){return '<button type="button" data-shape="'+s[0]+'">'+s[1]+'</button>'}).join("")+'<button type="button" data-fp="paint">모양 직접 고치기</button><button type="button" data-fp="wall">✏️ 가벽 그리기</button></div>'+
  '<div id="simTip" aria-live="polite"></div><div id="simPlan"></div>'+
'<div class="pal"><b>가구 더 놓기 <small>(책상은 의자와 세트)</small></b>'+Object.keys(KIND).map(function(k){return '<button type="button" data-addk="'+k+'"><i style="background:'+KIND[k].c+'"></i>'+KIND[k].s+'</button>'}).join("")+'</div>'+
  '<p class="cap">모눈 1칸 = 200mm (굵은 선 1m) · 책상 1200은 6칸, 1600은 8칸 · 인원·구성을 바꾸면 다시 자동 배치됩니다 · 가벽 공사비는 합계에 없습니다 · 실제 도면과 다를 수 있습니다</p><p class="cap keys">선택 후 <kbd>←↑→↓</kbd> 이동 · <kbd>R</kbd> 회전 · <kbd>A</kbd> 하나 더 · <kbd>M</kbd> 빼기 · <kbd>Esc</kbd> 선택 해제</p></div></div>';
}
function setN(n){n=Math.max(5,Math.min(40,n));if(n!==SIM.n){SIM.n=n;auto();paintSim()}}
function act(a){
  var o=SIM.objs[SIM.sel];
  if(a==="auto"){auto();paintSim();return}
  if(a==="wall"){SIM.wallMode=!SIM.wallMode;SIM.paint=false;SIM.sel=-1;SIM.msg="";paintSim();return}
  if(a==="paint"){SIM.paint=!SIM.paint;SIM.wallMode=false;SIM.sel=-1;SIM.msg="";paintSim();return}
  if(!o)return;
  var g=group(o);
  if(a==="rot")rotate(g);
  else if(a==="left")shift(g,-SNAP,0);else if(a==="right")shift(g,SNAP,0);else if(a==="up")shift(g,0,-SNAP);else if(a==="down")shift(g,0,SNAP);
  else if(a==="copy"){
    var id=g.length>1?"s"+(SIM.seq++):0,added=g.map(function(x){var c=mk(x.id,x.x,x.y,x.r);if(id)c.g=id;SIM.objs.push(c);if(x===o)SIM.sel=SIM.objs.length-1;return c});
    if(!shift(added,400,400))shift(added,-400,-400);
  }
  else if(a==="del"){SIM.objs=SIM.objs.filter(function(x){return g.indexOf(x)<0});SIM.sel=-1}
  else if(a==="split")g.forEach(function(x){delete x.g});
  paintSim();
}
function addKind(id){
  var k=KIND[id],o=mk(id,snap((SIM.w-k.w)/2),snap((SIM.d-k.h)/2)),g=[o];
  if(k.t==="desk"){
    var chair=id==="desk-b"?"chair-b":"chair-core",c=mk(chair,o.x+snap((k.w-KIND[chair].w)/2),o.y-600);
    o.g=c.g="s"+(SIM.seq++);g.push(c);
  }
  g.forEach(function(x){SIM.objs.push(x)});SIM.sel=SIM.objs.indexOf(o);shift(g,0,0);paintSim();
}

/* 폰으로 보기 QR(공개 주소). 누르면 크게 */
var head=document.querySelector("header.top");
if(head){
  var qb=document.createElement("button");qb.type="button";qb.className="qrbtn";qb.title="휴대폰으로 보기 (누르면 크게)";qb.innerHTML='<img src="a/qr.png" alt="휴대폰으로 보기 QR">';head.appendChild(qb);
  qb.onclick=function(){var d=document.createElement("div");d.className="qrbig";d.innerHTML='<img src="a/qr.png" alt="QR">휴대폰 카메라로 찍으면 열립니다';d.onclick=function(){d.remove()};document.body.appendChild(d)};
}

var ribbon=document.createElement("div");ribbon.id="ribbon";
var home=document.getElementById("v-home");home.insertBefore(ribbon,home.firstChild);

ribbon.addEventListener("click",function(e){
  var b=e.target.closest("[data-step],[data-sm],[data-st],[data-fp],[data-addk],[data-shape],[data-slide],[data-art],#simGo");if(!b)return;
  if(b.dataset.art){artMode=b.dataset.art;ribbon.querySelector(".mhero").className="mhero "+artMode;ribbon.querySelectorAll("[data-art]").forEach(function(x){x.classList.toggle("on",x===b)});return}
  if(b.dataset.slide){hold=true;showSlide(+b.dataset.slide);return} /* 직접 고르면 자동 넘김을 멈춘다 */
  if(b.dataset.step)setN(SIM.n+ +b.dataset.step);
  else if(b.dataset.sm){SIM.mix=b.dataset.sm;auto();paintSim()}
  else if(b.dataset.st){SIM[b.dataset.st]=!SIM[b.dataset.st];auto();paintSim()}
  else if(b.dataset.shape){SIM.shape=b.dataset.shape;SIM.paint=false;SIM.wallMode=false;auto();paintSim()}
  else if(b.dataset.fp)act(b.dataset.fp);
  else if(b.dataset.addk){SIM.paint=false;SIM.wallMode=false;addKind(b.dataset.addk)}
  else{setCart(priced());W.people=SIM.n;if(!W.space)W.space="사무실";location.hash="#/quote?step=3"}
});
ribbon.addEventListener("pointermove",function(e){
  var m=e.target.closest(".mhero.photo");if(!m||e.pointerType==="touch"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var r=m.getBoundingClientRect();
  m.style.setProperty("--ry",(((e.clientX-r.left)/r.width-.5)*10-6).toFixed(2)+"deg");
  m.style.setProperty("--rx",((.5-(e.clientY-r.top)/r.height)*7+2).toFixed(2)+"deg");
});
/* 끌어서 옮기기(반 칸 단위) / 방 모양 고치기(1m 칸) */
var drag=null,brush=null;
function pt(e){var s=ribbon.querySelector("#simPlan svg"),p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse())}
function redraw(){ribbon.querySelector("#simPlan").innerHTML=plan()}
function dab(e){
  var p=pt(e);if(p.x<0||p.y<0||p.x>=SIM.w||p.y>=SIM.d)return;
  var key=Math.floor(p.x/BLK)+","+Math.floor(p.y/BLK);
  if(brush===null)brush=!SIM.voids[key];
  if(!!SIM.voids[key]===brush)return;
  if(brush){if(Object.keys(SIM.voids).length>=Math.ceil(SIM.w/BLK)*Math.ceil(SIM.d/BLK)-1)return;SIM.voids[key]=1}else delete SIM.voids[key];
  SIM.shape="free";redraw();
  ribbon.querySelectorAll("[data-shape]").forEach(function(b){b.classList.remove("on")});
}
ribbon.addEventListener("pointerdown",function(e){
  if(!e.target.closest("#simPlan"))return;
  if(SIM.wallMode){var a=corner(e);drag={wall:{x1:a.x,y1:a.y,x2:a.x,y2:a.y},raw:pt(e)};e.preventDefault();return}
  if(SIM.paint){brush=null;drag={paint:true};dab(e);e.preventDefault();return}
  var g=e.target.closest(".it");
  if(!g){if(SIM.sel>=0){SIM.sel=-1;paintSim()}return}
  if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur();
  SIM.sel=+g.dataset.i;paintSim();
  var o=SIM.objs[SIM.sel],p=pt(e);drag={dx:p.x-o.x,dy:p.y-o.y};e.preventDefault();
});
window.addEventListener("pointermove",function(e){
  if(!drag)return;
  if(drag.paint){dab(e);return}
  if(drag.wall){ /* 더 많이 끈 방향으로만 곧게 */
    var c=corner(e),l=drag.wall,hor=Math.abs(c.x-l.x1)>=Math.abs(c.y-l.y1);
    l.x2=hor?c.x:l.x1;l.y2=hor?l.y1:c.y;redraw();
    var svg=ribbon.querySelector("#simPlan svg");svg.insertAdjacentHTML("beforeend",'<path class="iw new" d="M'+l.x1+' '+l.y1+'L'+l.x2+' '+l.y2+'"/>');
    return;
  }
  var o=SIM.objs[SIM.sel];if(!o){drag=null;return}
  var p=pt(e),dx=snap(p.x-drag.dx-o.x),dy=snap(p.y-drag.dy-o.y);
  if((dx||dy)&&shift(group(o),dx,dy))redraw();
});
function corner(e){var p=pt(e),g=function(v,max){return Math.max(0,Math.min(max,Math.round(v/CELL)*CELL))};return {x:g(p.x,SIM.w),y:g(p.y,SIM.d)}}
window.addEventListener("pointerup",function(){
  var d=drag;drag=null;
  if(!d||!d.wall)return;
  var l=d.wall;
  if(l.x1!==l.x2||l.y1!==l.y2)SIM.walls.push({x1:Math.min(l.x1,l.x2),y1:Math.min(l.y1,l.y2),x2:Math.max(l.x1,l.x2),y2:Math.max(l.y1,l.y2)});
  else{var p=d.raw;for(var i=SIM.walls.length-1;i>=0;i--){var w=SIM.walls[i];
    if(p.x>w.x1-200&&p.x<w.x2+200&&p.y>w.y1-200&&p.y<w.y2+200){SIM.walls.splice(i,1);break}}}
  paintSim();
});
window.addEventListener("pointercancel",function(){drag=null});
/* 단축키: 가구를 선택했고 배치도가 화면에 보일 때만. 한글 입력 상태에서도 되도록 자판 위치(code)로 읽는다 */
window.addEventListener("keydown",function(e){
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  var t=e.target,box=ribbon.querySelector("#simPlan");
  if(!box||!box.offsetParent||t.closest&&t.closest("input,textarea,select,[contenteditable],.cp"))return;
  var r=box.getBoundingClientRect();if(r.bottom<80||r.top>innerHeight-80)return;
  var it=t.closest&&t.closest(".it");
  if(it&&(e.key==="Enter"||e.key===" ")){e.preventDefault();SIM.sel=+it.dataset.i;paintSim();return}
  if(SIM.sel<0)return;
  if(e.key==="Escape"){SIM.sel=-1;paintSim();return}
  var a={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",Delete:"del"}[e.key]||{KeyR:"rot",KeyA:"copy",KeyM:"del"}[e.code];
  if(!a)return;
  e.preventDefault();
  if(e.repeat&&(a==="copy"||a==="del"))return;
  act(a);
});
ribbon.addEventListener("input",function(e){if(e.target.id==="simR")setN(+e.target.value)});
ribbon.addEventListener("change",function(e){
  var id=e.target.id;if(id!=="simW"&&id!=="simD")return;
  var v=parseFloat(e.target.value),max=id==="simW"?30:40;
  if(!(v>0)){paintSim();return}
  v=Math.round(Math.max(3,Math.min(max,v))*5)*200;
  SIM[id==="simW"?"w":"d"]=v;SIM.locked=true;auto();paintSim();
});

/* 상시 화면: 스크롤하면 구역이 떠오른다 */
if(window.IntersectionObserver&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{rootMargin:"0px 0px -60px 0px"});
  home.querySelectorAll("section").forEach(function(s){s.classList.add("rv");io.observe(s)});
}

var applied="",drawn="";
var demo=document.querySelector(".demo");
if(demo){var sp=document.createElement("span");sp.className="skinpick grp";sp.innerHTML='<em>화면 컨셉</em><a data-skinlink="basic" href="?skin=basic#/">상시 화면</a><a data-skinlink="xmas" href="?skin=xmas#/">크리스마스</a>';demo.insertBefore(sp,demo.querySelector(".grp"))}
function apply(){
  var id=current(),s=SKINS[id],c=load();
  document.body.setAttribute("data-skin",id);
  var mine=c.active===id,t=(mine&&c.title)||s.title,sub=(mine&&c.sub)||s.sub;
  var org=(typeof ORG==="string")?ORG:"",big,small;
  if(id==="basic"){small=org?org+" 전용 가격 적용":"실제 치수로 배치";big="우리 사무실,<br>미리 놓아보기"}
  else if(org){small=t;big=h(org)+(/협회$/.test(org)?" 회원사":"")+"<br>특별 혜택"}
  else{small=sub;big=h(t)}
  var txt='<span>'+h(small)+'</span><em>'+big+'</em><div class="cta"><a class="btn btn-primary" href="#/quote">3분 견적받기</a><a class="btn btn-line" href="#/quote?chat=1">대화로 견적</a></div>';
  var html=id==="xmas"?scene()+'<div class="wrap">'+txt+'</div>'
    :id==="basic"?heroHTML(org,(mine&&c.title)||"",(mine&&c.sub)||"")+simHTML(small,big)
    :'<div class="wrap">'+txt+'</div>';
  if(html!==drawn){ribbon.innerHTML=html;drawn=html;paintSim()}
  document.querySelectorAll(".demo a[data-skinlink]").forEach(function(a){a.classList.toggle("on",a.dataset.skinlink===id)});
  if(applied!==id){particles(s.flake);applied=id}
}

var view=document.createElement("div");view.className="view";view.id="v-admin";document.querySelector("main").appendChild(view);
function admin(){
  var c=load(),sel=SKINS[c.active]?c.active:DEFAULT;
  view.innerHTML='<div class="wrap"><div class="pagehead"><div class="crumb">홈 &gt; 관리자</div><h1>화면 스킨 관리</h1></div>'+
  '<p class="note">시안이라 설정은 <b>이 컴퓨터의 이 브라우저에만</b> 저장되고 로그인 확인이 없습니다. 실제 쇼핑몰에서는 관리자 로그인과 서버 저장이 필요합니다.</p>'+
  '<div class="skins">'+Object.keys(SKINS).map(function(k){var s=SKINS[k];return '<label class="skin'+(k===sel?' on':'')+'"><input type="radio" name="sk" value="'+k+'"'+(k===sel?' checked':'')+'><i style="background:'+s.sw+'"></i><b>'+s.nm+'</b><small>'+s.ds+'</small><a href="?skin='+k+'#/" target="_blank">새 창에서 미리보기</a></label>'}).join("")+'</div>'+
  '<div class="qcard" style="margin-bottom:60px"><div class="fgrid">'+
  '<label class="f">이벤트 제목 (비우면 스킨 기본 문구)<input id="skT" value="'+h(c.title)+'"></label>'+
  '<label class="f">설명 한 줄<input id="skS" value="'+h(c.sub)+'"></label>'+
  '<label class="f">시작일 (비우면 바로)<input type="date" id="skF" value="'+h(c.from)+'"></label>'+
  '<label class="f">종료일 (지나면 기본 스킨으로)<input type="date" id="skE" value="'+h(c.to)+'"></label></div>'+
  '<div class="rowbtn"><button type="button" class="btn btn-primary" id="skSave">이 스킨 적용</button><a class="btn btn-line" href="#/">첫 화면 보기</a></div>'+
  '<p class="note" id="skMsg"></p></div></div>';
  view.querySelectorAll('input[name="sk"]').forEach(function(r){r.onchange=function(){view.querySelectorAll(".skin").forEach(function(l){l.classList.toggle("on",l.contains(r))})}});
  view.querySelector("#skSave").onclick=function(){
    var v=function(i){return view.querySelector(i).value.trim()};
    var o={active:view.querySelector('input[name="sk"]:checked').value,title:v("#skT"),sub:v("#skS"),from:v("#skF"),to:v("#skE")};
    var msg=view.querySelector("#skMsg");
    if(o.from&&o.to&&o.from>o.to){msg.textContent="종료일이 시작일보다 빠릅니다. 저장하지 않았습니다.";return}
    if(!save(o)){msg.textContent="저장하지 못했습니다(브라우저 저장 차단).";return}
    apply();
    var now=current();
    msg.textContent="저장했습니다. 지금 보이는 스킨: "+SKINS[now].nm+(preview()?" (미리보기 주소라 저장값과 다를 수 있음)":(now!==o.active?" (적용 기간이 아니라 기본으로 표시)":""));
  };
}
function route(){
  if(/^#\/admin/.test(location.hash)){
    document.querySelectorAll(".view").forEach(function(v){v.classList.remove("on")});
    view.classList.add("on");admin();window.scrollTo(0,0);
  }
  apply();
}
window.addEventListener("hashchange",route);
window.applySkin=apply;
var f=document.querySelector("footer .cols");
if(f){var d=document.createElement("div");d.innerHTML='<a href="#/admin">관리자 (시안)</a>';f.appendChild(d)}
route();
})();

/* 예시사진 워터마크: a/ 의 사진은 실제 판매 사진이 아니라서, 보일 때 사진 위에 글자를 찍어 바꿔 끼운다(원본 파일은 그대로) */
(function(){
  var cache={};
  function mark(src){
    return cache[src]||(cache[src]=new Promise(function(ok,no){
      var im=new Image();
      im.onload=function(){
        var c=document.createElement("canvas"),W=c.width=im.naturalWidth,H=c.height=im.naturalHeight,x=c.getContext("2d"),t="[예시사진입니다]";
        x.drawImage(im,0,0);
        var base=Math.min(W,H*1.35),f=base*.085; /* 잘려 보이는 틀에서도 가운데는 남는다 */
        x.translate(W/2,H/2);x.rotate(-18*Math.PI/180);
        x.font="900 "+f+"px sans-serif";x.textAlign="center";x.textBaseline="middle";
        x.lineWidth=f*.09;x.strokeStyle="rgba(0,0,0,.18)";x.fillStyle="rgba(255,255,255,.46)";
        x.strokeText(t,0,0);x.fillText(t,0,0);
        try{c.toBlob(function(b){b?ok(URL.createObjectURL(b)):no()},"image/jpeg",.88)}catch(e){no(e)}
      };
      im.onerror=no;im.src=src;
    }));
  }
  function img(el){
    var s=el.getAttribute&&el.getAttribute("src");
    if(el.tagName!=="IMG"||!s||!/^a\/[^\/]+\.jpg$/.test(s))return;
    mark(s).then(function(u){if(el.getAttribute("src")===s)el.src=u},function(){});
  }
  function sweep(root){
    if(root.tagName==="IMG")img(root);
    if(root.querySelectorAll)root.querySelectorAll("img").forEach(img);
  }
  new MutationObserver(function(ms){ms.forEach(function(m){
    if(m.type==="attributes")img(m.target);else m.addedNodes.forEach(sweep);
  })}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["src"]});
  sweep(document.body);
  var ph=document.querySelector(".banner .ph");
  if(ph)mark("a/hero_office.jpg").then(function(u){ph.style.backgroundImage="url("+u+")"},function(){});
})();
