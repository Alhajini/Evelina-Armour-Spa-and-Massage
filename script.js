/* ===== EDIT THESE FIRST ===== */
var CFG={
  name:'Evelina Amour Spa & Massage',
  phone:'+16104792389',
  display:'610-479-2389',
  address:'300 Almaden Boulevard, San Jose, CA 95110',
  hours:'By appointment, text to book',
  igname:'@evalinaspa_massage',
  igurl:'https://www.instagram.com/evalinaspa_massage/',
  vipDetails:[
    'A membership card for guests who like to come back.',
    'What it includes and how it works is explained when you text us, so you know exactly what you are getting before you decide.',
    'Questions about pricing, how long it lasts, or how to use it? Ask and we will reply.'
  ],
  vipSteps:['Text us to ask about membership.','We explain what it includes and answer your questions.','Decide whether it is right for you.']
};
/* ============================= */
var LEN={30:'30 minutes',60:'60 minutes',90:'90 minutes',120:'2 hours',180:'3 hours'};
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('[data-b]').forEach(function(e){if(CFG[e.dataset.b]!==undefined)e.textContent=CFG[e.dataset.b];});
$$('a[data-sms]').forEach(function(a){a.href='sms:'+CFG.phone;});
$$('a[data-map]').forEach(function(a){a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(CFG.address);});
$$('a[data-ig]').forEach(function(a){a.href=CFG.igurl;});

/* nav */
var nav=$('#nav'),burger=$('#burger'),menu=$('#menu');
function onScroll(){nav.classList.toggle('scrolled',window.scrollY>30);}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
burger.addEventListener('click',function(){var o=!menu.classList.contains('open');menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);});
$$('a',menu).forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.setAttribute('aria-expanded',false);});});
if('IntersectionObserver' in window){
  var links=$$('#menu a[href^="#"]:not(.btn)'),secs=links.map(function(a){return $(a.getAttribute('href'));}).filter(Boolean);
  var ao=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){links.forEach(function(a){a.setAttribute('aria-current',a.getAttribute('href')==='#'+x.target.id?'true':'false');});}});},{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){ao.observe(s);});
}
/* hero pause */
var hero=$('#home'),pz=$('#pause');
pz.addEventListener('click',function(){var p=hero.classList.toggle('paused');pz.setAttribute('aria-pressed',p);pz.textContent=p?'Play slideshow':'Pause slideshow';});

/* modal helpers (stacked) */
var stack=[];
function show(m,el){stack.push({m:m,el:el||null});m.hidden=false;document.body.style.overflow='hidden';$('.x',m).focus();}
function hide(){var t=stack.pop();if(!t)return;t.m.hidden=true;if(stack.length){$('.x',stack[stack.length-1].m).focus();}else{document.body.style.overflow='';}if(t.el&&t.el.focus)t.el.focus();}
$$('[data-close]').forEach(function(b){b.addEventListener('click',hide);});
$$('.modal').forEach(function(m){m.addEventListener('click',function(e){if(e.target===m)hide();});});

/* treatments: tabs with the booking message built in */
var tabs=$$('.tab'),typ={},bd=$('#bd'),timg=$('#timg');
Object.keys(LEN).forEach(function(k){bd.appendChild(new Option(LEN[k],k));});bd.value='60';
function qmsg(n,l,g){return 'Hi '+CFG.name+', I’d like a quote: '+n+', '+l+', '+g+(g>1?' guests':' guest')+'. Day and time: ';}
function msg(){var n=$('#bn').value.trim(),w=$('#bw').value.trim();
  return ['Hi '+CFG.name+', I’d like to book: '+typ.t+'.',typ.x,'Length: '+LEN[bd.value],'Day and time: '+(w||'please suggest a time'),n?'Name: '+n:'','Thank you!'].filter(Boolean).join('\n');}
