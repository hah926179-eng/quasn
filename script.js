/* =====================  CẤU HÌNH — sửa ở đây  ===================== */
const CONFIG = {
  name:     "Khánh Vy",     // chữ ghép bằng chấm
  nameCard: "Khánh Vy",     // tên dưới ảnh
  date:     "30.11.2007",    // dòng ngày dạng chấm
  dateCard: "30.11.2007",  // ngày trên nhãn đỏ
  line1:    "HAPPY BIRTHDAY",
  lockPhoto: "lockPhoto.jpg",
  photo:    "photo.jpg",   // đặt ảnh cùng thư mục
    passcode: "3011",        // mã mở khóa (chỉ gồm số, bao nhiêu số cũng được)
  hint:     "Gợi ý: ngày + tháng sinh",
    stayOnFinal: true,       // true = dừng ở trang hồng cuối (để bấm mặt cười mở thư), false = lặp lại từ đầu
  letter: {
    to:   "Gửi {name},",   // {name} tự thay bằng nameCard
    text: "Chúc mừng sinh nhật nhé!\nTuổi mới thật nhiều niềm vui, sức khỏe,\nmọi dự định đều thành công,\nTrung bình học kì luôn trên 3.6 hehe 🎂",
    from: "— Người lạ"
  },
    rainDensity: 5,          // số luồng chữ rơi trên mỗi cột (1 = thưa, 3-4 = dày)
  loop:     true,
  total:    30000          // ms một vòng
};
/* ================================================================ */
for (const [id, file] of [["lockPhoto", CONFIG.lockPhoto], ["photo", CONFIG.photo]]) {
  const im = document.getElementById(id);
  im.onerror = () => { im.style.display = "none"; };
  im.onload  = () => { im.style.display = ""; };
  im.src = file;
}
document.getElementById("dateTxt").textContent = CONFIG.dateCard;
document.getElementById("nameTxt").textContent = CONFIG.nameCard;

const $ = s => document.querySelector(s);
const DPR = Math.min(window.devicePixelRatio||1, 2);
let W=0,H=0;
const rain=$("#rain"), rctx=rain.getContext("2d");
const fx=$("#fx"), fctx=fx.getContext("2d");

