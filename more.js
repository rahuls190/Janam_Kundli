// Simple summary, numbers and luck, remedies, names, tarot, share, good dates, festivals, PDF report pages
const tr2=a=>L(a[0],a[1]);
// [nature, strength, caution] by Lagna
const NATURE=[
 [['Beta, you are a doer. You say things straight and you are not afraid.','बेटा, आप करके दिखाने वालों में से हैं। बात सीधी कहते हैं और डरते नहीं।'],['You love to start new work and walk in front.','नया काम शुरू करना और आगे चलना आपको आता है।'],['Count to ten before anger speaks for you.','गुस्सा बोले, उससे पहले दस तक गिन लीजिए।']],
 [['Beta, you are calm like a deep pond, and you like your comforts.','बेटा, आप गहरे तालाब जैसे शांत हैं, और आराम आपको प्यारा है।'],['You have patience, and money stays safe in your hand.','धैर्य आपके पास है, और पैसा आपके हाथ में टिकता है।'],['Sometimes bend a little. A tree that bends does not break.','कभी थोड़ा झुक भी जाइए। झुकने वाला पेड़ टूटता नहीं।']],
 [['Arre beta, your mind runs fast and your tongue keeps up with it.','अरे बेटा, आपका दिमाग तेज़ दौड़ता है और ज़ुबान भी साथ देती है।'],['You talk well and new ideas come to you easily.','बात करना और नई बात सोचना आपको खूब आता है।'],['One lamp at a time, beta. Finish one work, then take the next.','एक बार में एक दीया, बेटा। एक काम पूरा हो, तब दूसरा पकड़िए।']],
 [['Beta, your heart is soft and your family lives inside it.','बेटा, आपका दिल नरम है और परिवार उसी में बसता है।'],['You are kind, and you remember what matters.','आपमें दया है, और ज़रूरी बातें याद रहती हैं।'],['Do not hold every word in your heart. Let some float away.','हर बात दिल पर मत लीजिए। कुछ को बह जाने दीजिए।']],
 [['Beta, you carry yourself with pride and you give with an open hand.','बेटा, आप शान से चलते हैं और खुले हाथ से देते हैं।'],['People follow you, and courage does not leave you.','लोग आपके पीछे चलते हैं, और हिम्मत साथ नहीं छोड़ती।'],['Keep the ego small, beta. A full branch hangs low.','अहंकार को छोटा रखिए, बेटा। फल से लदी डाली झुकी रहती है।']],
 [['Beta, you notice the small thing that others walk past.','बेटा, जो छोटी बात दूसरे छोड़ देते हैं, वो आपको दिख जाती है।'],['You plan well and you untangle knots.','योजना बनाना और उलझन सुलझाना आपको आता है।'],['Do not chew on worry all night. Not everything must be perfect.','रात भर चिंता मत चबाइए। हर चीज़ पूरी तरह सही होना ज़रूरी नहीं।']],
 [['Beta, you like peace, fairness and beautiful things.','बेटा, आपको शांति, न्याय और सुंदरता भाती है।'],['You keep the balance and bring people together.','तराज़ू बराबर रखना और लोगों को जोड़ना आपका गुण है।'],['Do not keep weighing for ever. Decide, beta.','तौलते ही मत रहिए। फ़ैसला कीजिए, बेटा।']],
 [['Beta, you are like a well: quiet on top and very deep inside.','बेटा, आप कुएँ जैसे हैं: ऊपर शांत, भीतर बहुत गहरे।'],['When you fix your eyes on a thing, you get it.','जिस चीज़ पर नज़र टिका दें, उसे पाकर रहते हैं।'],['Forgive and put the old stone down. It is heavy.','माफ़ कीजिए और पुराना पत्थर नीचे रख दीजिए। भारी होता है।']],
 [['Beta, you are cheerful, truthful and always ready to learn.','बेटा, आप खुशमिज़ाज, सच्चे और सीखने को तैयार रहते हैं।'],['You see hope and you show others the road.','आपको उम्मीद दिखती है और दूसरों को रास्ता दिखाते हैं।'],['Promise only what you can carry.','वादा उतना ही कीजिए जितना निभा सकें।']],
 [['Beta, you work quietly and you wait, like a farmer for rain.','बेटा, आप चुपचाप मेहनत करते हैं और किसान की तरह धैर्य रखते हैं।'],['You take duty seriously and you look far ahead.','ज़िम्मेदारी निभाते हैं और दूर तक सोचते हैं।'],['Rest also, beta. Even the bullock is untied in the evening.','आराम भी कीजिए, बेटा। शाम को बैल भी खोल दिया जाता है।']],
 [['Beta, you think your own thoughts and you help without noise.','बेटा, आप अपनी सोच रखते हैं और बिना शोर के मदद करते हैं।'],['New ideas and good company are your strength.','नई सोच और अच्छी संगत आपकी ताक़त है।'],['Do not stand too far from your own people.','अपनों से बहुत दूर मत खड़े रहिए।']],
 [['Beta, you are gentle, full of dreams and close to God.','बेटा, आप कोमल हैं, सपनों से भरे और ईश्वर के करीब।'],['You feel for others and you make beautiful things.','दूसरों का दुख समझते हैं और सुंदर चीज़ें रचते हैं।'],['Trust, but keep your eyes open.','भरोसा कीजिए, पर आँखें खुली रखिए।']]];
