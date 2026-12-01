(function(){
'use strict';
var KEY='cv_events', DATA='cv_inquiry';
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
window.dataLayer=window.dataLayer||[];

/* ---- visible analytics events (demo only: logged in this tab, never sent) ---- */
function readLog(){try{return JSON.parse(sessionStorage.getItem(KEY)||'[]')}catch(e){return []}}
function renderLog(){
  var ol=$('#evlist'); if(!ol) return;
  var l=readLog(); if(!l.length) return;
  ol.innerHTML=''; l.slice(-30).reverse().forEach(function(e){
    var li=document.createElement('li'),b=document.createElement('b');
    b.textContent=e.n; li.appendChild(b);
    li.appendChild(document.createTextNode(' '+e.t+(e.p?' '+e.p:'')));
    ol.appendChild(li);
  });
}
function track(name,props){
  var t=new Date().toTimeString().slice(0,8);
  var p=props?JSON.stringify(props):'';
  window.dataLayer.push(Object.assign({event:name},props||{}));
  var l=readLog(); l.push({n:name,t:t,p:p});
  try{sessionStorage.setItem(KEY,JSON.stringify(l.slice(-50)))}catch(e){}
  renderLog();
}
renderLog();

/* ---- tour buttons ---- */
$$('[data-tour]').forEach(function(a){
  a.addEventListener('click',function(){
    track('tour_click',{location:a.getAttribute('data-tour')});
    var h=$('#iq-h'); if(h){setTimeout(function(){h.focus({preventScroll:true})},450)}
  });
});

/* ---- sticky mobile tour button ---- */
var sticky=$('#sticky');
if(sticky&&'IntersectionObserver' in window){
  var hero=$('.hero'),inq=$('#inquire'),heroOut=false,inqIn=false;
  var upd=function(){sticky.classList.toggle('show',heroOut&&!inqIn)};
  new IntersectionObserver(function(e){heroOut=!e[0].isIntersecting;upd()},{rootMargin:'-120px 0px 0px 0px'}).observe(hero);
  new IntersectionObserver(function(e){inqIn=e[0].isIntersecting;upd()},{threshold:.08}).observe(inq);
}

/* ---- pricing view toggle ---- */
var bS=$('#pk-start'),bI=$('#pk-inq');
if(bS&&bI){
  var setP=function(inq){
    bS.setAttribute('aria-pressed',String(!inq));bI.setAttribute('aria-pressed',String(inq));
    $$('[data-price]').forEach(function(p){p.innerHTML=inq?'<small>Pricing</small>Inquire for a proposal':'<small>Starting at</small>[your price]'});
  };
  bS.addEventListener('click',function(){setP(false)});
  bI.addEventListener('click',function(){setP(true)});
}

/* ---- lightbox ---- */
var lb=$('#lb');
if(lb){
  var btns=$$('.gallery button'),cur=0,img=$('#lb-img'),cap=$('#lb-cap'),opener=null;
  var show=function(i){
    cur=(i+btns.length)%btns.length;
    var b=btns[cur],n=b.getAttribute('data-full'),w=window.innerWidth>900?1400:960;
    img.src='/img/'+n+'-'+w+'.webp';
    var label=b.getAttribute('aria-label').replace('Open photo: ','');
    img.alt=label;cap.textContent=label+' ('+(cur+1)+' of '+btns.length+')';
  };
  btns.forEach(function(b,i){b.addEventListener('click',function(){opener=b;show(i);lb.showModal();$('#lb-close').focus()})});
  $('#lb-close').addEventListener('click',function(){lb.close()});
  $('#lb-prev').addEventListener('click',function(){show(cur-1)});
  $('#lb-next').addEventListener('click',function(){show(cur+1)});
  lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
  lb.addEventListener('close',function(){if(opener)opener.focus()});
}

/* ---- inquiry form ---- */
var form=$('#inq');
if(form){
  var steps=$$('fieldset[data-step]',form),prog=$$('#steps li'),idx=0,started=0;
  var dateEl=$('#f-date');
  var today=new Date(),pad=function(n){return String(n).padStart(2,'0')};
  dateEl.min=today.getFullYear()+'-'+pad(today.getMonth()+1)+'-'+pad(today.getDate());
  var bad=function(id,on){var e=$('#'+id);var f=e.closest('.field');f.classList.toggle('bad',on);return on};
  var checks={
    1:function(){var ok=true,n=$('#f-name'),m=$('#f-email');
      if(bad('e-name',n.value.trim().length<2)){ok=false;n.setAttribute('aria-invalid','true');n.setAttribute('aria-describedby','e-name')}else n.removeAttribute('aria-invalid');
      if(bad('e-email',!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim()))){ok=false;m.setAttribute('aria-invalid','true');m.setAttribute('aria-describedby','e-email')}else m.removeAttribute('aria-invalid');
      if(bad('e-type',!form.type.value))ok=false;return ok},
    2:function(){var ok=true,d=dateEl;
      if(bad('e-date',!d.value||d.value<d.min)){ok=false;d.setAttribute('aria-invalid','true');d.setAttribute('aria-describedby','e-date')}else d.removeAttribute('aria-invalid');
      if(bad('e-flex',!form.flex.value))ok=false;return ok},
    3:function(){var ok=true,g=$('#f-guests'),v=Number(g.value);
      if(bad('e-guests',!(v>=10&&v<=220))){ok=false;g.setAttribute('aria-invalid','true');g.setAttribute('aria-describedby','e-guests')}else g.removeAttribute('aria-invalid');
      if(bad('e-budget',!form.budget.value))ok=false;return ok}
  };
  var go=function(n){
    idx=n;steps.forEach(function(s,i){s.hidden=i!==n});
    prog.forEach(function(li,i){li.classList.toggle('done',i<n);if(i===n)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current')});
    var first=$('input:not([type=radio]):not(.hp input),textarea',steps[n])||$('input',steps[n]);
    var lg=$('legend',steps[n]);lg.setAttribute('tabindex','-1');lg.focus();
  };
  $$('[data-next]',form).forEach(function(b){b.addEventListener('click',function(){if(checks[idx+1]()){go(idx+1)}else{var f=$('.field.bad input,.field.bad select',steps[idx]);if(f)f.focus()}})});
  $$('[data-back]',form).forEach(function(b){b.addEventListener('click',function(){go(idx-1)})});
  var start=function(){if(!started){started=Date.now();track('form_start')}};
  form.addEventListener('focusin',start);form.addEventListener('input',start);
  var clr=function(e){var f=e.target.closest('.field');if(f)f.classList.remove('bad')};form.addEventListener('input',clr);form.addEventListener('change',clr);
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!checks[3]()){var f=$('.field.bad input',steps[2]);if(f)f.focus();return}
    var bot=$('#hp').value!==''||(started&&Date.now()-started<4000);
    var eb=$('#e-bot');
    if(bot){eb.style.display='block';track('form_blocked',{reason:$('#hp').value!==''?'honeypot':'too_fast'});return}
    eb.style.display='none';
    var d={name:$('#f-name').value.trim(),email:$('#f-email').value.trim(),type:form.type.value,date:dateEl.value,flex:form.flex.value,guests:form.guests.value,budget:form.budget.value};
    try{sessionStorage.setItem(DATA,JSON.stringify(d))}catch(x){}
    track('form_submit',{type:d.type,guests:Number(d.guests)});
    window.location.href='/confirmation/';
  });
}

