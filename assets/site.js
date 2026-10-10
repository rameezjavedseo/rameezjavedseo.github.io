(function(){
var b=document.querySelector('.menu'),n=document.getElementById('nav');
if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
var lb=document.getElementById('lb'),li=lb.querySelector('img');
document.querySelectorAll('.zoom').forEach(function(z){z.addEventListener('click',function(){li.src=z.dataset.full;li.alt=z.querySelector('img').alt;lb.classList.add('open');lb.focus()})});
lb.addEventListener('click',function(){lb.classList.remove('open')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')});
var f=document.getElementById('contact-form');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var v=function(i){return f.elements[i].value};
var body='Name: '+v('name')+'\nEmail: '+v('email')+'\nWebsite: '+v('site')+'\nService: '+v('service')+'\n\n'+v('message');
location.href='mailto:rameezj7248@gmail.com?subject='+encodeURIComponent('SEO enquiry from '+v('name'))+'&body='+encodeURIComponent(body)})}
})();

(function(){
document.documentElement.classList.add('js');
var rm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
// scroll progress
var pb=document.querySelector('.progress');
function sp(){var h=document.documentElement;pb&&(pb.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%')}
window.addEventListener('scroll',sp,{passive:true});sp();
// reveal
var els=document.querySelectorAll('.card,.shots figure,.stats,.cta,section>h2,.marquee,.timeline');
els.forEach(function(e,i){e.classList.add('rv');e.style.transitionDelay=(i%3)*90+'ms'});
if('IntersectionObserver' in window&&!rm){
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
 els.forEach(function(e){io.observe(e)});
}else{els.forEach(function(e){e.classList.add('in')})}
// count-up (digits only, no movement, so it also runs with reduced motion)
function fmtOf(t){var m=t.match(/^([\d,.]+)(.*)$/);if(!m)return null;var raw=m[1],dec=(raw.split('.')[1]||'').length,comma=raw.indexOf(',')>-1;
 return {to:parseFloat(raw.replace(/,/g,'')),suf:m[2],fmt:function(v){var x=v.toFixed(dec);return comma?Number(x).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}):x}}}
var st=document.querySelector('.stats');
if(st&&'IntersectionObserver' in window){
 var nums=[].slice.call(st.querySelectorAll('strong')).map(function(el){var t=el.textContent.trim(),f=fmtOf(t);return f&&{el:el,t:t,f:f}}).filter(Boolean);
 nums.forEach(function(n){n.el.textContent=n.f.fmt(0)+n.f.suf});
 var so=new IntersectionObserver(function(en){if(!en[0].isIntersecting)return;so.disconnect();
  nums.forEach(function(n){var s=null;function step(ts){s=s||ts;var p=Math.min((ts-s)/1800,1),e=1-Math.pow(1-p,3);n.el.textContent=n.f.fmt(n.f.to*e)+n.f.suf;if(p<1)requestAnimationFrame(step);else n.el.textContent=n.t}requestAnimationFrame(step)})},{threshold:.3});so.observe(st)}
// role rotator
var r=document.querySelector('.rot');
if(r&&!rm){var roles=r.dataset.roles.split('|'),i=0;setInterval(function(){r.classList.add('out');setTimeout(function(){i=(i+1)%roles.length;r.textContent=roles[i];r.classList.remove('out')},350)},2600)}
})();
