// Baby report: starts empty; each person enters dates and names and gets their own report.
// Uses the birth place and time zone chosen in the birth details form.
(()=>{
const table=(head,rows)=>`<div class="scroll"><table class="baby"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</table></div>`;
const h=t=>`<h3>${t}</h3>`, name=(n,m,x)=>`<b>${n}</b><br>${m}<br><span class="sub">${x}</span>`;
// Moon sign: good traits | to nurture | element note
const SIGN=['Brave, energetic, quick to act|Patience|fire','Steady, loving, fond of beauty|Flexibility|earth','Curious, witty, quick to learn|Focus|air','Caring, sensitive, home loving|Confidence|water','Confident, generous, a leader|Humility|fire','Careful, practical, helpful|Less worry|earth','Fair, sociable, good with people|Decisiveness|air','Deep, loyal, determined|Patience, calm|water','Cheerful, honest, loves to learn|Attention to detail|fire','Disciplined, hardworking, patient|Play and rest|earth','Original, friendly, humane|Warmth in expression|air','Kind, imaginative, spiritual|Firm boundaries|water'];
// birth star: deity | symbol
const STAR=['Ashwini Kumars|horse head','Yama|the womb','Agni|a flame','Brahma|a cart','Soma|a deer head','Rudra|a teardrop','Aditi|a quiver','Brihaspati|a flower','the Nagas|a coiled serpent','the Pitris|a throne','Bhaga|a swinging cot','Aryaman|a bed','Savitar|a hand','Vishwakarma|a bright jewel','Vayu|a young shoot','Indra and Agni|a victory arch','Mitra|a lotus','Indra|an earring','Nirriti|tied roots','Apas|a fan','the Vishvedevas|an elephant tusk','Vishnu|an ear','the Vasus|a drum','Varuna|a circle','Aja Ekapada|a sword','Ahir Budhnya|twin legs','Pushan|a fish'];
// driver number: planet | temperament | inclined to | colours | days
const NUM=['','Sun|confident, independent|leading, government, performing|Gold, orange, yellow|Sunday, Monday','Moon|gentle, intuitive|people, music, writing, travel|White, cream, light green|Monday, Wednesday','Jupiter|wise, determined, warm|teaching, leadership, arts, research|Yellow, pink, white|Thursday, Friday','Rahu|original, practical|technology, systems, reform|Blue, grey|Saturday, Sunday','Mercury|quick, adaptable|trade, writing, travel|Green, light grey|Wednesday, Friday','Venus|affectionate, artistic|arts, design, hospitality|Pink, white, light blue|Friday, Tuesday','Ketu|thoughtful, searching|research, healing, spirit|Light green, white|Monday, Sunday','Saturn|patient, disciplined|engineering, law, management|Dark blue, black|Saturday, Friday','Mars|bold, energetic|sports, defence, surgery|Red, maroon|Tuesday, Thursday'];
// stream: planets that favour it
const STREAM=[['Science, research',['Jupiter','Ketu','Saturn']],['Technology',['Rahu','Mercury','Mars']],['Business',['Mercury','Venus','Rahu']],['Medicine',['Moon','Sun','Mars','Ketu']],['Arts, design',['Venus','Moon']],['Teaching, law',['Jupiter','Sun','Saturn']]];
// boy,meaning;girl,meaning for each star's four naming sounds (blank where good names are rare)
const NAMES=[
'Chunmay,Supreme joy;Chulbuli,Playful|Chetan,Awareness;Chetna,Wisdom|;|Lakshya,Aim;Lavanya,Grace',
'Likhit,Written;Lipi,Script|Lukesh,King of the world;Lumbini,Sacred grove|Lekh,Writing;Leela,Divine play|Lokesh,Lord of the world;Lopa,Learned woman',
'Arjun,Bright;Ananya,Unique|Ishaan,Shiva;Ira,Earth|Uday,Rise;Uma,Parvati|Eklavya,Devoted student;Esha,Desire',
'Om,Sacred sound;Ojasvi,Radiant|Vansh,Lineage;Vanya,Of the forest|Vivaan,Full of life;Vidya,Knowledge|Vyom,Sky;Vrinda,Holy basil',
'Ved,Sacred knowledge;Veda,Knowledge|Vyomesh,Lord of the sky;Vaidehi,Sita|Kabir,Great;Kavya,Poetry|Kiaan,Grace of God;Kiara,Bright',
'Kunal,Lotus;Kuhu,Call of the cuckoo|Ghanshyam,Krishna;Ghanvi,Melody|;|Chhavi (unisex),Reflection;Chhaya,Shade',
'Keshav,Krishna;Ketaki,A flower|Kovid,Wise;Komal,Tender|Harsh,Joy;Hansika,Little swan|Hitesh,Well-wisher;Hina,Fragrance',
'Hussain,Handsome;Huma,Bird of fortune|Hemant,Early winter;Hema,Gold|Hriday (Ho),Heart;Honey,Sweet|Daksh,Skilled;Daya,Compassion',
'Divit,Immortal;Diya,Lamp|Dushyant,A king;Durga,Goddess|Dev,God;Devika,Little goddess|Dolan,Swaying;Dolly,Doll',
'Manav,Human;Mahi,Earth|Mihir,Sun;Mira,Devotee of Krishna|Mukul,Bud;Mukta,Pearl|Meghraj,Cloud king;Megha,Cloud',
'Mohit,Charmed;Mohini,Enchanting|Tanay,Son;Tanvi,Delicate|Tilak,Auspicious mark;Tithi,Lunar day|Tushar,Frost;Tulika,Brush',
'Tejas,Radiance;Teja,Radiant|Tosh,Contentment;Toral,A folk heroine|Parth,Arjuna;Pari,Fairy|Piyush,Nectar;Piya,Beloved',
'Purab,East;Purvi,From the east|Shaurya,Valour;Sharvi,Divine|Naksh,Features;Naina,Eyes|Tharun,Young;Tharika,Star',
'Pehlaj,First born;|;|Raghav,Rama;Radha,Beloved of Krishna|Rishi,Sage;Riya,Singer',
'Rudra,Shiva;Ruhi,Soul|Revant,Son of the Sun god;Reva,Narmada river|Rohin,Rising;Rohi,Rising|Taksh,Son of Bharat;Tara,Star',
'Tilak,Auspicious mark;Tithi,Lunar day|Tuhin,Snow;Tulsi,Holy basil|Tejas,Radiance;Teja,Radiant|Tosh,Contentment;Toya,Water',
'Nabh,Sky;Navya,New|Nihar,Mist;Nisha,Night|Nupur (unisex),Anklet;Nutan,New|Neel,Blue;Neha,Affection',
'Nomit,Bowed;Noopur,Anklet|Yash,Fame;Yami,A river goddess|;|Yug,Era;Yukti,Skill',
'Yeshwant,Glorious;Yesha,Fame|Yogesh,Lord of yoga;Yogita,Focused|Bhavin,Winning;Bhavya,Grand|Bhishma,Resolute;Bhimika,Brave',
'Bhuvan,World;Bhumi,Earth|Dhruv,Pole star;Dhara,Flow|Phalgun,Arjuna;Phalguni,A birth star|Dhairya,Patience;Dhanvi,Wealthy',
';|Bhomik,Of the earth;Bhoomi,Earth|Jai,Victory;Janvi,Ganga|Jival,Full of life;Jiya,Heart',
'Khilan,Blooming;Khilti,Blossoming|Khush,Happy;Khushi,Joy|Khemraj,Lord of welfare;Khema,Welfare|;',
'Gaurav,Pride;Gargi,A woman sage|Girish,Shiva;Gita,Sacred song|Gunjan (unisex),Humming;Gunika,Well woven|Gehan,Depth;',
'Gopal,Krishna;Gopika,Cowherd girl|Samar,War;Sara,Essence|Siddharth,Accomplished;Siya,Sita|Suraj,Sun;Suhani,Pleasant',
'Sehaj,Calm;Sejal,Flowing water|Som,Moon;Sonal,Golden|Darsh,Sight;Darshana,Vision|Divyansh,Divine part;Disha,Direction',
'Durgesh,Lord of forts;Durva,Sacred grass|;|;|Naman,Salutation;Namrata,Humility',
'Devansh,Part of God;Devanshi,Divine|;|Chaitanya,Consciousness;Chaitali,Born in Chaitra|Chirayu,Long lived;Chinmayi,Full of knowledge'];
const CH={A:1,B:2,C:3,D:4,E:5,F:8,G:3,H:5,I:1,J:1,K:2,L:3,M:4,N:5,O:7,P:8,Q:1,R:2,S:3,T:4,U:6,V:6,W:6,X:5,Y:1,Z:7};
const reduce=n=>n>9?reduce([...String(n)].reduce((a,d)=>a+ +d,0)):n;
const number=n=>reduce([...n.split(' (')[0].toUpperCase()].reduce((a,c)=>a+(CH[c]||0),0));
const cap=t=>t[0].toUpperCase()+t.slice(1);
const pad=n=>String(n).padStart(2,'0');
const dayName=d=>new Date(Date.UTC(d.y,d.mo-1,d.d)).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});