// theme, number, colour, day, simple free remedy
const PL={
 Sun:[['confidence, work and recognition','आत्मविश्वास, काम और सम्मान'],1,['Orange','नारंगी'],['Sunday','रविवार'],['Give water to the rising Sun, beta, and touch your father’s feet.','बेटा, उगते सूरज को जल चढ़ाइए और पिताजी का मान रखिए।']],
 Moon:[['home, mind and feelings','घर, मन और भावनाएँ'],2,['White','सफ़ेद'],['Monday','सोमवार'],['Sit quietly for a little while each day, and look after your mother.','रोज़ थोड़ी देर चुप बैठिए, और माँ का ध्यान रखिए।']],
 Mars:[['energy, courage and property','ऊर्जा, साहस और संपत्ति'],9,['Red','लाल'],['Tuesday','मंगलवार'],['Read the Hanuman Chalisa and keep the body moving.','हनुमान चालीसा पढ़िए और शरीर को चलाते रहिए।']],
 Mercury:[['study, speech and business','पढ़ाई, वाणी और व्यापार'],5,['Green','हरा'],['Wednesday','बुधवार'],['Help a child with lessons, and keep your words sweet.','किसी बच्चे को पढ़ा दीजिए, और बोली मीठी रखिए।']],
 Jupiter:[['learning, family and growth','ज्ञान, परिवार और उन्नति'],3,['Yellow','पीला'],['Thursday','गुरुवार'],['Bow to your teachers and elders, and feed someone who is hungry.','गुरु और बड़ों का मान रखिए, और किसी भूखे को खाना खिलाइए।']],
 Venus:[['relationships, comfort and art','रिश्ते, सुख और कला'],6,['Light pink','हल्का गुलाबी'],['Friday','शुक्रवार'],['Keep the house clean and speak to your partner with respect.','घर साफ़ रखिए और जीवनसाथी से आदर से बोलिए।']],
 Saturn:[['duty, patience and hard work','कर्तव्य, धैर्य और मेहनत'],8,['Dark blue','गहरा नीला'],['Saturday','शनिवार'],['Help a labourer or an old person, and keep your time.','किसी मज़दूर या बुज़ुर्ग की मदद कीजिए, और समय के पक्के रहिए।']],
 Rahu:[['change, foreign matters and ambition','बदलाव, विदेश और महत्वाकांक्षा'],4,['Grey','स्लेटी'],['Saturday','शनिवार'],['No shortcuts and no intoxication, beta. Give something to the poor.','न शॉर्टकट, न नशा, बेटा। गरीब को कुछ दान दीजिए।']],
 Ketu:[['inner life, research and letting go','अध्यात्म, शोध और त्याग'],7,['Brown','भूरा'],['Tuesday','मंगलवार'],['Pray or sit in silence, and put out food for a stray animal.','प्रार्थना या ध्यान कीजिए, और किसी बेसहारा जानवर को रोटी दीजिए।']]};
