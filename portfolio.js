const $ = s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const home=document.body.dataset.page==='home';
const menu=$('.menu'), nav=$('#links'), contact=$('#contact');
function showMenu(show){
  nav.classList.toggle('open',show);
  menu.setAttribute('aria-expanded',String(show));
}
menu.onclick=()=>showMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{
  if(!menu.contains(e.target))showMenu(false)
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){showMenu(false);menu.focus()}
});
const theme=$('.theme');
function themeLabel(){
  document.querySelector('meta[name="theme-color"]').content=document.documentElement.dataset.theme==='dark'?'#101216':'#fafbfe';
  theme.setAttribute('aria-label',document.documentElement.dataset.theme==='dark'?'切换浅色模式':'切换深色模式')
}
themeLabel();
theme.onclick=()=>{
  const value=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=value;
  try{localStorage.setItem('yw-color-mode',value)}catch{}
  themeLabel();document.dispatchEvent(new Event('yw-palette'))
};
function connectDialog(d){
  d.querySelector('.close').onclick=()=>d.close();
  d.addEventListener('click',e=>{
    const rect=d.getBoundingClientRect();
    if(e.target===d&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))d.close()
  });
}
connectDialog(contact);
all('[data-contact]').forEach(a=>a.onclick=e=>{
  e.preventDefault();$('.copy-result').textContent='';contact.showModal()
});
$('.copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('.email a').textContent.trim());$('.copy-result').textContent='邮箱已复制'}
  catch{const range=document.createRange();range.selectNodeContents($('.email a'));const s=getSelection();s.removeAllRanges();s.addRange(range);$('.copy-result').textContent='已选中邮箱，请复制'}
};
function highlight(value){
  for(const a of all('[data-nav]')){
    if(a.dataset.nav===value)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current')
  }
}
if(location.hash==='#contact')contact.showModal();
if(home){
  const works=$('#projects'),career=$('#experience');
  const stories=all('.showcase');
  const viewer=$('#viewer'), zoomButton=viewer.querySelector('.zoom-action'), large=viewer.querySelector('img');
  let selected=0;
  const activeShots=stories.map(()=>0);
  connectDialog(viewer);
  function setZoom(on){
    zoomButton.setAttribute('aria-pressed',String(on));
    zoomButton.setAttribute('aria-label',on?'适应窗口':'查看原始尺寸');
    zoomButton.parentElement.scrollTo(0,0);
  }
  function changeShot(idx,n){
    const story=stories[idx], keys=[...story.querySelectorAll('[data-shot]')];
    n=(n+keys.length)%keys.length;
    activeShots[idx]=n;
    const current=keys[n], image=story.querySelector('.stage img');
    keys.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    image.src=current.querySelector('img').src;
    image.alt=current.dataset.description;
    const action=story.querySelector('.atlas-deep');
    if(action && current.dataset.dest){
      action.href=current.dataset.dest;
      action.textContent=current.dataset.label;
    }
    story.querySelector('.index').textContent='Fig. '+String(n+1).padStart(2,'0');
    story.querySelector('.shot-copy').textContent=current.dataset.caption;
    if(viewer.open){
      setZoom(false);
      large.src=image.src;
      large.alt=image.alt;
      $('#shot-title').textContent=story.querySelector('h3').textContent+' · '+current.textContent.trim();
      $('.zoom-nav span').textContent=(n+1)+' / '+keys.length+'　'+image.alt;
    }
  }
  viewer.querySelector('.previous').onclick=()=>changeShot(selected,activeShots[selected]-1);
  viewer.querySelector('.next').onclick=()=>changeShot(selected,activeShots[selected]+1);
  viewer.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();changeShot(selected,activeShots[selected]+(e.key==='ArrowLeft'?-1:1))
    }
  };
  zoomButton.onclick=()=>setZoom(zoomButton.getAttribute('aria-pressed')!=='true');
  stories.forEach((story,i)=>{
    const modes=story.querySelectorAll('[data-mode]');
    modes.forEach(b=>b.onclick=()=>{
      const screens=b.dataset.mode==='screens';
      modes.forEach(m=>m.setAttribute('aria-pressed',String(m===b)));
      story.querySelector('.gallery').hidden=!screens;
      story.querySelector('.flow-list').hidden=screens;
    });
    story.querySelectorAll('[data-shot]').forEach((b,n)=>b.onclick=()=>changeShot(i,n));
    story.querySelector('.stage').onclick=()=>{
      selected=i;
      viewer.showModal();changeShot(i,activeShots[i]);
    };
  });
  let activeNav='';
  function onScroll(){
    const threshold=$('.site-header').offsetHeight+80;
    const atBottom=window.scrollY+innerHeight>=document.documentElement.scrollHeight-5;
    const next=(career.getBoundingClientRect().top<=threshold||atBottom)?'experience':
      works.getBoundingClientRect().top<=threshold?'projects':'home';
    if(next!==activeNav){activeNav=next;highlight(next)}
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  window.addEventListener('pageshow',onScroll);
  onScroll();
}else{
  highlight('projects');
  const sections=all('.case-main section'), rail=$('.case-tabs'), buttons=[...rail.querySelectorAll('button')];
  function select(n){
    sections.forEach((item,i)=>{
      item.hidden=n!==i;
      buttons[i].setAttribute('aria-selected',String(n===i));
      buttons[i].tabIndex=n===i?0:-1;
    })
  }
  buttons.forEach((b,n)=>{
    b.onclick=()=>select(n);
    b.onkeydown=e=>{
      let idx={ArrowLeft:(n+buttons.length-1)%buttons.length,ArrowRight:(n+1)%buttons.length,Home:0,End:buttons.length-1}[e.key];
      if(idx!==undefined){e.preventDefault();select(idx);buttons[idx].focus()}
    }
  });
  select(0);
  const viewer=$('.lightbox');
  if(viewer){
    connectDialog(viewer);
    for(const trigger of all('.expand'))trigger.onclick=()=>{
      const original=trigger.querySelector('img'),big=viewer.querySelector('img');
      big.src=original.src;big.alt=original.alt;viewer.showModal()
    }
  }
}
