const starLayer = document.getElementById('stars');
    for(let i=0;i<65;i++){
      const s=document.createElement('span');s.className='star';s.textContent='✦';
      s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';
      s.style.fontSize=(7+Math.random()*11)+'px';s.style.animationDelay=(Math.random()*4)+'s';
      starLayer.appendChild(s);
    }
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});
    },{threshold:.12});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

    const overlay=document.getElementById('surpriseOverlay');
    document.getElementById('openSurprise').addEventListener('click',()=>overlay.classList.add('open'));
    document.getElementById('closeSurprise').addEventListener('click',()=>overlay.classList.remove('open'));
    overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.classList.remove('open');});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')overlay.classList.remove('open');});

    function sprinkle(){
      const symbols=['✦','💙','✨','♡','🎉'];
      for(let i=0;i<75;i++){
        const bit=document.createElement('span');bit.className='confetti';
        bit.textContent=symbols[Math.floor(Math.random()*symbols.length)];
        bit.style.left=Math.random()*100+'vw';bit.style.fontSize=(12+Math.random()*18)+'px';
        bit.style.color=['#a9d8ff','#ffffff','#d5e6f7','#e7d5a6'][Math.floor(Math.random()*4)];
        bit.style.animationDelay=(Math.random()*.8)+'s';document.body.appendChild(bit);
        setTimeout(()=>bit.remove(),4500);
      }
    }
    document.getElementById('celebrate').addEventListener('click',sprinkle);
