const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const m=$('.menu');m.onclick=()=>{const o=$('#nav').classList.toggle('open');m.setAttribute('aria-expanded',o)};
// The site is a preview: forms are checked but go nowhere until an inbox is connected.
$$('form[data-form]').forEach(f=>f.onsubmit=ev=>{ev.preventDefault();$('.note',f).textContent='Preview only: this form works, but nothing was sent.'});
$$('form.search').forEach(f=>{const a=$('[name=checkin]',f),b=$('[name=checkout]',f),d=n=>{const x=new Date();x.setDate(x.getDate()+n);return x.toLocaleDateString('en-CA')};a.min=d(0);b.min=d(1);
a.onchange=()=>{const x=new Date(a.value+'T12:00');x.setDate(x.getDate()+1);b.min=x.toLocaleDateString('en-CA');if(b.value&&b.value<b.min)b.value=''};
f.onsubmit=()=>{const one=!!a.value!==!!b.value;$$('input',f).forEach(i=>i.disabled=!i.value||(one&&i.type==='date'));setTimeout(()=>$$('input',f).forEach(i=>i.disabled=false),500)}});
const g=$('#sales');if(g){const all=$$('.sale',g),go=()=>{const k=$('#kind').value,s=$('#sort').value,key=s.replace('-','');let l=all.filter(x=>!k||x.dataset.kind===k);if(s)l=[...l].sort((x,y)=>(x.dataset[key]-y.dataset[key])*(s[0]==='-'?-1:1));g.replaceChildren(...l);$('#count').textContent=l.length+' shown'};$('#kind').onchange=$('#sort').onchange=go;go()}
// Home hero: pointing at (or tabbing to) a place opens it.
const ps=$$('.panel');ps.forEach(p=>['pointerenter','focus'].forEach(n=>p.addEventListener(n,v=>{if(v.pointerType!=='touch')ps.forEach(x=>x.classList.toggle('on',x===p))})));
// Property photos open full size.
const gi=$$('.gal img');if(gi.length){const d=document.createElement('dialog');d.innerHTML='<button class="btn pale" type="button">Close</button><img alt="">';document.body.append(d);let k=0;const show=n=>{k=(n+gi.length)%gi.length;$('img',d).src=gi[k].src;$('img',d).alt=gi[k].alt};gi.forEach((g,n)=>{g.tabIndex=0;g.onclick=()=>{show(n);d.showModal()};g.onkeydown=v=>{if(v.key==='Enter')g.onclick()}});d.onclick=v=>{v.target===$('img',d)?show(k+1):d.close()};d.onkeydown=v=>{if(v.key==='ArrowRight')show(k+1);if(v.key==='ArrowLeft')show(k-1)}}