/* ---- confirmation page ---- */
var sum=$('#c-sum');
if(sum){
  var d={};try{d=JSON.parse(sessionStorage.getItem(DATA)||'{}')}catch(e){}
  if(d.name){
    $('#c-name').textContent=', '+d.name.split(' ')[0];
    var rows=[['Event',d.type],['Preferred date',new Date(d.date+'T12:00:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})],['Flexibility',d.flex],['Guests',d.guests],['Budget',d.budget]];
    rows.forEach(function(r){var li=document.createElement('li'),a=document.createElement('span'),b=document.createElement('span');a.textContent=r[0];b.textContent=r[1];li.appendChild(a);li.appendChild(b);sum.appendChild(li)});
  } else {$('#c-lede').textContent='This is the confirmation view of the demo form. Submit the form on the main page to see your details here.'}
  var slotsEl=$('#slots'),days=[],dt=new Date();dt.setHours(12,0,0,0);
  while(days.length<3){dt.setDate(dt.getDate()+1);var wd=dt.getDay();if(wd>=2&&wd<=6)days.push(new Date(dt))}
  var times=['11:00 am','2:00 pm'];
  days.forEach(function(day,i){times.forEach(function(t,j){
    var lab=document.createElement('label');lab.className='choice';
    var inp=document.createElement('input');inp.type='radio';inp.name='slot';
    var txt=day.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})+' · '+t;inp.value=txt;
    var sp=document.createElement('span');sp.textContent=txt;lab.appendChild(inp);lab.appendChild(sp);slotsEl.appendChild(lab);
  })});
  $('#slotform').addEventListener('submit',function(e){
    e.preventDefault();var v=$('input[name=slot]:checked');var er=$('#e-slot');
    if(!v){er.style.display='block';return}er.style.display='none';
    track('tour_click',{location:'confirmation_slot',slot:v.value});
    var h=$('#held');h.textContent='Held (demo): '+v.value+'. Nothing was booked and no email was sent.';h.classList.add('show');
  });
  var h1=$('#c-h');h1.focus({preventScroll:true});
}
})();
