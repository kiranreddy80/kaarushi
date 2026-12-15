(function(){
  // ====== SETTINGS ======
  var WA='918008925239'; // WhatsApp number: country code 91 + 10-digit number (no + or spaces)
  // ======================
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  // sticky nav + mobile menu
  var nav=$('#nav'), burger=$('#burger'), links=$('#links');
  function sc(){nav.classList.toggle('scrolled',window.scrollY>30)} sc(); addEventListener('scroll',sc,{passive:true});
  burger.addEventListener('click',function(){burger.classList.toggle('open');links.classList.toggle('open');document.body.style.overflow=links.classList.contains('open')?'hidden':''});
  $$('#links a').forEach(function(a){a.addEventListener('click',function(){burger.classList.remove('open');links.classList.remove('open');document.body.style.overflow=''})});

  // highlight current section in nav
  var secs=$$('section[id]'), navA=$$('#links a:not(.btn)');
  var so=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){navA.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id)})}
  })},{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){so.observe(s)});

  // scroll reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  $$('.rv').forEach(function(el){io.observe(el)});

  // counters
  var co=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return; co.unobserve(e.target);
    var el=e.target,end=parseFloat(el.dataset.n),d=parseInt(el.dataset.d||0),t0=null;
    (function step(t){t0=t0||t;var p=Math.min((t-t0)/1400,1),v=end*(1-Math.pow(1-p,3));el.textContent=v.toFixed(d);if(p<1)requestAnimationFrame(step)})(performance.now());
  })},{threshold:.6});
  $$('[data-n]').forEach(function(el){co.observe(el)});

  // gallery lightbox with prev / next
  var lb=$('#lb'), lbi=$('img',lb), figs=$$('.gal figure'), cur=0;
  function show(i){cur=(i+figs.length)%figs.length;lbi.src=$('img',figs[cur]).src;lb.classList.add('on')}
  figs.forEach(function(f,i){f.addEventListener('click',function(){show(i)})});
  $('.x',lb).addEventListener('click',function(e){e.stopPropagation();lb.classList.remove('on')});
  $('.pv',lb).addEventListener('click',function(e){e.stopPropagation();show(cur-1)});
  $('.nx',lb).addEventListener('click',function(e){e.stopPropagation();show(cur+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)lb.classList.remove('on')});
  addEventListener('keydown',function(e){
    if(!lb.classList.contains('on'))return;
    if(e.key==='Escape')lb.classList.remove('on');
    if(e.key==='ArrowLeft')show(cur-1);
    if(e.key==='ArrowRight')show(cur+1);
  });

  // "Enquire" buttons preselect the room
  $$('.pick').forEach(function(b){b.addEventListener('click',function(){$('#room').value=b.dataset.room})});

  // misc
  var dt=$('#date'); dt.min=new Date().toISOString().split('T')[0];
  $('#yr').textContent=new Date().getFullYear();

  // enquiry form -> WhatsApp
  var form=$('#form');
  function bad(id,cond){$('#'+id).closest('.f').classList.toggle('err',cond);return cond}
  ['name','phone'].forEach(function(id){$('#'+id).addEventListener('input',function(){this.closest('.f').classList.remove('err')})});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=$('#name').value.trim(), phone=$('#phone').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
    var b1=bad('name',name.length<2), b2=bad('phone',!/^[6-9]\d{9}$/.test(phone));
    if(b1||b2){(b1?$('#name'):$('#phone')).focus();return}
    var lines=['*New enquiry from website*','','*Name:* '+name,'*Phone:* '+phone,'*Room:* '+$('#room').value];
    if(dt.value) lines.push('*Move-in:* '+dt.value);
    var m=$('#msg').value.trim(); if(m) lines.push('*Message:* '+m);
    var url='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n')),w=null;
    try{w=window.open(url,'_blank')}catch(x){}
    var fb=$('#wafall'); fb.href=url; if(!w){fb.style.display='flex'}
  });
})();