/* Pickle's Minnow Madness — game UI, art and sound. */
{
const E = window.SlotEngine;
const $ = s => document.querySelector(s);
const wait = ms => new Promise(r => setTimeout(r, ms));
const BET = 10;
// What the bank buys Pickle, and the real prize that comes with it. After the palace, every extra $15,000 adds a gold star and wins the palace prize again.
const HOMES = [[0, 'Cardboard box'], [1000, 'Cat Bed'], [5000, 'Cat Condo', "I'll buy you coffee"], [15000, 'Golden Palace', 'Dinner anywhere you want']], STAR_EVERY = 15000;

/* ---------- art (original drawings) ---------- */
const XMAS = isXmas((d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`)(new Date()));
document.body.classList.toggle('xmas', XMAS);
const OL = '#5a2e0e', OR = '#f39a3d', ORD = '#d9742a', CR = '#fff4e6';
// Pickle: round head, big sparkly green eyes, pink nose, white chin, soft tabby stripes.
const catHead = `
 <path d="M17 44 Q13 16 22 9 Q34 13 45 27 Z" fill="${OR}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M23 36 Q21 20 25 16 Q32 19 38 27 Z" fill="#f7b8b0"/>
 <path d="M83 44 Q87 16 78 9 Q66 13 55 27 Z" fill="${OR}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
 <path d="M77 36 Q79 20 75 16 Q68 19 62 27 Z" fill="#f7b8b0"/>
 <ellipse cx="50" cy="58" rx="41" ry="34" fill="${OR}" stroke="${OL}" stroke-width="3"/>
 <g stroke="${ORD}" stroke-width="3.4" stroke-linecap="round" fill="none">
  <path d="M50 26 v8"/><path d="M42 28 q1.5 3.5 0 7"/><path d="M58 28 q-1.5 3.5 0 7"/>
  <path d="M11 55 h8"/><path d="M89 55 h-8"/>
 </g>
 <ellipse cx="22" cy="69" rx="7" ry="4.2" fill="#ff8f9a" opacity=".55"/><ellipse cx="78" cy="69" rx="7" ry="4.2" fill="#ff8f9a" opacity=".55"/>
 <circle cx="43" cy="73" r="9" fill="${CR}"/><circle cx="57" cy="73" r="9" fill="${CR}"/><ellipse cx="50" cy="79" rx="8" ry="6" fill="${CR}"/>
 <g class="eyes">
  <circle cx="33" cy="55" r="11.5" fill="#a6cf63" stroke="${OL}" stroke-width="2.4"/>
  <circle cx="67" cy="55" r="11.5" fill="#a6cf63" stroke="${OL}" stroke-width="2.4"/>
  <ellipse cx="33" cy="56" rx="7" ry="8.5" fill="#1d1d1d"/><ellipse cx="67" cy="56" rx="7" ry="8.5" fill="#1d1d1d"/>
  <circle cx="36.5" cy="51.5" r="3.6" fill="#fff"/><circle cx="70.5" cy="51.5" r="3.6" fill="#fff"/>
  <circle cx="30" cy="60" r="1.7" fill="#fff"/><circle cx="64" cy="60" r="1.7" fill="#fff"/>
 </g>
 <path d="M46 66 h8 q0 2 -4 5 q-4 -3 -4 -5z" fill="#f59aa5" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>
 <path d="M50 71 q-2.5 4.5 -6.5 2 M50 71 q2.5 4.5 6.5 2" stroke="${OL}" stroke-width="2" fill="none" stroke-linecap="round"/>
 <g stroke="#fff" stroke-width="1.3" opacity=".9"><path d="M34 72 L10 69"/><path d="M34 75 L11 78"/><path d="M66 72 L90 69"/><path d="M66 75 L89 78"/></g>` + (XMAS ? XHAT : '');

// Original vector symbols. All three drawings share a 100-unit grid.
const names={CAT:'Pickle wild',MOUSE:'Mouse',GLOBE:'Treat globe',TREE:'Cat tree',BIRD:'Cardinal',YARN:'Yarn',BELL:'Bell',PAW:'Paw',WING:'Wing',MINNOW:'Minnow',GOLD:'Golden minnow',BED:'×2 Cat bed',CONDO:'×4 Condo',PALACE:'×8 Palace'};
const paint=(fill,shape,extra='')=>'<path fill="'+fill+'" d="'+shape+'" '+extra+'/>';
const line=(shape,color='#37233c',w=2.3)=>paint('none',shape,'stroke="'+color+'" stroke-width="'+w+'"');
const oval=(x,y,r,h,f,stroke=true)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+f+'" '+(stroke?'':'stroke="none"')+'/>';
const box=(x,y,w,h,r,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
const group=(transform,s)=>'<g transform="'+transform+'">'+s+'</g>';
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const dot=(x,y,r,f='#322039')=>oval(x,y,r,r,f,false);
const eye=(x,y,r=5)=>dot(x,y,r)+dot(x-r*.32,y-r*.38,r*.33,'white');
const smile=(x,y)=>eye(x-10,y,3.2)+eye(x+10,y,3.2)+line('M'+(x-4)+' '+(y+4)+'q4 6 8 0')+oval(x-16,y+5,4,2,'#ff8996',false)+oval(x+16,y+5,4,2,'#ff8996',false);
const heart=(x,y,s=1,c='#ff5684')=>group('translate('+x+' '+y+') scale('+s+')',paint(c,'M0 9C-22 -5 -7 -15 0 -6C7 -15 22 -5 0 9Z'));
const star=(x,y,s=1)=>group('translate('+x+' '+y+') scale('+s+')',paint('#fff9aa','M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12','stroke="none"'));
function draw(k,v){
 const a=!v,b=v===1,c=v===2,pick=(...args)=>args[v];
 const cream='#fff1ca',pink='#ff889d',red='#ff414f',ink='#37233c',gold='#ffbd30',blue='#64dbed',white='#fff',mint='#62ebc6',purple='#ab83ff';
 const tint=pick(blue,pink,purple);
 let s='';
 if(k==='CAT')return '<i class="portrait wild variant'+v+'"></i>';
 if(k==='MOUSE'){
 const fur=pick('#b7adcf','#eee3ce','#96c9e3');
 s=line(pick('M65 75C99 91 96 40 87 53Q84 59 93 60','M63 73Q94 91 91 56','M74 77Q23 107 14 72'),pink,5);
 s+=oval(53,62,30,23,fur);
 s+=group(pick('rotate(-12 45 50)','translate(7 -6)','translate(12 2) rotate(12 40 50)'),[21,62].map(x=>oval(x,32,17,17,fur)+dot(x,32,11,pink)).join('')+oval(41,51,28,23,fur)+oval(41,60,14,10,cream,false)+(c?line('M22 51q6 -8 11 0M49 51q6 -8 11 0'):eye(28,50)+eye(54,50))+oval(41,57,4,3,pink)+line('M41 60q-3 6 -7 2M41 60q3 6 7 2M18 57l-11 -3M19 61L9 64M64 57l10 -3M64 61l10 3'));
 s+=b?paint(gold,'M26 82L50 59L77 76V89H26Z')+dot(53,74,4,'#e48518')+dot(67,82,3,'#e48518'):c?heart(34,75,1.5):'';
 s+=oval(28,79,8,5,pink)+oval(69,80,8,5,pink);
 }
 if(k==='GLOBE'){
 const X=pick(50,33,66),Y=24;
 s=oval(50,89,23,7,'#b6d5ff')+paint('#f2faff','M27 89Q30 81 46 80H54Q70 81 73 89Q50 96 27 89')+box(44,73,12,13,3,'#a6b7da')+dot(50,79,3);
 const pos=t=>50+(X-50)*(1-t)*(1-t);
 const spring=(color,w)=>many(10,i=>line('M'+(pos(i/10)-3)+' '+(43+i*3.4)+'q7 -3 6 0t-6 3.4',color,w));
 s+=spring('#c0d6ed',3.6)+spring('#16132a',2.1);
 s+=group('translate('+X+' '+Y+')',box(-8,13,16,9,3,'#d9eafa')+oval(0,0,20,19,'url(#glass)')+oval(0,-17,7,2,'#d6f9ff')+(a?'':many(c?10:5,i=>dot(-12+i%5*6,(i<5?10:5)-Math.abs(i%5-2)*1.5,2.8,[gold,'#bc5832','#e88340'][i%3])))+line('M-14 -3q1 -6 7 -8M14 -4q3 7 -1 10',white,4)+line('M-6 16h12','#f3ffff',2));
 }
 if(k==='TREE'){
 const post=(x,y,h)=>box(x,y,10,h,3,'#edb56c')+many(Math.floor(h/6),i=>line('M'+x+' '+(y+5+i*6)+'l10 -3','#ae5f44',1.5));
 s=post(32,22,60)+post(63,b?27:46,35)+box(11,80,78,11,5,tint)+box(10,16,48,11,5,tint)+box(48,b?22:42,43,10,4,tint)+line('M19 26v19')+oval(19,47,6,6,gold);
 s+=c?paint(cream,'M13 16Q10 -2 23 9H43Q56 -2 54 16Z')+heart(69,46,.5):b?box(24,51,53,29,6,cream)+oval(50,66,11,12,ink):box(12,60,41,9,4,tint)+box(55,70,26,9,4,cream);
 }
 if(k==='BIRD'){
 s=group(pick('','translate(99 0) scale(-1 1)','rotate(-13 50 50)'),paint('#bc2046','M60 58L95 72L81 75L91 86L53 72Z')+oval(35,82,7,4,gold)+oval(54,82,7,4,gold)+paint(red,'M14 50Q13 30 34 24L31 9L47 19L56 12L55 25Q78 33 75 61C70 94 12 87 14 50Z')+oval(32,47,17,15,ink,false)+paint('#ff9529','M20 43L4 51L22 56Z')+(c?line('M25 47q5 -9 11 0',white,3):dot(31,45,7,white)+eye(30,45,5))+paint('#cf2140','M48 48Q66 40 77 65Q48 73 48 48Z')+line('M54 54l10 6','#ff8883',3)+(b?heart(43,70,.6,cream):''));
 }
 if(k==='YARN'){
 s=group(pick('','rotate(24 50 50)','rotate(-25 50 50)'),line('M52 74C92 95 97 68 84 76Q72 86 92 89',tint,5)+oval(46,47,36,36,tint)+many(5,i=>line('M'+(12+i*5)+' '+(45-i*6)+'Q'+(37+i*6)+' '+(29+i*6)+' '+(71-i*4)+' '+(72+i*2),ink,1.8))+paint(tint,'M18 69Q26 37 67 18Q79 26 82 45Q48 48 40 82Q26 81 18 69')+many(3,i=>line('M'+(23+i*6)+' '+(73+i*4)+'Q'+(33+i*6)+' '+(41+i*5)+' '+(73+i*4)+' '+(24+i*7),ink,2))+(a?'':b?heart(48,47,1.25,cream):star(59,35,1.2)));
 }
 if(k==='BELL'){
 s=group(pick('rotate(12 50 50)','rotate(-18 50 50)',''),oval(50,22,10,13,gold)+dot(50,21,5)+oval(50,53,33,32,gold)+box(15,43,70,9,4,cream)+line('M50 81V67',ink,5)+dot(50,66,6)+line('M27 37q4 -7 12 -8',white,4)+(a?paint(red,'M48 22Q6 -7 16 31Q28 37 48 22Q91 -7 82 31Q70 37 48 22')+oval(49,22,8,8,pink):b?star(71,33,1.6):heart(50,44,1.1)));
 }
 if(k==='PAW'){
 const pad=pick(pink,mint,'#ffa553');
 s=group(pick('rotate(-12 50 50)','rotate(13 50 50)',''),paint(pad,'M20 70C18 59 34 43 41 40Q51 33 61 42C92 68 82 89 64 84Q50 78 36 85Q20 87 20 70Z')+[[17,40],[38,23],[62,23],[83,40]].map(([x,y])=>oval(x,y,10,14,pad)+dot(x-2,y-5,3,white)).join('')+(a?heart(50,63,.94,cream):b?smile(50,61):star(48,61,1.4)));
 }
 if(k==='WING'){
 s=group(pick('','translate(100 0) scale(-1 1)','rotate(-16 50 50)'),paint(cream,'M40 54L20 69C1 63 6 85 17 82C16 95 37 95 30 79L49 62Z')+paint(pick('#e57d28','#ff6339','#ffac32'),'M27 59C41 38 36 21 60 15C89 6 102 43 78 57C62 69 46 61 40 73Q26 72 27 59Z')+line('M49 33q6 -12 19 -10','#ffde8e',5)+many(6,i=>dot(48+(i*11)%30,41+(i*7)%15,2,'#b84524'))+(c?smile(62,41):b?line('M39 43L57 62M50 28L74 53','#8d391d',4):''));
 }
 if(k==='MINNOW'||k==='GOLD'){
 const rare=k==='GOLD',back=rare?'#f89516':pick('#3994af','#558ba7','#329e94'),fin=rare?gold:pick('#93ece6','#ffab77','#81cbff');
 s=group(pick('rotate(-18 50 50)','rotate(13 50 50)','rotate(-28 50 50)'),paint(fin,'M41 39L53 23L58 39M48 61L58 74L63 59M72 48L95 32L88 50L95 68L72 54Z')+paint(rare?'#ffe879':'#ddffff','M5 51Q25 25 57 40Q69 46 79 47V54Q66 55 54 61Q21 70 5 51Z')+paint(back,'M6 50Q24 27 57 41L78 48Q38 42 6 50Z','stroke="none"')+line('M29 50Q49 48 77 51',rare?'#b96610':'#205977',3)+line('M30 46L68 48',white,1.6)+line('M27 43Q22 51 27 58M7 53l7 -1',ink,1.6)+paint(fin,'M33 54l10 10 2 -10Z')+eye(18,47,4.5)+dot(72,51,2.5)+oval(64,43,8,1,white,false));
 s+=star(26,22)+star(72,71,.7)+(rare?paint(gold,'M33 25L29 9L41 16L49 4L57 16L70 9L65 25Z')+star(14,71):'');
 }
 if(k==='BED'){
 s=oval(50,59,43,26,'#377aca')+oval(50,55,34,18,cream,false)+(b?paint(blue,'M13 54L10 20L33 34Q50 26 66 34L89 20L87 54Q50 40 13 54Z'):c?oval(50,46,30,22,mint)+smile(50,44):box(28,33,44,23,10,'#a5f5ff'))+paint(blue,'M8 52Q51 75 92 52L89 73Q51 97 11 73Z')+heart(50,73,.75,cream);
 }
 if(k==='CONDO'){
 s=box(13,82,74,9,4,purple)+box(23,46,54,36,5,'#cb9bff')+oval(50,65,13,15,ink)+box(28,21,44,25,4,purple)+oval(50,34,8,9,ink)+paint(b?pink:purple,c?'M14 25L24 5L35 15H65L76 5L86 25Z':'M15 25L50 4L85 25Z')+(b?line('M76 26v17')+oval(77,47,6,6,gold):heart(50,17,.45,cream));
 }
 if(k==='PALACE'){
 s=box(12,45,76,42,4,gold)+[20,80,50].map((x,i)=>group('translate('+x+' '+(i===2?4:20)+')',box(-10,23,20,40,3,'#ffdc69')+paint(pick('#f94266',purple,'#ff9425'),'M-15 24L0 4L15 24Z')+dot(0,5,4,cream)+oval(0,36,4,6,ink))).join('')+box(8,81,84,9,4,'#ff9e27')+paint(ink,'M37 86V70a13 13 0 0 1 26 0V86Z')+heart(50,69,.65,pink)+star(28,30)+star(72,64)+(c?star(66,15):'');
 }
 return '<svg class="toon '+k+'" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#36213c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+s+'</g></svg>';
}
const artKey='fmty-pickle-art-v1',choices={};
try{Object.assign(choices,JSON.parse(localStorage.getItem(artKey)))}catch{}
const SYM={},LV_ART=[];
function applyArt(){
 for(const k of Object.keys(names)){
 const v=choices[k]||0;
 SYM[k]=k==='CAT'?draw(k,v):'<svg class="toon '+k+'" viewBox="0 0 100 100" aria-hidden="true"><use href="#art-'+k+'-'+v+'"/></svg>';
 }
 if (XMAS) Object.assign(SYM, { MOUSE: XA.ginger, GLOBE: XA.globe, TREE: XA.tree, YARN: XA.ornament, BELL: XA.bell, PAW: XA.cane });
 LV_ART.splice(0,4,SYM.MINNOW,SYM.BED,SYM.CONDO,SYM.PALACE);
}
document.querySelector('defs').insertAdjacentHTML('beforeend',Object.keys(names).filter(k=>k!=='CAT').map(k=>many(3,v=>draw(k,v).replace('<svg ','<symbol id="art-'+k+'-'+v+'" ').replace('</svg>','</symbol>'))).join(''));
applyArt();
const chooser=$('#chooser');
$('#cancelArt').onclick=()=>chooser.close();
$('#choose').onclick=()=>{
 if(busy)return;
 const draft={...choices};
 const rows=$('#variants');
 rows.innerHTML=Object.entries(names).map(([k,name])=>'<section><b>'+name+'</b><div>'+many(3,v=>'<button type="button" aria-label="'+name+' '+('ABC'[v])+'" aria-pressed="'+((draft[k]||0)===v)+'" data-key="'+k+'" data-v="'+v+'">'+draw(k,v)+'<small>'+('ABC'[v])+'</small></button>')+'</div></section>').join('');
 rows.onclick=e=>{
 const btn=e.target.closest('button');if(!btn)return;
 draft[btn.dataset.key]=+btn.dataset.v;
 for(const other of btn.parentNode.children)other.setAttribute('aria-pressed',String(other===btn));
 };
 $('#useArt').onclick=()=>{
 Object.assign(choices,draft);applyArt();
 try{localStorage.setItem(artKey,JSON.stringify(choices))}catch{}
 document.querySelectorAll('.cab .toon').forEach(el=>el.outerHTML=SYM[el.classList[1]]);
 document.querySelectorAll('.cab .wild').forEach(el=>el.outerHTML=SYM.CAT);
 renderPad();chooser.close();
 };
 chooser.showModal();rows.scrollTop=0;
};

/* ---------- state ---------- */
// bal = her bank, used/wheeled = free spins and daily wheels already played, owed = a win not yet counted into the bank,
// next = wheels and bonuses still to play. owed and next are saved before anything is shown, so closing the app never loses a win.
const S = Object.assign({ bal: 0, used: 0, wheeled: 0, owed: 0, next: [], claimed: {}, sound: true, turbo: false,
 stats: { spins: 0, won: 0, bonuses: 0, best: 0, golds: 0, wheels: 0 } }, SPINS.load());
function save() { try { localStorage.setItem(SPINS.KEY, JSON.stringify(S)); } catch (e) {} }
const appDays = () => { try { return JSON.parse(localStorage.getItem('from-me-to-you-v1')).days || {}; } catch (e) { return {}; } };
const have = () => SPINS.count(appDays(), S);
const wonToday = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return have().wonOn(`${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`); };
const bet = () => BET;
const fmt = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const short = n => '$' + (n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K' : n % 1 ? n.toFixed(2) : n.toFixed(0));

/* ---------- sound: mechanical clicks, clunks and chimes ---------- */
let ac = null, noiseBuf = null;
function audio() {
 try {
  if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state === 'suspended') ac.resume();
  if (!noiseBuf) {
   noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.08, ac.sampleRate);
   const d = noiseBuf.getChannelData(0);
   for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
 } catch (e) {}
}
const on = () => S.sound && ac && noiseBuf;
function click(t, freq, q, v, dur) {
 const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
 s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
 g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
 s.connect(f).connect(g).connect(ac.destination); s.start(t); s.stop(t + dur + 0.01);return s;
}
function tone(t, f, d, type, v, f2) {
 const o = ac.createOscillator(), g = ac.createGain();
 o.type = type; o.frequency.setValueAtTime(f, t);
 if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
 g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d);
 o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + 0.02);return o;
}
function chime(t, f, v) { tone(t, f, 0.6, 'sine', v); tone(t, f * 2.76, 0.25, 'sine', v * 0.35); tone(t, f * 5.4, 0.12, 'sine', v * 0.15); }
const now = () => ac.currentTime;
const sfx = {
 press() { if (!on()) return; const t = now(); click(t, 1800, 1.2, 0.5, 0.035); tone(t, 220, 0.06, 'square', 0.05, 120); },
 // Ratchet ticks while reels spin: louder with more reels moving. stops = ms when each reel stops.
 spinTicks(stops) {
  if (!on()) return;
  const t0 = now(), end = Math.max(...stops);
  for (let ms = 0, k = 0; ms < end; ms += 42, k++) {
   const moving = stops.filter(s => s > ms).length;
   rolling.sounds.push(click(t0 + ms / 1000, k % 2 ? 3300 : 2600, 7, 0.05 + moving * 0.035, 0.014));
  }
 },
 stop() { if (!on()) return; const t = now(); tone(t, 120, 0.11, 'sine', 0.5, 50); click(t, 900, 1.4, 0.55, 0.06); click(t + 0.012, 4200, 5, 0.25, 0.02); },
 tick() { if (!on()) return; click(now(), 3000, 6, 0.18, 0.015); },
 coin() { if (!on()) return; const t = now(); click(t, 5200, 4, 0.12, 0.02); tone(t, 1760, 0.08, 'sine', 0.06); },
 win() { if (!on()) return; const t = now(); [1047, 1319, 1568, 2093].forEach((f, i) => chime(t + i * 0.09, f, 0.12)); },
 bloop() { if (!on()) return; const t = now(); tone(t, 300, 0.16, 'sine', 0.3, 1000); click(t, 1200, 2, 0.2, 0.03); },
 upgrade(lvl) { if (!on()) return; const t = now(); click(t, 1500, 1, 0.4, 0.05); [784, 988, 1175, 1568, 1976].slice(0, lvl + 2).forEach((f, i) => chime(t + 0.06 + i * 0.07, f, 0.1)); },
 antic() { if (!on()) return; const t = now(); rolling.sounds.push(tone(t, 220, 1.2, 'triangle', 0.08, 660)); },
 fanfare() { if (!on()) return; const t = now(); [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => { tone(t + i * 0.12, f, 0.22, 'square', 0.05); chime(t + i * 0.12, f * 2, 0.05); }); },
 meow() { if (!on()) return; const t = now(); tone(t, 700, 0.15, 'triangle', 0.12, 1000); tone(t + 0.14, 1000, 0.3, 'triangle', 0.12, 560); },
 golden() { if (!on()) return; const t = now(); [784, 988, 1175, 1568, 1976, 2349].forEach((f, i) => chime(t + i * 0.08, f, 0.13)); },
};

/* ---------- build ---------- */
$('#hero').innerHTML = '<i class="portrait"></i>' + (XMAS ? '<svg class="hat" viewBox="0 0 100 100">'+XHAT+'</svg>' : '');
const reels = [];
for (let r = 0; r < 5; r++) {
 const el = document.createElement('div'); el.className = 'reel';
 const strip = document.createElement('div'); strip.className = 'strip';
 el.appendChild(strip); $('#reels').appendChild(el); reels.push({ el, strip });
}
$('#steps').innerHTML = E.LEVELS.map((L, i) => `${i ? '<span class="arr">›</span>' : ''}<div class="step l${i}" id="step${i}">${LV_ART[i]}<b>${L.name}</b><i>×${L.mult}</i></div>`).join('');
function flashStep(i) { const s = $('#step' + i); s.classList.add('flash'); setTimeout(() => s.classList.remove('flash'), 700); }
function cellH() { return reels[0].el.clientHeight / 3; }
function sizeCells() { document.documentElement.style.setProperty('--ch', cellH() + 'px'); }
new ResizeObserver(sizeCells).observe(reels[0].el);

function catchCls(c) { const lv = c.lvl || 0; return `${c.gold ? ' gold' : ''}${lv ? ' lv' + lv : ' mn'}`; }
function catchInner(c) {
 const lv = c.lvl || 0;
 const art = c.gold && !lv ? SYM.GOLD : LV_ART[lv];
 const val = c.jp ? c.jp : short(c.v * E.LEVELS[lv].mult * bet());
 return `${art}${lv ? `<span class="lvt">×${E.LEVELS[lv].mult}</span>` : ''}<b class="val${c.jp ? ' jp' : ''}">${val}</b>`;
}
function cellHTML(c, extra) {
 if (!c) return `<div class="cell empty ${extra || ''}"></div>`;
 if (c.sym !== 'MINNOW') return `<div class="cell ${extra || ''}">${SYM[c.sym]}</div>`;
 return `<div class="cell${catchCls(c)} ${extra || ''}">${catchInner(c)}</div>`;
}
// Bonus spot: the catch underneath, plus its own little reel that spins over it.
function bcellHTML(i, c, extra) {
 return `<div class="cell bcell${c ? ' has' + catchCls(c) : ' empty'} ${extra || ''}" id="bc${i}"><div class="base">${c ? catchInner(c) : ''}</div><div class="mini"><div class="mstrip"></div></div></div>`;
}
const bc = i => document.getElementById('bc' + i);
const FILL = ['CAT', 'MOUSE', 'MOUSE', 'GLOBE', 'GLOBE', 'TREE', 'TREE', 'BIRD', 'BIRD', 'BIRD', 'YARN', 'YARN', 'YARN', 'BELL', 'BELL', 'BELL', 'PAW', 'PAW', 'PAW', 'PAW'];
function randomCell() {
 const x = Math.random();
 if (x < 0.05) return { sym: 'MINNOW', v: [0.5, 1, 2, 5][(Math.random() * 4) | 0] };
 if (x < 0.06) return { sym: 'WING' };
 return { sym: FILL[(Math.random() * FILL.length) | 0] };
}
function renderGrid(grid) { grid.forEach((col, r) => { reels[r].strip.style.transition = 'none'; reels[r].strip.style.transform = 'none'; reels[r].strip.innerHTML = col.map(c => cellHTML(c)).join(''); }); }
function cellEl(r, row) { return reels[r].strip.children[row]; }

function renderJps() {
 $('#jps').innerHTML = ['GRAND', 'MAJOR', 'MINOR', 'MINI'].map(k => `<div class="jp ${k.toLowerCase()}"><b>${k}</b><span>${short(E.JACKPOTS[k] * bet())}</span></div>`).join('');
}
let busy = false;
function renderMeters() {
 $('#bal').textContent = fmt(S.bal); $('#left').textContent = have().spins; renderPad();
 $('#turboBtn').classList.toggle('on', S.turbo);
 $('#sndBtn').classList.toggle('on', S.sound); $('#sndBtn').textContent = S.sound ? 'Sound on' : 'Sound off';
 $('#spin').textContent = 'Spin';
}
const homeOf = b => { let k = 0; HOMES.forEach((h, i) => { if (b >= h[0]) k = i; }); return k < 3 ? k : 3 + Math.floor((b - HOMES[3][0]) / STAR_EVERY); };
const big = n => '$' + Math.ceil(n).toLocaleString('en-US');
const levelAt = k => k <= 3 ? HOMES[k][0] : HOMES[3][0] + (k - 3) * STAR_EVERY;
const prizeOf = k => HOMES[Math.min(k, 3)][2];
const BOX = `<svg viewBox="0 0 100 100"><path d="M14 44 L50 34 L86 44 V82 L50 94 L14 82Z" fill="#c98d4d" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M14 44 L50 55 L86 44 M50 55 V94" stroke="${OL}" stroke-width="3" fill="none"/><path d="M14 44 L4 58 L40 69 L50 55Z M86 44 L96 58 L60 69 L50 55Z" fill="#e2ab6b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g transform="translate(27,4) scale(.46)">${catHead}</g></svg>`;
function renderPad() {
 const k = homeOf(S.bal), i = Math.min(k, 3), stars = k - i, from = i < 3 ? HOMES[i][0] : HOMES[3][0] + stars * STAR_EVERY, to = i < 3 ? HOMES[i + 1][0] : from + STAR_EVERY;
 $('#pad').innerHTML = `${i ? LV_ART[i] : BOX}<div><b>Pickle's home: ${HOMES[i][1]}${stars ? ` with ${stars} gold star${stars > 1 ? 's' : ''}` : ''}</b><i style="--p:${Math.max(3, (S.bal - from) / (to - from) * 100)}%"></i><span>${big(to - S.bal)} more for ${i < 3 ? 'a ' + HOMES[i + 1][1] : 'a gold star'}${prizeOf(k + 1) ? ' and a real prize' : ''}</span></div><em>Prizes</em>`;
}
// The prizes she has won so far, and the next one to play for. Closing the card continues the game.
let prizeDone = null;
function openPrizes(won) {
 const k = homeOf(S.bal), list = [];
 for (let i = 1; i <= Math.max(3, k + 1); i++) if (prizeOf(i)) list.push(i);
 $('#prizeCard').innerHTML = `<h2>${won ? 'You won a prize!' : 'Real prizes'}</h2><p>${won ? 'This one is real. Show me this screen to claim it.' : 'Grow the bank to win these for real.'}</p>` + list.reverse().map(i => {
  const got = i <= k, used = S.claimed[i];
  return `<div class="prize${got ? ' got' : ''}${used ? ' used' : ''}">${LV_ART[Math.min(i, 3)]}<div><b>${prizeOf(i)}</b><span>${i > 3 ? `Gold star ${i - 3}` : HOMES[i][1]} at ${big(levelAt(i))}</span></div>${got ? `<button class="use" data-k="${i}">${used ? 'Used' : 'Mark used'}</button>` : ''}</div>`;
 }).join('') + '<p class="btns"><button class="btn" id="closePrizes">Back to the game</button></p>';
 $('#prizeOv').classList.add('on'); $('#prizeCard').scrollTop = 0;
}
function closePrizes() { $('#prizeOv').classList.remove('on'); if (prizeDone) { const f = prizeDone; prizeDone = null; f(); } }
$('#pad').addEventListener('click', () => openPrizes());
$('#prizeOv').addEventListener('click', e => {
 const k = e.target.dataset.k;
 if (k) { S.claimed[k] = S.claimed[k] ? 0 : 1; save(); e.target.textContent = S.claimed[k] ? 'Used' : 'Mark used'; e.target.closest('.prize').classList.toggle('used', !!S.claimed[k]); }
 else if (e.target.id === 'closePrizes' || (e.target.id === 'prizeOv' && !prizeDone)) closePrizes();
});
async function moveIn(before) {
 const k = homeOf(S.bal); if (k <= homeOf(before)) return;
 sfx.golden(); coins(60); cat('wow'); say('For me?!', 3000);
 await banner(k > 3 ? 'New gold star!' : HOMES[k][1] + '!', k > 3 ? "Your bank just added a gold star to Pickle's Golden Palace." : `Your bank just hit ${fmt(HOMES[k][0])}. Pickle is moving in!`, 4000);
 let won = false; for (let i = homeOf(before) + 1; i <= k; i++) if (prizeOf(i)) won = true;
 if (won) { openPrizes(true); await new Promise(res => { prizeDone = res; }); }
}
const msg = t => { $('#msg').textContent = t; };
const pill = t => { $('#betPill').textContent = t; };
let bubbleT;
function say(t, ms) { const b = $('#bubble'); b.textContent = t; b.classList.add('on'); clearTimeout(bubbleT); bubbleT = setTimeout(() => b.classList.remove('on'), ms || 1600); }
function cat(cls) { const h = $('#hero'); h.classList.remove('cheer', 'wow'); void h.offsetWidth; h.classList.add(cls); }
function setGames(bs) { $('#respins').innerHTML = `<span class="fg">Free games left: ${bs.games}</span>`; }
function coins(n) {
 const box = $('#coins');
 for (let i = 0; i < n; i++) {
  const c = document.createElement('i');
  c.style.left = Math.random() * 100 + 'vw';
  c.style.animationDuration = 1.6 + Math.random() * 1.6 + 's';
  c.style.animationDelay = Math.random() * 0.8 + 's';
  box.appendChild(c); setTimeout(() => c.remove(), 4200);
 }
}
let bannerDone = null;
function banner(t, s, ms) {
 $('#bT').textContent = t; $('#bS').textContent = s || '';
 const ov = $('#bannerOv'); ov.classList.add('on');
 return new Promise(res => {
  const end = () => { ov.classList.remove('on'); bannerDone = null; res(); };
  bannerDone = end; setTimeout(() => bannerDone === end && end(), ms || 2000);
 });
}
$('#bannerOv').addEventListener('click', () => bannerDone && bannerDone());

/* ---------- reels ---------- */
const T = () => (S.turbo ? 0.45 : 1);
let rolling=null;
function beginRoll(){
 const pending=new Set(),sounds=[],effects=[];
 const roll={fast:false,sounds,effects,
 delay(ms){
  return new Promise(done=>{
   const finish=()=>{clearTimeout(timer);pending.delete(finish);done()};
   const timer=setTimeout(finish,ms);pending.add(finish);
  });
 },
 skip(){
  if(roll.fast)return;
  roll.fast=true;
  effects.forEach(clearTimeout);
  sounds.forEach(s=>{try{s.stop()}catch{}});
  document.querySelectorAll('.strip.blur,.mstrip.blur').forEach(el=>{el.style.transition='none';el.style.transform='translateY(0)'});
  for(const finish of pending)finish();
  sfx.stop();
 },
 end(){
  effects.forEach(clearTimeout);
  if(rolling===roll)rolling=null;
  $('#spin').disabled=true;
 }
 };
 rolling=roll;$('#spin').disabled=false;
 return roll;
}

async function animateReels(grid) {
 const roll=beginRoll();
 const ch = cellH(), jobs = [], stops = [];
 let stopAt = 0, minnows = 0;
 for (let r = 0; r < 5; r++) {
  const antic = minnows >= 2;
  const gap = ((r ? 230 : 600) + (antic ? 1200 : 0)) * T();
  const startAntic = stopAt;
  stopAt += gap + (r ? 75 : 300); stops.push(stopAt);
  const K = Math.max(8, Math.round(stopAt / 70));
  const { el, strip } = reels[r];
  let html = grid[r].map(c => cellHTML(c)).join('');
  for (let k = 0; k < K; k++) html += cellHTML(randomCell());
  strip.innerHTML = html; strip.classList.add('blur');
  strip.style.transition = 'none'; strip.style.transform = `translateY(${-K * ch}px)`;
  void strip.offsetHeight;
  strip.style.transition = `transform ${stopAt}ms cubic-bezier(.15,.55,.25,1.03)`;
  strip.style.transform = 'translateY(0)';
  if (antic) roll.effects.push(setTimeout(() => { el.classList.add('antic'); msg('Come on, minnow!'); sfx.antic(); }, startAntic));
  const col = grid[r];
  jobs.push(roll.delay(stopAt).then(() => {
   el.classList.remove('antic'); strip.classList.remove('blur');
   while (strip.children.length > 3) strip.lastChild.remove();
   if(!roll.fast)sfx.stop();
   col.forEach((c, row) => { if (c.sym === 'MINNOW') { sfx.bloop(); strip.children[row].classList.add('pop'); } });
  }));
  minnows += col.filter(c => c.sym === 'MINNOW').length;
 }
 sfx.spinTicks(stops);
 await Promise.all(jobs);roll.end();
}

const NAMES = { CAT: 'Pickles', MOUSE: 'Mice', GLOBE: 'Treat globes', TREE: 'Cat trees', BIRD: 'Cardinals', YARN: 'Yarn', BELL: 'Bells', PAW: 'Paws' };
if (XMAS) Object.assign(NAMES, { MOUSE: 'Gingerbread', GLOBE: 'Snow globes', TREE: 'Christmas trees', YARN: 'Ornaments', PAW: 'Candy canes' });
async function countUp(amount) {
 const steps = Math.min(40, 8 + Math.round(amount / bet()) * 2), dur = Math.min(2600, 300 + amount / bet() * 60) * T();
 const start = S.bal;
 for (let i = 1; i <= steps; i++) {
  const v = amount * i / steps;
  $('#win').textContent = fmt(v); $('#bal').textContent = fmt(start + v);
  if (i % 2) sfx.coin();
  await wait(dur / steps);
 }
 S.bal = start + amount; S.owed = Math.max(0, S.owed - amount); save(); renderMeters();
 await moveIn(start);
}
async function payout(amount) {
 S.stats.won += amount; S.stats.best = Math.max(S.stats.best, amount);
 const x = amount / bet();
 if (x >= 15) {
  sfx.fanfare(); cat('wow'); coins(x >= 50 ? 60 : 30); say('Pickle is rich!', 2400);
  banner(x >= 100 ? 'Epic win!' : x >= 40 ? 'Mega win!' : 'Big win!', fmt(amount), 2600 * T());
 } else if (x >= 1) { sfx.win(); cat('cheer'); say(['Mrrp!', 'Purrfect!', 'Nice!', 'Mew!'][(Math.random() * 4) | 0]); }
 else sfx.win();
 await countUp(amount);
}

/* ---------- spin ---------- */
// One-day surprise: with all five puzzles solved that day, the very last spin starts a bonus holding a Major coin. Happens once.
const GIFT = '2026-12-26';
function giftNow() {
 const d = new Date(), z = n => String(n).padStart(2, '0');
 if (S.gifted === GIFT || `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}` !== GIFT) return false;
 if (wonToday() < 5 || have().spins !== 1) return false;
 S.gifted = GIFT; return true;
}
function giftSpin() { let r; do r = E.spin(); while (r.minnows !== 3 || r.gold || r.wheel); return r; }
async function spin() {
 if (busy) return;
 if (!have().spins) return outOfSpins();
 busy = true; audio(); sfx.press(); $('#spin').disabled = true;
 const gift = giftNow(), res = gift ? giftSpin() : E.spin(), win = res.pay * bet();
 S.used++; S.stats.spins++; S.owed += win;
 if (res.wheel) S.next.push({ t: 'wheel', oi: E.spinWheel() });
 if (res.trigger) S.next.push({ t: 'bonus', bs: Object.assign(E.startBonus(res.grid), gift && { major: true }) });
 save();
 $('#win').textContent = fmt(0); renderMeters(); msg('Spinning…');
 await animateReels(res.grid);
 if (win > 0) {
  res.wins.forEach(w => w.cells.forEach(([r, row]) => cellEl(r, row).classList.add('win')));
  const top = res.wins.slice().sort((a, b) => b.pay - a.pay)[0];
  msg(`${top.n}× ${NAMES[top.sym]}${top.ways > 1 ? ` (${top.ways} ways)` : ''}${res.wins.length > 1 ? ` + ${res.wins.length - 1} more` : ''} · ${fmt(win)}`);
  await payout(win);
 } else if (!res.trigger && !res.wheel) msg(res.minnows === 2 ? 'So close! Two minnows.' : res.wings === 1 ? 'One chicken wing… two spins the wheel!' : 'Spin again!');
 await runNext();
 idle();
}
async function runNext() {
 while (S.next.length) { const x = S.next[0]; if (x.t === 'wheel') await wheelBonus(x); else await bonus(x.bs); }
}
function idle() {
 busy = false; $('#spin').disabled = false; renderMeters();
 if (!have().spins) setTimeout(() => !busy && !chooser.open && outOfSpins(), 1600);
}
function outOfSpins() {
 const n = 5 - wonToday();
 $('#oT').textContent = 'Out of spins!';
 $('#oS').textContent = n > 0 ? `${n} ${n > 1 ? 'puzzles are' : 'puzzle is'} still waiting today. Each win earns ${SPINS.EACH} more spins, and solving all five adds ${SPINS.ALL} more plus the prize wheel.` : `You solved everything today. ${fmt(S.bal)} is safe in the bank, and tomorrow's puzzles bring more spins.`;
 $('#oB').textContent = n > 0 ? 'Go solve one' : 'Back to the puzzles';
 $('#outOv').classList.add('on');
}
// Opening the machine: finish anything that was interrupted, then play the wheel earned by solving all five.
async function arrive() {
 if (busy) return; busy = true; $('#spin').disabled = true;
 if (S.owed) { const b = S.bal; S.bal += S.owed; msg(`Pickle saved your last win: ${fmt(S.owed)}`); S.owed = 0; save(); renderMeters(); await moveIn(b); }
 await runNext();
 while (have().wheels) { S.wheeled++; S.next.push({ t: 'wheel', oi: E.spinWheel(), daily: 1 }); save(); await runNext(); }
 busy = false; $('#spin').disabled = false; renderMeters();
 if (have().spins) msg(`${have().spins} free ${have().spins > 1 ? 'spins' : 'spin'}. Good luck!`); else outOfSpins();
}

/* ---------- Minnow Madness bonus: free games ---------- */
function catchTotal(bs) { return bs.cells.reduce((a, c) => a + (c ? E.cellWin(c) : 0), 0) * bet(); }
let spinWaiter = null;
function waitSpin() {
 return new Promise(res => {
  spinWaiter = res; $('#spin').disabled = false; $('#spin').classList.add('ready');
 });
}
function pressSpin() {
 if(chooser.open)return;
 if(rolling){rolling.skip();return;}
 if (spinWaiter) { const f = spinWaiter; spinWaiter = null; audio(); sfx.press(); f(); return; }
 spin();
}
// What passes by on a spot's little reel: shiny minnows with prizes, chicken wings, and empty water.
function mitem(sym, v) {
 if (sym === 'MINNOW' || sym === 'GOLD') return `<div class="mitem mn${sym === 'GOLD' ? ' gold' : ''}">${SYM[sym]}${v ? `<b class="val">${v}</b>` : ''}</div>`;
 if (sym === 'WING') return `<div class="mitem">${SYM.WING}</div>`;
 return `<div class="mitem"></div>`;
}
function fillerItem() {
 const x = Math.random();
 if (x < 0.28) return mitem('MINNOW', Math.random() < 0.06 ? ['MINI', 'MINOR', 'MAJOR'][(Math.random() * 3) | 0] : short([0.5, 1, 2, 3, 5, 8, 10][(Math.random() * 7) | 0] * bet()));
 if (x < 0.40) return mitem('WING');
 return mitem(null);
}
async function playFreeGame(bs) {
 const roll=beginRoll();
 const ev = E.freeGame(bs); save();
 const ch = cellH(), jobs = [], stops = [];
 for (let i = 0; i < 15; i++) {
  const r = (i / 3) | 0, row = i % 3;
  const stop = (520 + r * 210 + row * 60) * T() + 300 + r*75;
  stops.push(stop);
  const el = bc(i), strip = el.querySelector('.mstrip'), l = ev.land[i];
  const K = Math.max(7, Math.round(stop / 75));
  const c = bs.cells[i];
  let html = l ? mitem(l.sym, l.act === 'new' ? (c.jp || short(c.v * bet())) : '') : mitem(null);
  for (let k = 0; k < K; k++) html += fillerItem();
  strip.innerHTML = html; strip.classList.add('blur'); el.classList.add('spinning');
  strip.style.transition = 'none'; strip.style.transform = `translateY(${-K * ch}px)`;
  void strip.offsetHeight;
  strip.style.transition = `transform ${stop}ms cubic-bezier(.15,.55,.25,1.04)`;
  strip.style.transform = 'translateY(0)';
  jobs.push(roll.delay(stop).then(() => landSpot(i, l, bs, row === 2)));
 }
 sfx.spinTicks(stops);
 await Promise.all(jobs);roll.end();
 return ev;
}
async function landSpot(i, l, bs, colDone) {
 const el = bc(i), strip = el.querySelector('.mstrip');
 strip.classList.remove('blur'); el.classList.remove('spinning');
 if (colDone&&!rolling.fast) sfx.stop();
 if (!l) { strip.innerHTML = ''; return; }
 const c = bs.cells[i];
 if (l.act === 'new' || l.act === 'gold') {
  sfx.bloop();
  el.outerHTML = bcellHTML(i, c, 'pop');
  pill(bs.cells.filter(Boolean).length+' catches');
  return;
 }
 // upgrade: the minnow or wing drops into the catch, then the catch moves up the ladder
 strip.firstElementChild.classList.add('slam');
 if(!rolling.fast)await rolling.delay(320 * T());
 el.outerHTML = bcellHTML(i, c, 'pop burst');
 sfx.upgrade(c.lvl); flashStep(c.lvl); say(E.LEVELS[c.lvl].name + '!');
 pill(bs.cells.filter(Boolean).length+' catches');
}
async function bonus(bs) {
 // Preserve the prizes already drawn in a pre-update bonus, including locked jackpot fish.
 if(bs.done && !bs.settled){bs.settled=true;save();}

 if (!bs.seen) { bs.seen = 1; S.stats.bonuses++; if (bs.goldSeen) S.stats.golds++; save(); }
 await wait(400 * T());
 sfx.fanfare(); sfx.meow(); cat('wow'); say('MINNOWS!!', 2500);
 await banner(bs.played ? 'Welcome back!' : `${bs.total} free games!`, 'Press Spin for each game. Every new minnow sticks AND gives you +1 free game. A minnow or chicken wing landing on a catch upgrades it: Cat Bed ×2, Cat Condo ×4, Golden Palace ×8!', 3800);
 $('#cab').classList.add('bonus');
 for (let r = 0; r < 5; r++) {
  const st = reels[r].strip; st.style.transition = 'none'; st.style.transform = 'none';
  st.innerHTML = [0, 1, 2].map(row => bcellHTML(r * 3 + row, bs.cells[r * 3 + row])).join('');
 }
 pill(bs.cells.filter(Boolean).length+' catches'); setGames(bs);
 if (bs.goldSeen) await goldenShow(bs);
 while (!bs.done) {
  msg(`Free game ${bs.played + 1} of ${bs.total}: press Spin!`);
  await waitSpin();
  $('#spin').disabled = true; $('#spin').classList.remove('ready');
  msg('Here fishy fishy…');
  const before = bs.cells.filter(Boolean).length;
  const ev = await playFreeGame(bs);
  setGames(bs);
  if (ev.extra) {
   const el = $('#respins'); el.classList.remove('reset'); void el.offsetWidth; el.classList.add('reset');
   sfx.fanfare(); say(`+${ev.extra} free game${ev.extra > 1 ? 's' : ''}!`, 1800);
  }
  if (ev.goldNow) await goldenShow(bs);
  const nNew = bs.cells.filter(Boolean).length - before, nUp = ev.land.filter(l => l && l.act === 'upgrade').length;
  msg(nNew || nUp ? [nNew ? `${nNew} new minnow${nNew > 1 ? 's' : ''} (+${ev.extra} free game${ev.extra > 1 ? 's' : ''})` : '', nUp ? `${nUp} upgrade${nUp > 1 ? 's' : ''}` : ''].filter(Boolean).join(' + ') + '!' : 'No catch that time.');
  if (nNew || nUp) cat('cheer');
  await wait(650 * T());
 }
 $('#spin').classList.remove('ready');
 await wait(400 * T());
 await collect(bs);
 const tot = E.bonusTotal(bs);
 if (bs.grand) {
  const jp='GRAND';
  sfx.golden(); coins(jp === 'GRAND' ? 120 : 40);
  await banner(jp + ' jackpot!', fmt(E.JACKPOTS[jp] * bet()), 2600);
 }
 const amount = tot.total * bet();
 S.next.shift(); S.owed += amount; save();
 pill('Catch ' + short(amount));
 await payout(amount);
 msg(`Minnow Madness paid ${fmt(amount)}!`);
 await wait(1400 * T());
 $('#cab').classList.remove('bonus'); pill('$10 a spin'); $('#respins').innerHTML = '';
 const fresh = E.spin().grid.map(col => col.map(c => (c.sym === 'MINNOW' || c.sym === 'WING' ? { sym: 'PAW' } : c)));
 renderGrid(fresh);
}
async function goldenShow(bs) {
 sfx.golden(); coins(50); cat('wow'); say('GOLDEN MINNOW!', 3000);
 await banner('Golden minnow!', 'Every catch jumps to the Golden Palace ×8, and so does every minnow that lands after it!', 3200);
 for (let i = 0; i < 15; i++) {
  const c = bs.cells[i];
  if (c && !c.jp) { bc(i).outerHTML = bcellHTML(i, c, 'pop burst'); sfx.upgrade(3); await wait(160); }
 }
 flashStep(3); pill(bs.cells.filter(Boolean).length+' catches');
}

/* ---------- prize wheel ---------- */
const SEGS = [0, 3, 1, 5, 4, 0, 2, 6, 4, 1, 7, 8];            // which WHEEL outcome each slice shows
const SEGC = ['#7a3df0', '#ff7a1a', '#14a89a', '#3fbf2a', '#2f7fe0', '#d6246e', '#7a3df0', '#2f7fe0', '#ff7a1a', '#14a89a', '#d61a2a', '#e8a800'];
const segLabel = k => { const o = E.WHEEL[k]; return o.k === 'cash' ? [short(o.v * bet())] : o.k === 'jp' ? [o.label, 'Jackpot'] : o.k === 'super' ? ['Super', 'Madness'] : o.k === 'bonus' ? ['Minnow', 'Madness'] : ['Golden', 'minnow']; };
let wheelRot = 0;
function drawWheel() {
 const pt = (a, r) => [(r * Math.sin(a * Math.PI / 180)).toFixed(2), (-r * Math.cos(a * Math.PI / 180)).toFixed(2)];
 let g = '';
 SEGS.forEach((k, j) => {
  const a0 = pt(j * 30 - 15, 100), a1 = pt(j * 30 + 15, 100), lab = segLabel(k);
  g += `<path d="M0,0 L${a0} A100,100 0 0 1 ${a1}Z" fill="${SEGC[j]}" stroke="#5a2400" stroke-width="2"/>`;
  g += `<g transform="rotate(${j * 30}) translate(0,-60) rotate(-90)">${lab.map((t, i) => `<text x="0" y="${(i - (lab.length - 1) / 2) * 13 + 5}" text-anchor="middle" font-family="Luckiest Guy" font-size="${lab.length > 1 ? 12 : 17}" fill="#fff" stroke="#3a1400" stroke-width="3" paint-order="stroke">${t}</text>`).join('')}</g>`;
 });
 const bulbs = Array.from({ length: 24 }, (_, i) => { const [x, y] = pt(i * 15, 106); return `<circle class="bulb ${i % 2 ? 'b2' : ''}" cx="${x}" cy="${y}" r="3.6" fill="#ffb000"/>`; }).join('');
 $('#wheelSvg').innerHTML = `<defs><radialGradient id="gShine" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <circle r="112" fill="#b87700" stroke="#3a1a00" stroke-width="3"/><circle r="109" fill="none" stroke="#fff3a8" stroke-width="2"/>${bulbs}
  <g id="wrot" style="transform:rotate(${wheelRot}deg)">${g}</g><circle r="100" fill="url(#gShine)" pointer-events="none"/>`;
}
async function wheelBonus(x) {
 sfx.fanfare(); cat('wow'); say('Wheel time!', 2500);
 await banner('Prize wheel!', x.daily ? 'You solved all five puzzles in one day. This one is on Pickle!' : 'Two chicken wings in one spin! Spin the wheel.', 2600);
 const oi = x.oi, o = E.WHEEL[oi];
 const segs = SEGS.map((v, j) => (v === oi ? j : -1)).filter(j => j >= 0);
 const j = segs[(Math.random() * segs.length) | 0];
 drawWheel(); $('#wres').textContent = ''; $('#hub').disabled = false;
 $('#wheelOv').classList.add('on');
 await new Promise(res => { const go = () => { $('#hub').removeEventListener('click', go); res(); }; $('#hub').addEventListener('click', go); });
 S.stats.wheels++; S.next.shift();
 if (o.k === 'cash') S.owed += o.v * bet(); else if (o.k === 'jp') S.owed += E.JACKPOTS[o.jp] * bet(); else S.next.unshift({ t: 'bonus', bs: E.startBonusSeeded(o.k) });
 save();
 $('#hub').disabled = true; audio(); sfx.press();
 wheelRot = Math.ceil(wheelRot / 360) * 360 + 360 * 6 - j * 30 + (Math.random() * 18 - 9);
 $('#wrot').style.transform = `rotate(${wheelRot}deg)`;
 for (let t = 0, d = 40; t < 4900; t += d, d *= 1.08) setTimeout(sfx.tick, t);
 await wait(5200);
 sfx.stop();
 const name = o.k === 'cash' ? short(o.v * bet()) : o.k === 'jp' ? o.label + ' jackpot!' : o.k === 'super' ? 'Super Madness!' : o.k === 'bonus' ? 'Minnow Madness!' : 'GOLDEN MINNOW!';
 $('#wres').textContent = name; sfx.win(); coins(20);
 await wait(1800);
 $('#wheelOv').classList.remove('on');
 if (o.k === 'cash') { msg(`Wheel paid ${fmt(o.v * bet())}`); await payout(o.v * bet()); }
 else if (o.k === 'jp') { sfx.golden(); coins(40); await banner(o.label + ' jackpot!', fmt(E.JACKPOTS[o.jp] * bet()), 2600); await payout(E.JACKPOTS[o.jp] * bet()); }
}

/* ---------- info ---------- */
function openInfo() {
 const b = bet(), st = S.stats;
 $('#infoCard').innerHTML = `
  <h2>How it works</h2>
  <h3>Earning spins</h3>
  <p>Every puzzle you solve on its own day earns <b>${SPINS.EACH} spins</b>. Solve all five in a day for <b>${SPINS.ALL} more</b> and a guaranteed turn on the <b>prize wheel</b>. Spins you don't use are saved, and spinning never costs anything from your bank.</p>
  <h3>Pickle's home</h3>
  <p>Your bank never resets. Pickle moves into a Cat Bed at ${fmt(HOMES[1][0])}, a Cat Condo at ${fmt(HOMES[2][0])} and the Golden Palace at ${fmt(HOMES[3][0])}. After that, every ${big(STAR_EVERY)} adds a gold star.</p>
  <p>The Cat Condo, the Golden Palace and every gold star come with a <b>real prize</b>. Tap Pickle's home to see them.</p>
  <h3>Winning</h3>
  <p>243 ways to win. Match 3 or more of a symbol on neighboring reels, starting from the left reel. <b>Pickle</b> is wild and stands in for every symbol except minnows and chicken wings. Pays shown are for each way.</p>
  <div class="pays">${E.PAY_SYMS.map(s => `<div class="pay">${SYM[s]}<div>${NAMES[s]}<br>5× ${short(E.PAYS[s][2] * b)} · 4× ${short(E.PAYS[s][1] * b)}<br>3× ${short(E.PAYS[s][0] * b)}</div></div>`).join('')}</div>
  <h3>Minnow Madness bonus</h3>
  <div class="pay" style="margin-bottom:8px">${SYM.MINNOW}<div>Land 3 or more minnows anywhere to start the bonus. Minnows pay cash. Upgraded catches can reveal jackpot coins.</div></div>
  <p>You get <b>free games</b>: 6 for 3 minnows, 8 for 4, 10 for 5. Press Spin for each one and watch every spot spin. Every new minnow that lands sticks for the rest of the bonus and gives you <b>+1 free game</b>, so a last spin with 3 minnows means 3 more spins. Fill all 15 spots for the <b>Grand</b> jackpot (${fmt(E.JACKPOTS.GRAND * b)}).</p>
  <p>Pickle swipes each prize open after the last free game. Cash values include all upgrades.</p><h3>Upgrading a catch</h3>
  <p>During the bonus, a minnow or a chicken wing can land on a spot that already has a catch. That upgrades it one step up the ladder and multiplies its cash:</p>
  <div class="pays">${E.LEVELS.map((L, i) => `<div class="pay">${LV_ART[i]}<div>${L.name}<br>×${L.mult} cash</div></div>`).join('')}</div>
  <p>Cat Beds, Condos and Palaces can reveal a jackpot coin instead of cash. Mini is most common, then Minor, Major and Grand. Each higher tier pays at least the largest amount in any lower tier on this board, including coins. A coin never replaces a larger award.</p>
  <div class="pay" style="margin:8px 0">${SYM.GOLD}<div><b>Golden minnow</b> (ultra rare): every catch jumps straight to the Golden Palace ×8.</div></div>
  <h3>Prize wheel</h3>
  <div class="pay" style="margin-bottom:8px">${SYM.WING}<div>Land 2 or more chicken wings in one spin to spin the prize wheel: cash, jackpots, Minnow Madness, Super Madness (8 free games, starting with 4 catches already at Cat Bed), or the golden minnow.</div></div>
  <h3>The odds</h3>
  <p>Every spin is completely independent, and about half of them win something. On average, Minnow Madness starts about once every 80 spins and the prize wheel about once every 315, on top of the wheel you get for solving all five. Those are only averages: dry streaks and back-to-back bonuses both happen.</p>
  <h3>Your stats</h3>
  <div class="stats"><div><b>${st.spins.toLocaleString()}</b>spins</div><div><b>${st.wheels}</b>prize wheels</div><div><b>${st.bonuses}</b>bonuses</div>
   <div><b>${short(S.bal)}</b>in the bank</div><div><b>${short(st.won)}</b>won</div><div><b>${short(st.best)}</b>best win</div></div>
  <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"><button class="btn" id="closeInfo">Back to the game</button></p>`;
 $('#infoOv').classList.add('on');
}
$('#infoOv').addEventListener('click', e => {
 if (e.target.id === 'closeInfo' || e.target.id === 'infoOv') $('#infoOv').classList.remove('on');
});

/* ---------- controls ---------- */
$('#spin').addEventListener('click', pressSpin);
$('#turboBtn').addEventListener('click', () => { S.turbo = !S.turbo; renderMeters(); save(); });
$('#sndBtn').addEventListener('click', () => { S.sound = !S.sound; audio(); renderMeters(); save(); });
$('#infoBtn').addEventListener('click', openInfo);
$('#oC').addEventListener('click', () => $('#outOv').classList.remove('on'));
addEventListener('pageshow', e => { if (e.persisted) { renderMeters(); arrive(); } });
document.addEventListener('keydown', e => {
 if(chooser.open)return;
 if (e.code === 'Space' && !e.repeat && !document.querySelector('.ov.on')) { e.preventDefault(); pressSpin(); }
 if (e.key === 'Escape') document.querySelectorAll('.ov.on').forEach(o => o !== $('#bannerOv') && o !== $('#wheelOv') && (o === $('#prizeOv') ? closePrizes() : o.classList.remove('on')));
});

function showCatch(cell,c,prize){
 const amount=fmt(prize);
 cell.innerHTML='<div class="keptArt">'+LV_ART[c.lvl]+'</div><span class="rankBadge">×'+E.LEVELS[c.lvl].mult+'</span>'+
 (c.jp?'<span class="coinName">'+c.jp+'</span>':'')+
 '<strong class="'+(amount.length>8?'wide':amount.length>6?'long':'')+'">'+amount+'</strong>';
}
async function spinMystery(cell,c,prize,reduced){
 const stage=document.createElement('div');
 stage.className='mystery';
 stage.innerHTML='<div class="coinStage"><div class="coinDisc"><b>?</b></div></div><div class="coinCaption" role="status">Mystery jackpot</div>';
 document.body.append(stage);
 const disc=stage.querySelector('.coinDisc'),caption=stage.querySelector('.coinCaption');
 const origin=()=>{
  const r=cell.getBoundingClientRect();
  return 'translate('+(r.left+r.width/2-innerWidth/2)+'px,'+(r.top+r.height/2-innerHeight/2)+'px) scale(.14)';
 };
 const motion=async(el,frames,duration,easing='ease-out')=>{
  const animation=el.animate(frames,{duration,easing,fill:'forwards'});
  await animation.finished;
 };
 if(!reduced)await motion(disc,[{transform:origin()},{transform:'none'}],540);
 const duration=reduced?1100:2850;
 if(on()){
  const t=now();
  for(let i=0;i<12;i++)click(t+duration/1000*(1-Math.sqrt(1-i/12)),2300+i*110,4,.23,.06);
 }
 if(reduced)await wait(duration);
 else await motion(disc,[{transform:'rotateY(0deg)'},{transform:'rotateY(2160deg)'}],duration,'cubic-bezier(.2,.5,.5,1)');
 await wait(420);
 disc.classList.add('resolved',c.jp);
 disc.querySelector('b').textContent=c.jp;
 caption.textContent=fmt(prize);
 sfx.golden();coins(c.jp==='GRAND'?90:24);
 if(!reduced)disc.animate([{scale:1.18,filter:'brightness(2)'},{scale:1,filter:'brightness(1)'}],400);
 await wait(1750);
 if(!reduced)await motion(disc,[{transform:'none'},{transform:origin()}],460,'ease-in');
 stage.remove();
 showCatch(cell,c,prize);
}
async function flyPrize(cell,amount,value,reduced,jp){
 const start=cell.querySelector('strong').getBoundingClientRect(),end=amount.getBoundingClientRect();
 const x=start.left+start.width/2,y=start.top+start.height/2;
 const dx=end.left+end.width/2-x,dy=end.top+end.height/2-y;
 cell.classList.add('sending');
 if(!reduced){
  const flying=document.createElement('div');
  flying.className='flyingCash';
  flying.textContent='+'+fmt(value);
  flying.style.left=x+'px';flying.style.top=y+'px';
  document.body.append(flying);
  const frame=(x,y,s)=>({transform:'translate(-50%,-50%) translate('+x+'px,'+y+'px) scale('+s+')'});
  const flight=flying.animate([frame(0,0,.7),{...frame(dx*.25,dy*.45,1.18),offset:.42},frame(dx,dy,.82)],{duration:(jp?820:640)*(S.turbo?.72:1),easing:'ease-in-out'});
  try{await flight.finished}finally{flying.remove()}
 }else await wait(220);
 cell.classList.remove('sending');
}
async function collect(bs, demo=false) {
 const board=$('.window'), cab=$('#cab');
 const prizes=bs.cells.map((c,i)=>c&&({c,i})).filter(Boolean);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const speed=reduced?.32:T();
 const swipeMs=reduced?380:S.turbo?940:1200;
 const actor=document.createElement('div');
 actor.className='pounce';
 board.append(actor);
 cab.classList.add('finale');
 $('#respins').innerHTML='';
 const title=$('#tally');
 title.innerHTML='<small></small><strong></strong>';
 const label=title.firstChild, amount=title.lastChild;
 label.textContent=demo?'PREVIEW • NO CREDITS':'PICKLE’S CATCH';
 amount.textContent=fmt(0);
 msg('Here comes Pickle!');pill(demo?'Preview':'Collecting');
 sfx.meow();
 await wait(1000*speed);
 let total=0;
 for(const [level,tier] of E.LEVELS.entries()){
  const group=prizes.filter(({c})=>c.lvl===level);
  if(!group.length)continue;
  const heading='×'+tier.mult+' '+tier.name;
  group.forEach(({i})=>bc(i).classList.add('target'));
  msg(heading+' • '+group.length+(group.length===1?' catch':' catches'));
  for(const [k,{i}] of group.entries()){
   const cell=bc(i), d=i<6?-1:1;
   label.textContent=(demo?'PREVIEW • ':'')+heading+'  •  '+(k+1)+' / '+group.length;
   const box=board.getBoundingClientRect(), rect=cell.getBoundingClientRect();
   actor.style.left=(rect.left+rect.width/2-box.left)/box.width*100+'%';
   actor.style.top=(rect.top+rect.height/2-box.top)/box.height*100+'%';
   if(!reduced){
    const pose=(x,y,a,s)=>'translate('+(-50+d*x)+'%,'+y+'%) scaleX('+d+') rotate('+a+'deg) scale('+s+')';
    actor.animate([{opacity:0,transform:pose(-79,-23,-18,.7)},{opacity:1,transform:pose(-58,-60,-15,1),offset:.26},{opacity:1,transform:pose(-42,-48,7,1.08),offset:.48},{opacity:1,transform:pose(-42,-44,9,1.04),offset:.66},{opacity:0,transform:pose(-61,-12,22,.78)}],{duration:swipeMs});
   }
   await wait(swipeMs*.4);
   if(on())click(now(),2100,.45,.55,.22);
   await wait(swipeMs*.08);
   cell.classList.add('swiped');
   await wait(swipeMs*.52);
  }
  // Leave the claw marks visible in silence before opening the tier.
  await wait(1200);
  let subtotal=0;
  for(const {c,i} of group){
   const cell=bc(i),prize=E.cellWin(c)*bet();
   subtotal+=prize;
   cell.classList.remove('swiped');
   cell.classList.add('opened');
   if(c.jp)cell.innerHTML='<div class="medal">?</div>';
   else showCatch(cell,c,prize);
  }
  const hidden=group.filter(({c})=>c.jp);
  if(hidden.length){
   msg('Mystery jackpot!');
   await wait(450);
   for(const {c,i} of hidden)await spinMystery(bc(i),c,E.cellWin(c)*bet(),reduced);
  }
  msg(heading+'  +'+fmt(subtotal));
  if(on())chime(now(),[392,587,784,1175][level],.16);
  await wait(1050);
  for(const {c,i} of group){
   const cell=bc(i),value=E.cellWin(c)*bet();
   await flyPrize(cell,amount,value,reduced,c.jp);
   total+=value;
   amount.textContent=fmt(total);
   cell.classList.add('banked');
   msg((c.jp||heading)+'  +'+fmt(value));
   if(on()){
    const t=now();
    click(t,4200,4,.17,.025);
    chime(t,1318,.105);chime(t+.065,1976,.085);
    if(c.jp)chime(t+.14,2637,.08);
   }
   if(!reduced)amount.animate([{transform:'scale(1.22)',color:'white'},{transform:'scale(1)'}],280);
   await wait(c.jp?550:240);
  }
  msg(heading+'  +'+fmt(subtotal));
  await wait(1150);
  group.forEach(({i})=>bc(i).classList.remove('target'));
 }
 actor.remove();
 if(bs.grand)amount.textContent=fmt(E.bonusTotal(bs).total*bet());
 label.textContent=demo?'PREVIEW • SAMPLE TOTAL':'TOTAL CATCH';
 sfx.fanfare();coins(24);await wait(1800*speed);
 cab.classList.remove('finale');
}
$('#preview').onclick=async()=>{
 if(busy)return;
 busy=true;audio();$('#spin').disabled=true;
 const prev=reels.map(r=>r.strip.innerHTML);
 const cells=Array(15).fill(null);
 [1,3,8,10,12,14,6].forEach((i,k)=>cells[i]={sym:'MINNOW',lvl:[0,1,0,2,3,0,1][k],v:[1,1.5,2,2,2,1.5,2][k],jp:k===3?'MINI':undefined});
 reels.forEach((r,n)=>r.strip.innerHTML=cells.slice(n*3,n*3+3).map((c,j)=>bcellHTML(n*3+j,c)).join(''));
 await collect({cells},true);
 reels.forEach((r,n)=>r.strip.innerHTML=prev[n]);
 busy=false;$('#spin').disabled=false;msg('Preview complete');pill('$10 a spin');
};

/* ---------- start ---------- */
renderMeters(); renderJps(); sizeCells();
renderGrid([
 [{ sym: 'MOUSE' }, { sym: 'CAT' }, { sym: 'BIRD' }], [{ sym: 'GLOBE' }, { sym: 'MINNOW', v: 2 }, { sym: 'YARN' }],
 [{ sym: 'TREE' }, { sym: 'CAT' }, { sym: 'WING' }], [{ sym: 'BELL' }, { sym: 'MINNOW', v: 5 }, { sym: 'PAW' }],
 [{ sym: 'BIRD' }, { sym: 'MOUSE' }, { sym: 'GLOBE' }],
]);
setTimeout(() => say(XMAS ? 'Merry Christmas!' : "Hi, I'm Pickle!", 2200), 600);
arrive();
}
