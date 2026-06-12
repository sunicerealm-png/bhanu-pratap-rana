
const observer=new IntersectionObserver(entries=>{
entries.forEach(e=>{
if(e.isIntersecting){
e.target.animate([
{opacity:0,transform:'translateY(40px)'},
{opacity:1,transform:'translateY(0)'}
],{duration:1000,fill:'forwards'});
}
});
});
document.querySelectorAll('section,.card,.project').forEach(el=>observer.observe(el));
