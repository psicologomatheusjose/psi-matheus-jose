// WhatsApp
// Se a pessoa chegou pelo /links (?de=instagram, tiktok...), a mensagem diz de onde ela veio.
// Botões com data-tema mandam também o assunto (ex.: "superar um término").
(function(){
  const ORIGENS = {instagram:"Instagram", tiktok:"TikTok", google:"Google", facebook:"Facebook"};
  let de = "";
  try { de = (new URLSearchParams(location.search).get("de") || "").toLowerCase(); } catch(e) {}
  const origem = ORIGENS[de] ? "vim pelo " + ORIGENS[de] + " (pelo seu site)" : "vim pelo seu site";
  const base = "https://wa.me/5511942278921?text=";
  document.querySelectorAll("a.wa").forEach(a=>{
    const tema = a.dataset.tema;
    const msg = tema
      ? "Olá Matheus, " + origem + " e gostaria de conversar sobre " + tema + "."
      : "Olá Matheus, " + origem + " e gostaria de saber mais sobre o seu trabalho.";
    a.href = base + encodeURIComponent(msg); a.target = "_blank"; a.rel = "noopener";
  });
  // mantém o ?de= ao ir de uma página para a outra
  if (de) document.querySelectorAll("a[data-keep]").forEach(a=>{const [p,h]=a.getAttribute("href").split("#");a.href=p+"?de="+encodeURIComponent(de)+(h?"#"+h:"")});
})();

// Rede de conexões no topo
(function(){
  const c=document.getElementById("net"); if(!c) return;
  const ctx=c.getContext("2d");
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W,H,pts=[],dpr=Math.min(devicePixelRatio||1,2);
  function color(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}
  function size(){const r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.round(Math.min(70,W*H/16000));pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}));}
  function draw(){ctx.clearRect(0,0,W,H);const a=color("--accent"),w=color("--warm");const D=130;
    for(let i=0;i<pts.length;i++){const p=pts[i];
      if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;}
      for(let j=i+1;j<pts.length;j++){const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<D){ctx.globalAlpha=(1-d/D)*.28;ctx.strokeStyle=a;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}
      ctx.globalAlpha=.55;ctx.fillStyle=i%7===0?w:a;ctx.beginPath();ctx.arc(p.x,p.y,i%7===0?3:2,0,7);ctx.fill();}
    ctx.globalAlpha=1;if(!still)requestAnimationFrame(draw);}
  size();draw();let lastW=innerWidth;addEventListener("resize",()=>{if(innerWidth===lastW)return;lastW=innerWidth;size();if(still)draw();});
})();
