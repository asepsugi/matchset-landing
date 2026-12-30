// dibangun oleh design/hifi-v3/src/build_site.py; ubah di sana, bukan di sini
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,OUT='cubic-bezier(.23,1,.32,1)',IO='cubic-bezier(.77,0,.175,1)';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// jalankan sekali saat elemen pertama kali terlihat; ulang() menambah: main lagi tiap kursor masuk ke kotaknya
const once=(el,f,t=.45)=>{if(!el||calm)return;const o=new IntersectionObserver(x=>{if(x[0].isIntersecting){o.disconnect();f(el)}},{threshold:t});o.observe(el)};
const ulang=(el,f,t)=>{if(!el||calm)return;once(el,f,t);el.closest('.cd').addEventListener('pointerenter',()=>f(el))};

// ---- demo di HP tengah: isi skor sampai round baru
const demo=$('#demo'),F=$$('.ph',demo),ring=$('.tap',demo),btn=$('#jeda');let at=0,run=!calm,seen=false;
// layar lama tetap di bawah sampai yang baru selesai masuk, supaya HP tidak pernah kosong
const swap=(L,o,n,k,ms=260,x=32)=>{const T=`scale(${getComputedStyle(n.parentElement).getPropertyValue('--k').trim()})`;
  L.forEach(f=>{f.style.visibility=f===n||(k&&f===o)?'visible':'hidden';f.style.zIndex=f===n?2:1});if(!k||o===n)return;
  const end=()=>{if(n.style.zIndex==='2'&&n!==o)o.style.visibility='hidden'};n.animate([{opacity:0,transform:`translateX(${k*x}px) ${T}`},{opacity:1,transform:T}],{duration:ms,easing:OUT}).onfinish=end};
const show=(i,k)=>{swap(F,F[at],F[i],k);at=i};
const tap=async sel=>{const t=$(sel,F[at]);if(!t)return;const a=t.getBoundingClientRect(),b=demo.getBoundingClientRect();ring.style.left=a.left-b.left+a.width/2+'px';ring.style.top=a.top-b.top+a.height/2+'px';
  await ring.animate([{opacity:0,transform:'scale(1.5)'},{opacity:1,transform:'scale(1)',offset:.55},{opacity:1,transform:'scale(.72)',offset:.8},{opacity:0,transform:'scale(1.05)'}],{duration:620,easing:'ease-out'}).finished};
const pop=()=>$('.half.on .dg2',F[at])?.animate([{transform:'scale(1.12)'},{transform:'none'}],{duration:160,easing:OUT});
// [frame, arah masuk, lama tampil, yang diketuk]
const SEQ=[[0,0,1700,'[data-live] .fill'],[1,1,700,'[data-k="1"]'],[2,0,260,'[data-k="2"]'],[3,0,1300,'[data-save]'],[4,-1,1300,'.dk .bn'],[5,0,2400,'']];
const idle=async()=>{while(!run||!seen||document.hidden)await wait(200)};
const loop=async()=>{for(;;)for(const[i,k,ms,sel]of SEQ){await idle();show(i,k);if(i===2||i===3)pop();
  if(i===5)$$('.mt',F[5]).forEach((r,n)=>r.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:280,delay:60*n,easing:OUT,fill:'backwards'}));
  await wait(ms);await idle();if(sel)await tap(sel)}};
show(0);
if(!calm){new IntersectionObserver(x=>seen=x[0].isIntersecting,{threshold:.3}).observe(demo);wait(1400).then(loop);
  btn.onclick=()=>{run=!run;btn.textContent=run?'Jeda demo':'Putar demo'}}

