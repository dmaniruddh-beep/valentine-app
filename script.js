(() => {
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  const card = document.getElementById('card');
  const celebration = document.getElementById('celebration');
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext && canvas.getContext('2d');

  // Resize canvas
  function resizeCanvas(){
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    if(ctx) ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Evasive No button
  function moveNoButton() {
    const parent = card.getBoundingClientRect();
    const nb = noBtn.getBoundingClientRect();
    const btnW = nb.width, btnH = nb.height;
    const padding = 12;
    const minX = parent.left + padding;
    const maxX = parent.right - btnW - padding;
    const minY = parent.top + padding + 30; // leave space for header
    const maxY = parent.bottom - btnH - padding;

    // If parent too small, move relative inside viewport
    const targetX = Math.max(minX, Math.min(maxX, minX + Math.random() * (Math.max(1, maxX - minX))));
    const targetY = Math.max(minY, Math.min(maxY, minY + Math.random() * (Math.max(1, maxY - minY))));

    // transform relative to card
    const relX = targetX - parent.left;
    const relY = targetY - parent.top;
    noBtn.style.transform = `translate(${relX}px, ${relY}px)`;
  }

  // On hover or touch, dodge
  noBtn.addEventListener('mouseenter', moveNoButton);
  noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); moveNoButton(); }, {passive:false});

  // Make 'No' inaccessible by keyboard (but keep accessible label)
  noBtn.setAttribute('tabindex', '-1');

  // Confetti
  let confettiParticles = [];
  function spawnConfetti(count) {
    const colors = ['#ff6b91','#ffd166','#ffd6e0','#b28bff','#ff9aa2'];
    for(let i=0;i<count;i++){
      confettiParticles.push({
        x: Math.random()*window.innerWidth,
        y: -10 - Math.random()*200,
        vx: (Math.random()-0.5)*5,
        vy: 2+Math.random()*5,
        size: 6+Math.random()*10,
        color: colors[(Math.random()*colors.length)|0],
        rot: Math.random()*360,
        dr: (Math.random()-0.5)*10
      });
    }
  }

  let confettiRunning = false;
  function updateConfetti(){
    if(!ctx) return;
    ctx.clearRect(0,0,window.innerWidth, window.innerHeight);
    for(let i=confettiParticles.length-1;i>=0;i--){
      const p = confettiParticles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.rot += p.dr;
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.rot * Math.PI/180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
      ctx.restore();
      if(p.y > window.innerHeight + 50) confettiParticles.splice(i,1);
    }
    if(confettiRunning) requestAnimationFrame(updateConfetti);
  }

  function startConfetti(duration=4000){
    if(confettiRunning) return;
    confettiRunning = true;
    const interval = setInterval(()=>spawnConfetti(12), 200);
    setTimeout(()=>{ clearInterval(interval); setTimeout(()=>confettiRunning=false, 3000); }, duration);
    updateConfetti();
  }

  // Heart burst
  function heartBurst(count=18){
    for(let i=0;i<count;i++){
      const el = document.createElement('div');
      el.className = 'heart';
      const s = 0.8 + Math.random()*0.9;
      el.style.left = (50 + (Math.random()-0.5)*40) + '%';
      el.style.top = (50 + (Math.random()-0.5)*20) + '%';
      el.style.transform = `translate(-50%,-50%) scale(${s})`;
      el.style.opacity = 0.95;
      document.body.appendChild(el);
      const dx = (Math.random()-0.5)*200;
      const dy = -100 - Math.random()*300;
      el.animate([
        { transform: el.style.transform, opacity:1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${s*0.8})`, opacity:0 }
      ],{duration:1800+Math.random()*900, easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish = ()=>el.remove();
    }
  }

  // Show celebration
  function showCelebration(){
    card.classList.add('hidden');
    celebration.classList.remove('hidden');
    celebration.setAttribute('aria-hidden','false');
    resizeCanvas();
    startConfetti(5000);
    heartBurst(22);
    // play a small synthesized melody
    playMelody();
    // typed personal message
    const typed = document.getElementById('typedMessage');
    if(typed) typeMessage("I can't wait to celebrate every day with you. Will you be mine, forever? ❤️", typed, 28);
    // reveal personal image if it actually loaded; otherwise keep it hidden
    const personal = document.getElementById('personalImg');
    if(personal){
      if(personal.complete && personal.naturalWidth && personal.naturalWidth > 0){
        personal.classList.remove('hidden');
      } else {
        // if image hasn't loaded yet, wait for load/error
        personal.addEventListener('load', function onload(){
          personal.classList.remove('hidden');
          personal.removeEventListener('load', onload);
        });
        personal.addEventListener('error', function onerr(){
          // try fallback folder name 'asset' (user may have created 'asset/' instead of 'assets/')
          if(!personal.dataset.fallbackTried){
            personal.dataset.fallbackTried = '1';
            personal.src = 'asset/personal.jpg';
            return;
          }
          personal.classList.add('hidden');
          personal.removeEventListener('error', onerr);
        });
      }
    }
  }

  yesBtn.addEventListener('click', showCelebration);

  // Play again handler
  const againBtn = document.getElementById('againBtn');
  if(againBtn){
    againBtn.addEventListener('click', ()=>{
      celebration.classList.add('hidden');
      celebration.setAttribute('aria-hidden','true');
      card.classList.remove('hidden');
      const typed = document.getElementById('typedMessage'); if(typed) typed.textContent = '';
    });
  }

  // Small protective measures
  document.addEventListener('contextmenu', e=>{ if(e.target === noBtn) e.preventDefault(); });

  // Typing animation
  function typeMessage(text, el, speed=40){
    if(!el) return;
    el.textContent = '';
    let i = 0;
    const t = setInterval(()=>{
      el.textContent += text.charAt(i);
      i++;
      if(i >= text.length) clearInterval(t);
    }, speed);
  }

  // Simple WebAudio melody (small celebration chime)
  function playMelody(){
    try{
      const Actx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Actx();
      const now = ctx.currentTime;
      const freqs = [520, 660, 880];
      freqs.forEach((f, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.value = 0.06;
        o.connect(g); g.connect(ctx.destination);
        o.start(now + idx * 0.12);
        o.stop(now + idx * 0.12 + 0.22);
      });
    }catch(e){ /* ignore if not allowed */ }
  }

  // sparkle cursor effect
  let sparkleTimeout;
  document.addEventListener('mousemove', (e)=>{
    const dot = document.createElement('div');
    dot.className = 'sparkle';
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    document.body.appendChild(dot);
    dot.animate([
      { opacity: 1, transform: 'translate(-50%,-50%) scale(1)' },
      { opacity: 0, transform: 'translate(-50%,-50%) scale(0.3)' }
    ], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => dot.remove();
    // throttle to avoid too many elements
    if(sparkleTimeout) return; sparkleTimeout = setTimeout(()=> sparkleTimeout = null, 30);
  });

})();
