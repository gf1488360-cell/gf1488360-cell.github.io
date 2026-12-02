(function(){
var b=document.getElementById('burger'),l=document.getElementById('links');
if(b)b.addEventListener('click',function(){l.classList.toggle('open')});
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}})},{threshold:.1});els.forEach(function(e){o.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
var fb=document.querySelectorAll('.f'),cs=document.querySelectorAll('[data-cat]');
fb.forEach(function(x){x.addEventListener('click',function(){fb.forEach(function(y){y.classList.remove('on')});x.classList.add('on');var f=x.dataset.f;cs.forEach(function(c){c.style.display=(f==='all'||c.dataset.cat===f)?'':'none'})})});
})();
