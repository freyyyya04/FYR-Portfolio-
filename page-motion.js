(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let navigating=false;
 function transition(action){
  if(reduced.matches||!document.startViewTransition||navigating){action();return}
  navigating=true;
  document.documentElement.classList.add('fyr-transition');
  try{
    const t=document.startViewTransition(action);
    t.finished.catch(()=>{}).finally(()=>{navigating=false;document.documentElement.classList.remove('fyr-transition')});
  }catch{navigating=false;document.documentElement.classList.remove('fyr-transition');action()}
 }
 window.fyrTransition=transition;
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.download)return;
   const url=new URL(a.href,location.href);
   if(url.origin!==location.origin||url.pathname!==location.pathname||!url.hash)return;
   const target=document.getElementById(decodeURIComponent(url.hash.slice(1)));if(!target)return;
   e.preventDefault();
   transition(()=>{if(location.hash!==url.hash)history.pushState(null,'',url.hash);target.scrollIntoView({behavior:'instant',block:'start'})});
 });
 let muted=true,ctx;

 const toggle=document.createElement('button');
 toggle.className='sound-switch';toggle.type='button';
 function label(){toggle.textContent=muted?'♪  音效关':'♫  音效开';toggle.setAttribute('aria-pressed',String(!muted))}
 label();document.querySelector('.hero-note,.intro-side')?.append(toggle);
 toggle.onclick=()=>{muted=!muted;label();};
 document.addEventListener('click',()=>{
 if(muted||!window.AudioContext)return;
 try{
 ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain(),f=315+Math.random()*45;
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*2.04,t+.046);o.frequency.exponentialRampToValueAtTime(f*1.67,t+.112);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.072,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+.147);
 o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.155)
 }catch{}
 });
 const hero=document.querySelector('.hero');if(!hero)return;
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d');canvas.id='rice-particles';canvas.setAttribute('aria-hidden','true');
 let grains=[],frame;
 function resize(){const r=Math.min(devicePixelRatio,2);canvas.width=innerWidth*r;canvas.height=innerHeight*r;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';c.setTransform(r,0,0,r,0,0)}
 // Project a rounded, tapered grain. Its face rotates around the surface.
 function draw(now){
 c.clearRect(0,0,innerWidth,innerHeight);
 grains=grains.filter(p=>{
 const t=(now-p.start)/1000;if(t<0)return true;
 const y=p.y-p.v*t+760*t*t;if(y>innerHeight+20||t>1.45)return false;
 const yaw=Math.sin(t*6+p.phase)*1.22, k=Math.cos(yaw);
 c.save();c.translate(p.x+p.dx*t,y);c.rotate(p.spin*t);c.scale(p.size,p.size);
 const shade=c.createRadialGradient(-.24,-.44,.03,.05,-.08,1.12);
 shade.addColorStop(0,'white');shade.addColorStop(.55,'#fffcf4');shade.addColorStop(.86,'#e7d9c3');shade.addColorStop(1,'#b59c81');
 c.beginPath();c.moveTo(0,-1);c.bezierCurveTo(.49,-1,.65,-.21,.61,.38);c.bezierCurveTo(.57,1.24,-.6,1.16,-.62,.39);c.bezierCurveTo(-.66,-.25,-.43,-1,0,-1);
 c.shadowColor='#60280766';c.shadowBlur=2;c.shadowOffsetY=1.5;c.fillStyle=shade;c.fill();c.shadowColor='transparent';c.clip();
 c.translate(.52*Math.sin(yaw),-.02);c.scale(k,1);c.fillStyle=c.strokeStyle='#241910';
 for(const x of [-.25,.25]){c.beginPath();c.arc(x,0,.081,0,7);c.fill()}
 c.lineCap='round';c.lineWidth=.077;c.beginPath();c.moveTo(-.09,.075);c.lineTo(0,.016);c.lineTo(.09,.075);c.stroke();c.restore();return true
 });
 if(grains.length)frame=requestAnimationFrame(draw);else{frame=0;canvas.remove()}
 }
 hero.addEventListener('click',e=>{
 if(reduced.matches||!e.detail||e.target.closest('.sound-switch,#music,#film-screen,[data-reel]'))return;
 if(!frame){resize();document.body.append(canvas);frame=requestAnimationFrame(draw)}
 grains=grains.slice(-14);
 for(let i=0;i<4;i++)grains.push({x:e.clientX,y:e.clientY,start:performance.now()+i*61,size:7+Math.random()*2.5,dx:(i-1.5)*74+Math.random()*42-21,v:295+Math.random()*140,spin:(Math.random()-.5)*12,phase:Math.random()-.5})
 });
})();
