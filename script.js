const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduced) {
  const targets = [...document.querySelectorAll('.reveal, .cert, #globe, #skill-list')];
  targets.forEach((el,i) => { el.classList.add('reveal'); el.style.setProperty('--reveal-delay', `${(i%3)*65}ms`); });
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
    else if (e.boundingClientRect.bottom < 0 || e.boundingClientRect.top > innerHeight) {
      e.target.classList.remove('visible');
      e.target.classList.toggle('from-top', e.boundingClientRect.bottom < 0);
    }
  }), {threshold:0});
  targets.forEach(el => observer.observe(el));
}
const progress = document.createElement('div');
progress.className='scroll-progress'; progress.setAttribute('aria-hidden','true'); document.body.append(progress);
function updateScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;
 const sections=[...document.querySelectorAll('section[id]')];
 const headerBottom=document.querySelector('header').getBoundingClientRect().bottom;
 const current=(max>0 && scrollY>=max-2) ? sections.at(-1) : (sections.filter(s=>s.getBoundingClientRect().top<=Math.max(headerBottom+24,innerHeight*.25)).pop() || sections[0]);
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',!!current&&a.hash==='#'+current.id));
}
window.addEventListener('scroll',updateScroll,{passive:true}); window.addEventListener('resize',updateScroll); updateScroll();
const skills=[['Python','Py','Data preparation and statistical analysis'],['SQL','SQL','Querying and working with structured data'],['Tableau','▦','Interactive data visualisation'],['Microsoft Power BI','▥','Business intelligence and reporting'],['QGIS','Q','Geospatial mapping'],['Alteryx','Ay','Data preparation workflows'],['Microsoft Excel','X','Spreadsheet analysis and reporting'],['Power Query','PQ','Repeatable data transformation'],['SharePoint','SP','Consolidating shared files'],['SAP','SAP','Procurement data and reporting'],['HTML','<>','Web page structure'],['CSS','#','Web styling'],['JavaScript','JS','Interactive web experiences'],['GitHub','Git','Project hosting and version control'],['MySQL','My','Relational databases and SQL queries'],['Amazon Web Services (AWS)','AWS','Cloud computing services'],['PowerShell','PS','Command-line scripting and automation'],['Amazon Redshift','RS','Cloud data warehousing'],['Jupyter Notebook','Jn','Interactive Python programming and data analysis'],['Microsoft Azure','Az','Cloud computing and data services'],['Axure','Ax','Interactive interface prototyping'],['KNIME','Kn','Visual data mining and analytics workflows']];
const globe=document.querySelector('#globe'), info=document.querySelector('#skill-info'), list=document.querySelector('#skill-list');let angle=0,tilt=.12,drag=false,lastX=0,lastY=0,hover=false;
const nodes=skills.map(([name,mark,desc],i)=>{const b=document.createElement('button');b.className='orb';b.innerHTML='<b></b><span></span>';b.firstChild.textContent=mark;b.lastChild.textContent=name;b.title=name+' — '+desc;const show=()=>info.textContent=name+' — '+desc;b.addEventListener('mouseenter',show);b.addEventListener('focus',show);b.addEventListener('click',show);globe.append(b);const chip=document.createElement('button');chip.textContent=name;chip.onclick=show;list.append(chip);return b});
function draw(){const r=Math.min(globe.clientWidth*.34,(globe.clientHeight-88)/2,205);nodes.forEach((b,i)=>{const y=1-2*(i+.5)/nodes.length,rad=Math.sqrt(1-y*y),a=i*2.399963+angle,x=Math.cos(a)*rad,z=Math.sin(a)*rad,yy=y*Math.cos(tilt)-z*Math.sin(tilt),zz=y*Math.sin(tilt)+z*Math.cos(tilt),scale=.72+.30*(zz+1)/2;b.style.transform=`translate(-50%,-50%) translate(${x*r}px,${yy*r}px) scale(${scale})`;b.style.zIndex=Math.round((zz+1)*100);b.style.opacity=.35+.65*(zz+1)/2});}
globe.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;lastY=e.clientY});window.addEventListener('pointerup',()=>drag=false);window.addEventListener('pointercancel',()=>drag=false);globe.addEventListener('pointermove',e=>{if(drag){angle+=(e.clientX-lastX)*.012;tilt=Math.max(-1,Math.min(1,tilt+(e.clientY-lastY)*.008));lastX=e.clientX;lastY=e.clientY;draw()}});globe.addEventListener('mouseenter',()=>hover=true);globe.addEventListener('mouseleave',()=>hover=false);globe.addEventListener('focusin',()=>hover=true);globe.addEventListener('focusout',()=>hover=false);function tick(){if(!reduced&&!drag&&!hover){angle+=.004;draw()}requestAnimationFrame(tick)}draw();window.addEventListener('resize',draw);if(!reduced)requestAnimationFrame(tick);
const viewer=document.querySelector('#viewer');document.querySelectorAll('.cert').forEach(b=>b.onclick=()=>{viewer.querySelector('img').src=b.dataset.image;viewer.querySelector('img').alt=b.querySelector('strong').textContent;viewer.showModal()});document.querySelector('#close-viewer').onclick=()=>viewer.close();viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});


 document.querySelectorAll('.project-gallery').forEach(g=>{const slides=[...g.querySelectorAll('.gallery-slide')],p=g.querySelector('.gallery-prev'),n=g.querySelector('.gallery-next'),c=g.querySelector('.gallery-count');if(!p)return;let i=0,x=0;function show(j){i=(j+slides.length)%slides.length;slides.forEach((s,k)=>s.hidden=k!==i);c.textContent=slides[i].querySelector('.slide-title')?`${i+1} / ${slides.length}`:`${i+1} / ${slides.length} · ${slides[i].querySelector('img').alt}`;}p.onclick=()=>show(i-1);n.onclick=()=>show(i+1);g.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(i+(e.key==='ArrowRight'?1:-1));}});g.addEventListener('touchstart',e=>x=e.changedTouches[0].clientX,{passive:true});g.addEventListener('touchend',e=>{let d=e.changedTouches[0].clientX-x;if(Math.abs(d)>45)show(i+(d<0?1:-1));},{passive:true});show(0);});

const certToggle = document.querySelector('#toggle-certificates');
if (certToggle) {
 const extraCerts = [...document.querySelectorAll('[data-extra-cert]')];
 certToggle.addEventListener('click', () => {
  const expanded = certToggle.getAttribute('aria-expanded') === 'true';
  extraCerts.forEach(c => { c.hidden = expanded; });
  certToggle.setAttribute('aria-expanded', String(!expanded));
  certToggle.textContent = expanded ? 'View More Certificates (10)' : 'Show Less';
  if (expanded) certToggle.scrollIntoView({block:'nearest'});
 });
}