function refresh(){var t=msg();$('#bmsg').value=t;$('#bs').href='sms:'+CFG.phone+'?&body='+encodeURIComponent(t);$('#bs').textContent='Text '+CFG.display;$('#bq').href='sms:'+CFG.phone+'?&body='+encodeURIComponent(qmsg(typ.t,LEN[bd.value],typ.id==='couple'?2:1));}
function selectTab(b){
  tabs.forEach(function(t){var on=t===b;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;});
  typ={id:b.dataset.id,t:$('b',b).textContent,x:b.dataset.x};
  timg.style.opacity=0;timg.onload=function(){timg.style.opacity=1;};timg.src=b.dataset.src;timg.alt=typ.t;
  $('#tt').textContent=typ.t;$('#td').textContent=b.dataset.d;
  $('#tl').innerHTML=b.dataset.look.split('|').map(function(l){return '<li>'+l+'</li>';}).join('');
  refresh();
}
tabs.forEach(function(b,i){
  b.addEventListener('click',function(){selectTab(b);});
  b.addEventListener('keydown',function(e){var k=e.key,n=null;
    if(k==='ArrowDown'||k==='ArrowRight')n=tabs[(i+1)%tabs.length];else if(k==='ArrowUp'||k==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
    if(n){e.preventDefault();n.focus();selectTab(n);}});
});
selectTab(tabs[0]);
['bn','bw','bd'].forEach(function(i){$('#'+i).addEventListener('input',refresh);});
$('#bc').addEventListener('click',function(){var t=$('#bmsg'),b=this;
  function ok(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy message';},1800);}
  function old(){t.select();try{document.execCommand('copy');}catch(x){}ok();}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t.value).then(ok,old);}else{old();}});

/* quote request: opens a text with the request already written */
var qt=$('#qt'),ql=$('#ql'),qg=$('#qg');
tabs.forEach(function(a){qt.appendChild(new Option($('b',a).textContent,a.dataset.id));});
Object.keys(LEN).forEach(function(k){ql.appendChild(new Option(LEN[k],k));});ql.value='60';
function quote(){$('#qsend').href='sms:'+CFG.phone+'?&body='+encodeURIComponent(qmsg(qt.options[qt.selectedIndex].text,LEN[ql.value],+qg.value));}
qt.addEventListener('change',function(){if(qt.value==='couple')qg.value='2';quote();});
[ql,qg].forEach(function(e){e.addEventListener('change',quote);});quote();

/* VIP: details panel, text link, tilt */
var vmsgText='Hi '+CFG.name+', I’d like to know more about the VIP membership card. ';
var vlink='sms:'+CFG.phone+'?&body='+encodeURIComponent(vmsgText);
$('#vipsms').href=vlink;$('#vsms').href=vlink;$('#vmsg').value=vmsgText;
$('#vd').innerHTML=CFG.vipDetails.map(function(x){return '<li>'+x+'</li>';}).join('');
$('#vs').innerHTML=CFG.vipSteps.map(function(x){return '<li>'+x+'</li>';}).join('');
$('#vface').addEventListener('click',function(){show($('#vm'),this);});
$('#vopen').addEventListener('click',function(){show($('#vm'),this);});
var vf=$('#vface');
if(!reduce&&window.matchMedia('(hover:hover)').matches){
  vf.parentNode.addEventListener('pointermove',function(e){var r=vf.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;vf.style.setProperty('--ry',(x*14)+'deg');vf.style.setProperty('--rx',(-y*14)+'deg');});
  vf.parentNode.addEventListener('pointerleave',function(){vf.style.setProperty('--ry','0deg');vf.style.setProperty('--rx','0deg');});
}

/* gallery: lightbox + view more */
var car=$('#car'),cd=$('#cd'),idx=0,gis=$$('.gi');
gis.forEach(function(b,i){var im=$('img',b),f=document.createElement('figure');f.innerHTML='<img loading="lazy" src="'+im.src+'" alt="'+im.alt+'"><figcaption>'+im.alt+'</figcaption>';car.appendChild(f);cd.appendChild(document.createElement('i'));
  b.addEventListener('click',function(){openG(i,b);});});
