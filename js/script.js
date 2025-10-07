/* script.js - interactivity: slider, modal, form handlers, news ticker, scroll-top */
document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('[id^="year"]').forEach(el=> el.textContent = new Date().getFullYear());
  const slider = document.querySelector('.slider');
  if(slider){
    let idx=0;
    const slides = document.querySelectorAll('.slide');
    function show(i){ slider.style.transform = `translateX(-${i*100}%)`; }
    setInterval(()=>{ idx=(idx+1)%slides.length; show(idx); },5000);
  }
  const modal = document.getElementById('applyModal');
  const serviceField = document.getElementById('serviceField');
  document.querySelectorAll('.apply-btn, #applyNowHero').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const svc = e.currentTarget.dataset.service || 'General';
      if(serviceField) serviceField.value = svc;
      if(modal) modal.setAttribute('aria-hidden','false');
    });
  });
  const modalClose = document.getElementById('modalClose');
  if(modalClose) modalClose.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));
  if(modal) modal.addEventListener('click', (e)=>{ if(e.target===modal) modal.setAttribute('aria-hidden','true'); });
  const applyForm = document.getElementById('applyForm');
  const formMsg = document.getElementById('formMsg');
  if(applyForm){
    applyForm.addEventListener('submit', function(e){
      e.preventDefault();
      const data = new FormData(applyForm);
      fetch(applyForm.action, { method:'POST', body: data })
        .then(res=> {
          formMsg.textContent = 'धन्यवाद! आपकी जानकारी सफलतापूर्वक भेज दी गई है।';
          applyForm.reset();
          setTimeout(()=> modal.setAttribute('aria-hidden','true'),2000);
        }).catch(err=>{
          formMsg.textContent = 'कुछ गड़बड़ हुई — कृपया फिर से प्रयास करें या कॉल करें +91 90152 52003';
        });
    });
  }
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const data = new FormData(contactForm);
      fetch(contactForm.action, { method:'POST', body: data })
        .then(res=>{
          document.getElementById('contactMsg').textContent = 'धन्यवाद! आपकी जानकारी सफलतापूर्वक भेज दी गई है।';
          contactForm.reset();
        }).catch(err=>{
          document.getElementById('contactMsg').textContent = 'Submission failed. Please call +91 90152 52003';
        });
    });
  }
  const posts = [
    {url:'blog-post-1.html', title:'PVC कार्ड बनवाने की प्रक्रिया'},
    {url:'blog-post-2.html', title:'पैन कार्ड कैसे बनवाएँ'},
    {url:'blog-post-3.html', title:'ड्राइविंग लाइसेंस बनवाना और रिन्यूअल'},
    {url:'blog-post-4.html', title:'पासपोर्ट आवेदन गाइड'},
    {url:'blog-post-5.html', title:'निवास प्रमाणपत्र ऑनलाइन'}
  ];
  const ticker = document.getElementById('newsTicker');
  const homeNewsList = document.getElementById('homeNewsList');
  if(ticker){
    posts.forEach(p=>{
      const a = document.createElement('a');
      a.href = p.url; a.textContent = p.title; a.style.marginRight='1rem';
      ticker.appendChild(a);
    });
    let pos = 0;
    function tick(){ pos -= 1; if(Math.abs(pos) > ticker.scrollWidth) pos = ticker.offsetWidth; ticker.style.transform = `translateX(${pos}px)`; requestAnimationFrame(tick); }
    requestAnimationFrame(tick);
  }
  if(homeNewsList){
    posts.slice(0,3).forEach(p=>{
      const li = document.createElement('li');
      const a = document.createElement('a'); a.href=p.url; a.textContent=p.title;
      li.appendChild(a); homeNewsList.appendChild(li);
    });
  }
  const scrollBtn = document.getElementById('scrollTopBtn');
  if(scrollBtn){
    window.addEventListener('scroll', ()=> {
      if(window.scrollY > 300) scrollBtn.style.display = 'block'; else scrollBtn.style.display = 'none';
    });
    scrollBtn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
  }
});