const NAMES={
 boy:'Aarav Advait Ishaan Ishan Uday Umang Ekansh Om Ojas Vihaan Vivaan Ved Vedant Kiaan Kabir Kunal Kush Ghanshyam Chirag Chetan Chaitanya Lakshya Lokesh Lavish Lucky Harsh Hitesh Hemant Harit Darsh Dev Dhruv Divyansh Dinesh Manan Mihir Mukul Mayank Mohit Tanish Tarun Tushar Tejas Pranav Parth Pulkit Puneet Naksh Naman Neel Nikhil Nishant Noor Yash Yuvan Yug Bhavesh Bhuvan Bharat Bhim Jai Jatin Jivansh Khush Khilan Gaurav Girish Gopal Sai Samar Siddharth Sumit Sooraj Sohan Dhairya Thakur Jhalak Rachit Raghav Reyansh Rishi Rohan Ronit Roop Rudra Ankit Arjun Anay Shaurya Shiv Aryan'.split(' '),
 girl:'Aadhya Anaya Avni Ira Isha Ishita Uma Urvi Ekta Eesha Oviya Vanya Vedika Vidhi Veda Kiara Kavya Kyra Kusum Khushi Ghanvi Chhavi Charvi Chetna Chitra Latika Lavanya Lekha Lopa Hansika Hiral Hema Heer Diya Disha Divya Dhriti Meera Mahi Mishka Mugdha Myra Mohini Tanvi Tara Tisha Tulsi Tejal Pari Prisha Purvi Pooja Nandini Navya Niharika Nisha Nupur Nitya Yashika Yami Yuvika Bhavya Bhumi Bharati Jiya Janvi Jhanvi Khyati Gargi Gauri Gitika Sara Saanvi Siya Suhani Sonal Dharini Thanvi Riya Radhika Rhea Ruhi Ritika Roshni Anvi Aditi Shanaya Shreya'.split(' ')};
const TAROT=[['The Fool','A new road, beta. Walk it, and watch your step.','नया रास्ता है, बेटा। चलिए, पर देखकर कदम रखिए।'],['The Magician','Everything you need is in your hand. Begin.','जो चाहिए वो आपके हाथ में है। शुरू कीजिए।'],['The High Priestess','Sit quietly. Your own heart knows.','चुप बैठिए। आपका मन जानता है।'],['The Empress','Growth and care.','वृद्धि और स्नेह।'],['The Emperor','Bring order and discipline.','अनुशासन और व्यवस्था रखें।'],['The Hierophant','Seek advice from a teacher or elder.','गुरु या बड़े से सलाह लें।'],['The Lovers','A choice made from the heart.','दिल से लिया जाने वाला निर्णय।'],['The Chariot','Determination wins.','दृढ़ता से जीत।'],['Strength','Gentle patience is power.','धैर्य ही शक्ति है।'],['The Hermit','Take quiet time to think.','एकांत में विचार करें।'],['Wheel of Fortune','Things are turning. Adapt.','समय बदल रहा है, ढलें।'],['Justice','Be fair and check the facts.','न्याय करें, तथ्य जाँचें।'],['The Hanged Man','Pause and look differently.','रुकें और नए नज़रिए से देखें।'],['Death','An ending that makes room for something new.','पुराना अध्याय बंद, नया शुरू।'],['Temperance','Balance and moderation.','संतुलन और संयम।'],['The Devil','Watch a habit that holds you.','किसी बुरी आदत से सावधान।'],['The Tower','A sudden change; stay calm.','अचानक बदलाव; शांत रहें।'],['The Star','Hope and healing.','आशा और सुकून।'],['The Moon','Not everything is clear yet.','सब कुछ अभी साफ़ नहीं।'],['The Sun','Joy and success.','खुशी और सफलता।'],['Judgement','Time to decide and move on.','निर्णय लेकर आगे बढ़ें।'],['The World','Completion and achievement.','पूर्णता और उपलब्धि।']];

