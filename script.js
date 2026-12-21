const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#ic-${name}"/></svg>`;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const theme = $('#theme');
const root = document.documentElement;
function updateTheme() {
  const light = root.classList.contains('light');
  theme.innerHTML = icon(light ? 'moon':'sun');
  theme.setAttribute('aria-label',light ? 'Use dark theme':'Use light theme');
}
updateTheme();
theme.onclick = () => {
  root.classList.toggle('light');
  updateTheme();
  try { localStorage.setItem('gr-theme',root.classList.contains('light')?'light':'dark') } catch {}
};

const menu = $('#menu');
const navigation = $('nav');
function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.innerHTML = icon(open ? 'x' : 'menu');
}
menu.onclick = () => setMenu(!navigation.classList.contains('open'));
document.addEventListener('click', e => {
  if (navigation.classList.contains('open') && !e.composedPath().includes(menu)) setMenu(false);
});
document.addEventListener('focusin',e => {
  if (!navigation.contains(e.target) && e.target !== menu) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
const links = $$('nav a');
const sections = links.map(a => $(a.hash));
function highlightSection() {
  let index = sections.findLastIndex(s => s.getBoundingClientRect().top <= innerHeight*.3);
  if (innerHeight + scrollY >= root.scrollHeight - 2) index = sections.length - 1;
  links.forEach((link,i) => {
    if(i===index) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll',highlightSection,{passive:true});
addEventListener('resize',highlightSection);
const roles = ['Campaign Developer','HTML5 Banner Developer','Email Developer','Front-End Developer'];
let role = 0, removing = true, timer;
function typeRole() {
  const output = $('#typed');
  const target = roles[role];
  if (removing) {
    output.textContent = output.textContent.slice(0,-1);
    if(!output.textContent) {
      removing = false;
      role = (role+1)%roles.length;
    }
  } else {
    output.textContent = target.slice(0,output.textContent.length+1);
    if(output.textContent===target) removing=true;
  }
  timer = setTimeout(typeRole,output.textContent===target ? 3200 : removing ? 37 : 65);
}
function startTyping() {
  clearTimeout(timer);
  role = 0;
  removing = true;
  $('#typed').textContent = roles[0];
  if (!motion.matches && !document.hidden) timer = setTimeout(typeRole,3600);
}
startTyping();
motion.addEventListener('change',startTyping);
document.addEventListener('visibilitychange',startTyping);

// Cards and full previews share one list, so filtering and navigation stay in sync.
const categories = {
  html:['HTML5 Banners','code-xml','Live preview','HTML5 banner'],
  static:['Static Ads','images','View artwork','Static ad'],
  video:['Videos','film','Play video','Video']
};
function frame(project, still) {
  const file = 'banners/'+project.file+'/preview.html'+(still?'?still='+project.still:'');
  return `<iframe title="${project.brand} banner" sandbox="allow-scripts" tabindex="-1" width="300" height="600" src="${file}" loading="${still?'lazy':'eager'}"></iframe>`;
}
function picture(p) {
  return p.type==='video' ? 'posters/'+p.file+'.jpg' : 'static/'+p.file;
}
function renderCard(project) {
  const {type,brand,title,size,time,color}=project;
  const action = categories[type][2];
  const button = document.createElement('button');
  button.className='project '+type;
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-label',action+' · '+brand+' · '+title);
  const poster = type==='html' ? frame(project,true) :
    `<img loading="lazy" alt="" src="${picture(project)}">`;
  button.innerHTML = `<span class="poster" aria-hidden="true" inert>${poster}
    ${time?'<span class="play">'+icon('play')+'</span>':''}</span>
    <span class="info"><span class="brand">${brand}</span><strong>${title}</strong>
    <span class="details">${size || '300 × 600'} · ${type==='html'?'HTML5 / GSAP':time || project.file.split('.').pop().toUpperCase()}</span>
    <span class="view">${icon(type==='video'?'play':'maximize-2')}${action}</span></span>`;
  if(color) button.style.setProperty('--tone',color);
  else button.style.setProperty('--image','url("'+picture(project)+'")');
  button.onclick = () => openViewer(visibleProjects, project);
  return button;
}
const gallery = $('#gallery');
let visibleProjects = projects;
for (const [type,category] of Object.entries(categories)) {
  const group = document.createElement('div');
  group.className='collection';
  group.dataset.type=type;
  group.innerHTML = `<h3>${icon(category[1])}${category[0]}</h3><div class="cards"></div>`;
  projects.filter(p => p.type===type).forEach(p => group.lastElementChild.append(renderCard(p)));
  gallery.append(group);
}
$$('.filters button').forEach(button => button.onclick = () => {
  const type = button.dataset.filter;
  visibleProjects=projects.filter(p => type==='all'||p.type===type);
  $$('.filters button').forEach(b => b.setAttribute('aria-pressed',String(button===b)));
  $$('.collection').forEach(group => group.hidden=type!=='all' && type!==group.dataset.type);
  highlightSection();
});
for (const brand of [...new Set(projects.map(p=>p.brand))].sort((a,b)=>a.localeCompare(b))) {
  const group=projects.filter(p=>p.brand===brand);
  const button=document.createElement('button');
  button.textContent=brand;
  button.setAttribute('aria-haspopup','dialog');
  button.onclick=()=>openViewer(group,group[0]);
  $('#brand-list').append(button);
}

// A fresh iframe on replay resets the original animation and its timers.
const viewer=$('dialog'), stage=$('#stage');
let selection=[],position=0;
function clearStage() {
  const video=stage.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  stage.replaceChildren();
}
function showPreview() {
  clearStage();
  const p=selection[position];
  $('#format').textContent = categories[p.type][3]+' · '+(p.size||'300 × 600');
  $('#title').textContent = p.brand+' · '+p.title;
  $('#counter').textContent=(position+1)+' / '+selection.length;
  $('#replay').hidden=p.type!=='html';
  $('#prev').hidden=$('#next').hidden=selection.length===1;
  if (p.type==='html') {
    stage.innerHTML = frame(p,false);
  } else if (p.type==='video') {
    const video=document.createElement('video');
    video.controls=true;
    video.playsInline=true;
    video.autoplay=true;
    video.poster=picture(p);
    video.src='videos/'+p.file+'.mp4';
    stage.append(video);
  } else {
    const img=new Image();
    img.src=picture(p);
    img.alt=p.brand+' — '+p.title;
    stage.append(img);
  }
  viewer.scrollTop=0;
}
function openViewer(list,project) {
  selection=list;
  position=selection.indexOf(project);
  viewer.showModal();
  showPreview();
}
function move(step) {
  position=(position+step+selection.length)%selection.length;
  showPreview();
}
$('#next').onclick=()=>move(1);
$('#prev').onclick=()=>move(-1);
$('#replay').onclick=showPreview;
$('#close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{ if(e.target===viewer) viewer.close() });
viewer.addEventListener('close',clearStage);
viewer.addEventListener('keydown',e=>{
  if (e.target.tagName==='VIDEO' || selection.length===1) return;
  if (e.key==='ArrowRight') move(1);
  if (e.key==='ArrowLeft') move(-1);
});
const resizer=new ResizeObserver(entries => {
  for(const {target,contentRect:box} of entries) {
    const scale=Math.min(box.width/300,box.height/600);
    target.style.setProperty('--scale',scale);
  }
});
$$('.html .poster,#stage').forEach(el=>resizer.observe(el));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting) {
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  },{rootMargin:'0px 0px -3% 0px'});
  $$('.heading,article,.collection h3').forEach(el=>observer.observe(el));
}
highlightSection();