/* ---------- Cảnh 2: dựng SVG/chữ ---------- */
function bunting(el, flip){
  const N=11, P0=[6,6], C=[280,176], P2=[554,6];
  const pal = flip ? ["#f1dcd8","#c8334a","#e6657c","#b02a40"] : ["#c8334a","#f1dcd8","#e6657c","#b02a40"];
  const pt=t=>[(1-t)**2*P0[0]+2*(1-t)*t*C[0]+t*t*P2[0], (1-t)**2*P0[1]+2*(1-t)*t*C[1]+t*t*P2[1]];
  const tg=t=>[2*(1-t)*(C[0]-P0[0])+2*t*(P2[0]-C[0]), 2*(1-t)*(C[1]-P0[1])+2*t*(P2[1]-C[1])];
  let g=`<path d="M${P0} Q${C} ${P2}" fill="none" stroke="#2a1a1f" stroke-width="7" stroke-linecap="round"/>
         <path d="M${P0} Q${C} ${P2}" fill="none" stroke="#f1dcd8" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 7"/>`;
  for(let i=0;i<N;i++){
    const t=(i+.6)/(N+.2), [x,y]=pt(t), [dx,dy]=tg(t);
    const ang=Math.atan2(dy,dx)*180/Math.PI, col=pal[i%pal.length];
    const dark = col==="#f1dcd8" ? "#e6657c" : "#2a1a1f";
    g+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})">
      <g class="flag" style="animation-delay:${(i*.17).toFixed(2)}s">
        <path d="M-23 -2H23L3 62Q0 67 -3 62Z" fill="${col}" stroke="#2a1a1f" stroke-width="4" stroke-linejoin="round"/>
        <path d="M-23 -2H-4L-1 56 -3 62Z" fill="#fff" opacity=".22"/>
        <path d="M-15 6H15" stroke="${dark}" stroke-width="2.4" stroke-dasharray="3 4" stroke-linecap="round" opacity=".7"/>
        <circle cx="0" cy="26" r="4.2" fill="${dark}" opacity=".85"/>
      </g></g>`;
  }
  g+=`<circle cx="${P0[0]}" cy="${P0[1]}" r="9" fill="#e6657c" stroke="#2a1a1f" stroke-width="4"/>
      <circle cx="${P2[0]}" cy="${P2[1]}" r="9" fill="#e6657c" stroke="#2a1a1f" stroke-width="4"/>`;
  el.innerHTML = flip ? `<g transform="translate(560 0) scale(-1 1)">${g}</g>` : g;
}
bunting($("#bL"),false); bunting($("#bR"),true);

function typed(el,text,start){
  const cols=["#ff9fb3","#ffd36b","#fff","#e6657c","#f1dcd8"];
  el.innerHTML=[...text].map((c,i)=>{
    const d=start+i*.13, r=((Math.random()*24-12)).toFixed(1);
    let cf="";
    for(let k=0;k<7;k++){
      const ang=(k/7)*6.283+Math.random()*.6, dist=50+Math.random()*50;
      cf+=`<i class="cf" style="--dx:${(Math.cos(ang)*dist).toFixed(0)}px;--dy:${(Math.sin(ang)*dist-20).toFixed(0)}px;--c:${cols[k%cols.length]};--cd:${(d+.42).toFixed(2)}s"></i>`;
    }
    return `<span style="--d:${d.toFixed(2)}s;--r:${r}deg">${c}${cf}</span>`;
  }).join("");
}
typed($("#happy"),"Happy",.9); typed($("#birth"),"Birthday",1.5);

function balloon(el,color,hi){
  el.innerHTML=`<path d="M75 175 C 60 230, 100 260, 70 340" fill="none" stroke="#2a1a1f" stroke-width="5" stroke-linecap="round"/>
  <path d="M75 8C20 8 6 60 18 108c10 40 38 66 57 68 19-2 47-28 57-68C144 60 130 8 75 8z" fill="${color}" stroke="#2a1a1f" stroke-width="6"/>
  <path d="M75 176l-9 14h18z" fill="${color}" stroke="#2a1a1f" stroke-width="5" stroke-linejoin="round"/>
  <path d="M36 70C38 48 50 30 64 24" fill="none" stroke="${hi}" stroke-width="9" stroke-linecap="round"/>`;
}
balloon($("#b1"),"#df7f8c","#f4b6bd"); balloon($("#b2"),"#c8334a","#ea7585");

function fitStage(){
  const s=Math.min(innerWidth/1600, innerHeight/900);
  $("#stage").style.transform=`translate(-50%,-50%) scale(${s})`;
}

/* ---------- Canvas ---------- */
let drops=[], FS=18;
function resize(){
  W=innerWidth; H=innerHeight;
  for(const c of [rain,fx]){c.width=W*DPR;c.height=H*DPR}
  rctx.setTransform(DPR,0,0,DPR,0,0); fctx.setTransform(DPR,0,0,DPR,0,0);
  FS = Math.max(13, Math.round(W/105));
  const n=Math.ceil(W/FS);
    drops=[];
  for(let c=0;c<n;c++) for(let j=0;j<CONFIG.rainDensity;j++)
    drops.push({c, y:-20+Math.random()*(H/FS+20), v:.25+Math.random()*.9, b:.5+Math.random()*.5});
  fitStage();
}
addEventListener("resize",resize); resize();

/* ---------- Mưa ký tự ---------- */
const GLYPH="HAPPYBIRTHDAYKHANHVY0123456789♥";
const shades=["#f4b6c4","#c8708a","#a8506a","#8a3f58","#6a2f45"];
const RAIN_SPEED = 0.14;   // tốc độ rơi: nhỏ hơn = chậm hơn (bản cũ ~0.32)
function drawRain(k=1){    // k = hệ số theo thời gian, giúp tốc độ giống nhau trên mọi màn hình
  rctx.globalCompositeOperation="destination-out";
  rctx.fillStyle="rgba(0,0,0,.03)"; rctx.fillRect(0,0,W,H);
  rctx.globalCompositeOperation="source-over";
  rctx.font=`700 ${FS}px "Courier New",monospace`;
  rctx.textAlign="center";
  for(const d of drops){
    const x=d.c*FS+FS/2;
    d.y+=d.v*RAIN_SPEED*k;
    const row=Math.floor(d.y);
    if(row!==d.row){                       // chỉ vẽ chữ mới khi rơi sang ô tiếp theo
      d.row=row;
      rctx.globalAlpha=.55*d.b; rctx.fillStyle=shades[1+(Math.random()*3|0)];
      rctx.fillText(GLYPH[Math.random()*GLYPH.length|0],x,(row-1)*FS);
      rctx.globalAlpha=.95*d.b; rctx.fillStyle="#ffd3dd";
      rctx.fillText(GLYPH[Math.random()*GLYPH.length|0],x,row*FS);
      rctx.globalAlpha=1;
    }
    if(row*FS>H){                          // rơi hết thì xuất hiện lại ở thời điểm ngẫu nhiên
      d.y=-Math.random()*60; d.v=.25+Math.random()*.9; d.b=.5+Math.random()*.5;
    }
  }
}

/* ---------- Chữ ghép bằng chấm ---------- */
let dots=[];
const off=document.createElement("canvas"), octx=off.getContext("2d",{willReadFrequently:true});
function pointsFor(draw){
  const ow=Math.min(W,1400), oh=Math.round(ow*H/W);
  off.width=ow; off.height=oh;
  octx.clearRect(0,0,ow,oh); octx.fillStyle="#fff"; octx.textAlign="center"; octx.textBaseline="middle";
  draw(octx,ow,oh);
  const step=Math.max(5,Math.round(ow/190));
  const img=octx.getImageData(0,0,ow,oh).data, pts=[];
  for(let y=0;y<oh;y+=step)for(let x=0;x<ow;x+=step){
    if(img[((y+step/2|0)*ow+(x+step/2|0))*4+3]>128)
      pts.push({x:(x+step/2)*W/ow, y:(y+step/2)*H/oh, r:step*.5*W/ow});
  }
  return pts;
}
function setTargets(pts){
  pts.sort(()=>Math.random()-.5);
  for(let i=0;i<pts.length;i++){
    let d=dots[i];
    if(!d){d=dots[i]={x:Math.random()*W,y:-20-Math.random()*H*.4,a:0};}
    d.tx=pts[i].x; d.ty=pts[i].y; d.r=pts[i].r; d.ta=1; d.dying=false;
  }
  for(let i=pts.length;i<dots.length;i++){
    const d=dots[i]; d.tx=Math.random()*W; d.ty=H+80; d.ta=0; d.dying=true;
  }
}
const clearText=()=>setTargets([]);
function drawDots(){
  const alive=[];
  for(const d of dots){
    d.x+=(d.tx-d.x)*.085; d.y+=(d.ty-d.y)*.085; d.a+=(d.ta-d.a)*.08;
    if(d.dying && d.a<.02) continue;
    alive.push(d);
    const j=d.dying?0:(Math.random()-.5)*.6;
    fctx.globalAlpha=Math.max(0,d.a);
    fctx.fillStyle="#f0a0b4";
    fctx.beginPath(); fctx.arc(d.x+j,d.y+j,d.r*.82,0,6.283); fctx.fill();
  }
  fctx.globalAlpha=1; dots=alive;
}
function bigText(txt, scale=.5, font="Arial Black, Impact, sans-serif"){
  return pointsFor((c,w,h)=>{
    let px=h*scale; c.font=`900 ${px}px ${font}`;
    while(c.measureText(txt).width>w*.88){px-=4; c.font=`900 ${px}px ${font}`}
    c.fillText(txt,w/2,h/2);
  });
}
function cakePts(){
  return pointsFor((c,w,h)=>{
    const u=h*.0088;                       // đơn vị kích thước, tăng số này để bánh to hơn
    c.translate(w/2,h/2+2*u);
    const rr=(x,y,rw,rh,r)=>{c.beginPath();c.roundRect(x*u,y*u,rw*u,rh*u,r*u);c.fill()};
    rr(-46,34,92,4,2);                     // đĩa
    rr(-34,10,68,22,3);                    // tầng dưới
    rr(-22,-10,44,18,3);                   // tầng trên
    for(const x of [-11,0,11]){            // nến + lửa
      rr(x-1.6,-26,3.2,15,1);
      c.beginPath(); c.moveTo(x*u,-37*u);
      c.quadraticCurveTo((x+4.5)*u,-31*u,x*u,-28*u);
      c.quadraticCurveTo((x-4.5)*u,-31*u,x*u,-37*u); c.fill();
    }
    // đường kem lượn sóng khoét vào 2 tầng
    c.save(); c.globalCompositeOperation="destination-out"; c.lineWidth=2.2*u; c.lineJoin="round";
    for(const [x0,x1,y] of [[-34,34,18],[-22,22,-2]]){
      c.beginPath();
      const n=Math.round((x1-x0)/8);
      for(let i=0;i<=n*8;i++){
        const x=x0+i*(x1-x0)/(n*8);
        const yy=y+Math.sin(i/8*Math.PI*2)*2.2;
        i?c.lineTo(x*u,yy*u):c.moveTo(x*u,yy*u);
      } c.stroke();
    }
    c.restore();
  });
}
function nameTulipPts(){
  return pointsFor((c,w,h)=>{
    let px=h*.3; const font=f=>`900 ${f}px Arial Black, Impact, sans-serif`;
    c.font=font(px);
    while(c.measureText(CONFIG.name).width>w*.7){px-=4;c.font=font(px)}
    const tw=c.measureText(CONFIG.name).width, gap=px*.35, tul=px*.9, total=tw+gap+tul, x0=w/2-total/2;
    c.textAlign="left"; c.fillText(CONFIG.name,x0,h/2);
    // hoa tulip
    const cx=x0+tw+gap+tul/2, cy=h/2, k=px/100;
    c.beginPath(); c.moveTo(cx-34*k,cy-48*k); c.lineTo(cx-18*k,cy-24*k); c.lineTo(cx,cy-50*k); c.lineTo(cx+18*k,cy-24*k); c.lineTo(cx+34*k,cy-48*k);
    c.bezierCurveTo(cx+44*k,cy-4*k,cx+22*k,cy+26*k,cx,cy+28*k); c.bezierCurveTo(cx-22*k,cy+26*k,cx-44*k,cy-4*k,cx-34*k,cy-48*k); c.fill();
    c.fillRect(cx-4*k,cy+26*k,8*k,28*k);
    c.beginPath(); c.ellipse(cx-18*k,cy+50*k,18*k,8*k,-.5,0,6.3); c.ellipse(cx+18*k,cy+50*k,18*k,8*k,.5,0,6.3); c.fill();
  });
}

/* ---------- Hạt trôi (hồng, xanh, cam) ---------- */
const flecks=Array.from({length:46},()=>({x:Math.random(),y:Math.random(),r:2+Math.random()*4,
  c:["#ff4d6d","#6a5cff","#ff8a3d","#e88fa4"][Math.random()*4|0],vy:.0002+Math.random()*.0005,ph:Math.random()*6}));
function drawFlecks(t){
  for(const f of flecks){
    f.y+=f.vy; if(f.y>1.05){f.y=-.05;f.x=Math.random()}
    fctx.globalAlpha=.75; fctx.fillStyle=f.c;
    fctx.beginPath(); fctx.arc(f.x*W+Math.sin(t/900+f.ph)*14,f.y*H,f.r,0,6.283); fctx.fill();
  }
  fctx.globalAlpha=1;
}

/* ---------- Dòng thời gian ---------- */
const s2=$("#s2"), bg=$("#bg");
function showScene2(){
  s2.classList.remove("fade","go"); void s2.offsetWidth;
  s2.classList.add("show","go");
}
function reset(){
  s2.classList.remove("show","go","fade"); bg.classList.remove("purple");
  rain.style.opacity=1; clearText();
}
const T=[
  [0,    ()=>reset()],
  [1200, ()=>setTargets(bigText("3",.62))],
  [2600, ()=>setTargets(bigText("2",.62))],
  [4000, ()=>setTargets(bigText("1",.62))],
    [5400, ()=>setTargets(cakePts())],
  [7400, ()=>setTargets(bigText(CONFIG.line1,.22))],
  [10200,()=>setTargets(nameTulipPts())],
  [13000,()=>setTargets(bigText(CONFIG.date,.3))],
  [15400,()=>clearText()],
  [15800,()=>showScene2()],
    [25200,()=>{if(CONFIG.stayOnFinal)return; s2.classList.add("fade");bg.classList.add("purple");rain.style.opacity=0}],
  [27400,()=>{if(CONFIG.stayOnFinal)return; rain.style.opacity=1}]
];
let t0=0, idx=0;
let lastT=0;
function frame(now){
  const k=Math.min(3,(now-(lastT||now))/16.667); lastT=now;
  let e=now-t0;
    if(CONFIG.loop && !CONFIG.stayOnFinal && e>=CONFIG.total){t0=now;e=0;idx=0}
  while(idx<T.length && e>=T[idx][0]){T[idx][1](); idx++}
  drawRain(k);
  fctx.clearRect(0,0,W,H);
  drawFlecks(now); drawDots();
  requestAnimationFrame(frame);
}
function begin(){
  $("#start").remove();
  $("#bgm").play().catch(()=>{});
  t0=performance.now(); idx=0;
  requestAnimationFrame(frame);
}
/* ---------- Màn hình nhập mã ---------- */
const pinDots=$("#pinDots"), keypad=$("#keypad"), pinMsg=$("#pinMsg");
let pin="", locked=true;
pinMsg.textContent=CONFIG.hint||"";
for(let i=0;i<CONFIG.passcode.length;i++) pinDots.append(document.createElement("i"));
function renderPin(){ [...pinDots.children].forEach((d,i)=>d.classList.toggle("on",i<pin.length)); }
function press(k){
  if(!locked) return;
  if(k==="del") pin=pin.slice(0,-1);
  else if(pin.length<CONFIG.passcode.length) pin+=k;
  renderPin();
  if(pin.length===CONFIG.passcode.length){
    if(pin===CONFIG.passcode){ locked=false; begin(); }
    else{
      pinMsg.textContent="Sai mã rồi, thử lại nhé 💔";
      const f=$(".lock-form"); f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake");
      pin=""; setTimeout(renderPin,350);
    }
  }
}
for(const k of ["1","2","3","4","5","6","7","8","9","","0","del"]){
  if(k===""){ keypad.append(document.createElement("span")); continue; }
  const b=document.createElement("button");
  b.textContent = k==="del" ? "⌫" : k;
  b.onclick=()=>press(k);
  keypad.append(b);
}
addEventListener("keydown",e=>{
  if(/^\d$/.test(e.key)) press(e.key);
  else if(e.key==="Backspace") press("del");
});
/* ---------- Bức thư (bấm mặt cười) ---------- */
const letterEl=$("#letter"), env=$("#env"), body=$("#letterBody"), hint=$("#smileHint");
let typer=null;
function openLetter(){
  clearInterval(typer);
  hint.classList.add("gone");
  $("#letterTo").textContent=CONFIG.letter.to.replace("{name}",CONFIG.nameCard);
  body.textContent=""; $("#letterFrom").textContent="";
  env.classList.remove("open"); letterEl.classList.remove("read");
  letterEl.classList.add("show");
}
function readLetter(){
  if(env.classList.contains("open")) return;
  env.classList.add("open");
  setTimeout(()=>{
    letterEl.classList.add("read");
    const chars=Array.from(CONFIG.letter.text); let i=0;
    typer=setInterval(()=>{
      body.textContent+=chars[i++]||"";
      if(i>=chars.length){ clearInterval(typer); $("#letterFrom").textContent=CONFIG.letter.from; }
    },45);
  },900);
}
function closeLetter(){ clearInterval(typer); letterEl.classList.remove("show"); }
$("#smile").addEventListener("click",openLetter);
env.addEventListener("click",readLetter);
$("#letterClose").addEventListener("click",closeLetter);
letterEl.addEventListener("click",e=>{ if(e.target===letterEl) closeLetter(); });
addEventListener("keydown",e=>{ if(e.key==="Escape") closeLetter(); });