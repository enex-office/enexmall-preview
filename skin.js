/* 시즌 스킨 + 관리자 화면 (시안). 설정은 이 브라우저(localStorage)에만 저장된다. */
(function(){
var SKINS={
  basic:{nm:"기본",ds:"소개페이지 색의 깔끔한 화면",title:"",sub:"",flake:null,sw:"linear-gradient(135deg,#FAF7F3 55%,#A6353C)"},
  xmas:{nm:"크리스마스",ds:"눈 내리는 몽환적인 겨울밤",title:"Merry Office-mas",sub:"연말 사무실 새 단장 특별전",flake:["#ffffff","#bcd0ff","#ffd98a","#e7c6ff"],sw:"linear-gradient(135deg,#141a3d,#5b3a86 60%,#ffd98a)"},
  spring:{nm:"봄 새단장",ds:"꽃잎이 흩날리는 화사한 화면",title:"Spring New Office",sub:"신학기·상반기 입주 준비전",flake:["#f6a9c0","#ffd1dc","#f8bfd0"],sw:"linear-gradient(135deg,#fff3f6,#f6a9c0 70%,#b7dcb0)"}
};
var KEY="mallskin",DEFAULT="xmas"; /* 관리자에서 저장하기 전의 기본 스킨 */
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

var ribbon=document.createElement("div");ribbon.id="ribbon";
var home=document.getElementById("v-home");home.insertBefore(ribbon,home.firstChild);

var applied="";
function apply(){
  var id=current(),s=SKINS[id],c=load();
  document.body.setAttribute("data-skin",id);
  var mine=c.active===id,t=(mine&&c.title)||s.title,sub=(mine&&c.sub)||s.sub;
  var org=(typeof ORG==="string")?ORG:"",big,small;
  if(org){small=id==="basic"?"MEMBERS ONLY":t;big=h(org)+(/협회$/.test(org)?" 회원사":"")+"<br>특별 혜택"}
  else if(id==="basic"){small="ENEX OFFICE";big="사무실을<br>한 번에."}
  else{small=sub;big=h(t)}
  ribbon.innerHTML='<div class="wrap"><span>'+h(small)+'</span><em>'+big+'</em><div class="cta"><a class="btn btn-primary" href="#/quote">3분 견적받기</a><a class="btn btn-line" href="#/quote?chat=1">대화로 견적</a></div></div>';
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
