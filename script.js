const header=document.querySelector('[data-header]');
const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#primary-nav');
const year=document.querySelector('[data-year]');
if(year) year.textContent=new Date().getFullYear();
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>20),{passive:true});
menuToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');}));
