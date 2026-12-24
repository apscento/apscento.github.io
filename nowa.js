// Ruch strony: swiatlo w tle, linia od logo, rozwijane wiersze i wybor ekranu aplikacji
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],spokoj=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mieszaj=(a,b,t)=>a+(b-a)*t,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),kolor=e=>rgb(getComputedStyle(e).getPropertyValue('--l').trim());
const main=$('main'),NIEB=rgb('#3d8bff'),BORDO=rgb('#e0567f');
// naglowek: slowa wjezdzaja po kolei, takze po zmianie jezyka
const h=$('.slowa'),slowa=()=>{if(h&&!h.querySelector('i'))h.innerHTML=h.innerHTML.split(/(<br>)|\s+/).filter(Boolean).map((s,i)=>s==='<br>'?'<br>':`<span><i style="--i:${i}">${s}</i></span>`).join(' ')};slowa();
// wiersze na stronie glownej
const pas=$$('.wiersze .pas:not(a)');let wybrane=!pas.length;
pas.forEach(p=>p.firstElementChild.onclick=()=>{wybrane=true;pas.forEach(q=>{q.classList.toggle('on',q===p);q.firstElementChild.setAttribute('aria-expanded',q===p)})});
// ekrany na stronie aplikacji
$$('.ekrany').forEach(s=>{const g=[...s.querySelectorAll('.ekran')],t=s.querySelector('.tasma'),a=s.querySelector('a.tel'),im=[...t.children];let n=0;
const pokaz=i=>{n=i;g.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));im.forEach((o,j)=>o.setAttribute('aria-hidden',i!==j));t.style.transform=`translateY(${-100*i}%)`;a.href=im[i].src};
g.forEach((b,i)=>b.onclick=()=>pokaz(i));pokaz(0);
const m=[...s.querySelectorAll('.motyw button')];m.forEach(b=>b.onclick=()=>{m.forEach(q=>q.setAttribute('aria-pressed',q===b));im.forEach(o=>o.src=o.getAttribute('src').replace(/-(light|dark)\.webp/,`-${b.dataset.motyw}.webp`));pokaz(n)})});
// spis tresci na stronie prywatnosci
const spis=$$('.legal-aside a'),sekcje=spis.map(a=>$(a.getAttribute('href')));
const czytany=()=>{if(!spis.length)return;let i=0;sekcje.forEach((s,j)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.35)i=j});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)i=spis.length-1;spis.forEach((a,j)=>a.classList.toggle('on',i===j))};czytany();addEventListener('scroll',czytany,{passive:true});
// linia od znaku w logo, lewym marginesem, do wybranego elementu
main.insertAdjacentHTML('afterbegin','<svg id="linia" aria-hidden="true"><path pathLength="1"/></svg>');
const kreska=$('#linia path');let X=null,Y,K=null,D='';
function linia(){const cel=$('.pas.on')||$('.ekran[aria-pressed=true]')||(innerWidth>1000&&$('.legal-aside .on'));kreska.style.visibility=cel?'visible':'hidden';if(!cel)return;
const m=main.getBoundingClientRect(),l=$('.gora .logo').getBoundingClientRect(),r=cel.getBoundingClientRect(),waski=innerWidth<=1000;
const x0=l.left+l.width*.055,y0=l.top-m.top+l.height*.8,mx=waski?12:l.left*.42,cx=r.left+4,cy=r.top-m.top+Math.min(r.height/2,waski?31:35),q=spokoj||X===null?1:.16;
X=X===null?cx:mieszaj(X,cx,q);Y=Y===undefined?cy:mieszaj(Y,cy,q);
const d=`M${x0},${y0}C${x0},${y0+34} ${mx},${y0+30} ${mx},${y0+80}L${mx},${Y-10}Q${mx},${Y} ${mx+10},${Y}L${X},${Y}`;if(d!==D)kreska.setAttribute('d',D=d);
const k=kolor(cel);K=K?K.map((v,i)=>mieszaj(v,k[i],spokoj?1:.09)):k;kreska.setAttribute('stroke',`rgb(${K.map(v=>Math.round(v*255))})`)}
// swiatlo w tle; kolor idzie za wybrana aplikacja
document.body.insertAdjacentHTML('afterbegin','<canvas id="swiatlo" aria-hidden="true"></canvas>');
const cv=$('#swiatlo'),gl=cv.getContext('webgl'),U={};
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 r,m;uniform float t,k;uniform vec3 a,b;
float los(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 q=(gl_FragCoord.xy-.5*r)/min(r.x,r.y),p=q*1.25+m*.18;
for(int i=1;i<5;i++){float f=float(i);p+=vec2(sin(p.y*f*1.15+t*.32+f*1.7),cos(p.x*f*.95-t*.27+f*2.3))*.42/f;}
float w=pow(.5+.5*sin(p.x*2.1+p.y*1.4),2.6),z=pow(.5+.5*cos(p.y*2.4-p.x*.8+t*.1),4.);
float s=exp(-dot(q,q)*1.5);vec3 c=vec3(.031,.031,.039)+(a*w*.85+b*z*.5)*s*k;
gl_FragColor=vec4(c+(los(gl_FragCoord.xy+t)-.5)/160.,1.);}`));
gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);for(const n of'rmtkab')U[n]=gl.getUniformLocation(pr,n)}
const rozmiar=()=>{cv.width=innerWidth*.6;cv.height=innerHeight*.6;gl&&gl.viewport(0,0,cv.width,cv.height)};addEventListener('resize',rozmiar);rozmiar();
let mx=0,my=0,M=[0,0],A=null,B;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
function klatka(ms){linia();
if(gl){M=[mieszaj(M[0],mx,.06),mieszaj(M[1],my,.06)];const on=$('.pas.on')||$('.karta'),a=wybrane&&on?kolor(on):NIEB,b=wybrane&&on?NIEB.map((v,i)=>mieszaj(v,a[i],.5)):BORDO;
A=A?A.map((v,i)=>mieszaj(v,a[i],.045)):a;B=B?B.map((v,i)=>mieszaj(v,b[i],.045)):b;
const z=$('.karta')||(pas.length&&pas[0].parentElement),k=z?Math.min(1,Math.max(.3,.4+z.getBoundingClientRect().bottom/innerHeight)):.45;
gl.uniform2f(U.r,cv.width,cv.height);gl.uniform2f(U.m,M[0],-M[1]);gl.uniform1f(U.t,spokoj?8:ms/1000+8);gl.uniform1f(U.k,.76*k);gl.uniform3fv(U.a,A);gl.uniform3fv(U.b,B);gl.drawArrays(gl.TRIANGLES,0,3)}
requestAnimationFrame(klatka)}requestAnimationFrame(klatka);
new MutationObserver(slowa).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
