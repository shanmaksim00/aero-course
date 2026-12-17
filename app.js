(function(){
function ls(k,v){try{if(v===undefined)return localStorage.getItem('mc:'+k);localStorage.setItem('mc:'+k,v)}catch(e){return null}}
function copy(t,b){function ok(){b.textContent='Скопировано ✓';b.classList.add('ok');setTimeout(function(){b.textContent='Скопировать';b.classList.remove('ok')},1500)}
 function fb(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){b.textContent='Выдели вручную'}document.body.removeChild(a)}
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(ok,fb)}else fb()}
document.querySelectorAll('pre').forEach(function(p){var b=document.createElement('button');b.className='cp';b.type='button';b.textContent='Скопировать';var txt=p.innerText.replace(/\s+$/,'');b.onclick=function(){copy(txt,b)};p.insertBefore(b,p.firstChild)});
document.querySelectorAll('input[data-k]').forEach(function(i){i.checked=ls(i.dataset.k)==='1';i.onchange=function(){ls(i.dataset.k,i.checked?'1':'0');upd()}});
document.querySelectorAll('figure img').forEach(function(i){i.onclick=function(){document.getElementById('lbimg').src=i.src;document.getElementById('lb').classList.add('on')}});
function upd(){dots();var C=window.COUNTS||{},tot=0,done=0,per={};
 for(var n in C){var d=0;for(var j=0;j<C[n];j++){if(ls('l'+n+'_'+j)==='1')d++}per[n]=d;tot+=C[n];done+=d}
 var pc=tot?Math.round(done*100/tot):0;var f=document.getElementById('pfill');if(f)f.style.width=pc+'%';var t=document.getElementById('ptxt');if(t)t.textContent=pc+'%';
 for(var n in per){var m=document.getElementById('m'+n);if(m)m.style.width=Math.round(per[n]*100/C[n])+'%';var c=document.getElementById('c'+n);if(c)c.textContent=per[n]===C[n]?'✅':'';var lp=document.getElementById('lp'+n);if(lp)lp.textContent='Готово: '+per[n]+' из '+C[n]}
 var g=document.getElementById('go');if(g){for(var n=1;n<=8;n++){if(per[n]<C[n]){g.href='lesson'+n+'.html';g.textContent=(done?'Продолжить с урока ':'Начать с урока ')+n+' →';break}}}}
