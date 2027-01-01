// Simple summary, numbers and luck, remedies, names, tarot, share, good dates, festivals, PDF report pages
const tr2=a=>L(a[0],a[1]);
// [nature, strength, caution] by Lagna
const NATURE=[
 [['You like to act. You speak directly and you are not afraid.','आप काम करने वाले हैं। बात सीधी कहते हैं और डरते नहीं।'],['You like starting new things and leading.','नया काम शुरू करना और आगे रहना आपको पसंद है।'],['Count to ten before you speak in anger.','गुस्से में बोलने से पहले दस तक गिनें।']],
 [['You are calm and you like comfort.','आप शांत हैं और आराम पसंद करते हैं।'],['You are patient and good at saving money.','आपमें धैर्य है और आप पैसा बचा लेते हैं।'],['Try to be flexible sometimes.','कभी-कभी थोड़ा झुकना भी सीखें।']],
 [['Your mind is quick and you like to talk.','आपका दिमाग तेज़ है और आपको बात करना पसंद है।'],['You speak well and get new ideas easily.','आप अच्छा बोलते हैं और नए विचार आसानी से आते हैं।'],['Finish one task before you start the next.','एक काम पूरा करके ही दूसरा शुरू करें।']],
 [['You are soft-hearted and close to your family.','आपका दिल नरम है और आप परिवार के करीब हैं।'],['You are kind and you have a good memory.','आप दयालु हैं और आपकी याददाश्त अच्छी है।'],['Do not take every word to heart.','हर बात दिल पर न लें।']],
 [['You are confident and generous.','आपमें आत्मविश्वास है और आप उदार हैं।'],['People follow you and you are brave.','लोग आपकी बात मानते हैं और आप हिम्मत वाले हैं।'],['Keep your ego in check.','अहंकार पर काबू रखें।']],
 [['You notice small details.','आप छोटी-छोटी बातों पर ध्यान देते हैं।'],['You plan well and solve problems.','आप अच्छी योजना बनाते हैं और समस्या सुलझाते हैं।'],['Do not worry too much. Things need not be perfect.','ज़्यादा चिंता न करें। हर चीज़ पूरी तरह सही होना ज़रूरी नहीं।']],
 [['You like peace, fairness and beauty.','आपको शांति, न्याय और सुंदरता पसंद है।'],['You are balanced and bring people together.','आप संतुलित हैं और लोगों को जोड़ते हैं।'],['Do not take too long to decide.','फ़ैसला करने में बहुत देर न करें।']],
 [['You are quiet outside and think deeply.','आप बाहर से शांत हैं और गहराई से सोचते हैं।'],['When you set a goal, you reach it.','जो लक्ष्य तय करते हैं, उसे पाते हैं।'],['Learn to forgive and move on.','माफ़ करना और आगे बढ़ना सीखें।']],
 [['You are cheerful, honest and like to learn.','आप खुशमिज़ाज, ईमानदार और सीखने के शौकीन हैं।'],['You stay hopeful and guide others.','आप उम्मीद रखते हैं और दूसरों को राह दिखाते हैं।'],['Promise only what you can do.','वही वादा करें जो निभा सकें।']],
 [['You work quietly and you are patient.','आप चुपचाप मेहनत करते हैं और धैर्य रखते हैं।'],['You are responsible and think ahead.','आप ज़िम्मेदार हैं और आगे की सोचते हैं।'],['Take rest too.','आराम भी करें।']],
 [['You think in your own way and help others quietly.','आप अपने ढंग से सोचते हैं और चुपचाप मदद करते हैं।'],['New ideas and good friends are your strength.','नए विचार और अच्छे दोस्त आपकी ताकत हैं।'],['Do not keep your family at a distance.','अपनों से दूरी न रखें।']],
 [['You are gentle, imaginative and spiritual.','आप कोमल, कल्पनाशील और आस्था वाले हैं।'],['You understand others and you are creative.','आप दूसरों को समझते हैं और रचनात्मक हैं।'],['Trust people, but stay alert.','भरोसा करें, पर सतर्क रहें।']]];
