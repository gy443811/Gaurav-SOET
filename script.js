const intro=document.getElementById('intro');
const introVideo=document.getElementById('introVideo');
const enterBtn=document.getElementById('enterBtn');
const skipIntro=document.getElementById('skipIntro');
function enterSite(){intro.classList.add('hide');document.body.classList.remove('intro-open');setTimeout(()=>{intro.style.display='none'},850)}
enterBtn.addEventListener('click',enterSite);
skipIntro.addEventListener('click',enterSite);
introVideo.addEventListener('ended',enterSite);
introVideo.addEventListener('error',()=>{ /* keep the intro text and Enter button available */ });
// Autoplay is muted for browser compatibility. The visitor can always use Enter Website.
introVideo.play().catch(()=>{});
document.body.classList.add('intro-open');

const facultyGrid=document.getElementById('facultyGrid');
for(let i=1;i<=13;i++){
  const n=String(i).padStart(2,'0');
  const card=document.createElement('article');
  card.className='faculty-card';
  card.innerHTML=`<div class="faculty-avatar">F${n}</div><h3>Faculty Member ${n}</h3><p>Designation &amp; Specialisation to be updated</p>`;
  facultyGrid.appendChild(card);
}
document.getElementById('year').textContent=new Date().getFullYear();
const menuToggle=document.getElementById('menuToggle');
const navLinks=document.getElementById('navLinks');
menuToggle.addEventListener('click',()=>navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));
const backTop=document.getElementById('backTop');
window.addEventListener('scroll',()=>backTop.classList.toggle('show',window.scrollY>500));
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const sections=[...document.querySelectorAll('main section[id]')];
const navItems=[...navLinks.querySelectorAll('a')];
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navItems.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));
    }
  });
},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>observer.observe(section));

// Gentle reveal animation as sections enter the viewport.
const revealTargets=document.querySelectorAll('.section-heading,.about-layout,.info-card,.program-card,.resource,.faculty-card,.news-card,.committee-grid article,.achievement-grid article');
revealTargets.forEach(el=>el.classList.add('reveal-ready'));
const revealObserver=new IntersectionObserver(items=>{
  items.forEach(item=>{
    if(item.isIntersecting){item.target.classList.add('revealed');revealObserver.unobserve(item.target);}
  });
},{threshold:.12});
revealTargets.forEach(el=>revealObserver.observe(el));
