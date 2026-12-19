import { Backend, demoMode } from './backend.js';
const $ = s => document.querySelector(s);
const TOTAL = 5;
const IMG = {hungry:'images/pandas/hungry.webp',cry:'images/pandas/cry.webp',sad:'images/pandas/sad.webp',happy1:'images/pandas/happy1.webp',happy2:'images/pandas/happy2.webp',start:'images/pandas/start.webp',play:'images/pandas/play.webp'};
const FRUITS = {banana:["banana","bananas"],apple:["apple","apples"],orange:["orange","oranges"]};
const FIMG = {banana:'images/fruits/banana.webp',apple:'images/fruits/apple.webp',orange:'images/fruits/orange.webp'};
let fruit = "banana";
const fname = n => FRUITS[fruit][n === 1 ? 0 : 1];
const fimg = (cls="") => `<img src="${FIMG[fruit]}" alt="" draggable="false" ${cls}>`;
Object.values(FIMG).concat(Object.values(IMG)).forEach(src => { const i = new Image(); i.src = src; });

let progress = {stars:0, games:0};
const ready = Backend.init().catch(() => null);   // restores a saved login, if any
if(demoMode) $('#demoNote').hidden = false;
function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 4500); }

/* ---- Panda (image based) ----
   moods: start, play, hungry, sad, cry, happy
   happy flips between happy1 and happy2 so Pandu dances */
function mood(p, m){
  p.dataset.mood = m;
  p.src = m === 'happy' ? (Math.random() < .5 ? IMG.happy1 : IMG.happy2) : IMG[m];   // one happy picture, animated by CSS
}
function mountPanda(sel, m){
  const p = document.createElement('img');
  p.className = 'panda'; p.alt = 'Pandu the panda'; p.draggable = false;
  $(sel).appendChild(p); mood(p, m); return p;
}
const startPanda = mountPanda('#startPanda','start'), menuPanda = mountPanda('#menuPanda','play'),
      gamePanda = mountPanda('#gamePanda','hungry'), donePanda = mountPanda('#donePanda','happy');

const sayEl = document.createElement('div'); sayEl.className = 'say'; $('#gamePanda').appendChild(sayEl);
const left = () => Math.max(target - fed, 1);
const SAYS = {
  hungry:['I am hungry!','Feed me please!','Grrr! Tummy!','Tummy is rumbling!','I want fruit!','Snack time?','Please, please!','Yum, I smell fruit!'],
  sad:[n => `Still hungry... ${n} more!`, n => `${n} more please?`, 'My tummy is empty...', n => `Feed me ${n} more!`],
  cry:['Waaah!','Boo hoo!','Sniff sniff...', n => `${n} more... sniff`],
  happy:['Yummy!','Yum yum!','More please!','So tasty!','Mmm, yum!','Thank you!','Sweet and crunchy!']
};
const WIN = ['Yum yum! Thank you!','I am full! Hooray!','Best snack ever!','You are the best!'];
function spark(x,y,n,spread){
  for(let i=0;i<n;i++){
    const e = document.createElement('div'); e.className = 'spark'; e.textContent = '✦';
    e.style.cssText = `left:${x}px;top:${y}px;color:${['#FFD23F','#fff','#FF8FB1'][i%3]}`; document.body.appendChild(e);
    const a = i/n*Math.PI*2 + rnd(-.3,.3), d = rnd(spread*.6,spread);
    e.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},
      {transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(1.1)`,opacity:0}],
      {duration:rnd(450,650),easing:'ease-out'}).onfinish = () => e.remove();
  }
}
function hearts(p){
  const r = p.getBoundingClientRect();
  for(let i=0;i<3;i++){
    const e = document.createElement('div'); e.className = 'spark'; e.textContent = '♥';
    e.style.cssText = `left:${r.left + r.width*rnd(.3,.7)}px;top:${r.top + r.height*.28}px;color:#FF8FB1;font-size:${rnd(18,26)}px`; document.body.appendChild(e);
    e.animate([{transform:'translate(-50%,0) scale(.4)',opacity:0},{opacity:1,offset:.2},
      {transform:`translate(calc(-50% + ${rnd(-24,24)}px),-70px) scale(1)`,opacity:0}],
      {duration:1400,delay:i*180,easing:'ease-out',fill:'backwards'}).onfinish = () => e.remove();
  }
}
function gMood(m, text){
  mood(gamePanda, m); if(m === 'happy') hearts(gamePanda);
  const s = SAYS[m]; let w = text || s[Math.floor(Math.random()*s.length)]; if(typeof w === 'function') w = w(left()); sayEl.textContent = w;
  sayEl.dataset.m = m; sayEl.classList.remove('on'); void sayEl.offsetWidth; sayEl.classList.add('on');
}
function show(id){
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id));
  $('#done').classList.remove('on');
}
$('#startBtn').onclick = async () => {
  await ready;
  if(Backend.user){
    try{ progress = await Backend.loadProgress(); }catch(e){ toast('Could not load saved stars.'); }
    openMenu();
  } else show('login');
};

