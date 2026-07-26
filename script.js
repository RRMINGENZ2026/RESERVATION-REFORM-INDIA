document.querySelectorAll('nav a').forEach(a=>a.onclick=e=>{e.preventDefault();document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});});console.log('RRM PRO');
document.querySelectorAll('.card').forEach(c=>{
 c.addEventListener('mouseenter',()=>c.style.boxShadow='0 0 25px rgba(255,153,51,.35)');
 c.addEventListener('mouseleave',()=>c.style.boxShadow='none');
});

window.addEventListener('scroll',()=>{document.querySelectorAll('.card,.stat').forEach(e=>{if(e.getBoundingClientRect().top<window.innerHeight-60)e.style.opacity=1;});});
document.querySelectorAll('.btn').forEach(b=>b.addEventListener('mouseenter',()=>b.style.transform='scale(1.03)'));

console.log('Phase 7 demo loaded');