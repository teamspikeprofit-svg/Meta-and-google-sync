{
 const menu=document.getElementById('menu'),links=document.getElementById('links');
 menu&&menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
 document.querySelectorAll('.ddb').forEach(b=>b.addEventListener('click',e=>{const li=b.parentElement,o=!li.classList.contains('open');document.querySelectorAll('.dd.open').forEach(x=>{x.classList.remove('open');x.querySelector('.ddb').setAttribute('aria-expanded','false')});li.classList.toggle('open',o);b.setAttribute('aria-expanded',o);e.stopPropagation()}));
 document.addEventListener('click',e=>{if(!e.target.closest('.dd'))document.querySelectorAll('.dd.open').forEach(x=>x.classList.remove('open'))});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.dd.open').forEach(x=>x.classList.remove('open'))});

 const clocks=[...document.querySelectorAll('[data-tz]')];
 const tick=()=>clocks.forEach(c=>{try{c.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:c.dataset.tz}).format(new Date())}catch(_){}});
 if(clocks.length){tick();setInterval(tick,30000)}

 const fb=[...document.querySelectorAll('.filters button')],cards=[...document.querySelectorAll('#cases .case')];
 fb.forEach(b=>b.addEventListener('click',()=>{fb.forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;cards.forEach(c=>c.hidden=!(f==='all'||c.dataset.m===f))}));

 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const countUp=el=>{const t=el.textContent,m=t.match(/[\d,]+(\.\d+)?/);if(!m||still)return;const raw=m[0],val=parseFloat(raw.replace(/,/g,'')),dec=(m[1]||'').length?m[1].length-1:0,comma=raw.includes(','),pre=t.slice(0,m.index),suf=t.slice(m.index+raw.length);const fmt=v=>pre+(comma?v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}):v.toFixed(dec))+suf;const t0=performance.now(),d=1300;const step=n=>{const p=Math.min(1,(n-t0)/d),e=1-Math.pow(1-p,3);el.textContent=fmt(val*e);if(p<1)requestAnimationFrame(step);else el.textContent=t};requestAnimationFrame(step)};
 const bars=[...document.querySelectorAll('.barsx i')];
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);if(e.target.matches('[data-count]'))countUp(e.target);else e.target.style.width=e.target.dataset.w+'%'}),{threshold:.4});
  document.querySelectorAll('[data-count]').forEach(el=>io.observe(el));bars.forEach(b=>io.observe(b));
 }else bars.forEach(b=>b.style.width=b.dataset.w+'%');
 if(still)bars.forEach(b=>b.style.width=b.dataset.w+'%');

 const f=document.getElementById('f');
 if(f){
  const bands={us:['Under US$10K','US$10K–50K','US$50K–150K','US$150K+'],uk:['Under £10K','£10K–40K','£40K–120K','£120K+'],ca:['Under CA$10K','CA$10K–50K','CA$50K–150K','CA$150K+'],in:['Under ₹3 lakh','₹3–15 lakh','₹15 lakh–1 Cr','₹1 Cr+']};
  const mk=document.getElementById('mk'),sp=document.getElementById('sp'),done=document.getElementById('done');
  const fill=()=>{const keep=sp.selectedIndex;sp.innerHTML=bands[mk.value].map(t=>'<option>'+t+'</option>').join('');sp.selectedIndex=Math.max(0,keep)};
  fill();mk.addEventListener('change',fill);
  f.addEventListener('submit',e=>{e.preventDefault();const v=id=>document.getElementById(id).value.trim();
   if(!v('nm')||!v('em')){done.style.display='block';done.textContent='Please add your name and work email.';return}
   const needs=[...f.querySelectorAll('.pills input:checked')].map(i=>i.value).join(', ')||'Not sure yet';
   const body=['Name: '+v('nm'),'Email: '+v('em'),'Phone: '+v('ph'),'Brand: '+v('br'),'Website: '+v('ws'),'Market: '+mk.options[mk.selectedIndex].text,'Monthly ad spend: '+sp.value,'Needs: '+needs,'','Notes: '+v('ms')].join('\n');
   done.style.display='block';done.textContent="Your email app should open with the request filled in. If it doesn't, email Akshay@spikeprofit.com or call +91 89707 26056.";
   location.href='mailto:Akshay@spikeprofit.com?subject='+encodeURIComponent('Audit request: '+(v('br')||v('nm')))+'&body='+encodeURIComponent(body)});
 }
}

{
 const tabs=[...document.querySelectorAll('.takes [role=tab]')];
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>{tabs.forEach((x,j)=>{x.setAttribute('aria-selected',j===i);document.getElementById('tp'+j).hidden=j!==i})});
  t.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const n=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[n].focus();tabs[n].click()})});
 const reel=document.getElementById('reel');
 if(reel){const go=d=>{const c=reel.querySelector('.scene-card');const w=c?c.getBoundingClientRect().width+16:300;reel.scrollBy({left:d*w,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
  document.getElementById('rp').addEventListener('click',()=>go(-1));document.getElementById('rn').addEventListener('click',()=>go(1));
  reel.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}})}
}