// ---- lima langkah: HP di kanan ikut langkah yang sedang dibaca
const st=$$('.step'),pf=$$('.stick .ph'),ball=$('.rail i');let cur=0;
const step=i=>{if(i===cur)return;const d=i>cur?1:-1,o=pf[cur];cur=i;st.forEach((s,j)=>s.classList.toggle('on',j===i));ball.style.transform=`translateY(${st[i].offsetTop+8}px)`;swap(pf,o,pf[i],calm?0:d,300,40)};
st[0].classList.add('on');ball.style.transform='translateY(8px)';pf.forEach((p,i)=>p.style.visibility=i?'hidden':'visible');
const mark=()=>{const m=innerHeight*.42;let i=0;st.forEach((s,j)=>{if(s.getBoundingClientRect().top<m)i=j});step(i)};let tick=0;
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;mark()})},{passive:true});

// ---- ilustrasi mode: main sekali, ulang saat disentuh kursor
const MV={fixed:[[0,-5],[0,-5]],mixed:[[28,0],[-28,0]],mexicano:[[25,-10],[-25,10]]};
const mode=el=>{const m=$$('.mn',el),k=el.dataset.mode;if(m[0].getAnimations().length||calm)return;m.forEach((g,i)=>{const[x,y]=MV[k][i],up=k==='fixed'?0:i?5:-9,mid=`translate(${x/2}px,${y/2+up}px)`,end=`translate(${x}px,${y}px)`;
  g.animate(k==='fixed'?[{transform:'none'},{transform:end},{transform:'none'},{transform:end},{transform:'none'}]:[{transform:'none'},{transform:mid,offset:.16},{transform:end,offset:.32},{transform:end,offset:.68},{transform:mid,offset:.84},{transform:'none'}],{duration:k==='fixed'?900:2200,easing:'ease-in-out'})})};
$$('[data-mode]').forEach((el,i)=>{once(el,()=>setTimeout(()=>mode(el),i*350),.6);el.addEventListener('pointerenter',()=>mode(el))});

// ---- skor contoh berhitung naik
$$('.fmts .n').forEach(n=>{const[a,b]=n.textContent.split('–').map(Number);once(n,()=>{const t0=performance.now(),d=700;(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/d));n.textContent=Math.round(a*p)+'–'+Math.round(b*p);if(p<1)requestAnimationFrame(f)})(t0)},.9)});

