// Tabs, doshas, yogas, houses, Panchang, Rashifal and saved profiles
(()=>{
const SL=['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
const OWN={Mars:[0,7,9],Mercury:[2,5],Jupiter:[8,11,3],Venus:[1,6,11],Saturn:[9,10,6]};
const card=(id,title,hin)=>`<div class="card" id="${id}c"><h2 data-hi="${hin}">${title}</h2><div id="${id}"></div></div>`;
const out=$('out'), matchcard=$('matchcard');
const tabs=[['simple','Simple','आसान'],['ask','Ask','पूछें'],['kundli','Kundli','कुंडली'],['life','Life Events','जीवन घटनाएँ'],['dosha','Dosha & Yoga','दोष व योग'],['pred','Predictions','फलादेश'],['match','Matching','मिलान'],['panch','Panchang','पंचांग'],['rashi','Rashifal','राशिफल'],['dates','Good Dates','शुभ तारीख'],['baby','Baby','शिशु'],['fest','Festivals','त्योहार']];
// sort the existing cards into tabs
const of=id=>$(id).closest('.card');
for(const e of out.children) e.dataset.tab='kundli';
for(const id of['pred','cal','sade','panchak','dasha']) of(id).dataset.tab='pred';
out.insertAdjacentHTML('afterbegin',card('dosha','Dosha check','दोष जाँच')+card('yoga','Yogas','योग')+card('houses','The 12 houses','बारह भाव'));
for(const id of['dosha','yoga','houses']) $(id+'c').dataset.tab='dosha';
out.insertAdjacentHTML('afterbegin',card('life','Life events','जीवन की मुख्य घटनाएँ'));$('lifec').dataset.tab='life';
out.insertAdjacentHTML('afterend',card('panch','Panchang','पंचांग')+card('rashi','Rashifal','राशिफल')+card('dates','Good date finder','शुभ मुहूर्त')+card('fest','Festivals and fasting days','त्योहार और व्रत')+card('babyrep','Baby report: 2 and 3 January 2027','शिशु रिपोर्ट: 2 और 3 जनवरी 2027')+card('ask','Ask about your Kundli','अपनी कुंडली से पूछें')+card('palm','Palm reading','हस्तरेखा'));$('askc').dataset.tab='ask';$('palmc').dataset.tab='palm';
out.insertAdjacentHTML('afterbegin',card('simple','Your Kundli in simple words','आपकी कुंडली आसान शब्दों में'));$('simplec').dataset.tab='simple';$('datesc').dataset.tab='dates';$('festc').dataset.tab='fest';$('babyrepc').dataset.tab='baby';
matchcard.dataset.tab='match';$('panchc').dataset.tab='panch';$('rashic').dataset.tab='rashi';
$('form').insertAdjacentHTML('afterbegin','<div id="profiles" class="row" style="margin:0 0 12px"></div>');
$('form').querySelector('button.main').parentNode.insertAdjacentHTML('beforeend','<button type="button" id="save" data-hi="प्रोफ़ाइल सेव करें">Save profile</button>');
$('form').insertAdjacentHTML('afterend',`<nav id="tabs">${tabs.map(t=>`<button type="button" data-t="${t[0]}" data-hi="${t[2]}">${t[1]}</button>`).join('')}</nav><p class="sub" id="hint" data-hi="ऊपर जन्म विवरण भरकर कुंडली बनाएँ।">Fill in the birth details above and make the Kundli first.</p>`);
let tab='simple';
function showTab(){
  for(const e of document.querySelectorAll('[data-tab]')) e.style.display=e.dataset.tab===tab?'':'none';
  for(const b of $('tabs').children) b.setAttribute('aria-pressed',b.dataset.t===tab);
  $('hint').hidden=!!K||!['simple','kundli','life','dosha','pred'].includes(tab);
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.t;if(tab==='panch')panchang();if(tab==='rashi')rashifal();if(tab==='dates')datesView();if(tab==='fest')festView();if(tab==='ask')askView();if(tab==='palm')palmView();showTab();};

// ---------- doshas, yogas, houses ----------
function analysis(){
  const P=Object.fromEntries(K.bodies.map(b=>[b.key,b])), seven=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'];
  const fromMoon=k=>(P[k].sign-K.moonSign+12)%12+1, kendra=h=>[1,4,7,10].includes(h), lordOf=h=>SL[(K.lagna+h-1)%12];
  const names=['Anant','Kulik','Vasuki','Shankhpal','Padma','Mahapadma','Takshak','Karkotak','Shankhachur','Ghatak','Vishdhar','Sheshnag'];
  const namesHi=['अनंत','कुलिक','वासुकि','शंखपाल','पद्म','महापद्म','तक्षक','कर्कोटक','शंखचूड़','घातक','विषधर','शेषनाग'];
  const side=seven.map(k=>((P[k].lon-P.Rahu.lon+360)%360)<180), ks=side.every(x=>x)||side.every(x=>!x);
  const pit=[];
  if(['Rahu','Ketu','Saturn'].some(k=>P[k].sign===P.Sun.sign)) pit.push(L('Sun is with Rahu, Ketu or Saturn','सूर्य के साथ राहु, केतु या शनि'));
  if(['Rahu','Ketu'].some(k=>P[k].house===9)) pit.push(L('Rahu or Ketu is in the 9th house','नवम भाव में राहु या केतु'));
  if(['Rahu','Ketu'].some(k=>P[k].sign===P[lordOf(9)].sign&&k!==lordOf(9))) pit.push(L('9th lord is with Rahu or Ketu','नवमेश के साथ राहु या केतु'));
  const mars=P.Mars.house, mm=fromMoon('Mars'), M=[1,4,7,8,12];
  const yes=L('Present','है'), no=L('Not present','नहीं है');
  const row=(n,on,text)=>`<p><b>${n}: ${on?yes:no}</b>${text?`<br>${text}`:''}</p>`;
  $('dosha').innerHTML=row(L('Mangal Dosha','मंगल दोष'),M.includes(mars),`${L(`Mars is in house ${mars} from Lagna and ${mm} from Moon.`,`मंगल लग्न से ${mars} और चंद्र से ${mm} भाव में है।`)}${M.includes(mars)?' '+L('Cancellations are common; matching checks them.','दोष-भंग आम है; मिलान में जाँच होती है।'):''}`)
    +row(L('Kaal Sarp Dosha','काल सर्प दोष'),ks,ks?L(`Type: ${names[P.Rahu.house-1]}. All seven planets are on one side of the Rahu-Ketu axis.`,`प्रकार: ${namesHi[P.Rahu.house-1]}। सातों ग्रह राहु-केतु के एक ओर हैं।`):'')
    +row(L('Pitra Dosha indicators','पितृ दोष के संकेत'),pit.length>0,pit.join('<br>'))
    +`<p class="sub">${L('A dosha does not mean something bad will happen. Traditions define it differently. Simple remedies are prayer, charity and respect for elders.','दोष का मतलब यह नहीं कि कुछ बुरा होगा। हर परंपरा इसे अलग तरह से मानती है। आसान उपाय हैं: प्रार्थना, दान और बड़ों का सम्मान।')}</p>`;
  const Y=[], add=(n,h,why,whyH)=>Y.push(`<p><b>${L(n,h)}</b><br>${L(why,whyH)}</p>`);
  if(kendra(fromMoon('Jupiter'))) add('Gaja Kesari Yoga','गजकेसरी योग','Jupiter is in a kendra from the Moon. Linked with wisdom and respect.','गुरु चंद्र से केंद्र में है। बुद्धि और सम्मान से जुड़ा।');
  if(P.Sun.sign===P.Mercury.sign) add('Budhaditya Yoga','बुधादित्य योग','Sun and Mercury are together. Linked with intelligence and expression.','सूर्य-बुध साथ हैं। बुद्धि और अभिव्यक्ति से जुड़ा।');
  if(P.Moon.sign===P.Mars.sign) add('Chandra Mangal Yoga','चंद्र मंगल योग','Moon and Mars are together. Linked with drive and earning.','चंद्र-मंगल साथ हैं। उत्साह और धन-अर्जन से जुड़ा।');
  for(const[p,n,h]of[['Mars','Ruchaka','रुचक'],['Mercury','Bhadra','भद्र'],['Jupiter','Hamsa','हंस'],['Venus','Malavya','मालव्य'],['Saturn','Shasha','शश']])
    if(OWN[p].includes(P[p].sign)&&kendra(P[p].house)) add(`${n} Yoga (Panch Mahapurush)`,`${h} योग (पंच महापुरुष)`,`${p} is strong in its own or exalted sign in a kendra.`,`${T(p)} स्वराशि या उच्च होकर केंद्र में है।`);
  const together=(a,b)=>a!==b&&P[a].sign===P[b].sign;
  if([1,4,7,10].some(a=>[5,9].some(b=>together(lordOf(a),lordOf(b))))) add('Raja Yoga','राज योग','A kendra lord and a trikona lord are together. Linked with rise in status.','केंद्र और त्रिकोण के स्वामी साथ हैं। पद-प्रतिष्ठा से जुड़ा।');
  if(together(lordOf(2),lordOf(11))) add('Dhana Yoga','धन योग','Lords of the 2nd and 11th are together. Linked with savings and gains.','दूसरे और ग्यारहवें के स्वामी साथ हैं। धन-लाभ से जुड़ा।');
  if([6,8,12].some(h=>[6,8,12].includes(P[lordOf(h)].house))) add('Vipreet Raja Yoga','विपरीत राज योग','A lord of the 6th, 8th or 12th sits in one of these houses. Linked with gains after difficulty.','6, 8 या 12 का स्वामी इन्हीं भावों में है। कठिनाई के बाद लाभ से जुड़ा।');
  const near=['Mars','Mercury','Jupiter','Venus','Saturn'];
  if(!near.some(k=>[1,2,12].includes(fromMoon(k)))){const c=near.some(k=>kendra(P[k].house));add('Kemadruma Yoga','केमद्रुम योग',`No planet is beside the Moon. ${c?'Planets in a kendra are considered to cancel it.':'Steady routines and supportive company are advised.'}`,`चंद्र के आसपास कोई ग्रह नहीं। ${c?'केंद्र में ग्रह होने से भंग माना जाता है।':'नियमित दिनचर्या और अच्छी संगति रखें।'}`);}
  $('yoga').innerHTML=(Y.join('')||`<p>${L('None of the yogas checked here is present. This is nothing to worry about.','जाँचे गए योगों में से कोई नहीं है। इसमें चिंता की बात नहीं।')}</p>`)+`<p class="sub">${L('Only the main yogas are checked. Their strength depends on the whole chart.','केवल मुख्य योग जाँचे गए हैं। उनका असर पूरी कुंडली पर निर्भर है।')}</p>`;
  const TH=[['Self and personality','स्वभाव और व्यक्तित्व'],['Money, family and speech','धन, परिवार और वाणी'],['Courage, siblings and skills','साहस, भाई-बहन और कौशल'],['Home, mother and comfort','घर, माता और सुख'],['Learning, creativity and children','विद्या, रचनात्मकता और संतान'],['Daily work, competition and debts','दिनचर्या, प्रतिस्पर्धा और ऋण'],['Marriage and partnership','विवाह और साझेदारी'],['Change, research and hidden matters','परिवर्तन, शोध और गूढ़ विषय'],['Fortune, father and higher learning','भाग्य, पिता और उच्च शिक्षा'],['Career and reputation','कर्म और प्रतिष्ठा'],['Gains and friends','लाभ और मित्र'],['Expenses, travel and rest','व्यय, यात्रा और विश्राम']];
  $('houses').innerHTML=TH.map((t,i)=>{const s=(K.lagna+i)%12, lord=SL[s], at=P[lord].house, here=K.bodies.filter(b=>b.house===i+1&&b.key!=='Asc'), inside=here.map(b=>T(b.key)).join(', ');
    const good=[1,4,5,7,9,10,11].includes(at)?0:[6,8,12].includes(at)?2:1;
    const about=L(t[0],t[1]);
    const note=[L(`${about}: well supported in your chart.`,`${about}: आपकी कुंडली में अच्छा साथ है।`),L(`${about}: improves with regular effort.`,`${about}: नियमित मेहनत से सुधार होगा।`),L(`${about}: needs more patience.`,`${about}: ज़्यादा धैर्य चाहिए।`)][good]
      +' '+L(`Its lord ${T(lord)} is in house ${at}, so this is linked with ${HOUSET[at-1][0]}.`,`इसका स्वामी ${T(lord)} भाव ${at} में है, इसलिए यह ${HOUSET[at-1][1]} से जुड़ा है।`)
      +here.map(b=>' '+L(`${T(b.key)} here brings in ${PL[b.key][0][0]}.`,`यहाँ ${T(b.key)} होने से ${PL[b.key][0][1]} का असर है।`)).join('');
    return`<details${i?'':' open'}><summary><b>${i+1}. ${L(t[0],t[1])}</b></summary><p>${T(Kundli.SIGNS[s])} · ${L('lord','स्वामी')} ${T(lord)} ${L(`in house ${at}`,`${at} भाव में`)} · ${L('planets','ग्रह')}: ${inside||L('none','कोई नहीं')}<br>${note}</p></details>`;}).join('');
}

// ---------- Panchang ----------
const CH=[['Udveg','उद्वेग',0],['Char','चर',1],['Labh','लाभ',1],['Amrit','अमृत',1],['Kaal','काल',0],['Shubh','शुभ',1],['Rog','रोग',0]];
let pdate=new Date().toLocaleDateString('en-CA');
function placeNow(){
  if($('country').value==='x'){const lat=+$('lat').value,lon=+$('lon').value;return $('lat').value&&$('lon').value&&$('tz').value?{name:`${lat}, ${lon}`,lat,lon,zone:$('tz').value*60}:null;}
  const c=towns[$('place').value]; return c?{name:c[0],lat:c[1],lon:c[2],zone:c[3]}:null;
}
function panchang(){
  const box=$('panch'), p=placeNow();
  if(!p){box.innerHTML=`<p>${L('Choose a town above.','ऊपर शहर चुनें।')}</p>`;return;}
  const [y,mo,d]=pdate.split('-').map(Number), obs=new Astronomy.Observer(p.lat,p.lon,0);
  const find=(dir,from)=>{const r=Astronomy.SearchRiseSet('Sun',obs,dir,new Date(from),1.5);return r&&r.date.getTime();};
  const mid=Kundli.toUTC(y,mo,d,0,0,p.zone).ms, rise=find(1,mid), set=rise&&find(-1,rise), next=set&&find(1,set);
  const head=`<label>${L('Date','तारीख')}<input type="date" id="pdate" value="${pdate}" min="1900-01-01" max="2099-12-31"></label><p><b>${esc(p.name)}</b> · ${L('change the town above, then tap this tab again','शहर ऊपर बदलें, फिर यह टैब दोबारा दबाएँ')}</p>`;
  if(!rise||!set||!next){box.innerHTML=head+`<p>${L('Sunrise or sunset could not be worked out here.','यहाँ सूर्योदय या सूर्यास्त नहीं निकल सका।')}</p>`;}
  else{
    const tm=ms=>{const off=Kundli.toUTC(y,mo,d,12,0,p.zone).off;return new Date(ms+off*60000).toISOString().slice(11,16);};
    const span=(a,b)=>`${tm(a)} – ${tm(b)}`, wd=new Date(Date.UTC(y,mo-1,d)).getUTCDay(), part=(set-rise)/8, night=(next-set)/8;
    const seg=n=>span(rise+(n-1)*part,rise+n*part), t=Kundli.day(rise,0,0), q=Kundli.positions(rise), k=Math.floor(((q.Moon-q.Sun+360)%360)/6);
    const kar=k===0?'Kimstughna':k>=57?['Shakuni','Chatushpada','Naga'][k-57]:['Bava','Balava','Kaulava','Taitila','Gara','Vanija','Vishti'][(k-1)%7];
    const DAYS=['Ravivar (Sunday)','Somvar (Monday)','Mangalvar (Tuesday)','Budhvar (Wednesday)','Guruvar (Thursday)','Shukravar (Friday)','Shanivar (Saturday)'];
    const info2=[[L('Vaar','वार'),T(DAYS[wd])],[L('Tithi','तिथि'),`${T(t.paksha)} ${T(t.tithi)}`],[T('Nakshatra'),T(t.nak.name)],[T('Yoga'),T(t.yoga)],[T('Karana'),T(kar)],[L('Sunrise','सूर्योदय'),tm(rise)],[L('Sunset','सूर्यास्त'),tm(set)],
      [L('Rahu Kaal','राहु काल'),seg([8,2,7,5,6,4,3][wd])],[L('Yamaganda','यमगंड'),seg([5,4,3,2,1,7,6][wd])],[L('Gulika Kaal','गुलिक काल'),seg([7,6,5,4,3,2,1][wd])],[L('Abhijit Muhurat','अभिजीत मुहूर्त'),wd===3?L('Not used on Wednesday','बुधवार को मान्य नहीं'):span(rise+7*(set-rise)/15,rise+8*(set-rise)/15)]];
    const chog=(start,len,first,step,base)=>`<table>${Array.from({length:8},(_,i)=>{const c=CH[(first+i*step)%7];return`<tr><td>${span(base+i*len,base+(i+1)*len)}</td><td>${L(c[0],c[1])}</td><td>${c[2]?'▲ '+L('good','शुभ'):'▼ '+L('avoid','टालें')}</td></tr>`}).join('')}</table>`;
    box.innerHTML=head+`<div class="grid" id="pfacts">${info2.map(f=>`<div><label>${f[0]}</label>${f[1]}</div>`).join('')}</div>
      <p><b>${L('Day Choghadiya','दिन का चौघड़िया')}</b></p>${chog(rise,part,[0,3,6,2,5,1,4][wd],1,rise)}
      <p><b>${L('Night Choghadiya','रात का चौघड़िया')}</b></p>${chog(set,night,[5,1,4,0,3,6,2][wd],5,set)}
      <p class="sub">${L('Local time of the town. Tithi, Nakshatra, Yoga and Karana are those at sunrise.','समय चुने गए शहर का है। तिथि, नक्षत्र, योग और करण सूर्योदय के हैं।')}</p>`;
  }
  $('pdate').onchange=e=>{if(e.target.value){pdate=e.target.value;panchang();}};
}

// ---------- Rashifal ----------
const MOON=[['A happy day. Start your important work.','आज मन खुश रहेगा। ज़रूरी काम शुरू करें।'],['Spend carefully and speak calmly at home.','आज खर्च सोचकर करें और घर में शांति से बोलें।'],['Work hard today. It will pay off.','आज मेहनत करें। फल मिलेगा।'],['Keep peace at home and avoid arguments.','घर में शांति रखें और बहस से बचें।'],['Think before you act today.','आज सोचकर काम करें।'],['A good day to finish pending work.','रुके हुए काम निपटाने का अच्छा दिन है।'],['A good day for meeting people and working together.','लोगों से मिलने और साथ काम करने का अच्छा दिन है।'],['Go slow today. Leave big decisions for another day.','आज धीरे चलें। बड़े फ़ैसले किसी और दिन करें।'],['A mixed day. Ask an elder for advice.','मिला-जुला दिन है। किसी बड़े से सलाह लें।'],['Your work will be noticed today.','आज आपके काम पर ध्यान जाएगा।'],['Friends will help, and you may gain something.','दोस्त साथ देंगे और कुछ लाभ हो सकता है।'],['Take rest and spend carefully.','आराम करें और खर्च सोचकर करें।']];
const SUNM=[['People will notice you this month. Stay calm.','इस महीने लोगों का ध्यान आप पर रहेगा। शांत रहें।'],['Save some money and talk things over with family.','थोड़ा पैसा बचाएँ और परिवार से बात करें।'],['A strong month. Take the first step.','अच्छा महीना है। पहला कदम उठाएँ।'],['Give more time to home.','घर को ज़्यादा समय दें।'],['Study and plan. Keep your ego aside.','पढ़ें, योजना बनाएँ और अहंकार दूर रखें।'],['A good time to deal with problems.','रुकावटें दूर करने का अच्छा समय है।'],['Be patient with your partner.','साथी के साथ धैर्य रखें।'],['Be careful and keep your papers in order.','सावधान रहें और कागज़ ठीक रखें।'],['Ask someone you trust before a big step.','बड़े कदम से पहले किसी भरोसेमंद से पूछें।'],['Your work moves faster.','काम में तेज़ी आएगी।'],['Good for gains and new friends.','लाभ और नए दोस्तों के लिए अच्छा समय।'],['Spend carefully and sleep well.','खर्च सोचकर करें और पूरी नींद लें।']];
let rs=null, rsFor=null, period='day';
function rashifal(){
  // follow the chart on screen until another sign is tapped
  if(rs===null||(K&&rsFor!==K)){rs=K?K.moonSign:0;rsFor=K||null;}
  const now=new Date(), noon=i=>new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,12), from=l=>(Math.floor(l/30)-rs+12)%12;
  const P=Kundli.positions(noon(0).getTime()), tx=a=>L(a[0],a[1]), date=d=>d.toLocaleDateString(L('en-GB','hi-IN'),{weekday:'short',day:'numeric',month:'short'});
  let body;
  if(period==='day') body=`<p><b>${date(noon(0))}</b><br>${tx(MOON[from(P.Moon)])}</p>`;
  if(period==='week') body=`<table>${[0,1,2,3,4,5,6].map(i=>`<tr><td>${date(noon(i))}</td><td>${tx(MOON[from(Kundli.positions(noon(i).getTime()).Moon)])}</td></tr>`).join('')}</table>`;
  if(period==='month') body=`<p>${tx(SUNM[from(P.Sun)])}</p><p class="sub">${L("Based on the Sun's current sign, which changes around the middle of each month.",'सूर्य की वर्तमान राशि पर आधारित, जो हर महीने के मध्य में बदलती है।')}</p>`;
  if(period==='year'){const j=(P.Jupiter/30|0), s=(P.Saturn/30|0), jh=(j-rs+12)%12+1, sh=(s-rs+12)%12+1;
    body=`<p><b>${T('Jupiter')}</b> (${L(`house ${jh}`,`${jh} भाव`)}): ${[2,5,7,9,11].includes(jh)?L('good for study, family and growth.','पढ़ाई, परिवार और तरक्की के लिए अच्छा।'):L('slow progress with patient effort.','धैर्य और मेहनत से धीरे-धीरे प्रगति।')}</p><p><b>${T('Saturn')}</b> (${L(`house ${sh}`,`${sh} भाव`)}): ${[12,1,2].includes(sh)?L('Sade Sati. Keep your routine and do not rush.','साढ़े साती है। दिनचर्या ठीक रखें और जल्दबाज़ी न करें।'):[4,8].includes(sh)?L('Dhaiya. Avoid shortcuts.','ढैया है। शॉर्टकट से बचें।'):[3,6,11].includes(sh)?L('hard work pays off now.','अब मेहनत का फल मिलेगा।'):L('a steady time. Do your duties well.','शांत समय है। अपनी ज़िम्मेदारी निभाएँ।')}</p><p class="sub">${L("From today's positions; these change during the year.",'आज की ग्रह स्थिति से; वर्ष में बदलती है।')}</p>`;}
  const PER=[['day','Today','आज'],['week','7 days','7 दिन'],['month','This month','यह महीना'],['year','Year ahead','वर्ष']];
  $('rashi').innerHTML=`<p>${L('Moon sign (Rashi)','चंद्र राशि')}</p><div class="rashis">${Kundli.SIGNS.map((s,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===rs}">${rashiIcon(i)}<span>${T(s)}</span></button>`).join('')}</div>
    <div class="row">${PER.map(p=>`<button type="button" data-p="${p[0]}" aria-pressed="${p[0]===period}">${L(p[1],p[2])}</button>`).join('')}</div>${body}<p class="sub">${L('This is a general reading for everyone with this sign.','यह इस राशि के सभी लोगों के लिए सामान्य फल है।')}</p>`;
  for(const b of $('rashi').querySelectorAll('[data-r]')) b.onclick=()=>{rs=+b.dataset.r;rashifal();$('rashi').querySelector(`[data-r="${rs}"]`).focus({preventScroll:true});};
  for(const b of $('rashi').querySelectorAll('[data-p]')) b.onclick=()=>{period=b.dataset.p;rashifal();};
}

// ---------- saved family profiles (this device only) ----------
const read=()=>{try{return JSON.parse(localStorage.getItem('profiles'))||[];}catch(e){return[];}};
const write=l=>{try{localStorage.setItem('profiles',JSON.stringify(l));return true;}catch(e){return false;}};
let armed=null;
function profiles(){
  $('profiles').innerHTML=read().map((p,i)=>`<span><button type="button" data-load="${i}">${esc(p.name)}</button><button type="button" data-del="${i}" aria-label="Delete ${esc(p.name)}">${armed===i?L('Delete?','हटाएँ?'):'×'}</button></span>`).join('');
}
$('save').onclick=()=>{
  const name=$('name').value.trim(), c=$('country').value;
  if(!name||!$('date').value||!$('time').value||(c!=='x'&&!towns[$('place').value])){$('err').textContent=L('Enter a name, date, time and town to save.','सेव करने के लिए नाम, तारीख, समय और शहर भरें।');return;}
  const p={name,date:$('date').value,time:$('time').value,country:c,state:$('state').value,town:c==='x'?'':towns[$('place').value][0],lat:$('lat').value,lon:$('lon').value,tz:$('tz').value};
  const ok=write([...read().filter(x=>x.name!==name),p]);
  $('err').textContent=ok?L('Saved on this device.','इस डिवाइस पर सेव हो गया।'):L('This browser would not save the profile.','यह ब्राउज़र सेव नहीं कर सका।');
  profiles();
};
$('profiles').onclick=async e=>{
  const b=e.target.closest('button'); if(!b)return; const list=read();
  if(b.dataset.del!==undefined){const i=+b.dataset.del; if(armed===i){list.splice(i,1);write(list);armed=null;}else armed=i; profiles();return;}
  const p=list[+b.dataset.load]; armed=null;
  profiles(); await loadPerson(p);
};

// redraw with the rest of the page
const base=draw;
draw=function(){base();if(!K)return;analysis();lifeEvents();simpleView();askView();if(tab==='rashi')rashifal();if(tab==='panch')panchang();showTab();};
for(const id of['en','hi']) $(id).addEventListener('click',()=>{profiles();if(tab==='rashi')rashifal();if(tab==='panch')panchang();if(K){analysis();lifeEvents();simpleView();}if(tab==='dates')datesView();if(tab==='fest')festView();askView();palmView();showTab();});
if(lang==='hi') setLang('hi');
profiles();showTab();
})();
