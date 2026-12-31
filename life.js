// Life events: favourable periods from the dasha timeline and Jupiter/Saturn transits
let lifeLines=[];
function lifeEvents(){
  lifeLines=[];
  const SL=Kundli.SIGN_LORD, P=Object.fromEntries(K.bodies.map(b=>[b.key,b])), YR=365.25*86400000;
  const birth=K.dasha.list[0].start, now=Date.now();
  const lordOf=h=>SL[(K.lagna+h-1)%12];
  const periods=K.dasha.list.flatMap(m=>m.sub.map(s=>({m:m.lord,a:s.lord,start:s.start,end:s.end})));
  const month=ms=>new Date(ms).toLocaleDateString(L('en-GB','hi-IN'),{month:'short',year:'numeric',timeZone:'UTC'});
  const age=ms=>Math.max(0,Math.floor((ms-birth)/YR));
  // does a planet in sign s occupy or aspect sign t
  const hits=(s,t,asp)=>asp.includes((t-s+12)%12+1);
  function best(ev){
    const sig=new Map(), add=(k,w)=>sig.set(k,Math.max(sig.get(k)||0,w));
    ev.houses.forEach((h,i)=>{add(lordOf(h),i?2:3);K.bodies.filter(b=>b.house===h&&b.key!=='Asc').forEach(b=>add(b.key,i?1:2));});
    ev.karaka.forEach(k=>add(k,2));
    const target=(K.lagna+ev.houses[0]-1)%12, lo=birth+ev.from*YR, hi=birth+ev.to*YR;
    const list=periods.map(p=>{
      const start=Math.max(p.start,lo), end=Math.min(p.end,hi);
      if(end-start<90*86400000) return null;
      let j=0,s=0;
      for(const f of[.17,.5,.83]){const q=Kundli.positions(start+(end-start)*f);
        if(hits(Math.floor(q.Jupiter/30),target,[1,5,7,9])) j++;
        if(hits(Math.floor(q.Saturn/30),target,[1,3,7,10])) s++;}
      const d=(sig.get(p.a)||0)*2+(sig.get(p.m)||0);
      return {start,end,p,j,s,score:d+j+s*.5+(j&&s?1.5:0)};
    }).filter(x=>x&&x.score>=4);
    // prefer what is still ahead
    const ahead=list.filter(x=>x.end>now), use=ahead.length?ahead:list;
    return {past:!ahead.length&&use.length>0,items:use.sort((a,b)=>b.score-a.score||a.start-b.start).slice(0,3).sort((a,b)=>a.start-b.start)};
  }
  const EV=[
    {n:['Education','शिक्षा'],houses:[4,5],karaka:['Mercury','Jupiter'],from:5,to:28},
    {n:['Job and career','नौकरी और करियर'],houses:[10,6,2,11],karaka:['Saturn','Sun'],from:18,to:62},
    {n:['Marriage','विवाह'],houses:[7,2,11],karaka:['Venus','Jupiter'],from:21,to:40},
    {n:['Children','संतान'],houses:[5,9,2],karaka:['Jupiter'],from:21,to:45},
    {n:['Home and property','घर और संपत्ति'],houses:[4,11],karaka:['Mars','Moon'],from:24,to:65},
    {n:['Family and parents','परिवार और माता-पिता'],houses:[2,4,9],karaka:['Moon','Sun'],from:0,to:70},
    {n:['Health and energy','स्वास्थ्य और ऊर्जा'],houses:[1,11],karaka:['Sun','Jupiter'],from:0,to:90,
      note:['Good times to build fitness. A chart cannot tell you about illness: see a doctor for any problem and get regular checkups.','सेहत बनाने का अच्छा समय है। कुंडली से बीमारी का पता नहीं चलता: तकलीफ़ हो तो डॉक्टर को दिखाएँ और जाँच कराते रहें।']},
    {n:['Later life (60+)','वृद्धावस्था (60+)'],houses:[9,12,11],karaka:['Jupiter','Saturn'],from:60,to:90,
      note:['Good times for peace, travel and faith. Lifespan is not predicted.','शांति, यात्रा और भक्ति का अच्छा समय। आयु नहीं बताई जाती।']}
  ];
  const DO={
    Education:['A good time to study, take exams or learn a skill.','पढ़ाई, परीक्षा या नया हुनर सीखने का अच्छा समय।'],
    'Job and career':['A good time to look for work, ask for promotion or start something new.','नौकरी, तरक्की या नया काम शुरू करने का अच्छा समय।'],
    Marriage:['A good time for marriage talks, or to spend time with your partner.','विवाह की बात करने या जीवनसाथी के साथ समय बिताने का अच्छा समय।'],
    Children:['A good time for family planning.','संतान और परिवार की योजना के लिए अच्छा समय।'],
    'Home and property':['A good time to think about a house, land or vehicle. Check your money first.','घर, ज़मीन या गाड़ी के बारे में सोचने का अच्छा समय। पहले बजट देखें।'],
    'Family and parents':['Spend time with your elders. Home stays peaceful.','बड़ों के साथ समय बिताएँ। घर में शांति रहेगी।'],
    'Health and energy':['A good time to start exercise and healthy habits.','कसरत और अच्छी आदतें शुरू करने का अच्छा समय।'],
    'Later life (60+)':['A good time for prayer, travel and grandchildren.','भजन, तीर्थ और नाती-पोतों के साथ का अच्छा समय।']};
  const rate=x=>x.j&&x.s?['★★★',L('Very good','बहुत अच्छा')]:x.j||x.s?['★★',L('Good','अच्छा')]:['★',L('Fair','ठीक-ठाक')];
  const when=x=>x.start<=now&&now<x.end?L(`Now, until ${month(x.end)}`,`अभी से ${month(x.end)} तक`):`${month(x.start)} – ${month(x.end)}`;
  const ages=x=>{const a=age(x.start),b=age(x.end),r=a===b?a:a+'–'+b;return L(`at age ${r}`,`आयु ${r} में`);};
  $('life').innerHTML=`<p>${L('See which times are good for you. Tap a topic. More stars means a better time.','देखें कौन-सा समय आपके लिए अच्छा है। विषय दबाएँ। ज़्यादा तारे यानी बेहतर समय।')}</p>`+EV.map((ev,i)=>{
    const r=best(ev), top=[...r.items].sort((a,b)=>b.score-a.score)[0];
    const line=!top?L('No special time stands out','कोई ख़ास समय नहीं'):`${r.past?L('Best time was','सबसे अच्छा समय था'):L('Best time','सबसे अच्छा समय')}: ${when(top)} (${ages(top)})`;
    const rows=r.items.map(x=>{const [stars,word]=rate(x);
      return `<tr><td><b>${when(x)}</b><br>${ages(x)}</td><td>${stars}<br>${word}</td></tr>`;}).join('');
    lifeLines.push(`${L(ev.n[0],ev.n[1])} – ${line}`);
    const why=r.items.map(x=>`${month(x.start)}: ${T(x.p.m)} / ${T(x.p.a)} ${L('dasha','दशा')}${x.j?', '+T('Jupiter'):''}${x.s?', '+T('Saturn'):''}`).join('<br>');
    return `<details style="margin:0 0 12px"><summary><b>${L(ev.n[0],ev.n[1])}</b><br>${line}</summary>
      ${rows?`${r.past?'':`<p>${L(...DO[ev.n[0]])}</p>`}<table>${rows}</table><details><summary class="sub">${L('Why? (astrology details)','क्यों? (ज्योतिष विवरण)')}</summary><p class="sub">${why}</p></details>`:''}
      ${ev.note?`<p class="sub">${L(ev.note[0],ev.note[1])}</p>`:''}</details>`;}).join('')
    +`<p class="sub">${L('These are likely good times, not a promise. Do not delay a doctor visit or a big decision because of them.','ये अच्छे समय हो सकते हैं, वादा नहीं। इनके इंतज़ार में डॉक्टर या ज़रूरी फ़ैसला न टालें।')}</p>`;
}