// ---- klasemen: baris bergeser saat metode diganti
const K=["<div class=\"tr th\"><span>#</span><span>Pemain</span><span>W\u2013L\u2013D</span><span>+/\u2212</span><span>Poin</span></div><div class=\"tr\" data-n=\"Andi P\"><span class=\"rk\"><svg class=\"md\" width=\"28\" height=\"35\" viewBox=\"0 0 28 35\" role=\"img\" aria-label=\"Peringkat 1\"><path d=\"M23.500 0H16.500L10 15H17Z\" fill=\"#4d86c4\"/><path d=\"M4.500 0H11.500L18 15H11Z\" fill=\"#164e8c\"/><circle cx=\"14\" cy=\"23\" r=\"12\" fill=\"#f2c13d\"/><circle cx=\"14\" cy=\"23\" r=\"9.300\" fill=\"none\" stroke=\"#a87408\" stroke-width=\"1.300\" opacity=\".7\"/><text x=\"14\" y=\"28\" text-anchor=\"middle\" font-family=\"Anybody\" font-weight=\"800\" font-size=\"14\" fill=\"#3b2900\">1</text></svg></span><span class=\"el\">Andi P</span><span class=\"q\">3\u20130\u20130</span><span class=\"q\">+15</span><span class=\"val\">39</span></div><div class=\"tr\" data-n=\"Dewant R\"><span class=\"rk\"><svg class=\"md\" width=\"28\" height=\"35\" viewBox=\"0 0 28 35\" role=\"img\" aria-label=\"Peringkat 2\"><path d=\"M23.500 0H16.500L10 15H17Z\" fill=\"#4d86c4\"/><path d=\"M4.500 0H11.500L18 15H11Z\" fill=\"#164e8c\"/><circle cx=\"14\" cy=\"23\" r=\"12\" fill=\"#d0d8dc\"/><circle cx=\"14\" cy=\"23\" r=\"9.300\" fill=\"none\" stroke=\"#7d8a92\" stroke-width=\"1.300\" opacity=\".7\"/><text x=\"14\" y=\"28\" text-anchor=\"middle\" font-family=\"Anybody\" font-weight=\"800\" font-size=\"14\" fill=\"#26313a\">2</text></svg></span><span class=\"el\">Dewant R</span><span class=\"q\">2\u20131\u20130</span><span class=\"q\">+9</span><span class=\"val\">36</span></div><div class=\"tr\" data-n=\"Citra L\"><span class=\"rk\"><svg class=\"md\" width=\"28\" height=\"35\" viewBox=\"0 0 28 35\" role=\"img\" aria-label=\"Peringkat 3\"><path d=\"M23.500 0H16.500L10 15H17Z\" fill=\"#4d86c4\"/><path d=\"M4.500 0H11.500L18 15H11Z\" fill=\"#164e8c\"/><circle cx=\"14\" cy=\"23\" r=\"12\" fill=\"#dd9a63\"/><circle cx=\"14\" cy=\"23\" r=\"9.300\" fill=\"none\" stroke=\"#96562a\" stroke-width=\"1.300\" opacity=\".7\"/><text x=\"14\" y=\"28\" text-anchor=\"middle\" font-family=\"Anybody\" font-weight=\"800\" font-size=\"14\" fill=\"#3d1d06\">3</text></svg></span><span class=\"el\">Citra L</span><span class=\"q\">1\u20132\u20130</span><span class=\"q\">\u22127</span><span class=\"val\">28</span></div><div class=\"tr\" data-n=\"Hana T\"><span class=\"rk\">4</span><span class=\"el\">Hana T</span><span class=\"q\">2\u20130\u20130</span><span class=\"q\">+12</span><span class=\"val\">27</span></div><div class=\"tr\" data-n=\"Budi S\"><span class=\"rk\">5</span><span class=\"el\">Budi S</span><span class=\"q\">0\u20133\u20130</span><span class=\"q\">\u221215</span><span class=\"val\">24</span></div><div class=\"tr\" data-n=\"Indra W\"><span class=\"rk\">6</span><span class=\"el\">Indra W</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">0</span><span class=\"val\">21</span></div><div class=\"tr\" data-n=\"Joko S\"><span class=\"rk\">6</span><span class=\"el\">Joko S</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">0</span><span class=\"val\">21</span></div><div class=\"tr\" data-n=\"Eko M\"><span class=\"rk\">7</span><span class=\"el\">Eko M</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">\u22124</span><span class=\"val\">19</span></div><div class=\"tr\" data-n=\"Gina R\"><span class=\"rk\">7</span><span class=\"el\">Gina R</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">\u22124</span><span class=\"val\">19</span></div><div class=\"tr\" data-n=\"Fajar K\"><span class=\"rk\">8</span><span class=\"el\">Fajar K</span><span class=\"q\">0\u20132\u20130</span><span class=\"q\">\u22126</span><span class=\"val\">18</span></div>", "<div class=\"tr th\"><span>#</span><span>Pemain</span><span>W\u2013L\u2013D</span><span>+/\u2212</span><span>Point %</span></div><div class=\"tr\" data-n=\"Hana T\"><span class=\"rk\"><svg class=\"md\" width=\"28\" height=\"35\" viewBox=\"0 0 28 35\" role=\"img\" aria-label=\"Peringkat 1\"><path d=\"M23.500 0H16.500L10 15H17Z\" fill=\"#4d86c4\"/><path d=\"M4.500 0H11.500L18 15H11Z\" fill=\"#164e8c\"/><circle cx=\"14\" cy=\"23\" r=\"12\" fill=\"#f2c13d\"/><circle cx=\"14\" cy=\"23\" r=\"9.300\" fill=\"none\" stroke=\"#a87408\" stroke-width=\"1.300\" opacity=\".7\"/><text x=\"14\" y=\"28\" text-anchor=\"middle\" font-family=\"Anybody\" font-weight=\"800\" font-size=\"14\" fill=\"#3b2900\">1</text></svg></span><span class=\"el\">Hana T</span><span class=\"q\">2\u20130\u20130</span><span class=\"q\">+12</span><span class=\"val\">64</span></div><div class=\"tr\" data-n=\"Andi P\"><span class=\"rk\"><svg class=\"md\" width=\"28\" height=\"35\" viewBox=\"0 0 28 35\" role=\"img\" aria-label=\"Peringkat 2\"><path d=\"M23.500 0H16.500L10 15H17Z\" fill=\"#4d86c4\"/><path d=\"M4.500 0H11.500L18 15H11Z\" fill=\"#164e8c\"/><circle cx=\"14\" cy=\"23\" r=\"12\" fill=\"#d0d8dc\"/><circle cx=\"14\" cy=\"23\" r=\"9.300\" fill=\"none\" stroke=\"#7d8a92\" stroke-width=\"1.300\" opacity=\".7\"/><text x=\"14\" y=\"28\" text-anchor=\"middle\" font-family=\"Anybody\" font-weight=\"800\" font-size=\"14\" fill=\"#26313a\">2</text></svg></span><span class=\"el\">Andi P</span><span class=\"q\">3\u20130\u20130</span><span class=\"q\">+15</span><span class=\"val\">62</span></div><div class=\"tr\" data-n=\"Dewant R\"><span class=\"rk\"><svg class=\"md\" width=\"28\" height=\"35\" viewBox=\"0 0 28 35\" role=\"img\" aria-label=\"Peringkat 3\"><path d=\"M23.500 0H16.500L10 15H17Z\" fill=\"#4d86c4\"/><path d=\"M4.500 0H11.500L18 15H11Z\" fill=\"#164e8c\"/><circle cx=\"14\" cy=\"23\" r=\"12\" fill=\"#dd9a63\"/><circle cx=\"14\" cy=\"23\" r=\"9.300\" fill=\"none\" stroke=\"#96562a\" stroke-width=\"1.300\" opacity=\".7\"/><text x=\"14\" y=\"28\" text-anchor=\"middle\" font-family=\"Anybody\" font-weight=\"800\" font-size=\"14\" fill=\"#3d1d06\">3</text></svg></span><span class=\"el\">Dewant R</span><span class=\"q\">2\u20131\u20130</span><span class=\"q\">+9</span><span class=\"val\">57</span></div><div class=\"tr\" data-n=\"Indra W\"><span class=\"rk\">4</span><span class=\"el\">Indra W</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">0</span><span class=\"val\">50</span></div><div class=\"tr\" data-n=\"Joko S\"><span class=\"rk\">4</span><span class=\"el\">Joko S</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">0</span><span class=\"val\">50</span></div><div class=\"tr\" data-n=\"Eko M\"><span class=\"rk\">5</span><span class=\"el\">Eko M</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">\u22124</span><span class=\"val\">45</span></div><div class=\"tr\" data-n=\"Gina R\"><span class=\"rk\">5</span><span class=\"el\">Gina R</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">\u22124</span><span class=\"val\">45</span></div><div class=\"tr\" data-n=\"Citra L\"><span class=\"rk\">6</span><span class=\"el\">Citra L</span><span class=\"q\">1\u20132\u20130</span><span class=\"q\">\u22127</span><span class=\"val\">44</span></div><div class=\"tr\" data-n=\"Fajar K\"><span class=\"rk\">7</span><span class=\"el\">Fajar K</span><span class=\"q\">0\u20132\u20130</span><span class=\"q\">\u22126</span><span class=\"val\">43</span></div><div class=\"tr\" data-n=\"Budi S\"><span class=\"rk\">8</span><span class=\"el\">Budi S</span><span class=\"q\">0\u20133\u20130</span><span class=\"q\">\u221215</span><span class=\"val\">38</span></div>", "<div class=\"tr th\"><span>#</span><span>Pemain</span><span>W\u2013L\u2013D</span><span>+/\u2212</span><span>Win %</span></div><div class=\"tr\" data-n=\"Andi P\"><span class=\"rk\"><svg class=\"md\" width=\"28\" height=\"35\" viewBox=\"0 0 28 35\" role=\"img\" aria-label=\"Peringkat 1\"><path d=\"M23.500 0H16.500L10 15H17Z\" fill=\"#4d86c4\"/><path d=\"M4.500 0H11.500L18 15H11Z\" fill=\"#164e8c\"/><circle cx=\"14\" cy=\"23\" r=\"12\" fill=\"#f2c13d\"/><circle cx=\"14\" cy=\"23\" r=\"9.300\" fill=\"none\" stroke=\"#a87408\" stroke-width=\"1.300\" opacity=\".7\"/><text x=\"14\" y=\"28\" text-anchor=\"middle\" font-family=\"Anybody\" font-weight=\"800\" font-size=\"14\" fill=\"#3b2900\">1</text></svg></span><span class=\"el\">Andi P</span><span class=\"q\">3\u20130\u20130</span><span class=\"q\">+15</span><span class=\"val\">100</span></div><div class=\"tr\" data-n=\"Hana T\"><span class=\"rk\"><svg class=\"md\" width=\"28\" height=\"35\" viewBox=\"0 0 28 35\" role=\"img\" aria-label=\"Peringkat 2\"><path d=\"M23.500 0H16.500L10 15H17Z\" fill=\"#4d86c4\"/><path d=\"M4.500 0H11.500L18 15H11Z\" fill=\"#164e8c\"/><circle cx=\"14\" cy=\"23\" r=\"12\" fill=\"#d0d8dc\"/><circle cx=\"14\" cy=\"23\" r=\"9.300\" fill=\"none\" stroke=\"#7d8a92\" stroke-width=\"1.300\" opacity=\".7\"/><text x=\"14\" y=\"28\" text-anchor=\"middle\" font-family=\"Anybody\" font-weight=\"800\" font-size=\"14\" fill=\"#26313a\">2</text></svg></span><span class=\"el\">Hana T</span><span class=\"q\">2\u20130\u20130</span><span class=\"q\">+12</span><span class=\"val\">100</span></div><div class=\"tr\" data-n=\"Dewant R\"><span class=\"rk\"><svg class=\"md\" width=\"28\" height=\"35\" viewBox=\"0 0 28 35\" role=\"img\" aria-label=\"Peringkat 3\"><path d=\"M23.500 0H16.500L10 15H17Z\" fill=\"#4d86c4\"/><path d=\"M4.500 0H11.500L18 15H11Z\" fill=\"#164e8c\"/><circle cx=\"14\" cy=\"23\" r=\"12\" fill=\"#dd9a63\"/><circle cx=\"14\" cy=\"23\" r=\"9.300\" fill=\"none\" stroke=\"#96562a\" stroke-width=\"1.300\" opacity=\".7\"/><text x=\"14\" y=\"28\" text-anchor=\"middle\" font-family=\"Anybody\" font-weight=\"800\" font-size=\"14\" fill=\"#3d1d06\">3</text></svg></span><span class=\"el\">Dewant R</span><span class=\"q\">2\u20131\u20130</span><span class=\"q\">+9</span><span class=\"val\">67</span></div><div class=\"tr\" data-n=\"Indra W\"><span class=\"rk\">4</span><span class=\"el\">Indra W</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">0</span><span class=\"val\">50</span></div><div class=\"tr\" data-n=\"Joko S\"><span class=\"rk\">4</span><span class=\"el\">Joko S</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">0</span><span class=\"val\">50</span></div><div class=\"tr\" data-n=\"Eko M\"><span class=\"rk\">5</span><span class=\"el\">Eko M</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">\u22124</span><span class=\"val\">50</span></div><div class=\"tr\" data-n=\"Gina R\"><span class=\"rk\">5</span><span class=\"el\">Gina R</span><span class=\"q\">1\u20131\u20130</span><span class=\"q\">\u22124</span><span class=\"val\">50</span></div><div class=\"tr\" data-n=\"Citra L\"><span class=\"rk\">6</span><span class=\"el\">Citra L</span><span class=\"q\">1\u20132\u20130</span><span class=\"q\">\u22127</span><span class=\"val\">33</span></div><div class=\"tr\" data-n=\"Fajar K\"><span class=\"rk\">7</span><span class=\"el\">Fajar K</span><span class=\"q\">0\u20132\u20130</span><span class=\"q\">\u22126</span><span class=\"val\">0</span></div><div class=\"tr\" data-n=\"Budi S\"><span class=\"rk\">8</span><span class=\"el\">Budi S</span><span class=\"q\">0\u20133\u20130</span><span class=\"q\">\u221215</span><span class=\"val\">0</span></div>"],box=$('#kl'),segs=$$('.sg button',box);
const rank=i=>{const old=new Map($$('.tr[data-n]',box).map(r=>[r.dataset.n,r.getBoundingClientRect().top])),tb=$('.rowsx',box);segs.forEach((s,j)=>{s.classList.toggle('on',j===i);s.setAttribute('aria-pressed',j===i)});tb.innerHTML=K[i];
  if(!calm)$$('.tr[data-n]',box).forEach(r=>{const dy=old.get(r.dataset.n)-r.getBoundingClientRect().top;if(dy)r.animate([{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:420,easing:IO})})};
let touched=false;segs.forEach((s,i)=>s.onclick=()=>{touched=true;rank(i)});once(box,()=>setTimeout(()=>touched||rank(2),900),.6);

// ---- live score: skor host menyeberang ke HP penonton
const rl=$('#relay');if(rl){const v=$$('.see .ph',rl),b=$('.arc circle',rl),set=x=>{v[0].style.visibility=x?'hidden':'visible';v[1].style.visibility=x?'visible':'hidden'};set(1);
  let sibuk=false;const send=async()=>{if(sibuk)return;sibuk=true;set(0);await wait(500);const p=$('.arc path',rl),M=p.getScreenCTM().inverse();
    // dari tombol Simpan skor di HP host ke skor match yang berubah di HP penonton, dihitung dari letaknya saat itu
    const di=e=>{const r=e.getBoundingClientRect();return new DOMPoint(r.x+r.width/2,r.y+r.height/2).matrixTransform(M)},[u,w]=[di($$('button',rl).find(e=>e.textContent.trim()==='Simpan skor')),di($('[data-live] .sc',v[1]))];
    p.setAttribute('d',`M${u.x} ${u.y}Q${(u.x+w.x)/2} ${Math.min(u.y,w.y)-60} ${w.x} ${w.y}`);b.setAttribute('cx',u.x);b.setAttribute('cy',u.y);b.style.opacity=1;const L=p.getTotalLength(),t0=performance.now();
    await new Promise(r=>(function f(t){let q=Math.min(1,Math.max(0,(t-t0)/800));q=q<.5?2*q*q:1-2*(1-q)*(1-q);const c=p.getPointAtLength(L*q);b.setAttribute('cx',c.x);b.setAttribute('cy',c.y);q<1?requestAnimationFrame(f):r()})(t0));
    set(1);$('[data-live]',v[1])?.animate([{background:'#cde84a'},{background:'transparent'}],{duration:900,easing:'ease-out'});b.animate([{opacity:1},{opacity:0}],{duration:200});b.style.opacity=0;sibuk=false};ulang(rl,send,.6)}

// ---- co-host: dua HP mengisi court masing-masing
ulang($('#co'),el=>{const S=$$('.sc',el);if(S.some(s=>s.getAnimations().length))return;S.forEach((s,i)=>s.animate([{opacity:0,transform:'scale(1.3)'},{opacity:1,transform:'none'}],{duration:260,delay:500+i*650,easing:OUT,fill:'backwards'}))},.8);
// ---- bagan: terisi dari babak awal sampai Final
ulang($('#bg'),el=>{const R=$$('rect',el),T=$$('text',el),D=[0,120,240,360,800,900,1350,1450];if(R[0].getAnimations().length||R.at(-1).getAnimations().length)return;R.forEach((r,i)=>{r.animate([{fill:'#f1f5f2'},{fill:'#164e8c'}],{duration:260,delay:300+D[i],fill:'backwards'});T[i].animate([{fill:'#52625a'},{fill:'#fff'}],{duration:260,delay:300+D[i],fill:'backwards'})})},.8);
// ---- kas: tagihan sudah dibagikan, pembayaran masuk satu per satu sampai garisnya penuh dan "Perkiraan untung" jadi "Untung"
const kb=$('#kbayar');if(kb&&!calm){const P=$$('.ph',kb),h=$('.hp',kb),awal=h.getAttribute('aria-label');let jalan=false;
  const lihat=i=>P.forEach((p,j)=>p.style.visibility=i===j?'visible':'hidden');
  const main=async()=>{if(jalan)return;jalan=true;lihat(0);h.setAttribute('aria-label',awal);await wait(700);
    for(let i=0;i<P.length-1;i++){const p=P[i],r=$$('.k-row',p)[i],k=[$('.k-sw',r),$('.k-c',r),$('.k-net .be',p)];
      // sakelar, kotak pemain, dan kotak di garis terisi bersamaan; angkanya menyusul dari keadaan berikutnya
      k[0].classList.add('on');k.slice(1).forEach(e=>e.classList.replace('be','lu'));await wait(260);lihat(i+1);
      k[0].classList.remove('on');k.slice(1).forEach(e=>e.classList.replace('lu','be'));
      if(i<P.length-2)await wait(360)}
    $('.k-top',P.at(-1)).animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:260,easing:OUT});h.setAttribute('aria-label',h.dataset.akhir);await wait(1200);jalan=false};
  once(kb,main,.6);kb.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&h.getAttribute('aria-label')!==awal&&main())}
