const w=["Python Developer","Web Developer","AI Enthusiast","Technology Explorer"],el=document.getElementById("type");let i=0,j=0,d=0;
(function t(){const s=w[i];j+=d?-1:1;el.textContent=s.slice(0,j);let ms=d?40:80;if(!d&&j===s.length){d=1;ms=1400}else if(d&&j===0){d=0;i=(i+1)%w.length;ms=300}setTimeout(t,ms)})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const n=+e.target.dataset.n,dc=+(e.target.dataset.d||0);let k=0;const iv=setInterval(()=>{k++;e.target.textContent=(n*k/30).toFixed(dc);if(k>=30)clearInterval(iv)},30)}));
document.querySelectorAll("[data-n]").forEach(b=>io.observe(b));
document.getElementById("theme").onclick=()=>{const r=document.documentElement,dark=getComputedStyle(r).colorScheme==="dark";r.dataset.theme=dark?"light":"dark"};
