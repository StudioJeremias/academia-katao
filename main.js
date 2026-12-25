const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5577999189382";
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Academia Katão e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.72);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// músculos
const N={peito:"peito",ombros:"ombros",bracos:"braços",abdomen:"abdômen",pernas:"pernas"},K=Object.keys(N),sel=new Set(["peito"]);
const junta=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" e "+a.at(-1);
const pinta=()=>{const l=K.filter(k=>sel.has(k)),tudo=l.length==K.length;$$(".z").forEach(z=>z.classList.toggle("on",sel.has(z.dataset.z)));$$("[data-k]").forEach(b=>b.setAttribute("aria-pressed",sel.has(b.dataset.k)));$("[data-todos]").setAttribute("aria-pressed",tudo);
const n=junta(l.map(k=>N[k]));$("[data-sua]").textContent=tudo?"Treino de corpo todo.":n?`Treino de ${n}.`:"Escolha um músculo ou mande sem escolher.";
liga($("[data-envia]"),`Olá! Vi o site da Academia Katão e quero ${tudo?"treinar o corpo todo":n?"treinar "+n:"começar a treinar"}. Como funciona?`)};
const troca=k=>{sel.has(k)?sel.delete(k):sel.add(k);pinta()};$$("[data-k]").forEach(b=>b.onclick=()=>troca(b.dataset.k));$$(".z").forEach(z=>z.addEventListener("click",()=>troca(z.dataset.z)));
$("[data-todos]").onclick=()=>{const t=sel.size==K.length;sel.clear();t||K.forEach(k=>sel.add(k));pinta()};pinta();
// horário de Barreiras
const H={0:[8,12],1:[5,22.5],2:[5,22.5],3:[5,22.5],4:[5,22.5],5:[5,22.5],6:[8,12]},hh=h=>`${Math.floor(h)}h${h%1?"30":""}`;
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Bahia",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,[a,z]=H[d],on=t>=a&&t<z;
const s=on?`até as ${hh(z)} de hoje`:t<a?`abre hoje às ${hh(a)}`:`abre amanhã às ${hh(H[(d+1)%7][0])}`;$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",on));
$$(".dias li").forEach(l=>{const h=l.dataset.d.split(",").includes(""+d);l.classList.toggle("hoje",h);$(".ja",l)?.remove();if(h&&on){const j=document.createElement("i");j.className="ja";j.style.left=(t-5)/18*100+"%";$(".tri",l).append(j)}})};hora();setInterval(hora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v],h2").forEach(e=>io.observe(e));
