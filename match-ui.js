const KOOTA={'Varna':'वर्ण','Vashya':'वश्य','Tara':'तारा','Yoni':'योनि','Graha Maitri':'ग्रह मैत्री','Gana':'गण','Bhakoot':'भकूट','Nadi':'नाड़ी'};
const PORU={'Dina':'दिन','Gana':'गण','Mahendra':'महेन्द्र','Stree Deergha':'स्त्री दीर्घ','Yoni':'योनि','Rasi':'राशि','Rasi Adhipati':'राश्यधिपति','Vasya':'वश्य','Rajju':'रज्जु','Vedha':'वेध'};
const koota=n=>hi()?KOOTA[n]:n, poru=n=>hi()?PORU[n]:n;
const why=r=>({rashi:L('same Rashi, different Nakshatra','राशि एक, नक्षत्र अलग'),nak:L('same Nakshatra, different Rashi','नक्षत्र एक, राशि अलग'),pada:L('same Nakshatra, different Pada','नक्षत्र एक, पद अलग'),lord:L('Moon-sign lords are the same or friends','राशि स्वामी एक या मित्र हैं'),sign:L('Mars is in its own or exalted sign','मंगल स्वराशि या उच्च में है'),conj:L('Mars is with Jupiter or the Moon','मंगल के साथ गुरु या चंद्र है'),both:L('both are Manglik','दोनों मांगलिक हैं')})[r];
const dosha=id=>({Nadi:L('Nadi Dosha','नाड़ी दोष'),Bhakoot:L('Bhakoot Dosha','भकूट दोष'),'Manglik-bride':L("Bride's Manglik Dosha",'वधू का मांगलिक दोष'),'Manglik-groom':L("Groom's Manglik Dosha",'वर का मांगलिक दोष')})[id];
const verdictFor=t=>t<18?L('Below the traditional minimum of 18','पारंपरिक न्यूनतम 18 से कम'):t<25?L('Acceptable','सामान्य'):t<33?L('Good','अच्छा'):L('Very good','बहुत अच्छा');
const mg=x=>x.lagna?L('Yes','हाँ'):x.moon?L('From Moon only','केवल चंद्र से'):L('No','नहीं');
// draw a chart for any saved person with the existing chart function
// a saved person's birth date in their own birthplace time, not that of the chart on screen
const bornOn=k=>new Date(k.utc+k.off*60000).toLocaleDateString(L('en-GB','hi-IN'),{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'});
function chartOf(k,d9){const keep=K;K=k;try{return chart(d9);}finally{K=keep;}}
function analyse(){
  const{b,g}=pair, m=Match.match(b.k,g.k), cancel=Match.cancellations(b.k,g.k,m);
  return{m,cancel,poru:Match.porutham(b.k,g.k,m)};
}
function cancelLines(a){
  const lines=a.cancel.map(([id,r])=>`${dosha(id)}: ${L('treated as cancelled','भंग माना जाता है')} (${why(r)}).`);
  const has=id=>a.cancel.some(c=>c[0]===id);
  if(a.m.rows[7][1]===0&&!has('Nadi')) lines.push(L('Nadi Dosha remains. Please have it checked.','नाड़ी दोष बना हुआ है, जाँच कराएँ।'));
  if(a.m.rows[6][1]===0&&!has('Bhakoot')) lines.push(L('Bhakoot Dosha remains.','भकूट दोष बना हुआ है।'));
  if(a.m.bride.lagna&&!has('Manglik-bride')) lines.push(L("Bride's Manglik Dosha remains.",'वधू का मांगलिक दोष बना हुआ है।'));
  if(a.m.groom.lagna&&!has('Manglik-groom')) lines.push(L("Groom's Manglik Dosha remains.",'वर का मांगलिक दोष बना हुआ है।'));
  return lines.length?lines:[L('No Nadi, Bhakoot or Manglik dosha found.','नाड़ी, भकूट या मांगलिक दोष नहीं मिला।')];
}
function seventhLine(k){
  const s=Match.seventh(k), inside=s.inside.map(T).join(', ')||L('none','कोई नहीं');
  return[`${L('7th sign','सप्तम राशि')}: ${T(Kundli.SIGNS[s.sign])}`,`${L('7th lord','सप्तमेश')}: ${T(s.lord)}, ${L('house','भाव')} ${s.lordHouse}`,`${L('Planets in 7th','सप्तम में ग्रह')}: ${inside}`,
    `${T('Venus')}: ${L('house','भाव')} ${s.venus} · ${T('Jupiter')}: ${L('house','भाव')} ${s.jupiter}`,`${L('Navamsa 7th lord','नवांश सप्तमेश')}: ${T(s.navLord)}`,
    s.review?L('Has points an astrologer should review.','कुछ बिंदु ज्योतिषी से जँचवाएँ।'):L('No common warning signs.','कोई सामान्य चेतावनी नहीं।')];
}
function clashLines(){
  const c=Match.dashaClash(pair.b.k,pair.g.k,Date.now());
  return c.length?c.map(x=>`${L('Bride','वधू')}: ${T(x.bride.lord)} ${fd(x.bride.t)} · ${L('Groom','वर')}: ${T(x.groom.lord)} ${fd(x.groom.t)}`)
    :[L('No Mahadasha changes within a year of each other in the next 25 years.','अगले 25 वर्षों में दोनों की महादशा एक वर्ष के भीतर नहीं बदलती।')];
}
let muh=null;
const tbl=(head,rows)=>`<table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sec=(id,title,body)=>`<details data-s="${id}"><summary><b>${title}</b></summary>${body}</details>`;
function showMatch(){
  $('asB').disabled=$('asG').disabled=!K;
  const{b,g}=pair, box=$('match'); if(!b&&!g){box.innerHTML='';return;}
  const open=[...box.querySelectorAll('details[open]')].map(d=>d.dataset.s);
  const who=(p,l)=>`<p><b>${l}:</b> ${p?`${esc(p.name||'—')} · ${bornOn(p.k)} · ${T(p.k.nak.name)} ${p.k.nak.pada}`:L('not chosen yet','अभी नहीं चुना')}</p>`;
  let h=who(b,L('Bride','वधू'))+who(g,L('Groom','वर'));
  if(b&&g){
    const a=analyse(), m=a.m, yes=a.poru.filter(p=>p[1]).length;
    h+=`<div class="big">${m.total} / 36</div><p><b>${verdictFor(m.total)}</b></p>`
     +tbl([L('Koota','कूट'),L('Points','गुण')],m.rows.map(r=>[koota(r[0]),`${r[1]} / ${r[2]}`]))
     +`<p><b>${L('Manglik','मांगलिक')}</b> — ${L('Bride','वधू')}: ${mg(m.bride)}, ${L('Groom','वर')}: ${mg(m.groom)}.</p>`
     +`<p><b>${L('Dosha check','दोष जाँच')}</b><br>${cancelLines(a).join('<br>')}</p>`
     +`<div class="row" style="margin:12px 0"><button type="button" id="mpdf" ${canSave?'':'hidden'}>${L('Download matching PDF','मिलान PDF डाउनलोड')}</button></div><p class="sub" id="mpdfmsg" role="status"></p>`
     +sec('charts',L('Side-by-side charts','दोनों कुंडली साथ-साथ'),[false,true].map(d9=>`<div class="pair">${[b,g].map((p,i)=>`<div><label>${i?L('Groom','वर'):L('Bride','वधू')} · ${d9?'D9':'D1'}</label>${svg(chartOf(p.k,d9))}</div>`).join('')}</div>`).join(''))
     +sec('seventh',L('Marriage house check','विवाह भाव जाँच'),[b,g].map((p,i)=>`<p><b>${i?L('Groom','वर'):L('Bride','वधू')}</b><br>${seventhLine(p.k).join('<br>')}</p>`).join(''))
     +sec('poru',`${L('South Indian porutham','दक्षिण भारतीय पोरुथम')} (${yes} / 10)`,tbl([L('Porutham','पोरुथम'),L('Result','परिणाम')],a.poru.map(p=>[poru(p[0]),p[1]?'✓ '+L('Agrees','अनुकूल'):'✗ '+L('Does not','प्रतिकूल')])))
     +sec('dasha',L('Dasha comparison','दशा तुलना'),`<p>${clashLines().join('<br>')}</p>`)
     +sec('muh',L('Wedding dates','विवाह मुहूर्त'),`<div class="row"><button type="button" id="findmuh">${L('Find dates in the next 18 months','अगले 18 महीनों में तारीख खोजें')}</button></div>`
       +(muh?(muh.length?tbl([L('Date','तारीख'),L('Nakshatra, Tithi','नक्षत्र, तिथि')],muh.map(x=>[x.date.toLocaleDateString(L('en-GB','hi-IN'),{weekday:'short',day:'numeric',month:'short',year:'numeric'})+` · ${x.date.getHours()}:00`,`${T(x.nak)}, ${T(x.paksha)} ${T(x.tithi)}`])):`<p>${L('No dates passed every rule.','कोई तारीख सभी नियमों पर खरी नहीं उतरी।')}</p>`):'')
       +`<p class="sub">${L('A shortlist, showing one hour that passes, in your time. A pandit must confirm each date and set the wedding Lagna time.','यह प्रारंभिक सूची है; समय आपके टाइम ज़ोन में है। पंडित से तारीख और विवाह लग्न पक्का कराएँ।')}</p>`)
     +`<p class="sub">${L('The score is only a guide. Love and respect matter most in a marriage. Different traditions also count differently.','अंक सिर्फ़ मार्गदर्शन हैं। शादी में प्यार और सम्मान सबसे ज़रूरी है। हर परंपरा की गिनती भी अलग होती है।')}</p>`;
  }
  box.innerHTML=h;
  for(const d of box.querySelectorAll('details')) d.open=open.includes(d.dataset.s);
  if($('findmuh')) $('findmuh').onclick=()=>{const t=new Date(),days=[];for(let i=1;i<=548;i++)days.push(new Date(t.getFullYear(),t.getMonth(),t.getDate()+i,12));muh=Match.muhurat(pair.b.k,pair.g.k,Kundli,days);showMatch();};
  if($('mpdf')) $('mpdf').onclick=()=>savePdf('mpdfmsg',matchPdf,'Kundli Matching.pdf');
}
for(const[id,key]of[['asB','b'],['asG','g']])$(id).onclick=()=>{pair[key]={k:K,name:info.name};muh=null;showMatch();};
// PDF: canvas pages for Hindi or non-Latin names, vector pages otherwise
async function matchPdf(){
  const{b,g}=pair, plain=!hi()&&/^[\x20-\xff]*$/.test(b.name+g.name);
  if(!plain){try{await document.fonts.load('32px "Tiro Devanagari Hindi"','कुंडली');}catch(e){}}
  const out=new jspdf.jsPDF({unit:'mm',format:'a4'}), pages=[]; let doc,y;
  const page=()=>{if(plain){if(doc)out.addPage();doc=out;}else{doc=canvasDoc();pages.push(doc);}y=16;};
  const tx=(s,x,yy,size=9,o={})=>{doc.setFontSize(size);doc.text(plain?String(s).replace(/[′’]/g,"'").replace(/—/g,'-').replace(/[^\x20-\xff]/g,'-'):String(s),x,yy,o);};
  const line=(s,size=9,x=14)=>{if(y>284)page();tx(s,x,y,size);y+=size*0.52;};
  const a=analyse();
  page(); line(L('Kundli Matching','कुंडली मिलान'),18); y+=2;
  for(const[p,l]of[[b,L('Bride','वधू')],[g,L('Groom','वर')]]) line(`${l}: ${p.name||'-'} | ${bornOn(p.k)} | ${T(p.k.nak.name)} ${p.k.nak.pada} | ${T(Kundli.SIGNS[p.k.moonSign])}`,10);
  line(`${a.m.total} / 36 - ${verdictFor(a.m.total)}`,14); y+=2;
  [false,true].forEach(d9=>{[b,g].forEach((p,i)=>{const ox=14+i*94,s=88/360,c=chartOf(p.k,d9);
      tx(`${i?L('Groom','वर'):L('Bride','वधू')} - ${d9?'D9':'D1'}`,ox,y,10);doc.setDrawColor(179,38,30);
      c.L.forEach(q=>doc.line(ox+q[0]*s,y+3+q[1]*s,ox+q[2]*s,y+3+q[3]*s));c.T.forEach(t=>tx(t[0],ox+t[1]*s,y+4+t[2]*s,t[3]?7:8.5,{align:'center'}));});y+=99;});
  page();
  line(L('Ashtakoota (36 Guna)','अष्टकूट (36 गुण)'),13); for(const r of a.m.rows) line(`${koota(r[0])}: ${r[1]} / ${r[2]}`);
  y+=3; line(`${L('Manglik','मांगलिक')} - ${L('Bride','वधू')}: ${mg(a.m.bride)}, ${L('Groom','वर')}: ${mg(a.m.groom)}`);
  for(const s of cancelLines(a)) line(s);
  y+=3; line(L('South Indian porutham','दक्षिण भारतीय पोरुथम'),13); for(const p of a.poru) line(`${poru(p[0])}: ${p[1]?L('Agrees','अनुकूल'):L('Does not','प्रतिकूल')}`);
  y+=3; line(L('Marriage house check','विवाह भाव जाँच'),13); for(const[p,l]of[[b,L('Bride','वधू')],[g,L('Groom','वर')]]){line(l,10);for(const s of seventhLine(p.k))line(s);}
  y+=3; line(L('Dasha comparison','दशा तुलना'),13); for(const s of clashLines()) line(s);
  y+=3; line(L('A traditional guide. Rules differ; please consult an astrologer.','पारंपरिक मार्गदर्शन। नियम अलग-अलग हैं, ज्योतिषी से सलाह लें।'),8);
  pages.forEach((p,i)=>{if(i)out.addPage();out.addImage(p.cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,210,297);});
  return out;
}
// matching by name syllable, for when birth time is unknown
function nameMatch(){
  const pick=id=>{const n=+$(id).value,i=Math.floor(n/4);return{moonSign:Math.floor((n*10/3+1.6)/30),nak:{i,name:Kundli.NAK[i],pada:n%4+1},bodies:[{key:'Moon',lon:n*10/3+1.6}]};};
  if($('nb').value===''||$('ng').value===''){$('nameout').innerHTML='';return;}
  const b=pick('nb'),g=pick('ng');
  // only the Moon is known, so Manglik is left out
  const stub={key:'Mars',house:0,sign:0}; b.bodies.push({...stub});g.bodies.push({...stub});
  const m=Match.match(b,g);
  $('nameout').innerHTML=`<div class="big">${m.total} / 36</div><p><b>${verdictFor(m.total)}</b></p>`+tbl([L('Koota','कूट'),L('Points','गुण')],m.rows.map(r=>[koota(r[0]),`${r[1]} / ${r[2]}`]))
    +`<p class="sub">${L('A rough check from name syllables only. No Manglik or chart check. Use birth details when you have them.','केवल नाम अक्षर से मोटा अनुमान। मांगलिक या कुंडली जाँच नहीं। जन्म विवरण हो तो वही उपयोग करें।')}</p>`;
}
function fillNames(){
  const list=NAME_LETTERS.flatMap((row,i)=>row.map((x,p)=>`<option value="${i*4+p}">${hi()?LET_HI[i][p]:x} · ${T(Kundli.NAK[i])} ${p+1}</option>`)).join('');
  for(const id of['nb','ng']){const v=$(id).value;$(id).innerHTML=`<option value="">${L('Choose syllable','अक्षर चुनें')}</option>`+list;$(id).value=v;}
  nameMatch();
}
$('nb').onchange=$('ng').onchange=nameMatch;
for(const id of['en','hi'])$(id).addEventListener('click',()=>{fillNames();showMatch();});
fillNames();