function openG(i,el){show($('#cm'),el);idx=i;car.scrollTo({left:i*car.clientWidth,behavior:'auto'});dots();}
function go(i){idx=(i+gis.length)%gis.length;car.scrollTo({left:idx*car.clientWidth,behavior:reduce?'auto':'smooth'});dots();}
function dots(){$$('i',cd).forEach(function(d,i){d.classList.toggle('on',i===idx);});}
car.addEventListener('scroll',function(){var i=Math.round(car.scrollLeft/car.clientWidth);if(i!==idx){idx=i;dots();}});
$('#cp').addEventListener('click',function(){go(idx-1);});$('#cn').addEventListener('click',function(){go(idx+1);});
car.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(idx+1);if(e.key==='ArrowLeft')go(idx-1);});
var gb=$('#gbtn'),gm=$('#gmore');
gb.addEventListener('click',function(){var on=!gm.classList.contains('on');gm.classList.toggle('on',on);gb.setAttribute('aria-expanded',on);gb.textContent=on?'Show fewer photos':'View more photos';});

/* footer links open in place */
function qlinks(){return Object.keys(LEN).map(function(k){return '<li><a href="sms:'+CFG.phone+'?&body='+encodeURIComponent('Hi '+CFG.name+', I’d like a quote for a '+LEN[k]+' session. Treatment: ')+'"><span>'+LEN[k]+'</span><span class="more">Text for a quote</span></a></li>';}).join('');}
var PAN={
  about:function(){return $$('#about .abox > p:not(.orn):not(:last-child)').map(function(p){return '<p>'+p.innerHTML+'</p>';}).join('');},
  treatments:function(){return '<ul class="plist">'+tabs.map(function(a,i){return '<li><button type="button" data-i="'+i+'"><span>'+$('b',a).textContent+'</span><span class="more">See details</span></button></li>';}).join('')+'</ul>';},
  vip:function(){return '<p>We offer a VIP membership card. Text us and we will walk you through how it works and what it includes.</p><p><a class="btn" href="'+vlink+'">Text about membership</a></p>';},
  pricing:function(){return '<p>Every treatment comes in five lengths. Pick one and text us for a quote.</p><ul class="plist">'+qlinks()+'</ul>';},
  gallery:function(){return '<div class="gal">'+gis.map(function(b,i){var im=$('img',b);return '<button class="gi" type="button" data-g="'+i+'" aria-label="'+im.alt+'"><img src="'+im.src+'" alt="'+im.alt+'"></button>';}).join('')+'</div>';},
  faq:function(){return $('#faq .acc').innerHTML;},
  policies:function(){return $('#policies .acc').innerHTML;}
};
$$('footer .links a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();$('#it').textContent=a.textContent;$('#ib').innerHTML=PAN[a.dataset.panel]();show($('#im'),a);});});
$('#ib').addEventListener('click',function(e){var t=e.target.closest('[data-i]'),g=e.target.closest('[data-g]');
  if(t){hide();selectTab(tabs[+t.dataset.i]);$('#treatments').scrollIntoView({behavior:reduce?'auto':'smooth'});}else if(g){openG(+g.dataset.g,g);}});

/* appointment form (Netlify Forms) */
var f=$('#apt'),st=$('#aptmsg'),dt=$('#adate');
if(dt){dt.min=new Date().toISOString().slice(0,10);}
f.addEventListener('submit',function(e){e.preventDefault();st.textContent='Sending…';
  fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()})
  .then(function(r){if(!r.ok)throw 0;f.reset();st.textContent='Thank you. We’ve received your request and will reply to confirm your time.';})
  .catch(function(){st.innerHTML='We couldn’t send that just now. Please text us at <a href="sms:'+CFG.phone+'">'+CFG.display+'</a>.';});});

/* scroll reveal */
var rv=$$('.tab,.tpanel,.rate,.pillar,.gi.feat,.card,.qcard,.aform,.abox,.step,.vcard,.social,.chips,section h2,.lead');
if(!reduce){rv.forEach(function(e,i){e.classList.add('rv');e.style.transitionDelay=((i%3)*0.1)+'s';});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.1});rv.forEach(function(e){io.observe(e);});}else{rv.forEach(function(e){e.classList.add('in');});}}

/* dock */
var dk=$('#dk'),dp=$('#dp');
function tog(o){dk.setAttribute('aria-expanded',o);dp.hidden=!o;}
dk.addEventListener('click',function(){tog(dp.hidden);});
$$('a',dp).forEach(function(a){a.addEventListener('click',function(){tog(false);});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){tog(false);hide();}});
document.addEventListener('click',function(e){if(!e.target.closest('.dock'))tog(false);});
