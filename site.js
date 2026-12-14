(function(){
var bar=document.getElementById('bar');
function p(){var m=document.documentElement.scrollHeight-window.innerHeight;if(bar)bar.style.width=(m>0?Math.min(100,window.scrollY/m*100):0)+'%'}
window.addEventListener('scroll',p,{passive:true});window.addEventListener('resize',p);p();
var cur=document.querySelector('.dock nav a[aria-current]');
if(cur&&window.innerWidth<=860)cur.scrollIntoView({block:'nearest',inline:'center'});
var sl=[].slice.call(document.querySelectorAll('.dock .sub a'));
var ss=sl.map(function(a){return document.querySelector(a.getAttribute('href'))});
function spy(){var y=window.scrollY+window.innerHeight*0.35,c=-1;
ss.forEach(function(s,i){if(s&&s.getBoundingClientRect().top+window.scrollY<=y)c=i});
var m=document.documentElement.scrollHeight-window.innerHeight;if(m>0&&window.scrollY>=m-4&&ss.length)c=ss.length-1;
sl.forEach(function(a,i){a.classList.toggle('on',i===c)})}
if(sl.length){window.addEventListener('scroll',spy,{passive:true});window.addEventListener('resize',spy);spy()}
var els=[].slice.call(document.querySelectorAll('.rv'));
if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
els.forEach(function(el){io.observe(el)});
setTimeout(function(){els.forEach(function(el){el.classList.add('in')})},4000);
}else{els.forEach(function(el){el.classList.add('in')})}
})();
