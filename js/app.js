/* Noldy prototype engine: player, bag, checkout demo, member pass. No dependencies. */
(function(){
'use strict';
var TRACKS=[
 {id:'gold',t:'Gold on Sunday',f:'01-gold-on-sunday.mp3',c:'c-gold.webp',d:78,mood:'Trap with church bells'},
 {id:'corner',t:'Corner Store Gospel',f:'02-corner-store-gospel.mp3',c:'c-corner.webp',d:79,mood:'Soul keys, dusty drums'},
 {id:'caller',t:'No Caller ID',f:'03-no-caller-id.mp3',c:'c-caller.webp',d:77,mood:'Sliding 808 drill'},
 {id:'porch',t:'Porch Light',f:'04-porch-light.mp3',c:'c-porch.webp',d:82,mood:'West Coast bounce'},
 {id:'late',t:'Late Checkout',f:'05-late-checkout.mp3',c:'c-late.webp',d:80,mood:'Slow, after midnight'}];
var AP=['S','M','L','XL','2XL'];
var PRODUCTS=[
 {id:'varsity',n:'Oxblood varsity jacket',s:'Varsity',p:240,z:AP,d:'Melton wool body, cream leather sleeves, chenille N on the chest. Cut roomy, so take your usual size.'},
 {id:'hoodie',n:'Arch logo hoodie',s:'Hoodie',p:95,z:AP,d:'Heavyweight brushed fleece with a stitched chenille arch. Boxy body, thick drawcord.'},
 {id:'tee',n:'Roses and rope tour tee',s:'Tour tee',p:48,z:AP,d:'Washed black cotton with a full airbrush-style front print. It gets better every time you wash it.'},
 {id:'jersey',n:'Home court jersey',s:'Jersey',p:85,z:AP,d:'Breathable mesh with stitched twill lettering and gold side stripes.'},
 {id:'sweats',n:'Stacked sweatpants',s:'Sweatpants',p:78,z:AP,d:'Heavy fleece with a baggy leg that stacks over your sneakers. Lettering runs down the left thigh.'},
 {id:'cap',n:'Two-tone snapback',s:'Snapback',p:42,d:'Black wool crown, oxblood flat brim, raised gold embroidery. One size, adjustable.'},
 {id:'pendant',n:'N pendant and rope chain',s:'Chain',p:120,d:'Gold-tone rope chain, 22 inches, with a stone-set N pendant.'},
 {id:'vinyl',n:'Gold vinyl LP',s:'Vinyl',p:38,d:'Five songs pressed on metallic gold 12-inch vinyl in a matte black sleeve.'}];
var CLIPS=[
 {id:'gold',t:'Gold on Sunday',src:'gold.mp4',poster:'h-noir.webp'},
 {id:'late',t:'Late Checkout',src:'late.mp4',poster:'h-velvet.webp'},
 {id:'porch',t:'Porch Light',src:'porch.mp4',poster:'c-porch.webp'}];
var P={ // 24px line icons
 play:'<path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke-linejoin="round"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',
 next:'<path d="M5 5v14l10-7zM19 5v14" fill="currentColor"/>',prev:'<path d="M19 5v14L9 12zM5 5v14" fill="currentColor"/>',
 bag:'<path d="M5 8h14l1 12.5H4zM8.5 10V7a3.500 3.500 0 0 1 7 0v3"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 heart:'<path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/>',
 vol:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>',
 home:'<path d="M4 11l8-7 8 7v9h-5.500v-5.500h-5V20H4z"/>',note:'<path d="M9 18V6l10-2v11.500"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>',
 film:'<rect x="3.500" y="5" width="17" height="14" rx="3"/><path d="M10.500 9.500v5l4-2.500z"/>',shirt:'<path d="M8.500 4L3.500 7l2 4.500 2-1V20h9v-9.500l2 1 2-4.500-5-3a3.500 3.500 0 0 1-7 0z"/>',
 up:'<path d="M6 14.500l6-6 6 6"/>',down:'<path d="M6 9.500l6 6 6-6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>'};
function icon(n,s){return '<svg aria-hidden="true" width="'+(s||20)+'" height="'+(s||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+P[n]+'</svg>'}
function $(s,c){return (c||document).querySelector(s)} function $$(s,c){return Array.from((c||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function by(a,id){return a.find(function(x){return x.id===id})}
function money(n){return '$'+n.toFixed(2)} function price(n){return '$'+n}
function time(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
var mem={};
function load(k,d){try{var v=localStorage.getItem('noldy-'+k);return v==null?d:JSON.parse(v)}catch(e){return k in mem?mem[k]:d}}
function save(k,v){mem[k]=v;try{localStorage.setItem('noldy-'+k,JSON.stringify(v))}catch(e){}}
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var subs={};function on(e,f){(subs[e]=subs[e]||[]).push(f)} function emit(e,v){(subs[e]||[]).forEach(function(f){f(v)})}

/* ---------- toast ---------- */
var toastEl=document.createElement('div');toastEl.className='toast';toastEl.setAttribute('role','status');var tt;
function toast(m){var d=$('dialog[open]');(d||document.body).appendChild(toastEl);toastEl.textContent=m;requestAnimationFrame(function(){toastEl.classList.add('on')});clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove('on')},2600)}

/* ---------- audio ---------- */
var au=new Audio();au.preload='metadata';
var ctx,an,bins,queue=TRACKS.map(function(t){return t.id}),cur=TRACKS[0],started=false;
function audioCtx(){if(!ctx){var C=window.AudioContext||window.webkitAudioContext;if(C)ctx=new C()}if(ctx&&ctx.state==='suspended')ctx.resume();return ctx}
function wire(){ if(an||location.protocol==='file:'||!audioCtx())return;
  an=ctx.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.78;bins=new Uint8Array(an.frequencyBinCount);
  ctx.createMediaElementSource(au).connect(an);an.connect(ctx.destination)}
function setTrack(id){var t=by(TRACKS,id);if(!t)return;cur=t;au.src='media/audio/'+t.f;paint();emit('track',t)}
function play(id){if(id&&(id!==cur.id||!started))setTrack(id);started=true;wire();audioCtx();
  var p=au.play();if(p)p.catch(function(e){if(e.name!=='AbortError')toast('That song could not load. Check your connection and press play again')})}
function toggle(id){if(id&&id!==cur.id)return play(id);au.paused?play():au.pause()}
function step(n){var i=queue.indexOf(cur.id);play(queue[(i+n+queue.length)%queue.length])}
au.addEventListener('ended',function(){step(1)});
['play','pause'].forEach(function(e){au.addEventListener(e,function(){paint();emit('state',!au.paused);if(!au.paused)loop()})});
au.addEventListener('timeupdate',clock);au.addEventListener('loadedmetadata',clock);
function dur(){return isFinite(au.duration)&&au.duration||cur.d}
function clock(){$$('[data-time]').forEach(function(e){e.textContent=time(au.currentTime)});$$('[data-dur]').forEach(function(e){e.textContent=time(dur())});
  $$('[data-seek]').forEach(function(r){if(!r._drag){r.value=au.currentTime/dur()*1000}r.style.setProperty('--v',r.value/10+'%');r.setAttribute('aria-valuetext',time(au.currentTime)+' of '+time(dur()))})}
function paint(){var on_=!au.paused;document.documentElement.classList.toggle('playing',on_);
  $$('[data-play]').forEach(function(b){var me=b.dataset.play===cur.id,l=me&&on_;b.classList.toggle('is-cur',me&&started);b.classList.toggle('is-on',l);b.setAttribute('aria-label',(l?'Pause ':'Play ')+by(TRACKS,b.dataset.play).t);var i=$('.pi',b);if(i)i.innerHTML=icon(l?'pause':'play',i.dataset.s||20)});
  $$('[data-toggle]').forEach(function(b){b.setAttribute('aria-label',on_?'Pause':'Play');var i=$('.pi',b);if(i)i.innerHTML=icon(on_?'pause':'play',i.dataset.s||20);var w=$('.pw',b);if(w)w.textContent=on_?'Pause':(b.dataset.word||'Play')});
  $$('[data-now-title]').forEach(function(e){e.textContent=cur.t});$$('[data-now-mood]').forEach(function(e){e.textContent=cur.mood});
  $$('[data-now-cover]').forEach(function(e){var s='media/img/'+cur.c;if(e.getAttribute('src')!==s)e.src=s});
  if('mediaSession' in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:cur.t,artist:'Noldy Duverly'});likes();clock()}
if('mediaSession' in navigator){navigator.mediaSession.setActionHandler('nexttrack',function(){step(1)});navigator.mediaSession.setActionHandler('previoustrack',function(){step(-1)})}
var looping=false;
function loop(){if(looping)return;looping=true;(function f(){
  var b=0,m=0;if(an){an.getByteFrequencyData(bins);for(var i=1;i<4;i++)b+=bins[i];for(i=12;i<60;i++)m+=bins[i];b/=3*255;m/=48*255}
  if(!calm)document.documentElement.style.setProperty('--bass',b.toFixed(3));emit('frame',{bass:b,mid:m,bins:bins,on:!au.paused});
  if(au.paused){looping=false;document.documentElement.style.setProperty('--bass',0);return}requestAnimationFrame(f)})()}
/* likes */
var liked=load('likes',[]);
function likes(){$$('[data-like]').forEach(function(b){var id=b.dataset.like||cur.id,l=liked.indexOf(id)>-1;b.setAttribute('aria-pressed',l);b.setAttribute('aria-label',(l?'Unlike ':'Like ')+by(TRACKS,id).t)})}

/* ---------- bag ---------- */
var bag=load('bag',[]).filter(function(l){return by(PRODUCTS,l.id)});
function count(){return bag.reduce(function(a,l){return a+l.q},0)} function total(){return bag.reduce(function(a,l){return a+l.q*by(PRODUCTS,l.id).p},0)}
function add(id,z,q){var l=bag.find(function(x){return x.id===id&&x.z===z});l?l.q=Math.min(10,l.q+(q||1)):bag.push({id:id,z:z||'',q:q||1});sync();toast(by(PRODUCTS,id).s+(z?' in '+z:'')+' added to bag');
  $$('[data-bag]').forEach(function(b){b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')})}
function sync(){save('bag',bag);var c=count();$$('[data-count]').forEach(function(e){e.textContent=c;e.hidden=!c});$$('[data-bag]').forEach(function(b){b.setAttribute('aria-label','Open bag, '+c+(c===1?' item':' items'))});if(bagD)drawBag()}
var bagD,mode='bag';
function drawBag(){var h='';
 if(mode==='done')h='<div class="empty"><h3>Order placed</h3><p>This is a prototype, so nothing was charged and nothing will ship. On the live site, your receipt and tracking would show up here</p><button class="btn" data-close>Keep browsing</button></div>';
 else if(!bag.length)h='<div class="empty"><img src="media/img/hoodie.webp" alt="" width="180" height="180"><h3>Nothing in here yet</h3><p>Pick a size on any piece and it lands here</p><button class="btn" data-goshop>See the merch</button></div>';
 else if(mode==='check')h='<div class="lines sum">'+bag.map(function(l){var p=by(PRODUCTS,l.id);return '<p><span>'+l.q+' x '+p.n+(l.z?', '+l.z:'')+'</span><b>'+money(p.p*l.q)+'</b></p>'}).join('')+'<p class="tot"><span>Total</span><b>'+money(total())+'</b></p></div><p class="fine">Demo checkout. Address and payment fields go here on the live site, so no details are needed now</p><button class="btn wide" data-place>Place demo order</button><button class="lnk" data-back>Back to bag</button>';
 else{var s=PRODUCTS.find(function(p){return !p.z&&!bag.some(function(l){return l.id===p.id})});
  h='<div class="lines">'+bag.map(function(l,i){var p=by(PRODUCTS,l.id);return '<div class="line"><img src="media/img/'+p.id+'.webp" alt="" width="84" height="84"><div><b>'+p.n+'</b><span>'+(l.z?'Size '+l.z:'One size')+'</span><div class="qty"><button data-q="'+i+',-1" aria-label="One less '+p.s+'">'+icon('minus',16)+'</button><output>'+l.q+'</output><button data-q="'+i+',1" aria-label="One more '+p.s+'">'+icon('plus',16)+'</button></div></div><div class="lr"><b>'+money(p.p*l.q)+'</b><button class="lnk" data-rm="'+i+'" aria-label="Remove '+p.n+'">Remove</button></div></div>'}).join('')+'</div>'+
  (s?'<div class="also"><img src="media/img/'+s.id+'.webp" alt="" width="64" height="64"><div><span>Goes with it</span><b>'+s.n+', '+price(s.p)+'</b></div><button class="btn sm" data-add="'+s.id+'">Add</button></div>':'')+
  '<div class="foot"><p class="tot"><span>Subtotal</span><b>'+money(total())+'</b></p><button class="btn wide" data-check>Check out</button></div>'}
 $('.dbody',bagD).innerHTML=h;$('h2',bagD).textContent=mode==='check'?'Check out':'Your bag'}
function openBag(){mode='bag';drawBag();$$('dialog[open]').forEach(function(d){d.close()});bagD.showModal()}
function dlg(cls,label){var d=document.createElement('dialog');d.className=cls;d.setAttribute('aria-label',label);document.body.appendChild(d);d.addEventListener('click',function(e){if(e.target===d)d.close()});return d}
/* product dialog */
var prodD,vidD,joinD,pick={};
function openProduct(id){var p=by(PRODUCTS,id);pick={id:id,z:p.z?'':'',q:1};
 prodD.innerHTML='<button class="ic close" data-close aria-label="Close">'+icon('x')+'</button><div class="pimg p-'+id+'"><img src="media/img/'+id+'.webp" alt="'+p.n+'" width="900" height="900"></div><div class="pinfo"><h2>'+p.n+'</h2><p class="pprice">'+price(p.p)+'</p><p>'+p.d+'</p>'+
 (p.z?'<fieldset class="sizes"><legend>Size</legend>'+p.z.map(function(z){return '<label><input type="radio" name="z" value="'+z+'"><span>'+z+'</span></label>'}).join('')+'<p class="err" role="alert" hidden>Pick a size first</p></fieldset>':'')+
 '<button class="btn wide" data-addpick>Add to bag, '+price(p.p)+'</button></div>';prodD.setAttribute('aria-label',p.n);prodD.showModal()}
function openVideo(id){var c=by(CLIPS,id);au.pause();vidD.innerHTML='<button class="ic close" data-close aria-label="Close video">'+icon('x')+'</button><video src="media/video/'+c.src+'" poster="media/img/'+c.poster+'" controls autoplay playsinline></video><h2>'+c.t+'</h2>';vidD.showModal()}
/* member pass */
var me=load('member',null);
function drawJoin(){joinD.innerHTML='<button class="ic close" data-close aria-label="Close">'+icon('x')+'</button>'+(me?
 '<h2>You are in, '+esc(me.n)+'</h2><div class="pass"><span>Noldy Duverly</span><b>'+esc(me.n)+'</b><span>'+(me.p==='year'?'Yearly':'Monthly')+' member</span></div><p>Every song and video on this prototype is already open</p><button class="btn wide" data-close>Back to the music</button><button class="lnk" data-out>Remove this pass</button>':
 '<h2>Make your member pass</h2><p>One day free, then you choose. This is a demo, so there is no payment and your name stays on this device</p><form><label for="mn">Name on the pass</label><input id="mn" name="n" maxlength="22" autocomplete="off" required><fieldset class="sizes plans"><legend>Plan</legend><label><input type="radio" name="p" value="month"'+(plan==='month'?' checked':'')+'><span>Monthly, $6</span></label><label><input type="radio" name="p" value="year"'+(plan==='year'?' checked':'')+'><span>Yearly, $60</span></label></fieldset><button class="btn wide">Make my pass</button></form>')}
var plan='year';function member(){$$('[data-member]').forEach(function(e){e.textContent=me?me.n:'Sign in'})}
function openJoin(p){if(p)plan=p;drawJoin();joinD.showModal()}

/* ---------- shared markup ---------- */
function dock(){var d=document.createElement('div');d.className='dock';d.innerHTML=
 '<section class="player" aria-label="Music player"><input class="seek" data-seek type="range" min="0" max="1000" value="0" aria-label="Seek"><div class="pn"><img data-now-cover src="media/img/'+cur.c+'" alt="" width="52" height="52"><div><b data-now-title></b><span>Noldy Duverly</span></div><button class="ic" data-like="">'+icon('heart')+'</button></div>'+
 '<div class="pc"><button class="ic prev" data-prev aria-label="Previous song">'+icon('prev')+'</button><button class="big" data-toggle><span class="pi" data-s="22"></span></button><button class="ic" data-next aria-label="Next song">'+icon('next')+'</button></div>'+
 '<div class="pt"><span><span data-time>0:00</span> / <span data-dur></span></span><label class="vol">'+icon('vol')+'<input type="range" min="0" max="100" value="'+load('vol',85)+'" aria-label="Volume" data-vol></label></div></section>'+
 '<nav class="tabs" aria-label="Sections"><a href="#top">'+icon('home',22)+'Home</a><a href="#music">'+icon('note',22)+'Music</a><a href="#videos">'+icon('film',22)+'Videos</a><a href="#merch">'+icon('shirt',22)+'Merch</a><button data-bag>'+icon('bag',22)+'Bag<i data-count hidden></i></button></nav>';document.body.appendChild(d)}
function sizeChips(p){return p.z?'<div class="chips" role="group" aria-label="Add '+p.n+' to bag by size">'+p.z.map(function(z){return '<button data-add="'+p.id+'" data-z="'+z+'" aria-label="Add '+p.s+' in '+z+'">'+z+'</button>'}).join('')+'</div>':'<div class="chips"><button class="one" data-add="'+p.id+'">Add to bag</button></div>'}
function card(p){return '<article class="prod p-'+p.id+'"><button class="pv" data-product="'+p.id+'" aria-label="View '+p.n+'"><img src="media/img/'+p.id+'.webp" alt="'+p.n+'" width="900" height="900" loading="lazy"></button><div class="pm"><h3>'+p.n+'</h3><b>'+price(p.p)+'</b></div>'+sizeChips(p)+'</article>'}
function clips(){return CLIPS.map(function(c){return '<button class="clip v-'+c.id+'" data-video="'+c.id+'" aria-label="Watch '+c.t+'"><img src="media/img/'+c.poster+'" alt="" width="1920" height="1080" loading="lazy"><span class="vb">'+icon('play',26)+'</span><span class="vt">'+c.t+'</span></button>'}).join('')}

document.addEventListener('click',function(e){
 var b=e.target.closest('button,a');if(!b)return;var d=b.dataset,h=function(k){return k in d};
 if(h('play'))toggle(d.play);else if(h('toggle'))toggle();else if(h('next'))step(1);else if(h('prev')){au.currentTime>4?au.currentTime=0:step(-1)}
 else if(h('like')){var id=d.like||cur.id,i=liked.indexOf(id);i>-1?liked.splice(i,1):liked.push(id);save('likes',liked);likes()}
 else if(h('add'))add(d.add,d.z||'');
 else if(h('addpick')){var p=by(PRODUCTS,pick.id),z=$('input[name=z]:checked',prodD);if(p.z&&!z){$('.err',prodD).hidden=false;$('input[name=z]',prodD).focus();return}add(p.id,z?z.value:'');openBag()}
 else if(h('product'))openProduct(d.product);else if(h('bag'))openBag();else if(h('video'))openVideo(d.video);else if(h('join'))openJoin(d.join);
 else if(h('close'))b.closest('dialog').close();
 else if(h('goshop')){bagD.close();$('#merch').scrollIntoView({behavior:calm?'auto':'smooth'})}
 else if(h('q')){var a=d.q.split(',').map(Number),l=bag[a[0]];l.q=Math.min(10,l.q+a[1]);if(l.q<1)bag.splice(a[0],1);sync();var n=$('[data-q="'+d.q+'"]',bagD);n&&n.focus()}
 else if(h('rm')){bag.splice(+d.rm,1);sync();$('.close',bagD).focus()}
 else if(h('check')){mode='check';drawBag();$('[data-place]',bagD).focus()}else if(h('back')){mode='bag';drawBag()}
 else if(h('place')){bag=[];mode='done';sync();$('.btn',bagD).focus()}
 else if(h('out')){me=null;save('member',null);member();drawJoin()}
});
document.addEventListener('input',function(e){var r=e.target;if('seek' in r.dataset){au.currentTime=r.value/1000*dur();if(!started){setTrack(cur.id);started=true}clock()}if('vol' in r.dataset){au.volume=r.value/100;save('vol',+r.value);r.style.setProperty('--v',r.value+'%')}});
document.addEventListener('pointerdown',function(e){if(e.target.dataset&&'seek' in e.target.dataset)e.target._drag=1});document.addEventListener('pointerup',function(){$$('[data-seek]').forEach(function(r){r._drag=0})});
document.addEventListener('keydown',function(e){if(e.code==='Space'&&!e.target.closest('button,a,input,textarea,select,dialog,summary,[tabindex]')){e.preventDefault();toggle()}});

window.Noldy={TRACKS:TRACKS,PRODUCTS:PRODUCTS,CLIPS:CLIPS,icon:icon,$:$,$$:$$,esc:esc,time:time,price:price,by:by,load:load,save:save,on:on,toast:toast,calm:calm,audio:au,ctx:audioCtx,play:play,toggle:toggle,dur:dur,card:card,clips:clips,
 current:function(){return cur},setQueue:function(q){queue=q.length?q:TRACKS.map(function(t){return t.id})},
 mount:function(){
  $$('[data-merch]').forEach(function(m){var l=m.dataset.merch?m.dataset.merch.split(' ').map(function(i){return by(PRODUCTS,i)}):PRODUCTS;m.innerHTML=l.map(card).join('')});
  $$('[data-clips]').forEach(function(m){m.innerHTML=clips()});$$('[data-icon]').forEach(function(e){e.innerHTML=icon(e.dataset.icon,e.dataset.s)});
  dock();bagD=dlg('bagd','Bag');bagD.innerHTML='<header><h2>Your bag</h2><button class="ic close" data-close aria-label="Close bag">'+icon('x')+'</button></header><div class="dbody"></div>';
  prodD=dlg('prodd','Product');vidD=dlg('vidd','Video');vidD.addEventListener('close',function(){vidD.innerHTML=''});joinD=dlg('joind','Member pass');
  joinD.addEventListener('submit',function(e){e.preventDefault();var f=new FormData(e.target),n=String(f.get('n')).trim();if(!n)return;me={n:n,p:f.get('p')};save('member',me);member();drawJoin();$('.btn',joinD).focus()});
  au.volume=load('vol',85)/100;var v=$('[data-vol]');v.style.setProperty('--v',v.value+'%');au.src='media/audio/'+cur.f;sync();member();paint();
  var secs=['top','music','videos','merch'].map(function(i){return document.getElementById(i)}),tabs=$$('.tabs a');
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)tabs.forEach(function(a){a.getAttribute('href')==='#'+x.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})})},{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(x){x&&io.observe(x)});
 }};
})();
