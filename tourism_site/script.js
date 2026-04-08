// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const targetId = a.getAttribute('href');
    if(targetId.length>1){
      e.preventDefault();
      document.querySelector(targetId)?.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Mobile menu toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
burger?.addEventListener('click', ()=> navLinks.classList.toggle('open'));

// Tabs
document.querySelectorAll('[data-tab]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const group = btn.getAttribute('data-group');
    document.querySelectorAll(`.tab-btn[data-group="${group}"]`).forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll(`.tab-panel[data-group="${group}"]`).forEach(p=>p.classList.remove('active'));
    document.getElementById(btn.dataset.tab)?.classList.add('active');
  });
});

// Gallery Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
document.querySelectorAll('.gallery img').forEach(img=>{
  img.addEventListener('click', ()=>{
    lightboxImg.src = img.src;
    lightbox.style.display = 'flex';
  });
});
lightbox?.addEventListener('click', ()=> lightbox.style.display = 'none');

// Trip Plan mock
const planForm = document.getElementById('plan-form');
planForm?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const form = new FormData(planForm);
  const name = form.get('name');
  const days = Number(form.get('days') || 2);
  const season = form.get('season');
  const style = form.get('style');
  const base = [
    {day:1, plan:['Venna Lake boating','Mapro Garden & lunch','Sunset at Kate’s Point']},
    {day:2, plan:['Pratapgad Fort trek','Strawberry picking (seasonal)','Market stroll & corn']},
    {day:3, plan:['Arthur’s Seat view','Elephant’s Head Point','Lingmala Waterfall']},
  ];
  const sliced = base.slice(0, Math.min(days, base.length));
  // Season/style tweaks
  if(season === 'monsoon'){ (sliced[0]?.plan||[]).push('Hot corn & chai'); }
  if(style === 'relaxed'){ sliced.forEach(d=> d.plan = d.plan.slice(0,2)); }

  const out = document.getElementById('plan-output');
  out.innerHTML = `<div class="card" style="padding:16px">
    <h3 style="margin:0 0 10px">Hi ${name || 'traveler'}! Here’s a ${days}-day plan:</h3>
    ${sliced.map(d=> `<div class="item"><strong>Day ${d.day}:</strong> ${d.plan.join(' • ')}</div>`).join('')}
    <div class="small" style="margin-top:8px;color:#94a3b8">This is a quick draft – adjust as you like.</div>
  </div>`;
});