function facts2(){
  const P=Object.fromEntries(K.bodies.map(b=>[b.key,b])), now=Date.now();
  const lord=Kundli.SIGN_LORD[K.lagna], m=K.dasha.list.find(x=>now<x.end)||K.dasha.list[0];
  const sh=(Math.floor(Kundli.positions(now).Saturn/30)-K.moonSign+12)%12+1;
  const local=new Date(K.utc+K.off*60000), sum=s=>{let n=[...String(s)].reduce((a,c)=>a+(+c||0),0);while(n>9)n=[...String(n)].reduce((a,c)=>a+ +c,0);return n;};
  const CHAL={a:1,i:1,j:1,q:1,y:1,b:2,k:2,r:2,c:3,g:3,l:3,s:3,d:4,m:4,t:4,e:5,h:5,n:5,x:5,u:6,v:6,w:6,o:7,z:7,f:8,p:8};
  const total=[...(info.name||'').toLowerCase()].reduce((a,c)=>a+(CHAL[c]||0),0);
  return {P,lord,m,sh,birthNo:sum(local.getUTCDate()),destNo:sum(local.toISOString().slice(0,10)),nameNo:total?sum(total):0};
}
function areas(f){
  const out=[[['Career','करियर'],10],[['Money','धन'],2],[['Marriage','विवाह'],7],[['Health and energy','स्वास्थ्य और ऊर्जा'],1]];
  return out.map(([n,h])=>{const at=f.P[Kundli.SIGN_LORD[(K.lagna+h-1)%12]].house;
    const t=[1,4,5,7,9,10,11].includes(at)?['The stars walk with you here. Catch the chance.','यहाँ ग्रह आपके साथ हैं। मौका पकड़ लीजिए।']:[6,8,12].includes(at)?['Go slowly here, beta. Patience will carry you.','यहाँ धीरज रखिए, बेटा। धैर्य ही पार लगाएगा।']:['Water it daily and it will grow.','रोज़ सींचिए, पौधा बढ़ेगा।'];
    return [tr2(n),tr2(t)];});
}
function summaryBlocks(){
  const f=facts2(), n=NATURE[K.lagna], p=PL[f.lord], d=PL[f.m.lord];
  const blocks=[
    [L('Your nature','आपका स्वभाव'),[tr2(n[0]),`${L('Strength','ताक़त')}: ${tr2(n[1])}`,`${L('Be careful of','सावधानी')}: ${tr2(n[2])}`]],
    [L('Right now','अभी का समय'),[`${L('Look here, beta, these days of your life are about','देखिए बेटा, जीवन का यह दौर जुड़ा है')} ${tr2(d[0])}${L('.',' से।')}`,
      [12,1,2].includes(f.sh)?L('Shani Dev is testing your patience (Sade Sati). Keep your daily routine and do not fear.','शनि देव धैर्य परख रहे हैं (साढ़े साती)। दिनचर्या पक्की रखिए और डरिए मत।'):L('No Sade Sati just now. Breathe easy.','अभी साढ़े साती नहीं है। निश्चिंत रहिए।')]],
    [L('Life at a glance','जीवन एक नज़र में'),areas(f).map(a=>`${a[0]}: ${a[1]}`)],
    [L('Lucky for you','आपके लिए शुभ'),[`${L('Number','अंक')}: ${p[1]}`,`${L('Colour','रंग')}: ${tr2(p[2])}`,`${L('Day','दिन')}: ${tr2(p[3])}`,`${L('Birth number','मूलांक')}: ${f.birthNo} · ${L('Destiny number','भाग्यांक')}: ${f.destNo}${f.nameNo?` · ${L('Name number','नामांक')}: ${f.nameNo}`:''}`]],
    [L('Simple remedies (free)','सरल उपाय (निःशुल्क)'),[tr2(d[4]),tr2(p[4])].filter((x,i,a)=>a.indexOf(x)===i)]];
  return blocks;
}
const shareText=()=>`${info.name||L('My Kundli','मेरी कुंडली')}\n`+summaryBlocks().slice(0,4).map(b=>`\n*${b[0]}*\n${b[1].join('\n')}`).join('\n');
let gender='boy', card2=null;
function simpleView(){
  const starts=K.letter.toLowerCase(), names=NAMES[gender].filter(x=>x.toLowerCase().startsWith(starts));
  const list=names.length?names:NAMES[gender].filter(x=>x[0].toLowerCase()===starts[0]);
  const text=shareText();
  $('simple').innerHTML=`<div class="tiles">${summaryBlocks().map(b=>`<section class="tile"><h3>${b[0]}</h3><ul>${b[1].map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>`
    +`<div class="row"><a class="share" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text)}">${L('Share on WhatsApp','व्हाट्सऐप पर भेजें')}</a><button type="button" id="copy">${L('Copy summary','सारांश कॉपी करें')}</button></div><textarea id="copybox" rows="6" hidden readonly></textarea>`
    +`<details><summary><b>${L('Baby names for this chart','इस कुंडली के लिए नाम')}</b></summary><p>${L('Name sound','नाम अक्षर')}: <b>${hi()?LET_HI[K.nak.i][K.nak.pada-1]:K.letter}</b></p><div class="row"><button type="button" data-g="boy" aria-pressed="${gender==='boy'}">${L('Boy','लड़का')}</button><button type="button" data-g="girl" aria-pressed="${gender==='girl'}">${L('Girl','लड़की')}</button></div><p>${list.join(', ')||L('No name in our small list. Ask family for names with this sound.','हमारी छोटी सूची में नाम नहीं है। इस अक्षर से नाम परिवार से पूछें।')}</p></details>`
    +`<details${card2!==null?' open':''}><summary><b>${L('Tarot card (for fun)','टैरो कार्ड (मनोरंजन)')}</b></summary><div class="row"><button type="button" id="draw1">${L('Draw a card','कार्ड निकालें')}</button></div>${card2===null?'':`<p><b>${TAROT[card2][0]}</b><br>${L(TAROT[card2][1],TAROT[card2][2])}</p>`}</details>`
    +`<p class="sub">${L('This is what tradition says, beta. Your own work writes the rest.','ये परंपरा की बात है, बेटा। बाकी आपका कर्म लिखता है।')}</p>`;
  for(const b of $('simple').querySelectorAll('[data-g]')) b.onclick=()=>{gender=b.dataset.g;simpleView();$('simple').querySelector('details').open=true;};
  $('draw1').onclick=()=>{card2=Math.floor(Math.random()*TAROT.length);simpleView();};
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text);$('copy').textContent=L('Copied','कॉपी हो गया');}catch(e){const t=$('copybox');t.hidden=false;t.value=text;t.select();}};
}

