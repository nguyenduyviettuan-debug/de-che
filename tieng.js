// TIENG DONG: tu tinh song am (khong dung file thu san). TIENG.tao(ten, bien the, tan so lay mau) -> Float32Array
(function(G){
'use strict';
const PI2=Math.PI*2;
function ngau(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
class Song{
 constructor(giay,sr,hat){this.sr=sr;this.a=new Float32Array(Math.ceil(giay*sr));this.r=ngau(hat*7919+13)}
 // go vao vat cung: tong cac tan so rieng tat dan
 go(t0,M,k=1){const{sr,a}=this,i0=t0*sr|0;for(const[f,g,d]of M){if(f>sr*.46)continue;const w=PI2*f/sr,ph=this.r()*.6,e=Math.exp(-1/(d*sr));let v=g*k;const n=Math.min(a.length-i0,d*sr*7|0),c=2*Math.cos(w);let y1=Math.sin(ph-w),y2=Math.sin(ph-2*w);for(let i=0;i<n;i++){const y=c*y1-y2;y2=y1;y1=y;a[i0+i]+=y*v*(i<24?i/24:1);v*=e}}return this}
 // on loc dai: f0->f1, bao: len nhanh tat dan, hoac hinh chuong
 on(t0,d,g,f0,f1=f0,Q=1,kieu='tat',loai='bp'){const{sr,a}=this,i0=t0*sr|0,n=Math.min(a.length-i0,d*sr|0);let l=0,b=0;const q=1/Q;for(let i=0;i<n;i++){const p=i/n,f=2*Math.sin(Math.PI*Math.min(.24,f0*Math.pow(f1/f0,p)/sr)),x=this.r()*2-1;l+=f*b;const h=x-l-q*b;b+=f*h;const e=kieu==='tat'?Math.exp(-p*5)*(i<40?i/40:1)*(1-p):Math.sin(Math.PI*p)**1.5;a[i0+i]+=(loai==='bp'?b:loai==='lp'?l:h)*g*e}return this}
 // am tram tut cao do
 dap(t0,d,g,f0,f1){const{sr,a}=this,i0=t0*sr|0,n=Math.min(a.length-i0,d*sr|0);let ph=0;for(let i=0;i<n;i++){const p=i/n;ph+=PI2*f0*Math.pow(f1/f0,Math.sqrt(p))/sr;a[i0+i]+=Math.sin(ph)*g*Math.exp(-p*4.5)*(1-p)*(i<30?i/30:1)}return this}
 // giong keu: xung thanh quan qua 3 khoang cong huong
 giong(t0,d,g,F,CH,o={}){const{sr,a}=this,i0=t0*sr|0,n=Math.min(a.length-i0,d*sr|0),L=(A,p)=>{const x=p*(A.length-1),i=Math.min(A.length-2,x|0);return A.length<2?A[0]:A[i]+(A[i+1]-A[i])*(x-i)};let ph=0,j=0;const S=CH.map(()=>[0,0]);for(let i=0;i<n;i++){const p=i/n;if(i%64===0)j=(this.r()-.5)*(o.tho||.03);let f=L(F,p)*(1+j)*(1+(o.rung||0)*Math.sin(PI2*(o.nhip||6)*i/sr));ph+=f/sr;ph-=ph|0;let x=ph<.6?Math.sin(Math.PI*ph/.6)**2*2-1:-1;x=(x*(1-(o.hoi||.12))+(this.r()*2-1)*(o.hoi||.12));if(o.giat)x*=1-o.giatK*(.5+.5*Math.sin(PI2*o.giat*i/sr));let y=0;for(let k=0;k<CH.length;k++){const[fc,gk,Q]=CH[k],s=S[k],w=2*Math.sin(Math.PI*Math.min(.24,(Array.isArray(fc)?L(fc,p):fc)/sr));s[0]+=w*s[1];const h=x-s[0]-s[1]/Q;s[1]+=w*h;y+=s[1]*gk}const e=Math.min(1,p/(o.vao||.08))*Math.min(1,(1-p)/(o.ra||.35));a[i0+i]+=y*g*e}return this}
 xong(dinh){const a=this.a;let m=0,tb=0;for(let i=0;i<a.length;i++)tb+=a[i];tb/=a.length;for(let i=0;i<a.length;i++){a[i]-=tb;m=Math.max(m,Math.abs(a[i]))}const k=dinh/(m||1),z=Math.min(400,a.length);for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*k*1.25)/1.25;for(let i=0;i<z;i++)a[a.length-1-i]*=i/z;return a}}
const thep=(r,f)=>[[f,.5,.16],[f*1.51,.42,.13],[f*2.32,.36,.11],[f*2.93,.30,.085],[f*3.87,.24,.06],[f*5.1,.16,.04]].map(([a,b,c])=>[a*(.985+r()*.03),b*(.6+r()*.7),c*(.8+r()*.5)]);
const goM=(r,f,d=.05)=>[[f,.9,d],[f*1.62,.55,d*.8],[f*2.41,.35,d*.6],[f*3.7,.2,d*.4]].map(([a,b,c])=>[a*(.96+r()*.08),b*(.7+r()*.6),c]);
const O=[[520,1,7],[1050,.6,8],[2450,.28,9]],A_=[[760,1,7],[1250,.7,8],[2600,.3,9]];
// ten: [giay, dinh, ham]
const D={
 // --- bao dong: tu va va trong khi dich danh, trong don dap khi thu can
 bidanh:[2.3,.85,(s,r)=>{const K=[[300,1,2],[640,.9,3],[1300,.45,3],[2300,.18,4]];s.giong(0,.5,1,[138,147,147],K,{hoi:.04,vao:.12,ra:.25,tho:.008}).giong(.52,1.5,1.15,[180,196,196,192],K,{hoi:.04,rung:.012,nhip:5,vao:.07,ra:.4,tho:.008});for(const[t,g]of[[0,1],[.26,.7],[.52,1.1],[.78,.7],[1.04,1],[1.3,.7],[1.56,.9]])s.dap(t,.34,1.1*g,98,40).on(t,.05,.35*g,420)}],
 bidanhthu:[1.25,.8,(s,r)=>{for(const[t,g]of[[0,1],[.15,.8],[.3,1.1],[.62,1],[.77,.8],[.92,1.1]])s.dap(t,.24,1.2*g,150,62).on(t,.045,.5*g,700);s.giong(.3,.75,.7,[208,233,220],[[420,1,3],[900,.8,3],[1700,.35,4]],{hoi:.05,rung:.02,nhip:7,vao:.08,ra:.4})}],
 camco:[.32,.5,(s,r)=>s.on(0,.03,.6,1500).go(0,goM(r,330+r()*50,.04),1).dap(0,.09,.7,140,70).on(.04,.2,.35,900,2100,1,'chuong')],
 // --- danh nhau
 thep:[.75,.62,(s,r)=>s.on(0,.03,.9,5200,5200,.8).go(0,thep(r,1350+r()*500),.8).go(.012+r()*.02,thep(r,2100+r()*600),.45).dap(0,.07,.5,240,120)],
 khien:[.45,.62,(s,r)=>s.on(0,.03,.7,2600).go(0,goM(r,260+r()*60,.06),.9).go(0,thep(r,900+r()*200).slice(0,4),.35).dap(0,.12,.8,150,75)],
 chemthit:[.32,.6,(s,r)=>s.on(0,.09,.9,3600,1500,.9).on(.015,.12,1.1,620,300,.9).dap(.012,.13,.8,150,62)],
 dam:[.34,.55,(s,r)=>s.on(0,.10,.55,1300,3000,1.6,'chuong').on(.06,.07,.9,900,500).dap(.06,.14,.9,190,70)],
 damthep:[.5,.58,(s,r)=>s.on(0,.05,.5,1800).go(.02,thep(r,1750+r()*400),.5).go(.02,goM(r,340),.6).dap(.02,.1,.6,170,80)],
 kych:[.8,.68,(s,r)=>s.on(0,.10,.6,900,2600,1.2,'chuong').go(.05,thep(r,1050+r()*250),.8).on(.05,.05,.9,4200).dap(.05,.2,1.1,130,48)],
 dom:[.9,.7,(s,r)=>s.on(0,.12,.6,700,2400,1,'chuong').go(.06,thep(r,980+r()*200),.7).go(.06,thep(r,1470+r()*200),.5).on(.05,.35,.6,1500,500,.7).dap(.06,.24,1.2,120,42)],
 vung:[.26,.30,(s,r)=>s.on(0,.24,1,650+r()*200,1700+r()*500,2.2,'chuong')],
 cung:[.42,.5,(s,r)=>{const f=150+r()*30;s.go(0,[[f,.8,.05],[f*2.02,.6,.045],[f*3.05,.4,.03],[f*4.1,.3,.02]],1).on(0,.02,.6,2600).on(.02,.26,.5,2300,1100,2.5,'chuong')}],
 tenthit:[.22,.5,(s,r)=>s.on(0,.03,.7,2400).on(0,.07,.9,700,380).dap(0,.08,.6,210,90)],
 tengo:[.35,.55,(s,r)=>{s.on(0,.015,.8,3200).go(0,goM(r,480+r()*160,.035),1);const f=95+r()*30;s.go(.01,[[f,.35,.09],[f*2,.25,.08],[f*3.1,.12,.06]],1)}],
 tendat:[.18,.34,(s,r)=>s.on(0,.06,1,900,450).dap(0,.05,.4,160,90)],
 xe:[1.3,.88,(s,r)=>{s.dap(0,.45,1.5,92,34).on(0,.05,1,1900).go(0,goM(r,150,.10),1.2).go(.02,goM(r,265,.07),.8);for(let i=0;i<14;i++)s.go(.08+r()*.7,goM(r,380+r()*900,.02),.22*(1-i/18));s.on(.03,.6,.45,420,180,.7)}],
 dapnha:[.4,.55,(s,r)=>{s.on(0,.05,.9,1700).go(0,goM(r,230+r()*80,.05),.9).dap(0,.12,.7,140,65);for(let i=0;i<4;i++)s.go(.05+r()*.2,goM(r,700+r()*800,.014),.2)}],
 dapda:[.42,.55,(s,r)=>{s.on(0,.04,1,3000,1800).go(0,[[1150+r()*300,.5,.02],[1900+r()*400,.4,.018],[3100,.3,.012]],1).dap(0,.11,.8,150,70);for(let i=0;i<5;i++)s.on(.05+r()*.25,.03,.3,2400+r()*2000)}],
 hay:[.28,.42,(s,r)=>{const f=165+r()*60;s.giong(0,.24,1,[f*1.05,f*1.25,f*.85],A_,{hoi:.3,vao:.06,ra:.5})}],
 chet:[.85,.6,(s,r)=>{const f=170+r()*55;s.giong(0,.62,1,[f*1.35,f*1.5,f*1.1,f*.72,f*.55],[[[780,560],1,7],[[1300,950],.6,8],[2500,.25,9]],{hoi:.28,rung:.03,nhip:7,vao:.04,ra:.55}).dap(.55,.16,.5,120,55).on(.55,.10,.4,500)}],
 chetdan:[.8,.55,(s,r)=>{const f=235+r()*70;s.giong(0,.55,1,[f*1.2,f*1.55,f*1.2,f*.75],[[[820,620],1,7],[[1450,1050],.6,8],[2800,.28,9]],{hoi:.25,rung:.04,nhip:8,vao:.04,ra:.5}).on(.5,.10,.4,520).dap(.5,.13,.4,130,60)}],
 chetngua:[1.35,.62,(s,r)=>{const f=620+r()*120;s.giong(0,1.0,1,[f*.9,f*1.7,f*1.55,f*1.2,f*.75,f*.5],[[1150,1,5],[2300,.8,6],[3500,.4,7]],{hoi:.22,rung:.09,nhip:15,vao:.05,ra:.4}).dap(.95,.25,1.0,95,42).on(.95,.18,.7,380)}],
 vo:[.42,.40,(s,r)=>{for(const[t,g]of[[0,1],[.085,.75],[.175,.95],[.26,.65]])s.on(t,.05,.8*g,420+r()*160,240).dap(t,.055,.9*g,135+r()*25,68).on(t,.01,.25*g,2300)}],
 nem:[.8,.6,(s,r)=>{s.on(0,.10,.5,500,900,1.4,'chuong').go(.05,goM(r,150,.11),1.2).go(.07,goM(r,95,.12),.9).dap(.05,.2,.9,120,50).on(.08,.55,.7,700,1700,1.4,'chuong');for(let i=0;i<5;i++)s.go(.12+i*.07,goM(r,300+r()*150,.03),.3)}],
 dada:[1.1,.85,(s,r)=>{s.dap(0,.4,1.6,105,32).on(0,.06,1.1,2200,900).on(.02,.6,.7,380,160,.7);for(let i=0;i<22;i++)s.on(.05+Math.pow(r(),1.4)*.7,.02+r()*.02,.45*(1-i/26),1400+r()*2400)}],
 tung:[1.9,.42,(s,r)=>{const f=98+r()*8;for(const[k,g]of[[1,1],[1.5,.7],[2,.35]])s.giong(0,1.75,g,[f*k,f*k,f*k*1.125,f*k],[[[380,560,420],1,6],[[820,1000,780],.5,7],[2400,.12,8]],{hoi:.08,rung:.012,nhip:5,tho:.008,vao:.18,ra:.35})}],
 xu:[.5,.4,(s,r)=>{for(let i=0;i<5;i++)s.go(i*.045+r()*.02,[[3100+r()*900,.5,.05],[4700+r()*900,.4,.04],[6400,.25,.03]],.9-i*.12)}],
 // --- quai
 nhot:[.42,.55,(s,r)=>{s.on(0,.16,1,420+r()*160,1300,1.8,'chuong').on(.10,.16,.9,1100,260,1.4).dap(.05,.16,.9,170,60);for(let i=0;i<3;i++){const f=240+r()*260;s.dap(.10+i*.06,.06,.5,f,f*2.1)}}],
 nanh:[.34,.55,(s,r)=>s.on(0,.05,.9,3300,1800).go(.02,goM(r,900+r()*300,.02),.7).on(.03,.10,.9,700,380).dap(.02,.11,.7,190,75)],
 bangvo:[.6,.55,(s,r)=>{s.on(0,.03,.9,5200);for(let i=0;i<8;i++)s.go(i*.02+r()*.05,[[2600+r()*3200,.5,.05],[4800+r()*2200,.3,.03]],.8-i*.07);s.dap(0,.10,.6,200,90)}],
 luaquat:[.55,.55,(s,r)=>{s.on(0,.45,1.1,350,1200,.8,'chuong').on(.02,.3,.6,1900,600,.8);for(let i=0;i<7;i++)s.on(.04+r()*.3,.012,.7,1800+r()*2600);s.dap(.03,.16,.6,130,55)}],
 phep:[.6,.45,(s,r)=>{const f=520+r()*160;for(const[k,g]of[[1,1],[1.5,.6],[2.02,.45]])s.dap(0,.45,g*.7,f*k*1.7,f*k*.55);s.on(0,.35,.6,2600,700,2.4,'chuong')}],
 giangnang:[.7,.8,(s,r)=>{s.dap(0,.38,1.6,105,34).on(0,.05,1,1700).on(.01,.35,.6,420,170,.7);for(let i=0;i<8;i++)s.on(.03+r()*.3,.03,.4,1300+r()*1900)}],
 quaichet:[.7,.55,(s,r)=>{const f=260+r()*180;s.giong(0,.5,1,[f*1.2,f*1.7,f*1.1,f*.6],[[[900,520],1,5],[[1700,1000],.7,6],[3000,.3,7]],{hoi:.38,giat:30,giatK:.4,rung:.06,nhip:14,vao:.04,ra:.5}).dap(.42,.13,.5,130,58)}],
 trumgam:[1.7,.85,(s,r)=>{const f=62+r()*14;s.giong(0,1.45,1.2,[f*.9,f*1.6,f*1.5,f*.8],[[[320,560,380],1,4],[[850,1250,900],.8,5],[2100,.3,5]],{hoi:.45,giat:24,giatK:.6,rung:.04,nhip:9,vao:.12,ra:.4}).dap(.05,1.2,.9,70,34)}],
 // --- lam viec
 riu:[.34,.55,(s,r)=>s.on(0,.03,.9,2300).go(0,goM(r,330+r()*70,.045),1.1).dap(0,.08,.5,170,90)],
 cuoc:[.55,.5,(s,r)=>s.on(0,.02,.9,4600).go(0,[[2350+r()*300,.5,.11],[3900+r()*300,.35,.08],[5600,.2,.05]],.8).go(0,goM(r,620,.02),.5).on(.05,.12,.25,2600)],
 bua:[.26,.52,(s,r)=>s.on(0,.014,.8,3000).go(0,goM(r,520+r()*180,.032),1).go(0,[[2700+r()*300,.25,.045]],.8)],
 cua:[.62,.34,(s,r)=>{for(let k=0;k<2;k++){const t0=k*.29,n=26;for(let i=0;i<n;i++)s.on(t0+i*.0095,.012,.8*Math.sin(Math.PI*(i+.5)/n),k?1900:2500,k?2100:2300,2.4)}}],
 ruong:[.24,.34,(s,r)=>s.on(0,.12,1,1500,800,.8).on(.08,.08,.5,3200)],
 mo:[.3,.42,(s,r)=>s.on(0,.10,.8,3800,2200,1.4,'chuong').on(.08,.09,.9,700,420).go(.08,goM(r,420,.02),.4)],
 nuoc:[1.1,.36,(s,r)=>{s.on(0,.9,.8,520+r()*160,260,.8,'chuong').on(.12,.6,.35,1700,800,.9,'chuong');for(let i=0;i<3;i++){const f=300+r()*260;s.dap(.1+i*.16+r()*.05,.09,.35,f,f*1.7)}}],
 phunlua:[.9,.6,(s,r)=>{s.on(0,.8,1.1,300,900,.7,'chuong').on(.04,.7,.6,1500,500,.7,'chuong');for(let i=0;i<12;i++)s.on(.05+r()*.6,.01+r()*.02,.6,1800+r()*2600,1500,1.5)}],
 cau:[.5,.38,(s,r)=>{s.on(0,.09,.6,1500,700,.8);for(let i=0;i<3;i++){const f=420+r()*350;s.giong?0:0;s.dap(.06+i*.09,.07,.6,f,f*1.9)}}],
 xay:[.8,.55,(s,r)=>{for(let i=0;i<6;i++)s.go(.02+i*.075+r()*.06,goM(r,260+r()*330,.04),.9-i*.08).on(.02+i*.075,.012,.35,2400);s.on(.05,.55,.35,700,350,.7)}],
 // --- chay, sap
 chay:[1.0,.34,(s,r)=>{s.on(0,1.0,.35,420,380,.6,'chuong').on(0,1.0,.18,1500,1300,.6,'chuong');for(let i=0;i<20;i++)s.on(r()*.92,.006+r()*.016,.4+r()*1.1,1500+r()*3800,1500,1.5)}],
 sap:[2.7,.9,(s,r)=>{s.on(0,.05,1.1,2200).go(0,goM(r,170,.12),1.3).go(.10,goM(r,240,.09),1);s.dap(.16,.9,1.5,85,28).on(.08,2.1,1.1,300,120,.7).on(.15,1.5,.4,1300,500,.7);for(let i=0;i<70;i++){const t=.12+Math.pow(r(),1.5)*1.9;s.go(t,goM(r,220+r()*1100,.018+r()*.02),.55*(1-t/2.5))}s.dap(.55,.5,1.0,70,30).dap(.95,.4,.7,75,34)}],
 gay:[.6,.6,(s,r)=>{for(let i=0;i<7;i++)s.on(i*.028+r()*.02,.02,.8,1500+r()*2000);s.go(0,goM(r,240,.07),1).go(.13,goM(r,180,.09),.9).dap(.13,.18,.7,120,55)}],
 // --- thu
 cuu:[.95,.46,(s,r)=>{const f=330+r()*80;s.giong(0,.62+r()*.25,1,[f*.95,f*1.1,f*1.05,f*.9],[[640,1,6],[1750,.8,7],[2900,.35,8]],{hoi:.12,giat:8.5+r()*2,giatK:.75,rung:.035,nhip:9,vao:.1,ra:.25})}],
 bo:[1.7,.5,(s,r)=>{const f=105+r()*22;s.giong(0,1.35,1,[f*.85,f*1.25,f*1.35,f*1.2,f*.8],[[[260,480,420],1,5],[[620,980,800],.55,6],[2200,.08,7]],{hoi:.08,rung:.01,vao:.15,ra:.3})}],
 lon:[.55,.5,(s,r)=>{const f=85+r()*20;for(const t of[0,.24])s.giong(t,.2,1,[f*1.1,f*.8],[[420,1,3],[1100,.7,4],[2100,.3,4]],{hoi:.55,giat:32,giatK:.7,vao:.1,ra:.5})}],
 lontru:[1.0,.62,(s,r)=>{const f=430+r()*90;s.giong(0,.75,1,[f*.6,f*1.5,f*1.7,f*1.3,f*.8],[[900,1,4],[1900,.9,5],[3200,.5,6]],{hoi:.4,giat:44,giatK:.55,rung:.05,nhip:23,vao:.05,ra:.4})}],
 soi:[.85,.56,(s,r)=>{const f=62+r()*14;s.giong(0,.7,1,[f,f*1.25,f*1.1],[[340,1,3],[950,.8,4],[1900,.35,4]],{hoi:.5,giat:27,giatK:.8,vao:.12,ra:.3})}],
 soican:[.42,.6,(s,r)=>{const f=210+r()*60;s.giong(0,.2,1,[f*.8,f*1.8,f*.9],[[700,1,4],[1500,.9,5],[2700,.4,6]],{hoi:.4,vao:.05,ra:.5}).on(.15,.05,.8,2600).dap(.15,.1,.5,150,70)}],
 soihu:[2.7,.42,(s,r)=>{const f=300+r()*50;s.giong(0,2.4,1,[f*.8,f*1.5,f*1.65,f*1.62,f*1.5,f*1.15],[[[480,820,760],1,5],[1500,.2,6]],{hoi:.03,rung:.012,nhip:5,tho:.006,vao:.12,ra:.3})}],
 huou:[.55,.46,(s,r)=>{const f=360+r()*70;s.giong(0,.36,1,[f*1.1,f*1.35,f*.8],[[850,1,5],[1700,.7,6],[2900,.3,7]],{hoi:.3,vao:.05,ra:.5})}],
 chim:[1.0,.22,(s,r)=>{let t=0;const n=3+(r()*4|0);for(let i=0;i<n;i++){const f=2600+r()*1700,d=.05+r()*.06;s.dap(t,d*1.6,.8,f,f*(.72+r()*.75));t+=d+.03+r()*.09}}]};
G.TIENG={DS:Object.keys(D),tao(k,v,sr){const[g,d,f]=D[k];const s=new Song(g,sr,k.split('').reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)+v*101);f(s,s.r);return s.xong(d)}};
if(typeof module!=='undefined')module.exports=G.TIENG;
})(typeof window!=='undefined'?window:{});