// theme, number, colour, day, simple free remedy
const PL={
 Sun:[['confidence, work and recognition','आत्मविश्वास, काम और सम्मान'],1,['Orange','नारंगी'],['Sunday','रविवार'],['Offer water to the rising Sun and respect your father.','उगते सूरज को जल दें और पिता का सम्मान करें।']],
 Moon:[['home, mind and feelings','घर, मन और भावनाएँ'],2,['White','सफ़ेद'],['Monday','सोमवार'],['Sit quietly for a few minutes each day and look after your mother.','रोज़ कुछ देर शांत बैठें और माँ का ध्यान रखें।']],
 Mars:[['energy, courage and property','ऊर्जा, साहस और संपत्ति'],9,['Red','लाल'],['Tuesday','मंगलवार'],['Read the Hanuman Chalisa and exercise regularly.','हनुमान चालीसा पढ़ें और रोज़ कसरत करें।']],
 Mercury:[['study, speech and business','पढ़ाई, वाणी और व्यापार'],5,['Green','हरा'],['Wednesday','बुधवार'],['Help a child with studies and speak kindly.','किसी बच्चे को पढ़ाने में मदद करें और मीठा बोलें।']],
 Jupiter:[['learning, family and growth','ज्ञान, परिवार और उन्नति'],3,['Yellow','पीला'],['Thursday','गुरुवार'],['Respect teachers and elders, and feed someone who is hungry.','गुरु और बड़ों का सम्मान करें और किसी भूखे को खाना खिलाएँ।']],
 Venus:[['relationships, comfort and art','रिश्ते, सुख और कला'],6,['Light pink','हल्का गुलाबी'],['Friday','शुक्रवार'],['Keep the house clean and treat your partner with respect.','घर साफ़ रखें और जीवनसाथी का सम्मान करें।']],
 Saturn:[['duty, patience and hard work','कर्तव्य, धैर्य और मेहनत'],8,['Dark blue','गहरा नीला'],['Saturday','शनिवार'],['Help a worker or an old person, and be on time.','किसी मज़दूर या बुज़ुर्ग की मदद करें और समय के पाबंद रहें।']],
 Rahu:[['change, foreign matters and ambition','बदलाव, विदेश और महत्वाकांक्षा'],4,['Grey','स्लेटी'],['Saturday','शनिवार'],['Avoid shortcuts and intoxicants, and give something to the poor.','शॉर्टकट और नशे से बचें और गरीबों को कुछ दान दें।']],
 Ketu:[['inner life, research and letting go','अध्यात्म, शोध और त्याग'],7,['Brown','भूरा'],['Tuesday','मंगलवार'],['Pray or meditate, and feed stray animals.','प्रार्थना या ध्यान करें और बेसहारा जानवरों को खाना दें।']]};
const NAMES={
 boy:'Aarav Advait Ishaan Ishan Uday Umang Ekansh Om Ojas Vihaan Vivaan Ved Vedant Kiaan Kabir Kunal Kush Ghanshyam Chirag Chetan Chaitanya Lakshya Lokesh Lavish Lucky Harsh Hitesh Hemant Harit Darsh Dev Dhruv Divyansh Dinesh Manan Mihir Mukul Mayank Mohit Tanish Tarun Tushar Tejas Pranav Parth Pulkit Puneet Naksh Naman Neel Nikhil Nishant Noor Yash Yuvan Yug Bhavesh Bhuvan Bharat Bhim Jai Jatin Jivansh Khush Khilan Gaurav Girish Gopal Sai Samar Siddharth Sumit Sooraj Sohan Dhairya Thakur Jhalak Rachit Raghav Reyansh Rishi Rohan Ronit Roop Rudra Ankit Arjun Anay Shaurya Shiv Aryan'.split(' '),
 girl:'Aadhya Anaya Avni Ira Isha Ishita Uma Urvi Ekta Eesha Oviya Vanya Vedika Vidhi Veda Kiara Kavya Kyra Kusum Khushi Ghanvi Chhavi Charvi Chetna Chitra Latika Lavanya Lekha Lopa Hansika Hiral Hema Heer Diya Disha Divya Dhriti Meera Mahi Mishka Mugdha Myra Mohini Tanvi Tara Tisha Tulsi Tejal Pari Prisha Purvi Pooja Nandini Navya Niharika Nisha Nupur Nitya Yashika Yami Yuvika Bhavya Bhumi Bharati Jiya Janvi Jhanvi Khyati Gargi Gauri Gitika Sara Saanvi Siya Suhani Sonal Dharini Thanvi Riya Radhika Rhea Ruhi Ritika Roshni Anvi Aditi Shanaya Shreya'.split(' ')};
