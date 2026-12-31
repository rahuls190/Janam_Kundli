(function(root){
const A = root.Astronomy || (typeof require!=='undefined' && require('astronomy-engine'));
const D2R=Math.PI/180, norm=x=>((x%360)+360)%360;
const SIGNS=['Mesha (Aries)','Vrishabha (Taurus)','Mithuna (Gemini)','Karka (Cancer)','Simha (Leo)','Kanya (Virgo)','Tula (Libra)','Vrischika (Scorpio)','Dhanu (Sagittarius)','Makara (Capricorn)','Kumbha (Aquarius)','Meena (Pisces)'];
const SIGN_LORD=['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
const NAK=['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishta','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];
const LETTERS=('Chu Che Cho La|Li Lu Le Lo|A I U E|O Va Vi Vu|Ve Vo Ka Ki|Ku Gha Nga Chha|Ke Ko Ha Hi|Hu He Ho Da|Di Du De Do|Ma Mi Mu Me|Mo Ta Ti Tu|Te To Pa Pi|Pu Sha Na Tha|Pe Po Ra Ri|Ru Re Ro Ta|Ti Tu Te To|Na Ni Nu Ne|No Ya Yi Yu|Ye Yo Bha Bhi|Bhu Dha Pha Dha|Bhe Bho Ja Ji|Khi Khu Khe Kho|Ga Gi Gu Ge|Go Sa Si Su|Se So Da Di|Du Tha Jha Na|De Do Cha Chi').split('|').map(s=>s.split(' '));
const LORDS=['Ketu','Venus','Sun','Moon','Mars','Rahu','Jupiter','Saturn','Mercury'], YEARS=[7,20,6,10,7,18,16,19,17];
const TITHI=['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi'];
const YOGA=['Vishkambha','Priti','Ayushman','Saubhagya','Shobhana','Atiganda','Sukarma','Dhriti','Shula','Ganda','Vriddhi','Dhruva','Vyaghata','Harshana','Vajra','Siddhi','Vyatipata','Variyana','Parigha','Shiva','Siddha','Sadhya','Shubha','Shukla','Brahma','Indra','Vaidhriti'];
const KAR=['Bava','Balava','Kaulava','Taitila','Gara','Vanija','Vishti'];
const VAAR=['Ravivar (Sunday)','Somvar (Monday)','Mangalvar (Tuesday)','Budhvar (Wednesday)','Guruvar (Thursday)','Shukravar (Friday)','Shanivar (Saturday)'];
const GAND=[0,8,9,17,18,26];

function offsetAt(ms,zone){
  const p={}; new Intl.DateTimeFormat('en-US',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(new Date(ms)).forEach(x=>p[x.type]=+x.value);
  return (Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-Math.floor(ms/1000)*1000)/60000;
}
// local wall time -> {utc ms, offset minutes}
function toUTC(y,mo,d,h,mi,zone){
  if(typeof zone==='number'){return {ms:Date.UTC(y,mo-1,d,h,mi)-zone*60000,off:zone};}
  const wall=Date.UTC(y,mo-1,d,h,mi);
  let off=offsetAt(wall,zone); off=offsetAt(wall-off*60000,zone);
  return {ms:wall-off*60000,off};
}
function nutation(T){
  const O=(125.04452-1934.136261*T)*D2R, L=(280.4665+36000.7698*T)*D2R, M=(218.3165+481267.8813*T)*D2R;
  return {psi:(-17.2*Math.sin(O)-1.32*Math.sin(2*L)-0.23*Math.sin(2*M)+0.21*Math.sin(2*O))/3600,
          eps:(9.2*Math.cos(O)+0.57*Math.cos(2*L)+0.1*Math.cos(2*M)-0.09*Math.cos(2*O))/3600};
}
function raw(ms,lat,lon){
  const t=A.MakeTime(new Date(ms)), T=t.tt/36525, n=nutation(T);
  const meanAya=23.857092+(5028.796195*T+1.1054348*T*T)/3600, aya=meanAya+n.psi;
  const out={};
  for(const [k,b] of [['Sun','Sun'],['Moon','Moon'],['Mars','Mars'],['Mercury','Mercury'],['Jupiter','Jupiter'],['Venus','Venus'],['Saturn','Saturn']])
    out[k]=norm(A.Ecliptic(A.GeoVector(b,t,true)).elon-aya);
  out.Rahu=norm(125.0445479-1934.1362891*T+0.0020754*T*T-meanAya);
  out.Ketu=norm(out.Rahu+180);
  const eps=(23.4392911-0.0130042*T+n.eps)*D2R;
  const ramc=norm(A.SiderealTime(t)*15+lon)*D2R, phi=lat*D2R;
  out.Asc=norm(Math.atan2(Math.cos(ramc),-(Math.sin(ramc)*Math.cos(eps)+Math.tan(phi)*Math.sin(eps)))/D2R-aya);
  return {p:out,aya};
}
const nakOf=l=>{const i=Math.floor(l/(40/3));return {i,name:NAK[i],pada:Math.floor((l-i*40/3)/(10/3))+1,lord:LORDS[i%9]};};
const signOf=l=>Math.floor(l/30), navOf=l=>Math.floor(l/(10/3))%12;
function dasha(moon,ms){
  const Y=365.25*86400000, span=40/3, i=Math.floor(moon/span), done=(moon-i*span)/span;
  let li=i%9, start=ms-done*YEARS[li]*Y; const list=[];
  for(let k=0;k<9;k++){
    const m=(li+k)%9, end=start+YEARS[m]*Y, sub=[]; let s=start;
    for(let j=0;j<9;j++){const a=(m+j)%9, e=s+YEARS[m]*YEARS[a]/120*Y; if(e>ms) sub.push({lord:LORDS[a],start:Math.max(s,ms),end:e}); s=e;}
    list.push({lord:LORDS[m],start:Math.max(start,ms),end,sub}); start=end;
  }
  return {list,balance:(1-done)*YEARS[li]};
}
function compute(inp){
  const {y,mo,d,h,mi,lat,lon,zone}=inp;
  const u=toUTC(y,mo,d,h,mi,zone), r=raw(u.ms,lat,lon), next=raw(u.ms+3600000,lat,lon);
  const lagna=signOf(r.p.Asc);
  const bodies=['Asc','Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'].map(k=>{
    const l=r.p[k], diff=norm(next.p[k]-l+180)-180;
    return {key:k,lon:l,sign:signOf(l),deg:l%30,nak:nakOf(l),nav:navOf(l),house:(signOf(l)-lagna+12)%12+1,retro:!['Asc','Rahu','Ketu'].includes(k)&&diff<0};
  });
  const sun=r.p.Sun, moon=r.p.Moon, diff=norm(moon-sun);
  const ti=Math.floor(diff/12), paksha=ti<15?'Shukla':'Krishna';
  const tithi=ti===14?'Purnima':ti===29?'Amavasya':TITHI[ti%15];
  const k=Math.floor(diff/6), karana=k===0?'Kimstughna':k>=57?['Shakuni','Chatushpada','Naga'][k-57]:KAR[(k-1)%7];
  const yoga=YOGA[Math.floor(norm(sun+moon)/(40/3))%27];
  // Hindu weekday runs sunrise to sunrise
  const midnight=toUTC(y,mo,d,0,0,zone).ms;
  const rise=A.SearchRiseSet('Sun',new A.Observer(lat,lon,0),+1,new Date(midnight),1);
  const sunrise=rise?rise.date.getTime():null;
  let wd=new Date(Date.UTC(y,mo-1,d)).getUTCDay(); if(sunrise && u.ms<sunrise) wd=(wd+6)%7;
  // boundary sensitivity, +/- 5 minutes
  const warn=[];
  const a=raw(u.ms-300000,lat,lon).p, b=raw(u.ms+300000,lat,lon).p;
  if(signOf(a.Asc)!==signOf(b.Asc)) warn.push('Lagna changes within 5 minutes of this time.');
  else if(navOf(a.Asc)!==navOf(b.Asc)) warn.push('Navamsa Lagna changes within 5 minutes of this time.');
  if(Math.floor(a.Moon/(10/3))!==Math.floor(b.Moon/(10/3))) warn.push("Moon's Pada changes within 5 minutes, so the name letter may differ.");
  const mn=nakOf(moon);
  return {utc:u.ms,off:u.off,aya:r.aya,bodies,lagna,moonSign:signOf(moon),sunSign:signOf(sun),nak:mn,
    letter:LETTERS[mn.i][mn.pada-1],letters:LETTERS[mn.i],gand:GAND.includes(mn.i),
    tithi,paksha,karana,yoga,vaar:VAAR[wd],sunrise,warn,dasha:dasha(moon,u.ms)};
}
function transit(ms){
  const p=raw(ms,0,0).p, diff=norm(p.Moon-p.Sun), ti=Math.floor(diff/12), k=Math.floor(diff/6);
  return {moon:p.Moon,jupiter:signOf(p.Jupiter),saturn:signOf(p.Saturn),
    tithi:ti===14?'Purnima':ti===29?'Amavasya':TITHI[ti%15], paksha:ti<15?'Shukla':'Krishna',
    yoga:YOGA[Math.floor(norm(p.Sun+p.Moon)/(40/3))%27], vishti:k>0&&k<57&&(k-1)%7===6, nak:nakOf(p.Moon)};
}
// Chandra Bala + Tara Bala against the natal Moon
function day(ms,moonSign,nakIndex){
  const t=transit(ms), house=(signOf(t.moon)-moonSign+12)%12+1, tara=((t.nak.i-nakIndex+27)%27)%9;
  const TARA=['Janma','Sampat','Vipat','Kshema','Pratyak','Sadhana','Naidhana','Mitra','Param Mitra'];
  let score=([1,3,6,7,10,11].includes(house)?2:[4,8,12].includes(house)?-2:0)+[-1,2,-2,2,-2,2,-2,2,2][tara];
  const notes=[];
  if(house===8){notes.push('Chandrashtama: postpone signing or big purchases if you can, avoid arguments and allow extra travel time.');score-=1;}
  else if(house===4) notes.push('Moon in 4th: keep the day calm and avoid disputes at home.');
  else if(house===12) notes.push('Moon in 12th: watch spending and get enough rest.');
  if(tara===2) notes.push('Vipat Tara: double-check plans and documents.');
  if(tara===4) notes.push('Pratyak Tara: expect some delays and keep spare time.');
  if(tara===6) notes.push('Naidhana Tara: avoid starting important new work.');
  if(tara===0) notes.push('Janma Tara: better for routine work than big decisions.');
  if(['Chaturthi','Navami','Chaturdashi','Amavasya'].includes(t.tithi)){score-=1;notes.push(t.tithi+' tithi: traditionally avoided for new beginnings.');}
  if(['Vyatipata','Vaidhriti'].includes(t.yoga)){score-=1;notes.push(t.yoga+' yoga: keep auspicious work for another day.');}
  if(t.vishti) notes.push('Bhadra at noon: start important tasks outside this period.');
  return {...t,house,tara:TARA[tara],score,level:score>=3?'good':score<=-2?'low':'normal',notes};
}
function saturnSignAt(ms){
  const t=A.MakeTime(new Date(ms)), T=t.tt/36525, aya=23.857092+(5028.796195*T+1.1054348*T*T)/3600+nutation(T).psi;
  return signOf(norm(A.Ecliptic(A.GeoVector('Saturn',t,true)).elon-aya));
}
// every stay of Saturn in a sign between two times: [{sign,start,end}]
function saturnStays(from,to){
  const D=86400000, out=[]; let s=saturnSignAt(from), start=from;
  for(let x=from+5*D;x<=to;x+=5*D){
    const n=saturnSignAt(x); if(n===s)continue;
    let lo=x-5*D,hi=x; while(hi-lo>3600000){const m=(lo+hi)/2; if(saturnSignAt(m)===s)lo=m;else hi=m;}
    out.push({sign:s,start,end:hi}); s=n; start=hi;
  }
  out.push({sign:s,start,end:to}); return out;
}
// Panchak: sidereal Moon in Kumbha or Meena (300-360 degrees)
const inPanchak=ms=>raw(ms,0,0).p.Moon>=300;
function panchaks(from,count){
  const H=3600000, edge=(lo,hi)=>{const a=inPanchak(lo);while(hi-lo>60000){const m=(lo+hi)/2;if(inPanchak(m)===a)lo=m;else hi=m;}return hi;};
  const step=(x,dir,want)=>{while(inPanchak(x)!==want)x+=dir*6*H;return x;};
  let x=from; if(inPanchak(x)){const b=step(x,-1,false);x=b;}
  const out=[];
  while(out.length<count){const i=step(x,1,true),start=edge(i-6*H,i),o=step(i,1,false),end=edge(o-6*H,o);out.push({start,end});x=o;}
  return out;
}
const positions=ms=>raw(ms,0,0).p;
const api={positions,LETTERS,panchaks,inPanchak,saturnStays,day,transit,compute,toUTC,SIGNS,SIGN_LORD,NAK};
if(typeof module!=='undefined') module.exports=api; else root.Kundli=api;
})(typeof window!=='undefined'?window:globalThis);
