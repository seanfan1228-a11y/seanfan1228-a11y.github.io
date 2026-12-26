// A point-sampled, twisting toroidal surface. The time step stops off screen.
const field=document.querySelector('#field');
if(field){
  const ctx=field.getContext('2d'), toggle=document.querySelector('#motion');
  const {sin,cos,PI}=Math, tau=2*PI;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduce.matches, active=false, frame=0,last=0,t=0,tx=0,ty=0,rx=0,ry=0;
  let w,h,dpr;
  const count=340, bands=86;
  const ring=Array.from({length:bands},(_,i)=>[cos(tau*i/bands),sin(tau*i/bands)]);
  let seed=1687;
  function random(){seed=seed*16807%2147483647;return seed/2147483647}
  const dust=Array.from({length:1380},()=>[random()*tau,random()*tau,1+random()**3*1.2,random()]);
  function paint(){
    const dark=document.documentElement.dataset.theme==='dark';
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    const s=Math.min(w/600,h/470);
    const spin=.14*sin(t*.66)+rx*.23, tilt=-.37+.08*cos(t*.6)+ry*.18;
    const cc=cos(tilt),ss=sin(tilt);
    ctx.translate(w*.496,h*.505);ctx.scale(s,s);
    const shade=ctx.createRadialGradient(0,0,32,0,0,242);
    shade.addColorStop(0,dark?'#3267cb4a':'#617eff19');shade.addColorStop(1,'#4067ff00');
    ctx.save();ctx.translate(0,148);ctx.scale(.87,.16);ctx.fillStyle=shade;ctx.fillRect(-250,-250,500,500);ctx.restore();
    const fills=dark?['#6baafe','#78c4ff','#a0d9ff','#d3ecff']:['#102faf','#1544eb','#2062fa','#709fff'];
    const buckets=Array.from({length:25},()=>new Path2D());
    let x,y,z;
    function section(u){
      let a=u+spin;
      const r=155+22*cos(3*u+.58+t*.44)+8*sin(2*u-t*.42);
      const bx=r*cos(a)*1.12, by=r*sin(a)*.70, bz=71*sin(2*u+.62+t*.36);
      const phi=1.5*u+.4+t*.47;
      const cp=cos(phi),sp=sin(phi),ca=cos(a),sa=sin(a);
      const width=80+15*sin(3*u+.52+t*.36), height=43+11*cos(2*u-.5);
      return (c,v,scale=1)=>{
        const k=width*scale*c, l=height*scale*v;
        const radial=k*cp-l*sp, axial=k*sp+l*cp;
        const xx=bx+radial*ca,yy=by+radial*sa*.70+axial*.714;
        z=bz+axial*.70-radial*sa*.714;
        const zoom=1+z*.00052;
        x=(xx*cc-yy*ss)*zoom;
        y=(xx*ss+yy*cc)*zoom*.94;
      };
    }
    for(let a=0;a<count;a++){
      const u=tau*a/count;
      const point=section(u);
      for(let b=0;b<bands;b++){
        const [c,v]=ring[b];point(c,v);
        const depth=Math.max(0,Math.min(1,(z+160)/320));
        const level=Math.min(4,Math.floor(depth*5));
        const ink=depth>.72?0:depth>.48?1:depth>.29?2:3;
        const radius=.53+depth*.81;
        buckets[ink*5+level].moveTo(x+radius,y);
        buckets[ink*5+level].arc(x,y,radius,0,tau);
      }
    }
    for(const [u,v,b,size] of dust){
      section(u)(cos(v),sin(v),b);
      const radius=.38+size*.94;
      buckets[20+Math.floor(size*5)].moveTo(x+radius,y);buckets[20+Math.floor(size*5)].arc(x,y,radius,0,tau);
    }
    for(let i=24;i>=0;i--){
      ctx.fillStyle=i>=20?fills[2]:fills[Math.floor(i/5)];
      ctx.globalAlpha=i>=20?.25+(i%5)*.07:.29+(i%5)*.154;ctx.fill(buckets[i]);
    }
    ctx.globalAlpha=1;
  }
  function resize(){
    w=field.clientWidth;h=field.clientHeight;dpr=Math.min(2.5,Math.max(1.5,devicePixelRatio));field.width=w*dpr;field.height=h*dpr;
    if(w&&h)paint()
  }
  function draw(now){
    if(now-last>45){
      t+=Math.min(64,now-last)*.00042;last=now;
      rx+=(tx-rx)*.085;ry+=(ty-ry)*.085;paint()
    }
    frame=requestAnimationFrame(draw)
  }
  function sync(){
    cancelAnimationFrame(frame);
    toggle.toggleAttribute('data-paused',paused);toggle.setAttribute('aria-label',paused?'播放粒子动画':'暂停粒子动画');
    if(active&&!paused&&!document.hidden){last=performance.now();frame=requestAnimationFrame(draw)}
  }
  toggle.onclick=()=>{paused=!paused;sync()};
  field.onpointermove=e=>{if(e.pointerType==='mouse'){tx=e.offsetX/w*2-1;ty=e.offsetY/h*2-1}};
  field.onpointerleave=()=>{tx=ty=0};
  new ResizeObserver(resize).observe(field);
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting;sync()}).observe(field);
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('yw-palette',paint);
  reduce.addEventListener('change',e=>{paused=e.matches;sync()});
  resize();sync();
}
// Original covers, illustrative only. These graphics are not market observations.
function coverArt(canvas){
  const c=canvas.getContext('2d'),{PI,sin,cos}=Math,tau=PI*2;
  let seed=392;
  function r(){seed=(seed*16807)%2147483647;return seed/2147483647}
  function grad(x,y,x1,y1,...colors){
    let g=c.createLinearGradient(x,y,x1,y1);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
  }
  function fill(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function stroke(path,col,width=1){c.lineWidth=width;c.strokeStyle=col;c.stroke(path)}
  function path(points,close=false){
    const p=new Path2D();points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));if(close)p.closePath();return p
  }
  function circ(x,y,s,col,edge,width=1){
    const p=new Path2D();p.arc(x,y,s,0,tau);
    if(col){c.fillStyle=col;c.fill(p)}if(edge)stroke(p,edge,width)
  }
  function glow(x,y,s,rgb,alpha=1){
    const g=c.createRadialGradient(x,y,0,x,y,s);
    for(const [at,a] of [[0,1],[.3,.52],[.68,.13],[1,0]])g.addColorStop(at,'rgba('+rgb+','+a*alpha+')');
    fill(x-s,y-s,2*s,2*s,g)
  }
  function backdrop(colors,grid){
    fill(0,0,900,446,grad(0,0,870,520,...colors));
    if(grid)for(let i=0;i<930;i+=52){fill(i,0,1,446,grid);fill(0,i,900,1,grid)}
  }
  function dust(n,color){
    for(let j=0;j<n;j++){c.globalAlpha=.06+r()*.38;circ(r()*900,r()*446,r()**3*2.5+.35,color)}c.globalAlpha=1
  }
  const art=canvas.dataset.art;
  if(art==='quant'){
    backdrop(['#030a20','#081c50','#080a24']);
    glow(410,185,375,'15,82,239',.45);glow(750,340,300,'41,53,238',.47);dust(640,'#bcdfff');
    const pts=[];
    for(let i=0;i<98;i++){
      let x=930*r()-15,y=500*r()-32;pts.push([x,y])
    }
    pts.push([438,206],[275,293],[589,121],[681,276],[131,124]);
    for(let i=0;i<pts.length;i++){
      const [x,y]=pts[i];
      for(let j=i+1;j<pts.length;j++){
        const [a,b]=pts[j];const len=Math.hypot(a-x,b-y);
        if(len<(j>=98?285:134)){
          c.globalAlpha=j>=98?.57:Math.max(.1,1-len/150);
          stroke(path([[x,y],[a,b]]),j>=98?'#6abaff':'#508eff',j>=98?1.45:.95)
        }
      }
    }
    c.globalAlpha=1;c.globalCompositeOperation='lighter';
    for(let i=0;i<pts.length;i++){
      const [x,y]=pts[i],sz=i>=98?(i===98?14:8):r()**3*4+.85;
      glow(x,y,sz*7,'25,106,255',.92);glow(x,y,sz*2.8,'67,166,255',.96);
      circ(x,y,sz,'#c4f2ff');if(i>=98){circ(x,y,sz*2,null,'#bce5ff9c',1.55);circ(x,y,sz*3,null,'#75c2ff57');circ(x,y,sz*5,null,'#7cafff2e')}
    }
    c.globalCompositeOperation='source-over';
    for(let i=0;i<24;i++)glow(r()*900,r()*446,14+r()*24,'89,161,255',r()*.48);
  }else if(art==='insurance-rag'){
    backdrop(['#dee5ff','#b5c6ff','#a0a5f9']);
    glow(701,54,325,'246,249,255',.82);glow(268,393,320,'110,121,255',.64);
    c.save();c.translate(448,208);c.transform(1,.46,-1,.46,0,0);
    for(let z=-720;z<=720;z+=72){fill(z,-690,1.3,1400,'#fff5');fill(-690,z,1400,1.3,'#fff5')}
    c.restore();
    for(const [x,y] of [[90,229],[758,113],[658,366],[308,108],[197,303],[777,300]]){
      circ(x,y,5,'#fff');circ(x,y,13,null,'#ffffffbb',1.4)
    }
    for(let layer=3;layer>=0;layer--){
      c.save();c.translate(450,135+layer*53);c.transform(1,.46,-1,.46,0,0);
      const card=new Path2D();card.roundRect(-136,-108,272,216,22);
      c.save();c.shadowOffsetY=27;c.shadowBlur=34;c.shadowColor='#3037ae7c';c.fillStyle='#526bf2';c.fill(card);c.restore();
      for(let k=10;k>0;k--){
        c.save();c.translate(k,k);
        c.fillStyle=grad(-140,117,140,-111,'#4d67e2','#a6caff','#6376ff','#c1dcff','#7374e7');c.fill(card);c.restore()
      }
      c.fillStyle=layer===0?grad(-95,130,21,-110,'#afc9ff','#f5faff','#e6efff'):grad(-90,150,20,-98,'#8694ff','#3f68ee','#9ab5ff');c.fill(card);stroke(card,'#ffffffd9',3.7);
      if(layer===0){
        const doc=new Path2D();doc.roundRect(-97,-75,194,150,9);stroke(doc,'#7599ec',2);
        for(let n=0;n<4;n++){const row=new Path2D();row.roundRect(-73,-12+n*20,n===3?92:143,6,3);c.fillStyle='#88a5f2';c.fill(row)}
        fill(-73,-51,62,16,'#3a64e1');fill(-1,-51,20,16,'#7c91ff')
      }
      c.restore()
    }
    for(let x of [209,691,450]){c.setLineDash([5,8]);stroke(path([[x,0],[x,x===450?22:102]]),'#fff9',2);c.setLineDash([])}
  }else if(art==='market-screening'){
    backdrop(['#08162e','#102960','#141846'],'#91b6fc1f');
    glow(658,190,363,'47,74,232',.5);glow(138,381,265,'20,96,221',.65);
    const series=[355,345,301,322,330,292,277,265,233,225,190,208,215,267,255,261,248,220,209,162,177,164,148,163,187,180,164,143,109,106,87,124,127,151,158,133,121,85,70,76,58,49];
    for(let j=0;j<series.length;j++){
      let x=j*22+2,a=series[j],b=series[j+1]||35;
      const color=a>b?'#98dfff':'#897cff';
      fill(x,Math.min(a,b)-r()*30,2,Math.abs(a-b)+48,color);
      fill(x-5.5,Math.min(a,b),13,Math.max(Math.abs(a-b),5),color);
      const v=22+r()*58+(a-b)*.4;
      fill(x-6,446-v,14,v,grad(0,446-v,0,446,'#719fff99','#709fff16'))
    }
    function line(d,ink){
      const p=new Path2D(d);
      c.save();c.shadowBlur=16;c.shadowColor=ink;stroke(p,ink,3.7);c.restore();
    }
    line('M-10 367 C120 325 150 183 243 244 S350 298 428 224 S559 210 623 165 S705 157 772 161 S850 82 935 86','#4aabff');
    line('M-15 396 Q120 275 244 292 T460 248 T654 202 T918 128','#daaeff');
    c.setLineDash([7,7]);stroke(path([[0,108],[900,108]]),'#def1ff77',1.4);stroke(path([[639,0],[639,446]]),'#def1ff77',1.4);c.setLineDash([]);
    glow(639,108,60,'77,174,255');circ(639,108,7,'white');circ(639,108,18,null,'#fff9',2)
  }
}
document.querySelectorAll('[data-art]').forEach(coverArt);