{
 const cards=[...document.querySelectorAll('.ugc-c')];
 if(cards.length){
  const box=document.createElement('div');box.className='vbox';box.hidden=true;
  box.innerHTML='<div class="vbox-in" role="dialog" aria-modal="true" aria-label="Video player"><button type="button" class="vbox-x" aria-label="Close video">&times;</button><video controls playsinline></video><div class="vbox-fb"><p>This reel can\'t play here.</p><a target="_blank" rel="noopener">Open the video &#8599;</a></div><p class="vbox-cap"></p></div>';
  document.body.appendChild(box);
  const bv=box.querySelector('video'),fb=box.querySelector('.vbox-fb'),fa=fb.querySelector('a'),cap=box.querySelector('.vbox-cap');
  const close=()=>{bv.pause();bv.removeAttribute('src');bv.load();box.hidden=true;document.documentElement.classList.remove('vbox-open')};
  const open=c=>{const v=c.querySelector('video');cards.forEach(x=>{x.querySelector('video').pause();x.classList.remove('on')});
   const src=v.dataset.src;fa.href=src;bv.poster=v.poster;fb.style.backgroundImage='linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.55)),url('+v.poster+')';fb.hidden=true;bv.hidden=false;
   cap.textContent=c.querySelector('figcaption span').textContent;
   box.hidden=false;document.documentElement.classList.add('vbox-open');
   bv.src=src;const p=bv.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name==='NotAllowedError'){bv.muted=true;bv.play().catch(()=>{})}})};
  bv.addEventListener('error',()=>{bv.hidden=true;fb.hidden=false});
  box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.vbox-x'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)close()});
  cards.forEach(c=>{const v=c.querySelector('video');
   c.tabIndex=-1;c.addEventListener('click',e=>{e.preventDefault();open(c)});
   if(matchMedia('(hover:hover)').matches){
    c.addEventListener('mouseenter',()=>{if(!v.src)v.src=v.dataset.src;const p=v.play();c.classList.add('on');if(p&&p.catch)p.catch(()=>c.classList.remove('on'))});
    c.addEventListener('mouseleave',()=>{v.pause();c.classList.remove('on')})}});
 }
}

{
 document.querySelectorAll('.tm-v').forEach(c=>{const v=c.querySelector('video');
  const play=()=>{if(!v.src)v.src=v.dataset.src;const p=v.play();c.classList.add('on');if(p&&p.catch)p.catch(()=>c.classList.remove('on'))};
  const stop=()=>{v.pause();c.classList.remove('on')};
  if(matchMedia('(hover:hover)').matches){c.addEventListener('mouseenter',play);c.addEventListener('mouseleave',stop)}
  else c.addEventListener('click',()=>c.classList.contains('on')?stop():play())});
}

{
 const t=document.getElementById('ticket');
 if(t&&!t.closest('#intro')){const tear=()=>{if(t.classList.contains('torn'))return;t.classList.add('torn');const h=document.getElementById('tkHint');if(h)h.hidden=true;setTimeout(()=>{const d=document.getElementById('tkDone');if(d){d.hidden=false;const a=d.querySelector('a');a&&a.focus({preventScroll:true})}},matchMedia('(prefers-reduced-motion: reduce)').matches?0:650)};
  t.addEventListener('click',tear);t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tear()}})}
}

{
 const tc=document.getElementById('stTc');
 if(tc&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const t0=performance.now();const p=n=>String(n).padStart(2,'0');setInterval(()=>{const s=(performance.now()-t0)/1000;tc.textContent=p(Math.floor(s/3600))+':'+p(Math.floor(s/60)%60)+':'+p(Math.floor(s)%60)+':'+p(Math.floor(s*25)%25)},40)}
 document.querySelectorAll('.st-reel').forEach(sec=>{const tr=sec.querySelector('.st-track');
  const go=d=>{const f=tr.querySelector('.st-frame');tr.scrollBy({left:d*((f?f.getBoundingClientRect().width:260)+14)*2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
  sec.querySelectorAll('.st-nav button').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.dir)));
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}})});
 const vs=[...document.querySelectorAll('.st-v')];
 vs.forEach(c=>c.addEventListener('click',()=>{const v=c.querySelector('video');if(c.classList.contains('on')){v.pause();c.classList.remove('on');return}
  vs.forEach(x=>{if(x!==c){x.querySelector('video').pause();x.classList.remove('on')}});if(!v.src)v.src=v.dataset.src;c.classList.add('on');const p=v.play();if(p&&p.catch)p.catch(()=>c.classList.remove('on'))}));
}

{
 const sw = document.getElementById('theme-sw'), link = document.getElementById('theme-css');
 if (sw && link) {
  const paint = t => sw.querySelectorAll('[data-t]').forEach(s => { const on = s.dataset.t === t; s.outerHTML = on ? `<b data-t="${s.dataset.t}">${s.innerHTML}</b>` : `<span data-t="${s.dataset.t}">${s.innerHTML}</span>`; });
  let cur = document.documentElement.dataset.theme === 'shinobi' ? 'shinobi' : 'pirate';
  paint(cur); sw.setAttribute('aria-pressed', cur === 'shinobi');
  sw.addEventListener('click', () => {
   cur = cur === 'shinobi' ? 'pirate' : 'shinobi';
   link.href = link.dataset[cur]; document.documentElement.dataset.theme = cur;
   try { localStorage.setItem('sp-mode', cur); } catch (e) {}
   paint(cur); sw.setAttribute('aria-pressed', cur === 'shinobi');
  });
 }
}
