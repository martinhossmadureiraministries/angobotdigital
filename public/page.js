document.getElementById('closing').onclick=()=>document.getElementById('profile').close();
new MutationObserver(()=>document.getElementById('menu').setAttribute('aria-expanded',document.querySelector('nav').classList.contains('open'))).observe(document.querySelector('nav'),{attributes:true,attributeFilter:['class']});

const $=s=>document.querySelector(s),ss=[...document.querySelectorAll('section')],stage=$('#stage'),orbit=$('#orbit'),pause=$('#pause'),next=$('#next'),nav=$('nav'),eyes=document.querySelectorAll('.eye'),colors=['#fffbf2','#ffead5','#101e36','#fef8ec','#112844','#fffbf2'],side=[.75,.75,.25,.75,.25,.75];let current=0,still=matchMedia('(prefers-reduced-motion: reduce)').matches,raf=0;
let travel=0;
function interrupt(){cancelAnimationFrame(travel);travel=0}
for(const event of ['wheel','touchstart','pointerdown','keydown','resize'])addEventListener(event,interrupt,{passive:true});
function go(i){nav.classList.remove('open');interrupt();const from=scrollY,span=(document.documentElement.scrollHeight-innerHeight)/5,d=i*span-from,start=performance.now(),duration=Math.min(3300,1900*Math.sqrt(Math.abs(d)/span));
if(still||Math.abs(d)<2)return scrollTo(0,from+d);
function frame(now){const t=clamp((now-start)/duration);scrollTo(0,from+d*(.55*t+.45*ease(t)));if(t<1)travel=requestAnimationFrame(frame)}travel=requestAnimationFrame(frame)}
document.querySelectorAll('h1,h2').forEach(h=>{let walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(n=>{let f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim())f.append(w);else{let el=document.createElement('span');el.style='color:inherit;display:inline-block';el.textContent=w;f.append(el)}});n.replaceWith(f)})});ss.forEach((s,i)=>{let b=document.createElement('button');b.ariaLabel=s.id;b.onclick=()=>go(i);$('#dots').append(b)});document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();go(ss.indexOf($(a.hash)))});$('#menu').onclick=()=>nav.classList.toggle('open');next.onclick=()=>go((current+1)%6);pause.onclick=()=>{still=!still;draw()};onkeydown=e=>{if($('dialog[open]'))return;if(e.key=='Escape')nav.classList.remove('open');if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();go(Math.min(5,Math.max(0,current+(e.key=='ArrowDown'?1:-1))))}};
let prev=0,way=1;const clamp=n=>Math.min(1,Math.max(0,n)),ease=n=>(n=clamp(n),n*n*(3-2*n));function draw(){raf=0;let w=innerWidth,h=innerHeight,m=(w<=800||w<=h)&&!(h<=530&&w>h),v=clamp(scrollY/(document.documentElement.scrollHeight-h))*5;if(still)v=Math.round(v);let j=Math.min(4,Math.floor(v)),t=v-j,k=ease((t-.24)/.52),i=current=Math.round(v),cross=j>0&&t>.24&&t<.76,x=m?.5+(v<1?v:v>4?1-ease((v-4.6)/.4):1)*((side[j]-.5)+(side[j+1]-side[j])*k)*.48:side[j]+(side[j+1]-side[j])*k;
let zoom=1-ease(v)+ease((v-4.62)/.38),full=Math.min(h*(m?.49:.82),w*(m?1.1:.74)),big=Math.min(h*(m?1.11:1.87),w*(m?2.08:1.12)),size=full+(big-full)*zoom,top=(m?h*.51:(h-full)/2+h*.03)*(1-zoom)+(m?h*.45:h*.105)*zoom;
let body=document.body;const wave=!still&&v<.27;
if(stage.classList.contains('welcome')!==wave)stage.classList.toggle('welcome',wave);
if(wave)stage.style.setProperty('--lower',ease(v/.26));
body.classList.toggle('still',still);body.classList.toggle('dark',i==2||i==4);body.style.backgroundColor=colors[i];body.style.transition=still?'none':'background-color .38s';stage.style.width=size*.670886+'px';// Turn before travelling. Tie footfall frequency to distance in body heights.
if(Math.abs(v-prev)>.00001)way=Math.sign(v-prev);prev=v;
const facing=(side[j+1]>side[j]?1:-1)*way;
const turn=j&&!still?ease((t-.1)/.14)*ease((.90-t)/.14):0;
const profile=ease((turn-.5)*2),front=1-ease(turn*2);
const cycles=Math.max(1,Math.round(w*(m?.24:.5)/(full*.55)));
const phase=2*Math.PI*cycles*k, swing=Math.sin(phase), lift=Math.cos(phase)*Math.sin(Math.PI*k)**.25;
const bob=full*.012*swing*swing;
stage.style.transform=`translate3d(${x*w-size*.335443}px,${top-bob}px,0) rotate(${swing*facing*.65}deg)`;
$('#bot').style.opacity=front;
$('#pivot').style.opacity=1-front-profile;
$('#pivot').style.transform=`scaleX(${facing})`;
$('#side').style.opacity=profile;$('#side').style.transform=`scaleX(${facing})`;
for(const [selector,sign] of [['.near',1],['.far',-1]]){
 const up=Math.max(0,sign*lift);
 $(selector).style.transform=`translateY(${-up*3.3}%) rotate(${sign*swing*22+up*4}deg)`;
}
$('.sleeve').style.transform=`rotate(${-swing*16}deg)`;
stage.style.setProperty('--cast',1-.12*swing*swing);$('#orbit b').textContent=['</>','AO','{ }','✜','⚙','@'][i];orbit.style.left=x*100+'%';$('main').style.setProperty('--x',x*100+'%');orbit.style.opacity=cross?.3:1;
ss.forEach((s,n)=>{let delta=n-v,fade=ease((Math.abs(delta)-.13)/.30);s.style.opacity=1-fade;s.style.transform=`translateY(calc(${m?'0%':'-50%'} + ${Math.sign(delta)*fade*85}px))`;s.style.pointerEvents=n==i?'auto':'none';s.inert=n!=i;if(n==i)s.querySelectorAll('span').forEach((a,q)=>a.style.transform=`translateY(${fade*q*11}px)`);$('#dots').children[n].classList.toggle('on',n==i)});[...nav.children].forEach((a,n)=>a.classList.toggle('active',(i===n&&n<2)||(n===2&&i>=2&&i<=4)));$('#count').textContent=`0${i+1} / 06`;next.textContent=i==5?'↑':'↓';next.ariaLabel=i==5?'Voltar ao início':'Avançar';pause.textContent=still?'▷':'Ⅱ';pause.ariaLabel=still?'Activar movimento':'Reduzir movimento';if(still)eyes.forEach(e=>e.style.transform='none')}
function queue(){if(!raf)raf=requestAnimationFrame(draw)}onscroll=onresize=queue;onpointermove=e=>{if(still||e.pointerType!='mouse')return;let r=stage.getBoundingClientRect();let u=Math.tanh((e.clientX-r.left-r.width/2)/340);stage.style.setProperty('--tilt',u*3+'deg');stage.style.setProperty('--yaw',u*6+'deg');stage.style.setProperty('--light',u*45+'%');eyes.forEach(o=>o.style.transform=`translate(${Math.tanh((e.clientX-r.left-r.width/2)/250)*57}%,${Math.tanh((e.clientY-r.top-r.height*.23)/180)*17}%)`)};
let happyTimer;function greet(){if(still)return;stage.classList.add('happy');clearTimeout(happyTimer);happyTimer=setTimeout(()=>stage.classList.remove('happy'),1000)}$('#hello').onclick=greet;$('#found').onclick=()=>$('#profile').showModal();document.querySelectorAll('.btn,.found').forEach(b=>{b.onpointerenter=greet;b.onpointermove=e=>{if(!still&&e.pointerType=='mouse'){let r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.06}px ${(e.clientY-r.top-r.height/2)*.12}px`}};b.onpointerleave=()=>b.style.translate='none'});draw();

const letter=$('#letter'),statusBox=$('#status'),send=$('#send'),draft=$('#draft');let enabled=false,stock=20;
function stockView(){ $('#qty').textContent=stock;$('progress').value=stock;$('#indicator').textContent=stock<15?'⚠ Repor stock · faltam '+(20-stock)+' caixas para voltar a 20.':'Stock suficiente';$('#sell').disabled=stock<7 }
$('#sell').onclick=()=>{stock-=7;stockView()};$('#resetStock').onclick=()=>{stock=20;stockView()};document.querySelectorAll('.showcase').forEach(el=>el.onclick=()=>{nav.classList.remove('open');$('#sample').showModal()});document.querySelectorAll('.x').forEach(el=>el.onclick=()=>el.closest('dialog').close());
function fields(){return Object.fromEntries(new FormData(letter))}
function updateDraft(){const d=fields();draft.href='https://mail.google.com/mail/?view=cm&fs=1&to=angobotdigital@gmail.com&su='+encodeURIComponent('AngoBot — '+d.servico)+'&body='+encodeURIComponent(d.nome+' • '+d.email+'\n\n'+d.mensagem)}
function openMail(){updateDraft();$('#write').showModal();$('#write').scrollTop=0}
$('#custom').onclick=()=>{$('#sample').close();letter.elements.servico.value='Sistema';openMail()};$('#mail').onclick=openMail;
letter.oninput=()=>{statusBox.textContent='';updateDraft()};
function mode(on){enabled=on;send.textContent=on?'Enviar mensagem ↗':'Preparar no Gmail ↗';if(!on)statusBox.textContent='Abre um rascunho. Confirma o envio no Gmail.'}
mode(false);if(/^https?:$/.test(location.protocol))fetch('/api/estado').then(r=>r.json()).then(d=>mode(d.ativo===true)).catch(()=>{});
letter.onsubmit=async e=>{e.preventDefault();let data=fields();if(data.nome.trim().length<2||data.mensagem.trim().length<10){statusBox.textContent='Indica o teu nome e escreve pelo menos 10 caracteres na mensagem.';return}updateDraft();if(!enabled){draft.click();statusBox.textContent='Confirma o envio no Gmail. Se não abrir, usa o endereço abaixo.';return}send.disabled=true;statusBox.textContent='A enviar…';try{let r=await fetch('/api/contacto',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok||!(await r.json()).ok)throw Error();letter.reset();updateDraft();statusBox.textContent='Mensagem enviada. Obrigado por falares connosco!'}catch{statusBox.textContent='Não foi possível confirmar o envio. Usa o Gmail ou o WhatsApp.'}finally{send.disabled=false}};
;(()=>{
 const hand=new Image();hand.className='palmChest';hand.alt='';$('#bot').append(hand);
 let enabled=false,started=0,frame=0,ready=false;
 hand.onload=()=>{ready=true;updatePose()};
 function tick(now){
 frame=0;if(!enabled)return;
 const cycle=((now-started)%10500)/1000;
 const amount=ease((cycle-.3)/1.9)*(1-ease((cycle-5.7)/2.1));
 const progress=scrollY*5/(document.documentElement.scrollHeight-innerHeight);
 const strength=amount*ease((progress-.68)/.24)*ease((1.14-progress)/.12);
 const bend=Math.sin(Math.PI*strength);
 hand.style.transform=`translate(${strength*3}%,${-strength*15}%) rotate(${(1-strength)*109-5*strength}deg) scale(${.87+.19*strength-.22*bend},${.86+.14*strength})`;
 frame=requestAnimationFrame(tick)
 }
 function updatePose(){const pos=scrollY*5/(document.documentElement.scrollHeight-innerHeight);
 if(!hand.hasAttribute('src')&&pos>.25&&!still)hand.src='heart.webp';
 const active=ready&&!still&&pos>.68&&pos<1.14;
 stage.classList.toggle('introPose',active);
 const run=active&&!document.hidden&&!document.querySelector('dialog[open]');
 if(enabled===run)return;enabled=run;cancelAnimationFrame(frame);if(run){started=performance.now();tick(started)}
 }
 addEventListener('scroll',updatePose,{passive:true});addEventListener('resize',updatePose);pause.addEventListener('click',updatePose);document.addEventListener('visibilitychange',updatePose);document.querySelectorAll('dialog').forEach(d=>d.addEventListener('toggle',updatePose));updatePose()
})();
