// Ashtakoota (36 Guna) matching and Manglik check. Tables follow common North Indian usage.
(function(root){
const LORD=['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
const VARNA=[3,2,1,4,3,2,1,4,3,2,1,4];
// 0 quadruped, 1 human, 2 water, 3 wild, 4 insect
const vashya=m=>{const s=Math.floor(m/30),first=m%30<15;return s===8?(first?1:0):s===9?(first?0:2):[0,0,1,2,3,1,1,4,0,0,1,2][s];};
const VM=[[2,1,1,.5,1],[1,2,.5,0,1],[1,.5,2,1,1],[0,0,0,2,0],[1,1,1,0,2]];
const YONI=[0,1,2,3,3,4,5,2,5,6,6,7,8,9,8,9,10,10,4,11,12,11,13,0,13,7,1];
const YM=['42232221013321','24332222312320','23421213312031','33242111122202','22124212210211','22212402213321','22111042222212','12312224303221','03312223412221','11121120141121','32220323214221','33022322212432','22301212222342','10121121111224'].map(r=>[...r].map(Number));
const FR={Sun:['Moon Mars Jupiter','Venus Saturn'],Moon:['Sun Mercury',''],Mars:['Sun Moon Jupiter','Mercury'],Mercury:['Sun Venus','Moon'],Jupiter:['Sun Moon Mars','Mercury Venus'],Venus:['Mercury Saturn','Sun Moon'],Saturn:['Mercury Venus','Sun Moon Mars']};
const rel=(a,b)=>FR[a][0].includes(b)?2:FR[a][1].includes(b)?0:1;
const GANA=[...'DMRMDMDDRRMMDRDRDRRMMDRRMMD'].map(c=>'DMR'.indexOf(c));
const GM=[[6,5,1],[6,6,0],[0,0,6]]; // [bride][groom]
const manglik=k=>{const mars=k.bodies.find(b=>b.key==='Mars');return{lagna:[1,4,7,8,12].includes(mars.house),moon:[1,4,7,8,12].includes((mars.sign-k.moonSign+12)%12+1)};};
function match(bride,groom){
  const bm=bride.bodies.find(b=>b.key==='Moon').lon, gm=groom.bodies.find(b=>b.key==='Moon').lon;
  const bs=bride.moonSign, gs=groom.moonSign, bn=bride.nak.i, gn=groom.nak.i;
  const tara=(a,b)=>[3,5,7].includes((((b-a+27)%27)+1)%9)?0:1.5;
  let maitri=5;
  if(LORD[bs]!==LORD[gs]){const x=rel(LORD[bs],LORD[gs]),y=rel(LORD[gs],LORD[bs]);maitri={'4':5,'3':4,'2':x===y?3:1,'1':.5,'0':0}[x+y];}
  const d=(gs-bs+12)%12+1, nadi=i=>[0,1,2,2,1,0][i%6];
  const rows=[['Varna',VARNA[gs]>=VARNA[bs]?1:0,1],['Vashya',VM[vashya(bm)][vashya(gm)],2],['Tara',tara(bn,gn)+tara(gn,bn),3],
    ['Yoni',YM[YONI[bn]][YONI[gn]],4],['Graha Maitri',maitri,5],['Gana',GM[GANA[bn]][GANA[gn]],6],
    ['Bhakoot',[2,12,5,9,6,8].includes(d)?0:7,7],['Nadi',nadi(bn)===nadi(gn)?0:8,8]];
  return{rows,total:rows.reduce((t,r)=>t+r[1],0),bride:manglik(bride),groom:manglik(groom),
    bhakootException:rows[6][1]===0&&maitri===5};
}
if(typeof module!=='undefined') module.exports={match}; else root.Match={match};
})(typeof window!=='undefined'?window:globalThis);
;(function(root){
const M=typeof module!=='undefined'?module.exports:root.Match;
const LORD=['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
const body=(k,n)=>k.bodies.find(b=>b.key===n);
// Commonly applied dosha cancellations. Returns [{id, reason}]
M.cancellations=function(b,g,res){
  const out=[], pts=n=>res.rows.find(r=>r[0]===n)[1];
  if(pts('Nadi')===0){
    if(b.moonSign===g.moonSign&&b.nak.i!==g.nak.i) out.push(['Nadi','rashi']);
    else if(b.nak.i===g.nak.i&&b.moonSign!==g.moonSign) out.push(['Nadi','nak']);
    else if(b.nak.i===g.nak.i&&b.nak.pada!==g.nak.pada) out.push(['Nadi','pada']);
  }
  if(pts('Bhakoot')===0&&pts('Graha Maitri')===5) out.push(['Bhakoot','lord']);
  for(const [who,k,other] of [['bride',b,res.groom],['groom',g,res.bride]]){
    if(!k.bodies.some(x=>x.key==='Mars')) continue;
    const me=who==='bride'?res.bride:res.groom; if(!me.lagna)continue;
    const mars=body(k,'Mars');
    if([0,7,9].includes(mars.sign)) out.push(['Manglik-'+who,'sign']);
    else if(body(k,'Jupiter').sign===mars.sign||body(k,'Moon').sign===mars.sign) out.push(['Manglik-'+who,'conj']);
    else if(other.lagna) out.push(['Manglik-'+who,'both']);
  }
  return out;
};
const RAJJU=[[0,8,9,17,18,26],[1,7,10,16,19,25],[2,6,11,15,20,24],[3,5,12,14,21,23],[4,13,22]];
const VEDHA=[[0,17],[1,16],[2,15],[3,14],[5,21],[6,20],[7,19],[8,18],[9,26],[10,25],[11,24],[12,23],[4,13],[4,22],[13,22]];
const VASYA=[[4,7],[3,6],[5],[7,8],[6],[11,2],[9,5],[3],[11],[0,10],[0],[9]];
// South Indian porutham; res is the 36-guna result for the same couple
M.porutham=function(b,g,res){
  const x=b.nak.i,y=g.nak.i,count=(y-x+27)%27+1, d=(g.moonSign-b.moonSign+12)%12+1, pts=n=>res.rows.find(r=>r[0]===n)[1];
  return [['Dina',[0,2,4,6,8].includes(count%9)],['Gana',pts('Gana')>=5],['Mahendra',[4,7,10,13,16,19,22,25].includes(count)],
    ['Stree Deergha',count>13],['Yoni',pts('Yoni')>=2],['Rasi',d===1||d>=7],['Rasi Adhipati',pts('Graha Maitri')>=4],
    ['Vasya',VASYA[b.moonSign].includes(g.moonSign)||VASYA[g.moonSign].includes(b.moonSign)],
    ['Rajju',RAJJU.findIndex(r=>r.includes(x))!==RAJJU.findIndex(r=>r.includes(y))],
    ['Vedha',!VEDHA.some(([p,q])=>(p===x&&q===y)||(p===y&&q===x))]];
};
M.seventh=function(k){
  const lagna=k.lagna, sign=(lagna+6)%12, lord=LORD[sign], L=body(k,lord), ven=body(k,'Venus'), jup=body(k,'Jupiter');
  const navLord=LORD[(body(k,'Asc').nav+6)%12];
  return {sign,lord,lordHouse:L.house,inside:k.bodies.filter(p=>p.house===7&&p.key!=='Asc').map(p=>p.key),venus:ven.house,jupiter:jup.house,navLord,
    review:[6,8,12].includes(L.house)||[6,8,12].includes(ven.house)||k.bodies.some(p=>p.house===7&&['Saturn','Rahu','Ketu','Mars'].includes(p.key))};
};
M.dashaClash=function(a,b,from){
  const Y=365.25*86400000, changes=k=>k.dasha.list.slice(1).map(m=>({t:m.start,lord:m.lord})).filter(c=>c.t>from&&c.t<from+25*Y), out=[];
  for(const x of changes(a)) for(const y of changes(b)) if(Math.abs(x.t-y.t)<Y) out.push({bride:x,groom:y});
  return out;
};
// Candidate wedding dates, judged at the given noon times
M.muhurat=function(b,g,Kundli,days){
  const NAK=[3,4,9,11,12,14,16,18,20,25,26], out=[];
  const gap=(p,q)=>Math.abs(((p-q+540)%360)-180);
  // weddings are often in the evening or at night, so try several hours of each day
  for(const day of days) for(const hour of [12,18,21,23]){
    if(out.length&&out[out.length-1].date.toDateString()===day.toDateString())break;
    const date=new Date(day.getFullYear(),day.getMonth(),day.getDate(),hour), ms=date.getTime(), t=Kundli.day(ms,b.moonSign,b.nak.i);
    if(!NAK.includes(t.nak.i)||[2,6].includes(date.getDay()))continue;
    if(['Chaturthi','Navami','Chaturdashi','Amavasya'].includes(t.tithi)||t.vishti||['Vyatipata','Vaidhriti'].includes(t.yoga))continue;
    const u=Kundli.day(ms,g.moonSign,g.nak.i);
    if([4,8,12].includes(t.house)||[4,8,12].includes(u.house)||['Vipat','Pratyak','Naidhana'].some(n=>n===t.tara||n===u.tara))continue;
    const p=Kundli.positions(ms), sun=Math.floor(p.Sun/30);
    if([3,4,5,6,8,11].includes(sun)||gap(p.Sun,p.Jupiter)<11||gap(p.Sun,p.Venus)<9)continue; // Chaturmas, Kharmas, Guru/Shukra ast
    if(out.length<20) out.push({date,nak:t.nak.name,tithi:t.tithi,paksha:t.paksha});
  }
  return out;
};
})(typeof window!=='undefined'?window:globalThis);