// ---------- calendar helpers ----------
const DELHI={name:'Delhi',lat:28.6139,lon:77.209,zone:'Asia/Kolkata'};
const here=()=>placeOrNull()||DELHI;
function placeOrNull(){
  if($('country').value==='x') return $('lat').value&&$('lon').value&&$('tz').value?{name:`${$('lat').value}, ${$('lon').value}`,lat:+$('lat').value,lon:+$('lon').value,zone:$('tz').value*60}:null;
  const c=towns[$('place').value]; return c?{name:c[0],lat:c[1],lon:c[2],zone:c[3]}:null;
}
const DAY=86400000, dayCache={};
function dayData(p,n){ // n = days since 1970
  const key=p.lat+','+p.lon+','+n; if(dayCache[key])return dayCache[key];
  const d=new Date(n*DAY), y=d.getUTCFullYear(), mo=d.getUTCMonth()+1, dd=d.getUTCDate();
  const mid=Kundli.toUTC(y,mo,dd,0,0,p.zone).ms, obs=new Astronomy.Observer(p.lat,p.lon,0);
  const r=Astronomy.SearchRiseSet('Sun',obs,1,new Date(mid),1), rise=r?r.date.getTime():mid+6*3600000;
  const s=Astronomy.SearchRiseSet('Sun',obs,-1,new Date(rise),1), set=s?s.date.getTime():rise+12*3600000;
  const at=ms=>{const q=Kundli.positions(ms);return {ti:Math.floor(((q.Moon-q.Sun+360)%360)/12),nak:Math.floor(q.Moon/(40/3)),sun:Math.floor(q.Sun/30)};};
  return dayCache[key]={n,rise,set,mid,at,sr:at(rise),noon:at((rise+set)/2),aft:at(rise+(set-rise)*.7),eve:at(set+3600000),night:at(mid+DAY),moonrise:at(set+2.5*3600000)};
}
function lunar(ms){ // amanta month 0=Chaitra, adhik flag
  const a=Astronomy.SearchMoonPhase(0,new Date(ms),-35).date, b=Astronomy.SearchMoonPhase(0,new Date(ms),35).date;
  const s=x=>Math.floor(Kundli.positions(x.getTime()).Sun/30);
  return {month:(s(a)+1)%12,adhik:s(a)===s(b)};
}
// is tithi t observed on day n at time k (first day if it repeats; the earlier day if skipped)
function falls(p,n,k,t){
  const a=dayData(p,n-1)[k].ti, b=dayData(p,n)[k].ti, c=dayData(p,n+1)[k].ti;
  if(b===t) return a!==t;
  const gap=x=>(x-t+30)%30;
  return gap(b)===29&&gap(c)>0&&gap(c)<15;
}
const FEST=[
 [10,4,'noon','Vasant Panchami','वसंत पंचमी'],[10,28,'night','Maha Shivaratri','महाशिवरात्रि'],[11,14,'eve','Holika Dahan (Holi is the next day)','होलिका दहन (अगले दिन होली)'],
 [0,0,'sr','Hindu New Year, Gudi Padwa, Ugadi','हिंदू नववर्ष, गुड़ी पड़वा'],[0,8,'noon','Ram Navami','राम नवमी'],[0,14,'sr','Hanuman Jayanti','हनुमान जयंती'],
 [1,2,'sr','Akshaya Tritiya','अक्षय तृतीया'],[1,14,'sr','Buddha Purnima','बुद्ध पूर्णिमा'],[3,14,'sr','Guru Purnima','गुरु पूर्णिमा'],
 [4,14,'sr','Raksha Bandhan','रक्षा बंधन'],[4,22,'night','Krishna Janmashtami','कृष्ण जन्माष्टमी'],[5,3,'noon','Ganesh Chaturthi','गणेश चतुर्थी'],
 [6,0,'sr','Navratri begins','नवरात्रि आरंभ'],[6,9,'aft','Dussehra','दशहरा'],[6,18,'moonrise','Karwa Chauth','करवा चौथ'],[6,29,'eve','Diwali (Lakshmi Puja)','दीवाली (लक्ष्मी पूजन)']];