// the day in stretches of one naming sound (a quarter of a birth star)
function stretches(d,zone){
  const start=Kundli.toUTC(d.y,d.mo,d.d,0,0,zone).ms, end=Kundli.toUTC(d.y,d.mo,d.d+1,0,0,zone).ms;
  const key=ms=>Math.floor(Kundli.positions(ms).Moon/(10/3));
  const out=[{from:start,q:key(start)}];
  for(let t=start;t<end;t+=3600000){const next=Math.min(t+3600000,end);
    if(key(next)!==key(t)&&next<end){let a=t,b=next;while(b-a>30000){const m=(a+b)/2;key(m)===key(t)?a=m:b=m;}out.push({from:b,q:key(b)});}}
  const off=Kundli.toUTC(d.y,d.mo,d.d,12,0,zone).off;
  out.forEach((s,i)=>{const clock=ms=>{const x=new Date(ms+off*60000);return `${pad(x.getUTCHours())}:${pad(x.getUTCMinutes())}`;};
    s.a=clock(s.from);s.b=i<out.length-1?clock(out[i+1].from):'midnight';s.sign=Math.floor(s.q/9);s.star=Math.floor(s.q/4);s.pada=s.q%4;});
  return out;
}
function moonChart(d,zone,sign,title){
  const pos=Kundli.positions(Kundli.toUTC(d.y,d.mo,d.d,12,0,zone).ms), at={};
  for(const[k,en]of Object.entries({Sun:'Su',Moon:'Mo',Mars:'Ma',Mercury:'Me',Jupiter:'Ju',Venus:'Ve',Saturn:'Sa',Rahu:'Ra',Ketu:'Ke'})){const s=k==='Moon'?sign:Math.floor(pos[k]/30);(at[s]=at[s]||[]).push(en);}
  const C=[[180,88],[90,34],[36,90],[90,180],[36,270],[90,326],[180,272],[270,326],[324,270],[270,180],[324,90],[270,34]];
  const N=[[180,160],[90,72],[72,90],[160,180],[72,270],[90,288],[180,200],[270,288],[288,270],[200,180],[288,90],[270,72]];
  const t=(p,v,s,c)=>`<text x="${p[0]}" y="${p[1]+s*.35}" font-size="${s}" text-anchor="middle" fill="${c}">${v}</text>`;
  let out='';for(let i=0;i<12;i++){const s=(sign+i)%12;out+=t(N[i],s+1,16,'var(--mute)');
    const list=at[s]||[];for(let j=0;j<list.length;j+=2)out+=t([C[i][0],C[i][1]+(j/2-(Math.ceil(list.length/2)-1)/2)*24],list.slice(j,j+2).join(' '),22,'currentColor');}
  return `<figure style="margin:0"><svg viewBox="-2 -2 364 364" style="width:100%;display:block" role="img" aria-label="${title}"><path d="M0 0H360V360H0Z M0 0L360 360 M360 0L0 360 M180 0L360 180L180 360L0 180Z" fill="none" stroke="var(--frame)" stroke-width="2"/>${out}</svg><figcaption class="sub">${title}</figcaption></figure>`;
}
function loShu(d){
  const driver=reduce(d.d), conductor=reduce([...`${d.d}${d.mo}${d.y}`].reduce((a,c)=>a+ +c,0));
  const all=[...`${d.d}${d.mo}${d.y}`].map(Number).concat(conductor,d.d>9?driver:0);
  const cells=[4,9,2,3,5,7,8,1,6].map(n=>String(n).repeat(all.filter(x=>x===n).length)||'–');
  const done=['492','357','816','438','951','276','456','258'].filter(l=>[...l].every(n=>all.includes(+n)));
  return {driver,conductor,html:`<figure style="margin:0;text-align:center"><table class="baby" style="table-layout:fixed">${[0,3,6].map(i=>`<tr>${cells.slice(i,i+3).map(c=>`<td style="text-align:center;border:1px solid var(--line)">${c}</td>`).join('')}</tr>`).join('')}</table><figcaption class="sub">${dayName(d)}<br>Driver ${driver}, conductor ${conductor}${done.length?'; complete: '+done.map(l=>[...l].join('-')).join(', '):''}</figcaption></figure>`};
}

