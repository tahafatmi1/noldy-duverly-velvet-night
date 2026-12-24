(function(){var N=Noldy,$=N.$,$$=N.$$,F={gold:891,corner:935,caller:977,porch:1021,late:1063},ids=Object.keys(F);
$('#stn').innerHTML=N.TRACKS.map(function(t){return '<button data-play="'+t.id+'" style="left:'+(F[t.id]-880)/2+'%">'+t.t+'</button>'}).join('');
$('#list').innerHTML=N.TRACKS.map(function(t){return '<button class="rec" data-play="'+t.id+'"><img src="media/img/'+t.c+'" alt="" width="800" height="800" loading="lazy"><span class="pi" data-s="22"></span><b>'+t.t+'</b></button>'}).join('');
/* merch spotlight */
var names=['hoodie','varsity','tee','pendant','cap','jersey','sweats','vinyl'];
$('#thumbs').innerHTML=names.map(function(id){var p=N.by(N.PRODUCTS,id);return '<button class="p-'+id+'" data-spot="'+id+'" aria-label="Show '+p.n+'"><img src="media/img/'+id+'.webp" alt="" width="200" height="200" loading="lazy"></button>'}).join('');
function spot(id,first){var p=N.by(N.PRODUCTS,id),im=$('#simg');im.src='media/img/'+id+'.webp';im.alt=p.n;if(!first){im.classList.remove('in');void im.offsetWidth;im.classList.add('in')}
 $('.spot').className='spot p-'+id;$('#sinfo').innerHTML='<h2>'+p.n+'</h2><p class="pp">'+N.price(p.p)+'</p><p>'+p.d+'</p><div class="chips" role="group" aria-label="Add to bag">'+(p.z?p.z.map(function(z){return '<button data-add="'+id+'" data-z="'+z+'" aria-label="Add '+p.s+' in '+z+' to bag">'+z+'</button>'}).join(''):'<button class="one" data-add="'+id+'">Add to bag</button>')+'</div>'+(p.z?'<p>Tap your size to add it to your bag</p>':'');
 $$('[data-spot]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.spot===id)})}
$('#thumbs').addEventListener('click',function(e){var b=e.target.closest('button');b&&spot(b.dataset.spot)});spot('hoodie',1);
N.mount();
/* radio dial: static between stations, music on them */
var tune=$('#tune'),hiss,hg;
function noise(v){var c=N.ctx();if(!c)return;if(!hiss){var b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;hiss=c.createBufferSource();hiss.buffer=b;hiss.loop=true;var f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=2600;f.Q.value=.5;hg=c.createGain();hg.gain.value=0;hiss.connect(f);f.connect(hg);hg.connect(c.destination);hiss.start()}hg.gain.setTargetAtTime(v*N.audio.volume,c.currentTime,.04)}
function near(v){return ids.reduce(function(a,b){return Math.abs(F[b]-v)<Math.abs(F[a]-v)?b:a})}
function show(v,l){$('#freq').textContent=(v/10).toFixed(1);$('#rname').textContent=l;tune.setAttribute('aria-valuetext',(v/10).toFixed(1)+', '+l)}
tune.addEventListener('input',function(){var v=+tune.value,id=near(v),d=Math.abs(F[id]-v);if(d<=5){noise(0);show(v,N.by(N.TRACKS,id).t);if(N.current().id!==id||N.audio.paused)N.play(id)}else{if(!N.audio.paused)N.audio.pause();noise(.07);show(v,'Nothing but static')}});
tune.addEventListener('change',function(){var id=near(+tune.value);noise(0);N.play(id);lock(N.by(N.TRACKS,id))});
tune.addEventListener('keydown',function(e){var k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!k)return;e.preventDefault();var i=(ids.indexOf(N.current().id)+k+5)%5;N.play(ids[i])});
var held=false;tune.addEventListener('pointerdown',function(){held=true});addEventListener('pointerup',function(){if(held){held=false;noise(0)}});
function lock(t){if(!held)tune.value=F[t.id];show(held?+tune.value:F[t.id],t.t)}N.on('track',lock);lock(N.current());
/* beat maker */
var L=[['Kick','#ff8a6b'],['Snare','#ffd0b5'],['Hat','#f7a8bb'],['808','#f2467f'],['Bell','#ffe9df']],
 DEF=['x..x..x...x.....','....x.......x...','x.x.x.x.x.x.xxx.','x.........x.....','..x...x.....x...'],
 g=N.load('beat',DEF.map(function(s){return s.split('').map(function(c){return c==='x'?1:0})})),run=false,pos=0,nxt=0,timer;
$('#lanes').innerHTML=L.map(function(l,r){return '<div class="lane" role="group" aria-label="'+l[0]+'" style="--c:'+l[1]+'"><button data-hit="'+r+'" aria-label="Hear '+l[0]+'">'+l[0]+'</button>'+g[r].map(function(v,i){return '<button class="st" data-r="'+r+'" data-i="'+i+'" aria-pressed="'+!!v+'" aria-label="'+l[0]+' step '+(i+1)+'"></button>'}).join('')+'</div>'}).join('');
var cells=$$('.st'),nb;
function env(c,t,v,d){var a=c.createGain();a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);a.connect(c.destination);return a}
function osc(c,t,f,to,d,v,ty){var o=c.createOscillator();o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+Math.min(.12,d));o.connect(env(c,t,v,d));o.start(t);o.stop(t+d)}
function nz(c,t,fr,d,v){if(!nb){nb=c.createBuffer(1,c.sampleRate/2,c.sampleRate);var a=nb.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=Math.random()*2-1}var s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=nb;f.type='highpass';f.frequency.value=fr;s.connect(f);f.connect(env(c,t,v,d));s.start(t);s.stop(t+d)}
var BL=[659,784,880,988,1175,988,880,784];
function hit(r,t,i){var c=N.ctx();if(!c)return;if(r===0)osc(c,t,170,46,.35,.9);if(r===1){nz(c,t,1400,.2,.45);osc(c,t,220,170,.12,.35)}if(r===2)nz(c,t,8000,.05,.22);if(r===3)osc(c,t,98,i>7?41:49,.8,.6);if(r===4){var f=BL[(i||0)>>1];osc(c,t,f,0,.6,.13);osc(c,t,f*2.76,0,.25,.05)}}
function sched(){var c=N.ctx();while(nxt<c.currentTime+.12){for(var r=0;r<5;r++)if(g[r][pos])hit(r,nxt,pos);(function(p,d){setTimeout(function(){if(!run)return;cells.forEach(function(e){e.classList.toggle('now',+e.dataset.i===p&&e.getAttribute('aria-pressed')==='true')})},d)})(pos,Math.max(0,(nxt-c.currentTime)*1000));var s=60/$('#bpm').value/4;nxt+=s*(pos%2?.86:1.14);pos=(pos+1)%16}}
function stop(){run=false;clearInterval(timer);$('#bplay').textContent='Play beat';cells.forEach(function(e){e.classList.remove('now')})}
function start(){var c=N.ctx();if(!c)return N.toast('This browser cannot play the beat maker');N.audio.pause();run=true;pos=0;nxt=c.currentTime+.06;timer=setInterval(sched,30);$('#bplay').textContent='Stop beat'}
function paint(){cells.forEach(function(e){e.setAttribute('aria-pressed',!!g[e.dataset.r][e.dataset.i])});N.save('beat',g)}
N.on('state',function(p){if(p&&run)stop()});
$('#beat').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
 if(d.i){var v=g[d.r][d.i]=g[d.r][d.i]?0:1;paint();if(v&&!run)hit(+d.r,N.ctx().currentTime,+d.i)}else if(d.hit)hit(+d.hit,N.ctx().currentTime,0);
 else if(b.id==='bplay')run?stop():start();else if(b.id==='bclr'){g=g.map(function(){return Array(16).fill(0)});paint()}
 else if(b.id==='brand'){var R=Math.random,P=[[.9,.05,.1,.35,.1,.05,.4,.15],[0,0,0,0,.95,0,.05,.12],[.95,.25,.9,.25,.95,.25,.9,.45],[.7,0,.05,.25,0,0,.3,.05],[.35,.05,.35,.1,.25,.05,.35,.1]];g=P.map(function(p,r){return Array.from({length:16},function(_,i){return r===3&&i===0?1:R()<p[i%8]?1:0})});g[0][0]=1;paint();if(!run)start()}});
$('#bpm').addEventListener('input',function(){$('#bpmo').textContent=this.value;this.style.setProperty('--v',(this.value-70)/.9+'%')});$('#bpm').style.setProperty('--v',(94-70)/.9+'%');
})();
