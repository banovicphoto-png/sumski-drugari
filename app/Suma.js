'use client';
import {useEffect} from 'react';
export default function Suma(){
useEffect(()=>{

const S=[["Medina pjesma","qdHWsQN6bMc"],["Zekina pjesma","J2JlU1pG7ew"],["Lijina pjesma","vKfjXAcdhW0"]],F=["/lik0.webp","/lik1.webp","/lik2.webp"];
let raf;const deck=document.querySelector('.deck'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let on=false,a=0,v=0,drag=null,last=0,step=0,ac;
function angle(e){const r=d.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI}
function note(){try{ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime,n=[523,587,659,784,880,1047];
o.type='triangle';o.frequency.value=n[((step%10)+10)%10<6?((step%10)+10)%10:10-((step%10)+10)%10];g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.5)}catch(e){}}
function burst(n){if(calm)return;const r=d.getBoundingClientRect();for(let i=0;i<n;i++){const s=document.createElement('span');s.className='fly';s.textContent=['🍃','🎵','🍂','🌼','🎶'][Math.random()*5|0];document.body.append(s);
const x=r.left+r.width/2,y=r.top+r.height/2,q=Math.random()*6.28,m=r.width*(.55+Math.random()*.25);
s.animate([{transform:`translate(${x}px,${y}px) scale(.4)`,opacity:1},{transform:`translate(${x+Math.cos(q)*m}px,${y+Math.sin(q)*m}px) rotate(${q*120}deg)`,opacity:0}],{duration:900+Math.random()*700,easing:'ease-out'}).onfinish=()=>s.remove()}}
function turn(x){a+=x;const s=Math.floor(a/30);if(s!==step){step=s;if(drag||Math.abs(v)>2.5){note();burst(1)}}}
const box=document.querySelector('.songs'),d=document.querySelector('.disc'),img=d.firstChild,p=document.querySelector('.play');
function pick(i,spin){img.src=F[i];p.href='https://www.youtube.com/watch?v='+S[i][1];document.querySelector('.player iframe').src='https://www.youtube-nocookie.com/embed/'+S[i][1];[...box.children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j));if(spin){on=true;burst(10)}deck.classList.toggle("playing",on)}
box.textContent='';S.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s[0];b.onclick=()=>pick(i,true);box.append(b)});pick(0,false);
d.onpointerdown=e=>{d.setPointerCapture(e.pointerId);drag={p:angle(e),moved:0};v=0};
d.onpointermove=e=>{if(!drag)return;const n=angle(e),x=((n-drag.p+540)%360)-180;drag.p=n;drag.moved+=Math.abs(x);v=x;last=performance.now();turn(x)};
function toggle(){on=!on;deck.classList.toggle('playing',on);if(on){note();burst(8)}}
d.onpointerup=()=>{if(!drag)return;if(drag.moved<5)toggle();else if(performance.now()-last>100)v=0;drag=null};
d.onpointercancel=()=>drag=null;
d.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();toggle()}};
(function loop(){if(!drag){v+=((on&&!calm?1.2:0)-v)*.02;turn(v)}d.style.transform=`rotate(${a}deg)`;raf=requestAnimationFrame(loop)})();

const root=document.documentElement,nb=document.querySelector('.night');
nb.onclick=()=>{const n=root.classList.toggle('noc');nb.textContent=n?'Dobro jutro':'Laku noć'};
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});
document.querySelectorAll('.reveal,.friends').forEach(el=>{el.classList.add('reveal');io.observe(el)});
document.querySelectorAll('.friends>div').forEach((el,i)=>{el.tabIndex=0;el.onclick=()=>{el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop');step=i*2;note()}});
const sky=setInterval(()=>{if(calm||document.hidden)return;const n=root.classList.contains('noc'),s=document.createElement('span');s.className=n?'fly glow':'fly';s.textContent=n?'':'🍃';document.body.append(s);
const x=Math.random()*innerWidth,y=n?Math.random()*innerHeight:-40;s.animate([{transform:`translate(${x}px,${y}px)`,opacity:0},{opacity:.9,offset:.3},{transform:`translate(${x+Math.random()*160-80}px,${n?y-120:innerHeight}px) rotate(${n?0:360}deg)`,opacity:0}],{duration:n?4000:9000}).onfinish=()=>s.remove()},700);
return()=>{cancelAnimationFrame(raf);clearInterval(sky);io.disconnect()};
},[]);
return null;
}