const TAROT=[['The Fool','A new start. Go ahead, but carefully.','नई शुरुआत है। आगे बढ़ें, पर सोच-समझकर।'],['The Magician','You have what you need. Begin.','जो चाहिए वह आपके पास है। शुरू करें।'],['The High Priestess','Take a quiet moment and trust your own judgement.','थोड़ा शांत रहें और अपने मन पर भरोसा करें।'],['The Empress','Growth and care.','वृद्धि और स्नेह।'],['The Emperor','Bring order and discipline.','अनुशासन और व्यवस्था रखें।'],['The Hierophant','Seek advice from a teacher or elder.','गुरु या बड़े से सलाह लें।'],['The Lovers','A choice made from the heart.','दिल से लिया जाने वाला निर्णय।'],['The Chariot','Determination wins.','दृढ़ता से जीत।'],['Strength','Gentle patience is power.','धैर्य ही शक्ति है।'],['The Hermit','Take quiet time to think.','एकांत में विचार करें।'],['Wheel of Fortune','Things are turning. Adapt.','समय बदल रहा है, ढलें।'],['Justice','Be fair and check the facts.','न्याय करें, तथ्य जाँचें।'],['The Hanged Man','Pause and look differently.','रुकें और नए नज़रिए से देखें।'],['Death','An ending that makes room for something new.','पुराना अध्याय बंद, नया शुरू।'],['Temperance','Balance and moderation.','संतुलन और संयम।'],['The Devil','Watch a habit that holds you.','किसी बुरी आदत से सावधान।'],['The Tower','A sudden change; stay calm.','अचानक बदलाव; शांत रहें।'],['The Star','Hope and healing.','आशा और सुकून।'],['The Moon','Not everything is clear yet.','सब कुछ अभी साफ़ नहीं।'],['The Sun','Joy and success.','खुशी और सफलता।'],['Judgement','Time to decide and move on.','निर्णय लेकर आगे बढ़ें।'],['The World','Completion and achievement.','पूर्णता और उपलब्धि।']];