// ---- penutup: satu reli padel tanpa henti dengan beberapa jenis pukulan; berhenti saat tidak terlihat
const end=$('.end');if(end&&!calm){const b=$('#reli',end),N=12,mq=matchMedia('(max-width:760px)');let A=[],lihat=false;
  // tiap baris satu titik sentuh dan jalan menuju titik berikutnya: [x lantai, y lantai, tinggi, lama ms, lambung, belok, putaran]
  const LEBAR=[
    [90,500,30,620,14,0,1],[960,512,0,240,8,0,1],            // drive lewat bawah kartu, memantul
    [1075,500,35,1300,150,0,.5],                             // lob
    [225,235,205,300,0,0,2.4],[985,118,0,240,30,0,1.6],      // smash dari udara, memantul tinggi
    [1070,230,60,460,20,0,.8],                               // kena kaca belakang, turun
    [1000,482,20,560,8,0,1.2],[215,512,0,230,8,0,1],        // bajada menyusur bawah
    [110,500,28,520,10,0,1],                                 // drive ke pemain di net
    [700,514,28,230,5,0,.8],[470,508,28,230,5,0,.8],[690,518,30,240,6,0,.8], // voli beruntun tanpa pantul
    [455,508,28,300,4,0,1],[960,510,0,250,10,0,1],           // voli dalam, memantul
    [1078,455,45,1350,230,0,.5],                             // lob balasan
    [160,300,150,620,0,-125,-2.2],[970,172,0,200,6,0,-2],    // vibora: melengkung dengan putaran samping
    [1078,235,20,420,34,0,-1],                               // meluncur ke kaca
    [1068,500,30,620,14,0,1],[200,512,0,240,8,0,1]];         // drive balik, kembali ke awal
  // layar sempit hanya menampilkan tengah lapangan: jalur di atas dan di bawah kartu
  const SEMPIT=[
    [400,500,25,420,10,0,1],[725,512,0,200,8,0,1],
    [763,495,25,1000,165,0,.5],
    [410,200,145,260,0,0,2.4],[735,92,0,200,20,0,1.6],
    [768,180,60,450,16,0,.8],
    [755,490,25,300,8,0,1],
    [500,510,26,220,5,0,.8],[660,516,28,220,5,0,.8],[490,508,26,220,5,0,.8],[670,514,26,280,4,0,1],[430,512,0,200,8,0,1],
    [396,480,30,1050,190,0,.5],
    [750,200,130,480,0,-45,-2.2],[425,95,0,200,5,0,-2],
    [394,170,20,450,20,0,-1]];
  const jalur=()=>{const P=mq.matches?SEMPIT:LEBAR,L=P.reduce((n,p)=>n+p[3],0),bola=[],bayang=[],sudut=[[0,0]];let t=0,r=0;
    P.forEach(([x,y,z,d,h,c,s],i)=>{const[u,v,w]=P[(i+1)%P.length];
      for(let j=i?1:0;j<=N;j++){const q=j/N,m=4*q*(1-q),X=x+(u-x)*q,Y=y+(v-y)*q+c*m,Z=z+(w-z)*q+h*m,offset=Math.min(1,(t+d*q)/L);
        bola.push({offset,transform:`translate(${X}px,${Y-Z}px) scale(${1+Z/700})`});bayang.push({offset,transform:`translate(${X+Z*.12}px,${Y+10}px) scale(${1+Z/500})`,opacity:.5/(1+Z/70)})}
      t+=d;r+=(u>x?1:-1)*d*.42*s;sudut.push([t,r])});
    // putaran penuh di akhir supaya sambungan ulangnya tidak melompat
    const sisa=Math.round(r/360)*360-r,putar=sudut.map(([a,g])=>({offset:Math.min(1,a/L),transform:`rotate(${g+sisa*a/L}deg)`})),o={duration:L,iterations:Infinity};
    A.forEach(a=>a.cancel());A=[b.animate(bola,o),$('.putar',b).animate(putar,o),$('.lantai',end).animate(bayang,o),...$$('.jejak',end).map((g,i)=>g.animate(bola,{...o,delay:(3-i)*26-L}))];if(!lihat)A.forEach(a=>a.pause())};
  jalur();mq.addEventListener('change',jalur);$('.reli',end).style.opacity=1;
  new IntersectionObserver(x=>{lihat=x[0].isIntersecting;A.forEach(a=>lihat?a.play():a.pause())}).observe(end)}
}

// ---- hitungan pemakaian (keputusan 304): hanya nama kejadian, tanpa cookie atau kode perangkat; server menyimpan jumlah per hari.
// no-cors: jawabannya tidak dibaca, jadi API tidak perlu membuka CORS untuk situs ini.
{
const hit=e=>{if(location.hostname==='matchset.id')fetch('https://api.matchset.id/v1/hit',{method:'POST',mode:'no-cors',credentials:'omit',keepalive:true,body:JSON.stringify({e})}).catch(()=>{})};
const u=new URL(location.href),d=u.searchParams.get('dari');
hit(d==='hasil'||d==='live'?'landing_'+d:'landing');
// link yang diteruskan pengunjung tidak boleh terhitung dari caption atau live lagi
if(d!==null){u.searchParams.delete('dari');history.replaceState(null,'',u)}
document.addEventListener('click',e=>{if(e.target.closest('a[href="https://app.matchset.id/"]'))hit('buka_app')});
}