function report(days,zone,place,father,mother){
  const parents=[father,mother].filter(Boolean);
  const data=days.map(d=>{const s=stretches(d,zone), g=loShu(d);
    const changes=(get,label)=>s.reduce((a,x,i)=>{if(!i)a.push(label(get(x)));else if(get(x)!==get(s[i-1]))a.push(`${label(get(x))} from ${x.a}`);return a;},[]).join('; ');
    return {d,s,g,n:NUM[g.driver].split('|'),signs:[...new Set(s.map(x=>x.sign))],stars:[...new Set(s.map(x=>x.star))],changes};});
  const head=['',...data.map(x=>dayName(x.d))], row=(label,f)=>[label,...data.map(f)];
  const sg=(x,i)=>x.signs.map(s=>SIGN[s].split('|')[i]).join('; then ');
  const first=data[0].signs[0];
  let out=`<p>${parents.length?`For the baby of ${parents.map(esc).join(' and ')}. `:''}Born in ${esc(place)}. Vedic (Lahiri).</p>`;
  out+=h('Day by day')+table(head,[
    row('Moon sign',x=>x.changes(s=>s.sign,s=>Kundli.SIGNS[s])),
    row('Birth star',x=>x.changes(s=>s.star,s=>Kundli.NAK[s])),
    row('Good traits',x=>sg(x,0)),row('To nurture',x=>sg(x,1)),
    row('Birth star meaning',x=>x.stars.map(s=>{const[a,b]=STAR[s].split('|');return `${Kundli.NAK[s]}: ${a}; ${b}`;}).join('. ')),
    row('Temperament',x=>cap(x.n[1])),row('Inclined to',x=>cap(x.n[2])),
    row('Numbers',x=>`Driver ${x.g.driver} (${x.n[0]}), conductor ${x.g.conductor} (${NUM[x.g.conductor].split('|')[0]})`),
    row('Lucky colours',x=>x.n[3]),row('Lucky days',x=>x.n[4])]);
  out+=h('Moon charts (Chandra Kundli)')+`<div style="display:grid;gap:16px;max-width:320px">${[...new Set(data.flatMap(x=>x.signs))].map(s=>{const on=data.filter(x=>x.signs.includes(s));return moonChart(on[0].d,zone,s,`${Kundli.SIGNS[s]} Moon: ${on.map(x=>dayName(x.d)).join(', ')}`);}).join('')}</div>`;
  out+=h('Lo Shu grids')+`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:520px">${data.map(x=>x.g.html).join('')}</div>`;
  out+=h('Study and career streams')+table(['Stream',...head.slice(1)],STREAM.map(([label,planets])=>row(label,x=>{
    const hit=[...new Set([x.n[0],NUM[x.g.conductor].split('|')[0],...x.signs.map(s=>Kundli.SIGN_LORD[s])])].filter(p=>planets.includes(p));
    return hit.length>1?`Strong: ${hit.join(', ')}`:hit.length?`Good: ${hit[0]}`:'Open';})));
  const initials=parents.map(p=>p[0].toUpperCase()), shared=[];
  for(const x of data){
    const rows=x.s.map(s=>{const syl=Kundli.LETTERS[s.star][s.pada], pair=NAMES[s.star].split('|')[s.pada].split(';');
      const cell=(entry,who)=>{const[n,m]=(entry||'').split(',');if(!n)return '–';const no=number(n), match=no===x.g.driver||no===x.g.conductor;
        if(initials.includes(n[0]))shared.push([`${n} (${who})`,`Starts like ${parents.filter(p=>p[0].toUpperCase()===n[0]).map(esc).join(' and ')}: ${m}`,`${no}${match?', match':''}`]);
        return name(n,m,`${no}, ${match?'match':'neutral'}`);};
      return [`${s.a}–${s.b}<br>${syl}`,cell(pair[0],'boy'),cell(pair[1],'girl')];});
    out+=h(`Names by birth time: ${dayName(x.d)}`)+table(['Time, sound','Boy','Girl'],rows);
  }
  if(shared.length) out+=h("Names that start like a parent's name")+table(['Name','Why','Number'],[...new Map(shared.map(r=>[r[0],r])).values()]);
  out+=`<p class="sub">Name numbers use the Chaldean system and apply to the exact spelling shown. Match means the number equals that day's driver or conductor. Matching the first sound is optional.</p><p class="sub">Traditional belief, not scientific prediction. Birth timing follows the doctor's direction.</p>`;
  return out;
}