function facts2(){
  const P=Object.fromEntries(K.bodies.map(b=>[b.key,b])), now=Date.now();
  const lord=Kundli.SIGN_LORD[K.lagna], m=K.dasha.list.find(x=>now<x.end)||K.dasha.list[0];
  const a=(m.antar||m.sub||[]).find(x=>now<x.end)||m;
  const sh=(Math.floor(Kundli.positions(now).Saturn/30)-K.moonSign+12)%12+1;
  const local=new Date(K.utc+K.off*60000), sum=s=>{let n=[...String(s)].reduce((a,c)=>a+(+c||0),0);while(n>9)n=[...String(n)].reduce((a,c)=>a+ +c,0);return n;};
  const CHAL={a:1,i:1,j:1,q:1,y:1,b:2,k:2,r:2,c:3,g:3,l:3,s:3,d:4,m:4,t:4,e:5,h:5,n:5,x:5,u:6,v:6,w:6,o:7,z:7,f:8,p:8};
  const total=[...(info.name||'').toLowerCase()].reduce((a,c)=>a+(CHAL[c]||0),0);
  return {P,lord,m,a,sh,birthNo:sum(local.getUTCDate()),destNo:sum(local.toISOString().slice(0,10)),nameNo:total?sum(total):0};
}
// by Moon sign, by nakshatra, by house of the area's lord, and [good, average, care] for each area
const MOONT=[['You react fast and like to decide for yourself.','आप जल्दी प्रतिक्रिया देते हैं और खुद फ़ैसला लेना पसंद करते हैं।'],['You feel best when life is steady and secure.','जीवन स्थिर और सुरक्षित हो तो आपका मन खुश रहता है।'],['Your mind stays busy and needs variety.','आपका मन व्यस्त रहता है और बदलाव चाहता है।'],['You feel things deeply and care for others.','आप भावनाओं को गहराई से महसूस करते हैं और दूसरों की परवाह करते हैं।'],['You like to be respected and appreciated.','आपको सम्मान और सराहना अच्छी लगती है।'],['You think things through and like order.','आप हर बात सोच-समझकर करते हैं और व्यवस्था पसंद करते हैं।'],['You want harmony and dislike fights.','आपको मेल-जोल पसंद है और झगड़े अच्छे नहीं लगते।'],['Your feelings are strong but you keep them private.','आपकी भावनाएँ गहरी हैं, पर आप उन्हें मन में रखते हैं।'],['You are hopeful and like freedom.','आप आशावादी हैं और आज़ादी पसंद करते हैं।'],['You stay practical even when things are hard.','मुश्किल में भी आप व्यावहारिक रहते हैं।'],['You think freely and care about people in general.','आप खुलकर सोचते हैं और सबका भला चाहते हैं।'],['You are sensitive and have a rich imagination.','आप संवेदनशील हैं और कल्पना अच्छी है।']];
const NAKT=[['quick to start and to help','काम जल्दी शुरू करने और मदद करने वाले'],['able to carry heavy duties','बड़ी ज़िम्मेदारी उठाने वाले'],['sharp and direct','तेज़ और सीधी बात करने वाले'],['charming and fond of growth','आकर्षक और तरक्की पसंद'],['curious and always searching','जिज्ञासु और खोजने वाले'],['strong-minded, you learn from hard times','मज़बूत मन वाले, मुश्किलों से सीखने वाले'],['able to start again after a setback','हार के बाद फिर उठ खड़े होने वाले'],['caring and dependable','ख़याल रखने वाले और भरोसेमंद'],['observant and clever','पैनी नज़र वाले और चतुर'],['proud of family and tradition','परिवार और परंपरा पर गर्व करने वाले'],['friendly and fond of enjoying life','मिलनसार और जीवन का आनंद लेने वाले'],['helpful and true to your word','मददगार और वचन के पक्के'],['skilful with your hands','हाथ के हुनर वाले'],['creative with an eye for beauty','रचनात्मक और सुंदरता की परख वाले'],['independent and flexible','स्वतंत्र और लचीले'],['focused on your goals','लक्ष्य पर ध्यान रखने वाले'],['loyal and good at friendship','वफ़ादार और दोस्ती निभाने वाले'],['responsible and protective','ज़िम्मेदार और रक्षा करने वाले'],['keen to get to the root of things','हर बात की जड़ तक जाने वाले'],['confident and not easily beaten','आत्मविश्वासी और आसानी से हार न मानने वाले'],['steady, with lasting success','धैर्यवान और टिकाऊ सफलता वाले'],['a good listener and learner','अच्छा सुनने और सीखने वाले'],['energetic, with a sense of rhythm','ऊर्जावान और ताल की समझ वाले'],['independent in thought','अपनी सोच रखने वाले'],['serious and idealistic','गंभीर और आदर्शवादी'],['wise and calm','समझदार और शांत'],['kind and protective of others','दयालु और दूसरों का सहारा']];
const HOUSET=[['your own effort','आपकी अपनी मेहनत'],['money and family','धन और परिवार'],['courage and skills','साहस और हुनर'],['home and mother','घर और माँ'],['study, ideas and children','पढ़ाई, विचार और संतान'],['service and competition','सेवा और प्रतियोगिता'],['partners and dealing with people','साझेदार और लोगों से व्यवहार'],['sudden changes and research','अचानक बदलाव और खोज'],['luck, teachers and travel','भाग्य, गुरु और यात्रा'],['work and public name','कर्म और पहचान'],['income and friends','आमदनी और दोस्त'],['spending and far-off places','खर्च और दूर के स्थान']];
const VERDICT=[[['Work is well supported. Take the chance when it comes.','काम में अच्छा साथ है। मौका मिले तो लें।'],['Work improves with regular effort.','नियमित मेहनत से काम बढ़ेगा।'],['Work needs patience. Do not change jobs in a hurry.','काम में धैर्य रखें। नौकरी बदलने में जल्दी न करें।']],[['Earning is well supported. Save part of it.','कमाई के अच्छे योग हैं। कुछ हिस्सा बचाएँ।'],['Money grows slowly. Keep a budget.','धन धीरे बढ़ेगा। बजट बनाकर चलें।'],['Be careful with money. Avoid risky loans.','पैसे में सावधानी रखें। जोखिम वाले कर्ज़ से बचें।']],[['Married life has good support.','वैवाहिक जीवन में अच्छा साथ है।'],['Married life improves with time and open talk.','समय और खुली बातचीत से रिश्ता अच्छा होगा।'],['Be patient in marriage and talk openly.','रिश्ते में धैर्य रखें और खुलकर बात करें।']],[['Energy is good. Keep your routine.','ऊर्जा अच्छी है। दिनचर्या बनाए रखें।'],['Energy is average. Exercise and sleep well.','ऊर्जा सामान्य है। कसरत करें और पूरी नींद लें।'],['Look after your health and get regular checkups.','सेहत का ध्यान रखें और नियमित जाँच कराएँ।']]];
const basisLine=(en,hin)=>`<small class="why">${L(en,hin)}</small>`;
function areas(f){
  const out=[[['Career','करियर'],10],[['Money','धन'],2],[['Marriage','विवाह'],7],[['Health and energy','स्वास्थ्य और ऊर्जा'],1]];
  return out.map(([n,h],k)=>{const lord=Kundli.SIGN_LORD[(K.lagna+h-1)%12], at=f.P[lord].house;
    const v=VERDICT[k][[1,4,5,7,9,10,11].includes(at)?0:[6,8,12].includes(at)?2:1];
    return [tr2(n),tr2(v)+basisLine(`From: house ${h} lord ${T(lord)} is in house ${at} (${HOUSET[at-1][0]})`,`आधार: भाव ${h} का स्वामी ${T(lord)} भाव ${at} (${HOUSET[at-1][1]}) में है`)];});
}
function summaryBlocks(){
  const f=facts2(), n=NATURE[K.lagna], p=PL[f.lord], d=PL[f.m.lord];
  const blocks=[
    [L('Your nature','आपका स्वभाव'),[tr2(n[0])+basisLine(`From: Lagna ${T(Kundli.SIGNS[K.lagna])}`,`आधार: लग्न ${T(Kundli.SIGNS[K.lagna])}`),`${L('Mind','मन')}: ${tr2(MOONT[K.moonSign])}`+basisLine(`From: Moon in ${T(Kundli.SIGNS[K.moonSign])}`,`आधार: चंद्र ${T(Kundli.SIGNS[K.moonSign])} में`),`${L('Birth star','जन्म नक्षत्र')} (${T(K.nak.name)}): ${L('you are','आप')} ${tr2(NAKT[K.nak.i])}${L('.',' हैं।')}`,`${L('Strength','ताक़त')}: ${tr2(n[1])}`,`${L('Be careful of','सावधानी')}: ${tr2(n[2])}`]],
    [L('Right now','अभी का समय'),[`${L('This phase of your life is about','आपके जीवन का यह दौर जुड़ा है')} ${tr2(d[0])}${L('.',' से।')}`+basisLine(`From: ${T(f.m.lord)} Mahadasha, until ${fd(f.m.end)}`,`आधार: ${T(f.m.lord)} महादशा, ${fd(f.m.end)} तक`),
      `${L('Just now it also touches','अभी इसमें जुड़े हैं')} ${tr2(PL[f.a.lord][0])}${L('.',' से।')}`+basisLine(`From: ${T(f.a.lord)} Antardasha, until ${fd(f.a.end)}`,`आधार: ${T(f.a.lord)} अंतर्दशा, ${fd(f.a.end)} तक`),
      [12,1,2].includes(f.sh)?L('You are in Sade Sati. Keep a daily routine and do not worry.','अभी साढ़े साती चल रही है। दिनचर्या ठीक रखें और घबराएँ नहीं।'):L('No Sade Sati right now.','अभी साढ़े साती नहीं है।')].map((x,i)=>i<2?x:x+basisLine(`From: Saturn today is in house ${f.sh} from your Moon`,`आधार: आज शनि आपके चंद्र से भाव ${f.sh} में है`))],
    [L('Life at a glance','जीवन एक नज़र में'),areas(f).map(a=>`${a[0]}: ${a[1]}`)],
    [L('Lucky for you','आपके लिए शुभ'),[`${L('Number','अंक')}: ${p[1]}`+basisLine(`Number, colour and day are from your Lagna lord ${T(f.lord)}`,`अंक, रंग और दिन लग्न स्वामी ${T(f.lord)} से हैं`),`${L('Colour','रंग')}: ${tr2(p[2])}`,`${L('Day','दिन')}: ${tr2(p[3])}`,`${L('Birth number','मूलांक')}: ${f.birthNo} · ${L('Destiny number','भाग्यांक')}: ${f.destNo}${f.nameNo?` · ${L('Name number','नामांक')}: ${f.nameNo}`:''}`]],
    [L('Simple remedies (free)','सरल उपाय (निःशुल्क)'),[tr2(d[4]),tr2(p[4])].filter((x,i,a)=>a.indexOf(x)===i)]];
  return blocks;
}
const shareText=()=>`${info.name||L('My Kundli','मेरी कुंडली')}\n`+summaryBlocks().slice(0,4).map(b=>`\n*${b[0]}*\n${b[1].map(x=>x.replace(/<small[^>]*>.*?<\/small>/g,'')).join('\n')}`).join('\n');
let gender='boy', card2=null;
function simpleView(){
  const starts=K.letter.toLowerCase(), names=NAMES[gender].filter(x=>x.toLowerCase().startsWith(starts));
  const list=names.length?names:NAMES[gender].filter(x=>x[0].toLowerCase()===starts[0]);
  const text=shareText();
  $('simple').innerHTML=`<div class="tiles">${summaryBlocks().map(b=>`<section class="tile"><h3>${b[0]}</h3><ul>${b[1].map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>`
    +`<div class="row"><a class="share" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text)}">${L('Share on WhatsApp','व्हाट्सऐप पर भेजें')}</a><button type="button" id="copy">${L('Copy summary','सारांश कॉपी करें')}</button></div><textarea id="copybox" rows="6" hidden readonly></textarea><div class="row"><button type="button" id="pdf2">${L('Download PDF','PDF डाउनलोड')}</button></div><p class="sub" id="pdfmsg2" role="status"></p>`
    +`<details><summary><b>${L('Baby names for this chart','इस कुंडली के लिए नाम')}</b></summary><p>${L('Name sound','नाम अक्षर')}: <b>${hi()?LET_HI[K.nak.i][K.nak.pada-1]:K.letter}</b></p><div class="row"><button type="button" data-g="boy" aria-pressed="${gender==='boy'}">${L('Boy','लड़का')}</button><button type="button" data-g="girl" aria-pressed="${gender==='girl'}">${L('Girl','लड़की')}</button></div><p>${list.join(', ')||L('No name in our small list. Ask family for names with this sound.','हमारी छोटी सूची में नाम नहीं है। इस अक्षर से नाम परिवार से पूछें।')}</p></details>`
    +`<details${card2!==null?' open':''}><summary><b>${L('Tarot card (for fun)','टैरो कार्ड (मनोरंजन)')}</b></summary><div class="row"><button type="button" id="draw1">${L('Draw a card','कार्ड निकालें')}</button></div>${card2===null?'':`<p><b>${TAROT[card2][0]}</b><br>${L(TAROT[card2][1],TAROT[card2][2])}</p>`}</details>`
    +`<p class="sub">${L('This is based on tradition. Your own effort matters most.','यह परंपरा पर आधारित है। सबसे ज़्यादा आपकी मेहनत मायने रखती है।')}</p>`;
  for(const b of $('simple').querySelectorAll('[data-g]')) b.onclick=()=>{gender=b.dataset.g;simpleView();$('simple').querySelector('details').open=true;};
  $('pdf2').onclick=()=>savePdf('pdfmsg2',makePdf,'Janam Kundli.pdf');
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
  for(const b of summaryBlocks()){y+=20;line(b[0],12,true);b[1].forEach(s=>line(s.replace(/<small[^>]*>(.*?)<\/small>/g,' ($1)').replace(/<[^>]+>/g,' '),10));}
  y+=40;line(L('Life events: favourable times','जीवन घटनाएँ: अनुकूल समय'),16,true);
  lifeLines.forEach(s=>line(s,10));
  y+=20;line(L('Traditional guidance, not a certainty.','परंपरागत मार्गदर्शन है, निश्चित भविष्य नहीं।'),9);
  flush();
}
