(function(){
const b=document.querySelector('.menu'),n=document.querySelector('.top nav');
if(b)b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'));
// Contact form: opens WhatsApp or the visitor's email app. Nothing is stored on this site.
const f=document.getElementById('enquiry');
if(f){const t=new URLSearchParams(location.search).get('topic');if(t){const o=[...f.topic.options].find(o=>o.value===t);if(o)f.topic.value=t}
f.addEventListener('submit',e=>{e.preventDefault();const er=f.querySelector('.err');
if(f.elements.name.value.trim()===''||f.message.value.trim()===''){const m=f.elements.name.value.trim()===''?f.elements.name:f.message;er.textContent=m===f.message?'Describe the part or problem, then send.':'Enter your name, then send.';m.focus();return}
er.textContent='';const txt='Name: '+f.elements.name.value.trim()+(f.company.value.trim()?'\nCompany: '+f.company.value.trim():'')+'\nAbout: '+f.topic.options[f.topic.selectedIndex].text+'\n\n'+f.message.value.trim();
const url=e.submitter&&e.submitter.value==='email'?'mailto:contact@kadkraft.com?subject='+encodeURIComponent('Website enquiry: '+f.topic.options[f.topic.selectedIndex].text)+'&body='+encodeURIComponent(txt):'https://wa.me/919316172015?text='+encodeURIComponent(txt);
if(url.startsWith('mailto'))location.href=url;else window.open(url,'_blank','noopener')})}
// Gear pair: standard full-depth involute spur gears, module 1, no profile shift.
const c=document.getElementById('gear-pair');if(!c)return;
const x=c.getContext('2d'),q=i=>document.getElementById(i),st=matchMedia('(prefers-reduced-motion:reduce)');
let z1,z2,al,th=0,run=!st.matches,last=0;const inv=a=>Math.tan(a)-a;
function geo(){z1=+q('z1').value;z2=+q('z2').value;const d=+q('pa').value;al=d*Math.PI/180;q('o1').value=z1;q('o2').value=z2;q('o3').value=d+'°';
const g=calc(),zm=Math.round(2/Math.sin(al)**2),s=q('says');const under=z1<zm;s.className=under?'warn':'';
s.textContent=under?`A standard ${z1}-tooth pinion is undercut at ${d}°: it needs about ${zm} teeth, or a profile shift.`:`Ratio ${(z2/z1).toFixed(2)}, contact ratio ${g.eps.toFixed(2)}. On average, ${g.eps.toFixed(2)} pairs of teeth share the load. ${g.eps<1.4?'More teeth or a lower pressure angle would raise it.':'A higher figure usually means smoother running.'}`;if(!run)draw()}
function calc(){const r1=z1/2,r2=z2/2,b1=r1*Math.cos(al),b2=r2*Math.cos(al),a=r1+r2,T=a*Math.sin(al);const l1=Math.min(Math.sqrt((r1+1)**2-b1*b1),T),l2=Math.min(Math.sqrt((r2+1)**2-b2*b2),T);return{r1,r2,b1,b2,a,T,lo:T-l2,hi:l1,eps:(l1+l2-T)/(Math.PI*Math.cos(al))}}
function gear(cx,z,rot,fill,line,hub){const r=z/2,rb=r*Math.cos(al),ra=r+1,rf=r-1.25,s=Math.max(rb,rf);x.beginPath();for(let i=0;i<z;i++){const p=rot+i*2*Math.PI/z,w=R=>Math.PI/(2*z)+inv(al)-inv(Math.acos(Math.min(1,rb/R)));const P=(R,A)=>x.lineTo(cx+R*Math.cos(A),R*Math.sin(A));P(rf,p-w(s));for(let k=0;k<=7;k++){const R=s+(ra-s)*k/7;P(R,p-w(R))}for(let k=7;k>=0;k--){const R=s+(ra-s)*k/7;P(R,p+w(R))}P(rf,p+w(s))}x.closePath();x.moveTo(cx+hub,0);x.arc(cx,0,hub,0,2*Math.PI,true);x.closePath();x.fillStyle=fill;x.fill('evenodd');x.strokeStyle=line;x.lineWidth=.07;x.stroke()}
function draw(){const W=c.clientWidth,H=c.clientHeight,D=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(W*D)||c.height!==Math.round(H*D)){c.width=Math.round(W*D);c.height=Math.round(H*D)}
const g=calc();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);const narrow=innerWidth<=1000,sc=narrow?Math.min(W/27,H/30):Math.max(9,Math.min(21,W*.5/(z1+2)));
x.setTransform(sc*D,0,0,-sc*D,(narrow?W*.42:(z1+1.5)*sc+8)*D,(narrow?H*.27:H*.36)*D);
gear(-g.r1,z1,th,'#0b4163','#062a42',Math.max(1.4,g.r1*.3));gear(g.r2,z2,Math.PI+Math.PI/z2-th*z1/z2,'#b9c8d1','#4d6677',g.r2*.3);
const L=l=>[-g.r1+g.b1*Math.cos(al)+l*Math.sin(al),-g.b1*Math.sin(al)+l*Math.cos(al)];
x.strokeStyle='#de2a1a';x.lineWidth=.13;x.beginPath();x.moveTo(...L(g.lo));x.lineTo(...L(g.hi));x.stroke();
for(let i=0;i<z1;i++){let p=(th+i*2*Math.PI/z1)%(2*Math.PI);if(p>Math.PI)p-=2*Math.PI;const l=g.b1*(p+Math.PI/(2*z1)+Math.tan(al));if(l>=g.lo&&l<=g.hi){x.beginPath();x.arc(...L(l),.36,0,7);x.fillStyle='#de2a1a';x.fill();x.lineWidth=.12;x.strokeStyle='#fff';x.stroke()}}}
function tick(t){if(run){th+=Math.min(50,t-last)/1000*4.2/z1;last=t;if(scrollY<innerHeight*1.2)draw();requestAnimationFrame(tick)}}
const pb=q('run');pb.textContent=run?'Stop the gears':'Run the gears';pb.onclick=()=>{run=!run;pb.textContent=run?'Stop the gears':'Run the gears';if(run){last=performance.now();requestAnimationFrame(tick)}};
['z1','z2','pa'].forEach(i=>q(i).oninput=geo);addEventListener('resize',draw);geo();draw();if(run)requestAnimationFrame(t=>{last=t;tick(t)});
})();