/* ---- Login / create account ---- */
let signup = false;
function setMode(on){
  signup = on;
  $('#loginTitle').textContent = on ? 'Create parent account' : 'Parent login';
  $('#loginSubmit').textContent = on ? 'Create account' : 'Log in';
  $('#modeBtn').textContent = on ? 'I already have an account' : 'New here? Create account';
  $('#pass').autocomplete = on ? 'new-password' : 'current-password';
  $('#err').textContent = '';
}
$('#modeBtn').onclick = () => setMode(!signup);
$('#loginForm').onsubmit = async e => {
  e.preventDefault();
  const email = $('#email').value.trim(), pass = $('#pass').value;
  if(!/^\S+@\S+\.\S+$/.test(email) || pass.length < 6){
    $('#err').textContent = 'Enter a valid email and a password of 6 or more characters.'; return;
  }
  $('#err').textContent = ''; $('#loginSubmit').disabled = true;
  try{
    await (signup ? Backend.signup(email, pass) : Backend.login(email, pass));
    progress = await Backend.loadProgress();
    $('#pass').value = ''; openMenu();
  }catch(err){ $('#err').textContent = Backend.message(err); }
  finally{ $('#loginSubmit').disabled = false; }
};
function openMenu(){
  $('#who').textContent = Backend.user ? 'Logged in as ' + Backend.user.email : '';
  mood(menuPanda,'play'); show('menu');
}
$('#logoutBtn').onclick = async () => { try{ await Backend.logout(); }catch(e){} progress = {stars:0, games:0}; $('#pass').value=''; setMode(false); show('login'); };

let queue = [], round = 0, target = 0, fed = 0, locked = false, t1, t2, t3, t4, t5;
const shuffle = a => a.map(v => [Math.random(), v]).sort((x,y) => x[0]-y[0]).map(x => x[1]);
const clearAll = () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); unhint(); };