const field=(id,label,type)=>`<label style="display:block;margin:8px 0">${label}<input id="${id}" type="${type}" autocomplete="off" style="display:block;width:100%"></label>`;
$('babyrep').insertAdjacentHTML('beforebegin',`<style>table.baby{font-size:13px}table.baby td,table.baby th{padding:6px 4px;overflow-wrap:break-word}#babyrep h3{margin:20px 0 6px}</style>
<form id="babyform" novalidate>${field('bfather',"Father's name (optional)",'text')}${field('bmother',"Mother's name (optional)",'text')}${field('bfrom','Birth date, or first possible date','date')}${field('bto','Last possible date (optional, up to 3 days)','date')}
<p class="sub">Place: <b id="bplace"></b></p><div class="row" style="margin:8px 0"><button type="button" id="bchange">Change place</button><button type="submit" class="main">Make baby report</button></div></form>
<p class="sub" id="babyerr" role="status"></p><div class="row" style="margin:8px 0"><button type="button" id="babypdf" hidden>Download baby report PDF</button></div><p class="sub" id="babymsg" role="status"></p>`);
function place(){
  const C=$('country').value;
  if(C==='x'){const zone=$('tz').value===''?NaN:+$('tz').value*60;return Number.isFinite(zone)&&zone>=-720&&zone<=840?{zone,label:`time zone UTC${zone<0?'':'+'}${+(zone/60).toFixed(2)}`}:null;}
  const c=towns[$('place').value];
  return c?{zone:c[3],label:[...new Set([c[0],$('state').value,COUNTRIES.find(k=>k[0]===C)[1]])].join(', ')}:null;
}
const showPlace=()=>{$('bplace').textContent=place()?.label||'not chosen yet';};
$('tabs').addEventListener('click',showPlace);ready.then(showPlace);
for(const id of['country','state','place','tz'])$(id).addEventListener('change',()=>setTimeout(showPlace,600));
$('bchange').onclick=()=>{$('form').hidden=false;$('slip')&&($('slip').hidden=true);$('form').scrollIntoView();$('country').focus();};
const clear=()=>{$('babyrep').innerHTML='';$('babypdf').hidden=true;$('babymsg').textContent='';};
$('babyform').oninput=clear;
$('babyform').onsubmit=e=>{
  e.preventDefault();clear();showPlace();
  const say=t=>{$('babyerr').textContent=t;};say('');
  const p=place(), from=$('bfrom').value, to=$('bto').value||from;
  if(!p)return say('Please choose the place of birth first.');
  if(!from)return say('Please enter the birth date.');
  if(!window.Astronomy)return say('The astronomy library did not load. Check your connection and reload.');
  const a=Date.parse(from), n=Math.round((Date.parse(to)-a)/86400000)+1, y=+from.slice(0,4);
  if(!(n>=1&&n<=3)||y<1900||y>2099)return say('Use 1 to 3 days in a row, between 1900 and 2099.');
  const days=[...Array(n)].map((_,i)=>{const x=new Date(a+i*86400000);return{y:x.getUTCFullYear(),mo:x.getUTCMonth()+1,d:x.getUTCDate()};});
  $('babyrep').innerHTML=report(days,p.zone,p.label,$('bfather').value.trim(),$('bmother').value.trim());
  $('babypdf').hidden=false;
};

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
    const rows=[...t.rows],n=rows[0].cells.length,widths=n===2?[45,125]:n===3?[40,65,65]:[35,45,45,45];
    const row=(tr,i)=>{const cells=[...tr.cells].map((td,j)=>linesOf(td,widths[j],3.5));return {cells,h:Math.max(...cells.map(x=>x.length))*5+3,head:!i};};
    const draw=r=>{if(r.head){c.fillStyle=RED;c.fillRect(20*S,y*S,170*S,r.h*S);}let x=20;
      r.cells.forEach((ls,j)=>{ls.forEach(([t,b],k)=>put(t,x+1.5,y+5+k*5,3.5,r.head?'#fff6e0':!j?RED:INK,'left',b));x+=widths[j];});
      y+=r.h;c.strokeStyle='#b5580c';c.lineWidth=.2*S;c.beginPath();c.moveTo(20*S,y*S);c.lineTo(190*S,y*S);c.stroke();};
    const all=rows.map(row);room(all[0].h+(all[1]?.h||0));
    for(const r of all){if(y+r.h>278){page();draw(all[0]);}draw(r);}
    y+=4;
  }
  function figures(box){
    const figs=[...box.querySelectorAll('figure')];room(figs[0].querySelector('svg')?95:55);let top=y,low=y;
    figs.forEach((f,i)=>{if(i&&i%2===0){y=low+4;room(f.querySelector('svg')?95:55);top=low=y;}const x=22+(i%2)*88,w=78;let yy=top;const svg=f.querySelector('svg');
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
$('babypdf').onclick=()=>savePdf('babymsg',babyPdf,'Baby Report.pdf',false);
})();