function festivalsFrom(p,start,len){
  const out=[];
  for(let n=start;n<start+len;n++){
    const d=dayData(p,n); let lm;
    for(const[m,t,k,en,h]of FEST) if(falls(p,n,k,t)){lm=lunar(d.rise+(t===0?72000000:0));if(lm.month===m&&!lm.adhik)out.push({n,name:[en,h],big:true});}
    if(falls(p,n,'sr',10)||falls(p,n,'sr',25)) out.push({n,name:['Ekadashi fast','एकादशी व्रत']});
    if(falls(p,n,'sr',14)) out.push({n,name:['Purnima (full moon)','पूर्णिमा']});
    if(falls(p,n,'sr',29)) out.push({n,name:['Amavasya (new moon)','अमावस्या']});
    if(dayData(p,n).at(d.set).sun===9&&dayData(p,n-1).at(dayData(p,n-1).set).sun===8) out.push({n,name:['Makar Sankranti','मकर संक्रांति'],big:true});
  }
  return out;
}
const today=()=>Math.floor(Date.parse(new Date().toLocaleDateString('en-CA'))/DAY);
const dstr=n=>new Date(n*DAY).toLocaleDateString(L('en-GB','hi-IN'),{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
let fdays=90;
function festView(){
  const p=here(), list=festivalsFrom(p,today(),fdays);
  $('fest').innerHTML=`<p><b>${esc(p.name)}</b></p><div class="row">${[[90,'3 months','3 महीने'],[365,'1 year','1 वर्ष']].map(a=>`<button type="button" data-f="${a[0]}" aria-pressed="${fdays===a[0]}">${L(a[1],a[2])}</button>`).join('')}</div>
    <table>${list.map(x=>`<tr><td>${dstr(x.n)}</td><td>${x.big?'<b>'+tr2(x.name)+'</b>':tr2(x.name)}</td></tr>`).join('')}</table><p class="sub">${L('Worked out from the Moon and Sun for this town. Some families and temples keep a festival one day earlier or later.','यह चंद्र-सूर्य की गणना से है। कुछ परिवार और मंदिर त्योहार एक दिन आगे-पीछे मनाते हैं।')}</p>`;
  for(const b of $('fest').querySelectorAll('[data-f]')) b.onclick=()=>{fdays=+b.dataset.f;festView();};
}
const KINDS={
 home:[['New home (Griha Pravesh)','गृह प्रवेश'],[3,4,11,13,16,20,25,26],[0,2,6],[3,4,5,6]],
 vehicle:[['Buying a vehicle','वाहन खरीदना'],[0,4,6,7,12,13,14,16,21,22,23,26],[2,6],[]],
 business:[['Opening a business','व्यापार आरंभ'],[0,3,4,7,11,12,13,16,20,25,26],[2,6],[]],
 naming:[['Naming ceremony','नामकरण'],[0,3,4,6,7,11,12,13,14,16,20,21,22,23,25,26],[2,6],[]]};
let kind='home';
function goodDates(p,key,start){
  const[,naks,badDays,badMonths]=KINDS[key], out=[];
  for(let n=start;n<start+240&&out.length<8;n++){
    const wd=(n+4)%7; if(badDays.includes(wd))continue;
    const d=dayData(p,n), t=d.sr.ti;
    if(!naks.includes(d.sr.nak)||t===29||[3,8,13].includes(t%15))continue;
    const lm=lunar(d.rise); if(lm.adhik||badMonths.includes(lm.month)||(key==='home'&&[8,11].includes(d.sr.sun)))continue;
    out.push({n,d,wd});
  }
  return out;
}
function datesView(){
  const p=here(), list=goodDates(p,kind,today()+1);
  const tm=(n,ms)=>{const d=new Date(n*DAY),off=Kundli.toUTC(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate(),12,0,p.zone).off;return new Date(ms+off*60000).toISOString().slice(11,16);};
  $('dates').innerHTML=`<label>${L('What is it for?','किस काम के लिए?')}<select id="kind">${Object.entries(KINDS).map(([k,v])=>`<option value="${k}"${k===kind?' selected':''}>${tr2(v[0])}</option>`).join('')}</select></label><p><b>${esc(p.name)}</b> · ${L('for wedding dates use Matching','विवाह की तारीख के लिए मिलान देखें')}</p>
  <table>${list.map(x=>{const len=x.d.set-x.d.rise, a=x.wd===3?x.d.rise+len/8:x.d.rise+7*len/15, b=x.wd===3?x.d.rise+len/4:x.d.rise+8*len/15;
    return `<tr><td><b>${dstr(x.n)}</b></td><td>${tm(x.n,a)} – ${tm(x.n,b)}</td></tr>`;}).join('')||`<tr><td>${L('No date found in the next 8 months.','अगले 8 महीनों में तारीख नहीं मिली।')}</td></tr>`}</table>
  <p class="sub">${L('Simple rules: day, star (nakshatra) and tithi. Confirm with your family priest before a big ceremony.','सरल नियम: वार, नक्षत्र और तिथि। बड़े कार्य से पहले पंडित जी से पुष्टि करें।')}</p>`;
  $('kind').onchange=e=>{kind=e.target.value;datesView();};
}

// ---------- extra PDF pages: summary and life events ----------
function reportPages(doc){
  const k=8, W=210*k, H=297*k, M=14*k; let cv,c,y;
  const fresh=()=>{cv=document.createElement('canvas');cv.width=W;cv.height=H;c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,W,H);y=M+30;};
  const flush=()=>{doc.addPage();doc.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,210,297);};
  const line=(s,pt,bold)=>{c.font=`${bold?'bold ':''}${pt*0.3528*k}px "Tiro Devanagari Hindi","Noto Sans Devanagari",sans-serif`;c.fillStyle=bold?'#8a3d06':'#000';
    let row='';const out=()=>{if(y>H-M){flush();const f=c.font,s2=c.fillStyle;fresh();c.font=f;c.fillStyle=s2;}c.fillText(row,M,y);y+=pt*0.3528*k*1.55;};
    for(const w of s.split(' ')){if(row&&c.measureText(row+' '+w).width>W-2*M){out();row=w;}else row=row?row+' '+w:w;} out();};
  fresh();
  line(L('Your Kundli in simple words','आपकी कुंडली आसान शब्दों में'),16,true);
  for(const b of summaryBlocks()){y+=20;line(b[0],12,true);b[1].forEach(s=>line(s,10));}
  y+=40;line(L('Life events: favourable times','जीवन घटनाएँ: अनुकूल समय'),16,true);
  lifeLines.forEach(s=>line(s,10));
  y+=20;line(L('Traditional guidance, not a certainty.','परंपरागत मार्गदर्शन है, निश्चित भविष्य नहीं।'),9);
  flush();
}