function startGame(){
  clearAll(); queue = shuffle([1,2,3,4,5]); round = 0; show('game'); nextRound();
}
function nextRound(){
  if(round >= TOTAL){ finish(); return; }
  target = queue[round]; fed = 0;
  const names = Object.keys(FRUITS).filter(f => f !== fruit); fruit = names[Math.floor(Math.random()*names.length)]; locked = false; round++;
  $('#roundPill').textContent = `Round ${round} of ${TOTAL}`;
  $('#starPill').textContent = '★ ' + progress.stars;
  $('#bubble').innerHTML = `Feed Pandu <b>${target}</b> ${fname(target)}`;
  $('#slots').innerHTML = Array.from({length:target}, () => '<div class="slot">' + fimg() + '</div>').join('');
  $('#pile').innerHTML = '';
  for(let i = 0; i < 6; i++){
    const b = document.createElement('button');
    b.className = 'nana'; b.setAttribute('aria-label', fname(1));
    b.innerHTML = fimg();
    b.onclick = () => feed(b);
    $('#pile').appendChild(b);
  }
  gMood('hungry','I am hungry!'); armIdle();
}
function unhint(){ document.querySelectorAll('.nana.hint').forEach(n => n.classList.remove('hint')); }
function armIdle(){
  clearTimeout(t1); clearTimeout(t2); clearTimeout(t5); unhint();
  t5 = setTimeout(() => {                                    // not feeding: make one fruit glow
    if(locked) return;
    const left = [...document.querySelectorAll('#pile .nana:not(.gone)')];
    if(left.length) left[Math.floor(Math.random()*left.length)].classList.add('hint');
  }, 6000);
  t1 = setTimeout(() => { if(!locked){ gMood('sad'); $('#bubble').innerHTML = `Still hungry! <b>${left()}</b> more ${fname(left())}`; } }, 7000);
  t2 = setTimeout(() => { if(!locked){ gMood('cry'); $('#bubble').innerHTML = `Please! <b>${left()}</b> more ${fname(left())}`; } }, 13000);
}
function feed(btn){
  if(locked || btn.classList.contains('gone')) return;
  clearAll();
  const from = btn.getBoundingClientRect(), to = gamePanda.getBoundingClientRect();
  btn.classList.add('gone');
  const f = document.createElement('div'); f.className = 'fly';
  f.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`;
  f.innerHTML = fimg(); document.body.appendChild(f);
  const x0 = from.left + from.width/2, y0 = from.top + from.height/2;
  const x1 = to.left + to.width/2, y1 = to.top + to.height*.43;
  const cx = (x0+x1)/2, cy = Math.min(y0,y1) - 110, N = 36, POP = .2, kf = [];
  for(let i=0;i<=N;i++){
    const o = i/N; let x = 0, y = 0, s, r = 0;
    if(o <= POP){ const k = o/POP; s = 1 + .45*Math.sin(k*Math.PI/2); y = -10*k; }           // pop up in place
    else {                                                                                   // smooth arc to the mouth
      const k = (o-POP)/(1-POP), e = k < .5 ? 4*k*k*k : 1 - Math.pow(-2*k+2,3)/2, u = 1-e;
      x = u*u*x0 + 2*u*e*cx + e*e*x1 - x0;
      y = u*u*y0 + 2*u*e*cy + e*e*y1 - y0 - 10*u;
      s = 1.45 - 1.1*e; r = 22*Math.sin(Math.PI*e)*(x1 > x0 ? 1 : -1);
    }
    kf.push({offset:o, transform:`translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`, opacity:o > .97 ? .6 : 1});
  }
  spark(x0, y0, 6, 36);
  f.animate(kf,{duration:900,easing:'linear'}).onfinish = () => { f.remove(); spark(x1, y1, 8, 50); eat(); };
}
function eat(){
  fed++;
  gamePanda.animate([{transform:'scale(1.12,.88)'},{transform:'scale(.95,1.07)'},{transform:'scale(1)'}],{duration:400,easing:'ease-out'});   // gulp
  $('#slots').children[fed-1].classList.add('full');
  $('#bubble').innerHTML = `Feed Pandu <b>${target}</b> ${fname(target)}`;
  if(fed === target){ locked = true; win(); return; }
  gMood('happy');
  t3 = setTimeout(() => gMood('hungry'), 1800);     // hungry again after a moment
  armIdle();
}
async function win(){
  gMood('happy', WIN[Math.floor(Math.random()*WIN.length)]); burst(gamePanda); $('#bubble').innerHTML = `Yum! <b>${target}</b> ${fname(target)}!`;
  progress.stars++; $('#starPill').textContent = '★ ' + progress.stars;
  try{ await Backend.addStar(); }catch(e){ toast('Could not save your star. Check your connection.'); }
  t4 = setTimeout(nextRound, 2200);
}
function finish(){
  progress.games++; Backend.addGame().catch(() => toast('Could not save your progress. Check your connection.'));
  $('#doneMsg').textContent = `You have ${progress.stars} stars in total.`;
  $('#done').classList.add('on');
}
function leave(){ clearAll(); locked = true; openMenu(); }
$('#playBtn').onclick = startGame;
$('#backBtn').onclick = leave;
$('#againBtn').onclick = startGame;
$('#doneMenu').onclick = leave;

/* ---- Interactive garden ---- */
const rnd = (a,b) => a + Math.random()*(b-a);
document.querySelectorAll('.bg .tree, .bg .bush').forEach(t => t.addEventListener('click', () => {
  t.classList.remove('shake'); void t.getBoundingClientRect(); t.classList.add('shake');
  t.addEventListener('animationend', () => t.classList.remove('shake'), {once:true});
  if(!t.classList.contains('tree')) return;
  const r = t.getBoundingClientRect(), x = r.left + r.width*rnd(.25,.7), y0 = r.top + r.height*rnd(.15,.4), d = r.bottom - y0 - 22;
  const a = document.createElement('div'); a.className = 'fly';
  a.style.cssText = `left:${x}px;top:${y0}px;width:24px;height:26px;color:${getComputedStyle(t).color}`;
  a.innerHTML = '<svg viewBox="0 0 26 28"><use href="#apple"/></svg>'; document.body.appendChild(a);
  a.animate([{transform:'translateY(0)',easing:'ease-in'},{transform:`translateY(${d}px)`,offset:.55,easing:'ease-out'},
    {transform:`translateY(${d-34}px)`,offset:.72,easing:'ease-in'},{transform:`translateY(${d}px)`,offset:.88},
    {transform:`translateY(${d}px)`,opacity:1,offset:.94},{transform:`translateY(${d}px)`,opacity:0}],{duration:2200}).onfinish = () => a.remove();
}));
document.querySelectorAll('.bg .flower').forEach(f => f.addEventListener('click', () => {
  f.classList.remove('pop'); void f.getBoundingClientRect(); f.classList.add('pop');
  f.addEventListener('animationend', () => f.classList.remove('pop'), {once:true});
}));
/* butterfly: flies straight from flower to flower and sits on each for a short while */
const bf = $('#bfly'), flowers = [...document.querySelectorAll('.bg .flower')];
let bfT, bfRaf, sitOn = null;
function bloom(f){                                   // SVG elements have no offsetLeft, so read the CSS box
  const cs = getComputedStyle(f), w = parseFloat(cs.width), hh = (parseFloat(cs.height) || w*110/60),
        a = (parseFloat(cs.rotate) || 0) * Math.PI/180, h = hh*.745,
        ox = parseFloat(cs.left) + w/2, oy = $('.bg').clientHeight - parseFloat(cs.bottom);
  return [ox + Math.sin(a)*h, oy - hh + hh*.255 + (hh*.745 - Math.cos(a)*h)];
}
function place(x,y){ if(!isFinite(x+y)) return; bf.style.left = (x-19) + 'px'; bf.style.top = (y-21) + 'px'; }
function nextFlower(fast){                           // each trip: a random flower to rest on, or a free flight in the air
  clearTimeout(bfT); cancelAnimationFrame(bfRaf);
  const r = bf.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
  bf.style.left = r.left + 'px'; bf.style.top = r.top + 'px';                  // freeze where it is, then fly
  bf.classList.remove('sit'); void bf.offsetWidth;
  let f = null, x, y;
  if(!fast && Math.random() < .8){ x = rnd(.08,.88)*innerWidth; y = rnd(.1,.5)*innerHeight; }
  else { do { f = flowers[Math.floor(Math.random()*flowers.length)]; } while(f === sitOn && flowers.length > 1); [x,y] = bloom(f); }
  const dur = fast ? 1 : Math.min(4.5, Math.max(1.8, Math.hypot(x-cx, y-cy)/170));
  sitOn = null; bf.style.transitionDuration = dur + 's'; place(x,y);
  bfT = setTimeout(() => {
    if(!f){ nextFlower(false); return; }                                       // free flight: keep going
    sitOn = f; bf.classList.add('sit'); bf.style.transitionDuration = '0s'; track();   // rests on the swaying flower
    bfT = setTimeout(() => nextFlower(false), rnd(2500,6000));
  }, dur*1000 + 100);
}
function track(){ if(!sitOn) return; place(...bloom(sitOn)); bfRaf = requestAnimationFrame(track); }
nextFlower(false);
bf.addEventListener('click', () => nextFlower(true));
function burst(p){
  const r = p.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height*.4;
  ['#FF8FB1','#FFD23F','#fff','#B58CFF','#FF7A59'].forEach(c => { for(let i=0;i<4;i++){
    const e = document.createElement('div'); e.className = 'petal'; e.style.cssText = `left:${cx}px;top:${cy}px;background:${c};border:2px solid #17503A`;
    document.body.appendChild(e);
    const ang = rnd(0,Math.PI*2), dist = rnd(90,200);
    e.animate([{transform:'translate(0,0) rotate(0) scale(.4)',opacity:1},
      {transform:`translate(${Math.cos(ang)*dist}px,${Math.sin(ang)*dist-60}px) rotate(${rnd(-300,300)}deg) scale(1.1)`,opacity:0}],
      {duration:rnd(900,1400),easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish = () => e.remove();
  }});
}
/* tap Pandu: quick happy dance, then back */
[startPanda, menuPanda, gamePanda, donePanda].forEach(p => p.addEventListener('click', () => {
  const prev = p.dataset.mood;
  if(prev === 'happy' || (p === gamePanda && locked)) return;
  mood(p,'happy');
  setTimeout(() => { if(p.dataset.mood === 'happy') mood(p, prev); }, 1000);
}));