window.WAVES={"01_podgotovka-i-ishodnik": {"peaks": [79, 80, 52, 79, 88, 80, 81, 37, 58, 67, 52, 91, 81, 95, 84, 98, 52, 86, 74, 77, 73, 73, 61, 85, 76, 65, 89, 78, 71, 80, 53, 90, 98, 78, 72, 65, 59, 100, 62, 85, 77, 74, 81, 83, 68, 73, 71, 57, 73, 81, 80, 72, 70, 87, 77, 74, 83, 76, 43, 88, 91, 95, 51, 89, 70, 74, 63, 41, 99, 67, 79, 60], "dur": 112.6}, "02_auto-editor-pauzy-i-dubli": {"peaks": [90, 74, 75, 66, 93, 61, 76, 79, 76, 38, 81, 90, 71, 89, 69, 77, 65, 77, 96, 87, 71, 100, 73, 71, 76, 46, 83, 96, 83, 72, 89, 71, 93, 99, 72, 78, 72, 57, 96, 67, 77, 67, 93, 76, 82, 74, 81, 83, 86, 83, 79, 86, 80, 81, 81, 91, 85, 75, 87, 68, 80, 94, 68, 77, 72, 91, 92, 85, 74, 81, 77, 69], "dur": 100.7}, "03_subtitry-po-slovam": {"peaks": [87, 64, 86, 82, 68, 88, 70, 47, 90, 80, 75, 86, 62, 80, 73, 71, 86, 60, 82, 51, 74, 88, 72, 44, 94, 72, 71, 84, 81, 81, 73, 74, 93, 72, 46, 78, 80, 85, 82, 100, 80, 58, 46, 67, 96, 57, 98, 68, 64, 62, 94, 88, 89, 64, 62, 66, 81, 81, 78, 85, 90, 80, 70, 75, 45, 71, 94, 85, 70, 83, 70, 69], "dur": 116.4}, "04_ffmpeg-vertikal-zum-zvuk-szhatie": {"peaks": [83, 74, 87, 71, 85, 88, 81, 80, 65, 95, 82, 68, 88, 74, 65, 75, 86, 95, 73, 77, 69, 75, 84, 72, 64, 79, 63, 79, 86, 76, 53, 68, 92, 68, 63, 83, 84, 70, 70, 72, 75, 86, 73, 45, 91, 79, 69, 50, 95, 79, 75, 52, 75, 72, 100, 72, 62, 75, 75, 94, 82, 50, 80, 47, 84, 92, 68, 77, 82, 76, 79, 75], "dur": 112.8}, "05_dovodka-capcut-i-edits": {"peaks": [82, 72, 80, 51, 76, 85, 51, 77, 58, 78, 89, 64, 37, 83, 77, 67, 74, 97, 82, 57, 71, 85, 79, 75, 62, 85, 59, 48, 22, 82, 79, 71, 62, 83, 65, 86, 77, 77, 41, 86, 57, 77, 66, 77, 80, 67, 66, 95, 71, 69, 97, 61, 77, 61, 69, 57, 75, 86, 75, 74, 75, 61, 74, 77, 84, 88, 85, 57, 69, 100, 77, 65], "dur": 112.5}, "06_ii-vstavki-i-memy": {"peaks": [94, 70, 94, 74, 70, 90, 76, 66, 89, 65, 100, 64, 82, 89, 67, 80, 72, 76, 56, 82, 85, 84, 74, 81, 72, 70, 70, 92, 88, 81, 83, 91, 75, 61, 81, 84, 67, 76, 88, 77, 65, 97, 68, 75, 85, 63, 85, 83, 71, 60, 97, 74, 87, 81, 72, 74, 82, 70, 96, 84, 77, 71, 88, 80, 69, 82, 50, 70, 93, 97, 67, 61], "dur": 116.1}, "07_golos-elevenlabs": {"peaks": [77, 71, 82, 56, 80, 43, 74, 82, 78, 73, 80, 61, 75, 66, 84, 88, 74, 68, 80, 64, 61, 36, 100, 68, 79, 73, 67, 85, 61, 66, 68, 59, 90, 70, 59, 75, 74, 64, 92, 82, 74, 70, 74, 61, 70, 73, 53, 97, 71, 75, 67, 61, 86, 66, 89, 73, 60, 70, 54, 71, 62, 82, 70, 76, 70, 78, 74, 73, 74, 67, 62, 70], "dur": 113.9}, "08_konveier-za-15-minut": {"peaks": [74, 87, 69, 75, 72, 77, 54, 94, 66, 71, 75, 58, 95, 90, 79, 63, 72, 82, 73, 67, 71, 65, 85, 71, 85, 72, 79, 82, 92, 82, 65, 56, 90, 71, 76, 76, 71, 73, 57, 81, 76, 85, 72, 69, 84, 59, 98, 86, 77, 88, 71, 72, 67, 58, 78, 74, 53, 87, 100, 79, 59, 78, 58, 55, 99, 80, 79, 77, 83, 72, 81, 54], "dur": 122.4}};
upd();
function dots(){var C=window.COUNTS||{};document.querySelectorAll('a.dot').forEach(function(a){var m=/lesson(\d)\.html/.exec(a.getAttribute('href')||'');if(!m)return;var n=m[1],c=C[n]||0,d=0;for(var j=0;j<c;j++){if(ls('l'+n+'_'+j)==='1')d++}a.classList.toggle('done',c>0&&d>=c&&!a.classList.contains('cur'))})}
function fmt(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
var players=[];
document.querySelectorAll('.player').forEach(function(pl){var a=pl.querySelector('audio');if(!a)return;
 var slug=(a.getAttribute('src')||'').split('/').pop().replace(/\.mp3$/,''),pk=(window.WAVES&&window.WAVES[slug])||null;
 var ph=pl.querySelector('.ph'),label=ph?ph.textContent.replace(/^\s*\S+\s/,''):'Голосовое к уроку';
 var v=document.createElement('div');v.className='vp';
 v.innerHTML='<div class="av" aria-hidden="true">🎧</div><button class="pb" type="button" aria-label="Воспроизвести"><svg viewBox="0 0 24 24" class="pl"><path d="M8 5.5v13l11-6.5z"/></svg><svg viewBox="0 0 24 24" class="ps"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button><div class="mid"><div class="nm"><span></span><button class="sp" type="button" aria-label="Скорость">1×</button></div><div class="wave"></div><div class="tm">0:00 / 0:00</div></div>';
 v.querySelector('.nm span').textContent=label;
 pl.insertBefore(v,pl.firstChild);if(ph)ph.style.display='none';a.controls=false;a.style.display='none';
 var w=v.querySelector('.wave'),tm=v.querySelector('.tm'),sp=v.querySelector('.sp'),pb=v.querySelector('.pb'),rates=[1,1.5],ri=0;
 var P=pk?pk.peaks.slice():null,avail=Math.max(24,Math.floor((w.clientWidth||300)/5));
 if(P&&avail<P.length){var Q=[],f=P.length/avail;for(var z=0;z<avail;z++){var m=0;for(var y=Math.floor(z*f);y<Math.floor((z+1)*f)&&y<P.length;y++)m=Math.max(m,P[y]);Q.push(m)}P=Q}
 var N=P?P.length:60;for(var i=0;i<N;i++){var b=document.createElement('i');b.style.height=(P?P[i]:30+((i*37)%50))+'%';w.appendChild(b)}
 var bars=w.querySelectorAll('i');
 function dur(){return isFinite(a.duration)&&a.duration>0?a.duration:(pk?pk.dur:0)}
 function draw(){var d=dur(),p=d?a.currentTime/d:0,k=Math.round(p*N);for(var i=0;i<bars.length;i++)bars[i].classList.toggle('on',i<k);tm.textContent=fmt(a.currentTime)+' / '+fmt(d)}
 a.addEventListener('timeupdate',draw);a.addEventListener('loadedmetadata',draw);
 a.addEventListener('ended',function(){v.classList.remove('play');a.currentTime=0;draw()});
 a.addEventListener('play',function(){v.classList.add('play');pb.setAttribute('aria-label','Пауза');players.forEach(function(o){if(o!==a)o.pause()})});
 a.addEventListener('pause',function(){v.classList.remove('play');pb.setAttribute('aria-label','Воспроизвести')});
 a.addEventListener('error',function(){v.style.display='none';a.controls=true;a.style.display='';if(ph)ph.style.display=''});
 players.push(a);
 pb.onclick=function(){if(a.paused){var pr=a.play();if(pr&&pr.catch)pr.catch(function(){a.controls=true;a.style.display='';})}else a.pause()};
 sp.onclick=function(){ri=(ri+1)%rates.length;a.playbackRate=rates[ri];sp.textContent=rates[ri]+'×'};
 function seek(e){var r=w.getBoundingClientRect(),x=(e.touches?e.touches[0].clientX:e.clientX)-r.left,p=Math.min(1,Math.max(0,x/r.width)),d=dur();if(d){a.currentTime=p*d;draw()}}
 var drag=false;w.addEventListener('pointerdown',function(e){drag=true;seek(e)});addEventListener('pointermove',function(e){if(drag)seek(e)});addEventListener('pointerup',function(){drag=false});
 draw()});
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('video[autoplay]').forEach(function(v){if(RM){v.removeAttribute('autoplay');v.pause()}else{var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}});
})();
