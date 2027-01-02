// Baby report for 2 and 3 January 2027, Dubai. Times match engine.js for Dubai (UTC+4).
(()=>{
const table=(head,rows)=>`<div class="scroll"><table class="baby"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</table></div>`;
const h=t=>`<h3>${t}</h3>`, days=['','Sat 2 Jan','Sun 3 Jan'];
// North Indian Moon chart: the Moon's sign is house 1
function moon(asc,title){
  const at={7:'Mo',8:'Ve',9:'Su Me',10:'Ra',12:'Sa',4:'Ke',5:'Ma Ju'};if(asc===8){delete at[7];at[8]='Mo Ve';}
  const C=[[180,88],[90,34],[36,90],[90,180],[36,270],[90,326],[180,272],[270,326],[324,270],[270,180],[324,90],[270,34]];
  const N=[[180,160],[90,72],[72,90],[160,180],[72,270],[90,288],[180,200],[270,288],[288,270],[200,180],[288,90],[270,72]];
  const t=(p,v,s,c)=>`<text x="${p[0]}" y="${p[1]+s*.35}" font-size="${s}" text-anchor="middle" fill="${c}">${v}</text>`;
  let out='';for(let i=0;i<12;i++){const s=(asc-1+i)%12+1;out+=t(N[i],s,16,'var(--mute)')+(at[s]?t(C[i],at[s],24,'currentColor'):'');}
  return `<figure style="margin:0"><svg viewBox="-2 -2 364 364" style="width:100%;display:block" role="img" aria-label="${title}"><path d="M0 0H360V360H0Z M0 0L360 360 M360 0L0 360 M180 0L360 180L180 360L0 180Z" fill="none" stroke="var(--frame)" stroke-width="2"/>${out}</svg><figcaption class="sub">${title}</figcaption></figure>`;
}
const grid=(cells,title,note)=>`<figure style="margin:0;text-align:center"><table class="baby" style="table-layout:fixed">${[0,3,6].map(i=>`<tr>${cells.slice(i,i+3).map(c=>`<td style="text-align:center;border:1px solid var(--line)">${c}</td>`).join('')}</tr>`).join('')}</table><figcaption class="sub">${title}<br>${note}</figcaption></figure>`;
const pair=(a,b)=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:520px">${a}${b}</div>`;
const name=(n,m,x)=>`<b>${n}</b><br>${m}<br><span class="sub">${x}</span>`;
$('babyrep').innerHTML=`<style>table.baby{font-size:13px}table.baby td,table.baby th{padding:6px 4px;overflow-wrap:break-word}#babyrep h3{margin:20px 0 6px}</style>
<p>Dubai time, Vedic (Lahiri).</p>
${h('The two days compared')}${table(days,[
['Moon sign','Libra (Tula) all day','Libra; Scorpio (Vrischika) from 13:31'],
['Birth star','Swati; Vishakha from 17:50','Vishakha; Anuradha from 20:07'],
['Good traits','Fair, sociable, intuitive communicator','Focused, courageous, wise achiever'],
['To nurture','Decisiveness','Patience, calm']])}
${h('Moon charts (Chandra Kundli)')}<div style="display:grid;gap:16px;max-width:320px">${moon(7,'2 Jan, and 3 Jan until 13:31: Libra Moon')}${moon(8,'3 Jan from 13:31: Scorpio Moon')}</div>
<p class="sub">Small numbers are signs, 1 Aries to 12 Pisces. Su Sun, Mo Moon, Ma Mars, Me Mercury, Ju Jupiter, Ve Venus, Sa Saturn, Ra Rahu, Ke Ketu. The full birth chart needs the exact birth time.</p>
${h('Lo Shu grids')}${pair(grid(['–','–','222','–','5','7','–','1','–'],'2 January','Driver 2, conductor 5'),grid(['–','–','22','3','–','7','–','1','6'],'3 January','Driver 3, conductor 6; 2-7-6 line complete'))}
${h("The child's inclination by day")}${table(days,[
['Inclined to','People, music, writing, trade, travel','Teaching, leadership, arts, research'],
['Temperament','Gentle, intuitive, independent','Wise, determined, warm'],
['Moon sign','Libra (air): balance, charm','Libra; from 13:31 Scorpio (water): depth, loyalty'],
['Birth star','Swati: Vayu, the wind; a young shoot. Vishakha from 17:50','Vishakha: Indra and Agni; victory arch. Anuradha from 20:07: Mitra; the lotus'],
['Numbers','Driver 2 (Moon), conductor 5 (Mercury)','Driver 3 (Jupiter), conductor 6 (Venus)'],
['Lucky colours','White, cream, light green','Yellow, pink, white'],
['Lucky days','Monday, Wednesday','Thursday, Friday']])}
${h('Study and career streams')}${table(['Stream','Born 2 Jan','Born 3 Jan'],[
['Science, research','Good: 7 in the grid, analytical mind','Strong: Jupiter for knowledge, 7 in the grid'],
['Technology','Strong: Rahu (Swati) and Mercury','Good: focus and persistence of Vishakha'],
['Business','Strong: Mercury and Libra, the trader','Good: Venus and goal-driven Vishakha'],
['Medicine','Good: the caring Moon','Strong from 13:31: Scorpio, depth and healing'],
['Arts, design','Strong: Libra, ruled by Venus','Strong: conductor 6, Venus'],
['Teaching, law',"Good: Libra's sense of fairness",'Strong: driver 3, Jupiter the teacher']])}
${h('Names by birth time: born 2 January')}${table(['Time, sound','Boy','Girl'],[
['00:00–04:51<br>Re',name('Revant','Son of the Sun god','5, match'),name('Reva','Narmada river','5, match')],
['04:51–11:20<br>Ro',name('Rohin','Rising','2, match'),name('Rohi','Rising','6, neutral')],
['11:20–17:50<br>Ta',name('Taksh',"Bharat's son, Ramayana",'6, neutral'),name('Tara','Star','8, neutral')],
['17:50–00:22<br>Ti',name('Tilak','Auspicious mark','2, match'),name('Tithi','Lunar day','6, neutral')]])}
${h('Born 3 January')}${table(['Time, sound','Boy','Girl'],[
['00:22–06:56<br>Tu',name('Tuhin','Snow','3, match'),name('Tulsi','Holy basil','8, neutral')],
['06:56–13:31<br>Te',name('Tejas','Radiance','5, neutral'),name('Teja','Radiant','2, neutral')],
['13:31–20:07<br>To',name('Tosh','Contentment','1, neutral'),name('Toya','Water','4, neutral')],
['20:07–midnight<br>Na',name('Nabh','Sky','4, neutral'),name('Navya','New','5, neutral')]])}
<p class="sub">Name numbers use the Chaldean system and apply to the exact spelling shown. Match means the number equals that day's driver or conductor: 2 or 5 for 2 January, 3 or 6 for 3 January. Friendly numbers are 1 or 7 for 2 January and 9 for 3 January. Neutral is neither.</p>
<p class="sub">Matching the first sound is optional. Many families keep it for a private naming-ceremony name and choose the everyday name freely. The Ti slot on 2 January runs until 00:22 on 3 January.</p>
${h('Top picks')}${table(['Name','Why'],[
['Boy: Taksh','Rarer; for a birth on 2 January, 11:20 to 17:50'],
['Girl: Reva','Four letters; for a birth on 2 January, before 04:51']])}
<p class="sub">Traditional belief, not scientific prediction. Birth timing follows the doctor's direction.</p>`;

// PDF: the tab's own content drawn on A4 canvas pages, so it always matches the screen
async function babyPdf(){
  try{await document.fonts.load('40px "Tiro Devanagari Hindi"','Baby');}catch(e){}
  const S=8,RED='#93161b',INK='#2b1c10',FONT='"Tiro Devanagari Hindi",Georgia,serif',pages=[];let c,y;
  const page=()=>{const v=document.createElement('canvas');v.width=210*S;v.height=297*S;c=v.getContext('2d');pages.push(v);
    c.fillStyle='#f7ead0';c.fillRect(0,0,v.width,v.height);c.strokeStyle=RED;c.lineWidth=1.4*S;c.strokeRect(7*S,7*S,196*S,283*S);c.lineWidth=.4*S;c.strokeRect(10*S,10*S,190*S,277*S);y=22;};
  const room=h=>{if(y+h>278)page();};
  const font=(mm,bold)=>c.font=`${bold?'bold ':''}${mm*S}px ${FONT}`;
  const put=(t,x,yy,mm,color=INK,align='left',bold)=>{font(mm,bold);c.fillStyle=color;c.textAlign=align;c.fillText(t,x*S,yy*S);};
  const wrap=(t,w,mm,bold)=>{font(mm,bold);const out=[];let row='';for(const word of t.split(' ')){const next=row?row+' '+word:word;if(row&&c.measureText(next).width>w*S){out.push(row);row=word;}else row=next;}out.push(row);return out;};
  const linesOf=(cell,w,mm)=>cell.innerHTML.split(/<br\s*\/?>/).flatMap(part=>{const d=document.createElement('div');d.innerHTML=part;return wrap(d.textContent,w-3,mm,!!d.querySelector('b')).map(t=>[t,!!d.querySelector('b')]);});
  function table(t){
    const rows=[...t.rows],n=rows[0].cells.length,widths=n===2?[45,125]:n===3?[40,65,65]:[];
    const row=(tr,i)=>{const cells=[...tr.cells].map((td,j)=>linesOf(td,widths[j],3.5));return {cells,h:Math.max(...cells.map(x=>x.length))*5+3,head:!i};};
    const draw=r=>{if(r.head){c.fillStyle=RED;c.fillRect(20*S,y*S,170*S,r.h*S);}let x=20;
      r.cells.forEach((ls,j)=>{ls.forEach(([t,b],k)=>put(t,x+1.5,y+5+k*5,3.5,r.head?'#fff6e0':!j?RED:INK,'left',b));x+=widths[j];});
      y+=r.h;c.strokeStyle='#b5580c';c.lineWidth=.2*S;c.beginPath();c.moveTo(20*S,y*S);c.lineTo(190*S,y*S);c.stroke();};
    const all=rows.map(row);room(all[0].h+(all[1]?.h||0));
    for(const r of all){if(y+r.h>278){page();draw(all[0]);}draw(r);}
    y+=4;
  }
  function figures(box){
    const figs=[...box.querySelectorAll('figure')];room(figs[0].querySelector('svg')?95:55);const top=y;let low=y;
    figs.forEach((f,i)=>{const x=22+i*88,w=78;let yy=top;const svg=f.querySelector('svg');
      if(svg){const u=w/360;c.save();c.translate(x*S,yy*S);c.scale(u*S,u*S);c.strokeStyle=RED;c.lineWidth=2;c.stroke(new Path2D(svg.querySelector('path').getAttribute('d')));
        for(const t of svg.querySelectorAll('text')){c.font=`${t.getAttribute('font-size')}px ${FONT}`;c.fillStyle=t.getAttribute('fill')==='currentColor'?INK:'#8a6a3a';c.textAlign='center';c.fillText(t.textContent,+t.getAttribute('x'),+t.getAttribute('y'));}
        c.restore();yy+=w+6;}
      else{[...f.querySelectorAll('td')].forEach((td,k)=>{const cx=x+(k%3)*26,cy=yy+Math.floor(k/3)*12;c.strokeStyle=RED;c.lineWidth=.3*S;c.strokeRect(cx*S,cy*S,26*S,12*S);put(td.textContent,cx+13,cy+7.5,4.2,INK,'center');});yy+=42;}
      for(const part of f.querySelector('figcaption').innerHTML.split('<br>'))for(const t of wrap(part,w,3.3)){put(t,x+w/2,yy,3.3,INK,'center');yy+=5;}
      low=Math.max(low,yy);});
    y=low+4;
  }
  page();put($('babyrepc').querySelector('h2').textContent,105,y+2,7,RED,'center');y+=14;
  for(const e of $('babyrep').children){
    if(e.tagName==='H3'){const f=e.nextElementSibling?.querySelector('figure');room(f?(f.querySelector('svg')?107:67):40);y+=4;put(e.textContent,20,y,5,RED);y+=5;}
    else if(e.tagName==='P'){const ls=wrap(e.textContent,170,3.6);room(ls.length*5.4);for(const t of ls){put(t,20,y+2,3.6);y+=5.4;}y+=2;}
    else if(e.querySelector('figure'))figures(e);
    else if(e.querySelector('table'))table(e.querySelector('table'));
  }
  const doc=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
  pages.forEach((v,i)=>{if(i)doc.addPage();c=v.getContext('2d');put(`— ${i+1} —`,105,283,3.2,RED,'center');doc.addImage(v.toDataURL('image/jpeg',.86),'JPEG',0,0,210,297);});
  return doc;
}
window.babyPdf=babyPdf;
$('babyrep').insertAdjacentHTML('beforebegin','<div class="row" style="margin:8px 0"><button type="button" id="babypdf">Download baby report PDF</button></div><p class="sub" id="babymsg" role="status"></p>');
$('babypdf').onclick=()=>savePdf('babymsg',babyPdf,'Baby Report 2-3 January 2027.pdf',false);
})();
