// Traditional janam patrika PDF. Every page is drawn on a canvas so Devanagari is shaped correctly.
(()=>{
const S=8, W=210*S, H=297*S, RED='#93161b', SAF='#b5580c', INK='#2b1c10', PAPER='#f7ead0', BAND='#ecd5a6';
const FONT='"Tiro Devanagari Hindi","Noto Sans Devanagari",Georgia,serif';
const pick=a=>L(a[0],a[1]);
const MONTHS=[['Chaitra','चैत्र'],['Vaishakha','वैशाख'],['Jyeshtha','ज्येष्ठ'],['Ashadha','आषाढ़'],['Shravana','श्रावण'],['Bhadrapada','भाद्रपद'],['Ashwina','आश्विन'],['Kartika','कार्तिक'],['Margashirsha','मार्गशीर्ष'],['Pausha','पौष'],['Magha','माघ'],['Phalguna','फाल्गुन']];
const RITU=[['Vasanta','वसंत'],['Grishma','ग्रीष्म'],['Varsha','वर्षा'],['Sharad','शरद'],['Hemanta','हेमंत'],['Shishira','शिशिर']];
const VARNA=[3,2,1,4,3,2,1,4,3,2,1,4], VARNAN=[['Shudra','शूद्र'],['Vaishya','वैश्य'],['Kshatriya','क्षत्रिय'],['Brahmin','ब्राह्मण']];
const VASHYA=[['Chatushpada','चतुष्पाद'],['Manav','मानव'],['Jalchar','जलचर'],['Vanchar','वनचर'],['Keet','कीट']];
const vashyaOf=m=>{const s=Math.floor(m/30),first=m%30<15;return s===8?(first?1:0):s===9?(first?0:2):[0,0,1,2,3,1,1,4,0,0,1,2][s];};
const YONI=[0,1,2,3,3,4,5,2,5,6,6,7,8,9,8,9,10,10,4,11,12,11,13,0,13,7,1];
const YONIN=[['Ashwa','अश्व'],['Gaja','गज'],['Mesha','मेष'],['Sarpa','सर्प'],['Shwan','श्वान'],['Marjar','मार्जार'],['Mushak','मूषक'],['Gau','गौ'],['Mahish','महिष'],['Vyaghra','व्याघ्र'],['Mriga','मृग'],['Vanar','वानर'],['Nakul','नकुल'],['Simha','सिंह']];
const GANA=[...'DMRMDMDDRRMMDRDRDRRMMDRRMMD'], GANAN={D:['Deva','देव'],M:['Manushya','मनुष्य'],R:['Rakshasa','राक्षस']};
const NADI=[['Adi','आदि'],['Madhya','मध्य'],['Antya','अन्त्य']];
const image=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;});
const tint=(img,color)=>{if(!img)return null;const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(0,0,c.width,c.height);return c;};

function samvat(){
  const lm=lunar(K.utc), local=new Date(K.utc+K.off*60000), y=local.getUTCFullYear();
  const vikram=y+(local.getUTCMonth()<4&&lm.month>=7?56:57);
  // North Indian (Purnimanta) month: the dark half belongs to the next month
  const month=K.paksha==='Krishna'?(lm.month+1)%12:lm.month;
  const sun=K.bodies.find(b=>b.key==='Sun').lon, sayana=(sun+K.aya)%360;
  return {vikram,shaka:vikram-135,month,adhik:lm.adhik,ritu:Math.floor(month/2),ayana:sayana>=270||sayana<90?['Uttarayana','उत्तरायण']:['Dakshinayana','दक्षिणायन']};
}
function ishta(){
  let rise=K.sunrise;
  // a birth before sunrise counts from the previous sunrise (a day earlier, within about a minute)
  if(rise&&K.utc<rise)rise-=86400000;
  if(!rise)return '-';
  const g=(K.utc-rise)/1440000, gh=Math.floor(g), pal=Math.floor((g-gh)*60);
  return L(`${gh} ghati ${pal} pal`,`${gh} घटी ${pal} पल`);
}

window.patrikaSamvat=samvat;
window.patrikaPdf=async function(){
  try{await Promise.all([document.fonts.load('40px "Tiro Devanagari Hindi"','कुंडली ज्योतिष'),document.fonts.load('40px "Tiro Devanagari Hindi"','Kundli')]);}catch(e){}
  const [top,base,face]=await Promise.all(['art-top.webp','art-base.webp','mandala.webp'].map(image));
  const cTop=tint(top,RED), cBase=tint(base,RED);
  const pages=[]; let c,y;
  const text=(s,x,yy,mm,{color=INK,align='center',max=0}={})=>{
    let px=mm*S;c.font=`${px}px ${FONT}`;
    if(max){while(px>2*S&&c.measureText(s).width>max*S){px-=1;c.font=`${px}px ${FONT}`;}}
    c.fillStyle=color;c.textAlign=align;c.textBaseline='alphabetic';c.fillText(s,x*S,yy*S);
  };
  const line=(x1,y1,x2,y2,color=RED,w=0.35)=>{c.strokeStyle=color;c.lineWidth=w*S;c.beginPath();c.moveTo(x1*S,y1*S);c.lineTo(x2*S,y2*S);c.stroke();};
  const box=(x,yy,w,h,color=RED,lw=0.35)=>{c.strokeStyle=color;c.lineWidth=lw*S;c.strokeRect(x*S,yy*S,w*S,h*S);};
  const flip=(img,x,yy,w,fx,fy)=>{if(!img)return;const h=w*img.height/img.width;c.save();c.translate((x+(fx?w:0))*S,(yy+(fy?h:0))*S);c.scale(fx?-1:1,fy?-1:1);c.drawImage(img,0,0,w*S,h*S);c.restore();};
  function page(cover){
    const cv=document.createElement('canvas');cv.width=W;cv.height=H;c=cv.getContext('2d');pages.push(cv);
    c.fillStyle=PAPER;c.fillRect(0,0,W,H);
    box(7,7,196,283,RED,1.4);box(10,10,190,277,SAF,0.4);box(11.5,11.5,187,274,RED,0.4);
    const w=cover?46:17;
    flip(cTop,12.5,12.5,w);flip(cTop,197.5-w,12.5,w,true);
    flip(cTop,12.5,284.5-w,w,false,true);flip(cTop,197.5-w,284.5-w,w,true,true);
    if(cover){y=30;return;}
    text('॥ श्री गणेशाय नमः ॥',105,21,4.6,{color:RED});line(65,24,145,24,SAF);y=34;
  }
  const heading=(s)=>{text(`॥ ${s} ॥`,105,y,6.4,{color:RED,max:150});line(80,y+3,130,y+3,SAF,0.5);y+=11;};
  // two-column ruled table
  const pairs=(x,yy,w,rows,rh=7.2)=>{rows.forEach(([k,v],i)=>{const t=yy+i*rh;if(i%2===0){c.fillStyle=BAND;c.fillRect(x*S,t*S,w*S,rh*S);}
    text(k,x+2,t+rh-2.3,3.4,{align:'left',color:RED,max:w*.46});text(String(v),x+w*.5,t+rh-2.3,3.5,{align:'left',max:w*.48});line(x,t+rh,x+w,t+rh,SAF,0.2);});
    box(x,yy,w,rows.length*rh);line(x+w*.48,yy,x+w*.48,yy+rows.length*rh,SAF,0.25);return yy+rows.length*rh;};
  const grid=(x,yy,widths,rows,rh=6.8)=>{const w=widths.reduce((a,b)=>a+b,0);
    rows.forEach((r,i)=>{const t=yy+i*rh;if(!i){c.fillStyle=RED;c.fillRect(x*S,t*S,w*S,rh*S);}else if(i%2===0){c.fillStyle=BAND;c.fillRect(x*S,t*S,w*S,rh*S);}
      let cx=x;r.forEach((v,j)=>{text(String(v),cx+widths[j]/2,t+rh/2+1.15,3.2,{color:i?INK:'#fff6e0',max:widths[j]-2});cx+=widths[j];});line(x,t+rh,x+w,t+rh,SAF,0.2);});
    box(x,yy,w,rows.length*rh);let cx=x;for(const cw of widths.slice(0,-1)){cx+=cw;line(cx,yy,cx,yy+rows.length*rh,SAF,0.25);}return yy+rows.length*rh;};
  // straight-line North Indian chart, as drawn by hand in a patrika
  function chart(x,yy,size,asc,signOfBody,title,retro){
    const u=size/360, P=(a,b)=>[x+a*u,yy+b*u], seg=(a,b,d,e,w)=>line(...P(a,b),...P(d,e),RED,w);
    c.fillStyle='#fdf5e2';c.fillRect(x*S,yy*S,size*S,size*S);
    box(x,yy,size,size,RED,0.9);box(x-1.5,yy-1.5,size+3,size+3,SAF,0.3);
    seg(0,0,360,360,.35);seg(360,0,0,360,.35);seg(180,0,360,180,.35);seg(360,180,180,360,.35);seg(180,360,0,180,.35);seg(0,180,180,0,.35);
    text(title,x+size/2,yy-4.5,4.4,{color:RED,max:size});
    const C=[[180,88],[90,34],[36,90],[90,180],[36,270],[90,326],[180,272],[270,326],[324,270],[270,180],[324,90],[270,34]];
    const N=[[180,160],[90,72],[72,90],[160,180],[72,270],[90,288],[180,200],[270,288],[288,270],[200,180],[288,90],[270,72]];
    const fs=size/26;
    for(let h=0;h<12;h++){const s=(asc+h)%12;
      text(String(s+1),x+N[h][0]*u,yy+N[h][1]*u+fs*.3,fs*.85,{color:SAF});
      const list=K.bodies.filter(b=>b.key!=='Asc'&&signOfBody(b)===s).map(b=>T(AB[b.key])+(retro&&b.retro&&!['Rahu','Ketu'].includes(b.key)?L('(R)','(व)'):''));
      if(h===0)list.unshift(T(AB.Asc));
      const rows=[];for(let i=0;i<list.length;i+=2)rows.push(list.slice(i,i+2).join(' '));
      rows.forEach((r,i)=>text(r,x+C[h][0]*u,yy+C[h][1]*u+(i-(rows.length-1)/2)*fs*1.15+fs*.35,fs));}
  }
  const P=Object.fromEntries(K.bodies.map(b=>[b.key,b])), s=samvat(), ni=K.nak.i, sign=K.moonSign;
  const name=info.name||L('Janam Kundli','जन्म कुंडली'), month=(s.adhik?L('Adhik ','अधिक '):'')+pick(MONTHS[s.month]);
  const vaar=T(K.vaar), nak=T(K.nak.name);

  // 1. cover
  page(true);
  text('॥ श्री गणेशाय नमः ॥',105,40,8,{color:RED});
  text('वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।',105,54,4.6,{color:SAF});
  text('निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',105,61,4.6,{color:SAF});
  if(face){c.save();c.beginPath();c.arc(105*S,122*S,50*S,0,7);c.clip();c.drawImage(face,55*S,72*S,100*S,100*S);c.globalCompositeOperation='multiply';c.fillStyle='#f3dfae';c.fillRect(55*S,72*S,100*S,100*S);c.restore();}
  for(const[r,w,col]of[[51,1,RED],[53.5,.4,SAF]]){c.strokeStyle=col;c.lineWidth=w*S;c.beginPath();c.arc(105*S,122*S,r*S,0,7);c.stroke();}
  text(L('Janam Patrika','जन्म पत्रिका'),105,192,14,{color:RED,max:150});
  line(60,197,150,197,SAF,0.6);
  text(name,105,211,8.5,{max:140});
  text(`${info.when}`,105,221,4.8,{max:140});
  text(info.place,105,229,4.8,{max:120});
  text('जननी जन्मसौख्यानां वर्धनी कुलसम्पदाम् ।',105,247,4.2,{color:SAF,max:110});
  text('पदवी पूर्वपुण्यानां लिख्यते जन्मपत्रिका ॥',105,254,4.2,{color:SAF,max:110});

  // 2. birth details
  page();heading(L('Birth Details','जन्म विवरण'));
  const say=L(
    [`In the auspicious Vikram Samvat ${s.vikram}, Shaka ${s.shaka}, ${s.ayana[0]}, ${pick(RITU[s.ritu])} season,`,`month of ${month}, ${K.paksha} paksha, ${K.tithi} tithi, ${vaar},`,`under ${nak} nakshatra, this birth took place.`].join('\n'),
    [`अथ शुभ विक्रम संवत् ${s.vikram}, शक ${s.shaka}, ${s.ayana[1]}, ${RITU[s.ritu][1]} ऋतु,`,`${month} मास, ${T(K.paksha)} पक्ष, ${T(K.tithi)} तिथि, ${vaar} के दिन,`,`${nak} नक्षत्र में जातक का जन्म हुआ।`].join('\n'));
  say.split('\n').forEach(l=>{text(l,105,y,4.2,{max:170});y+=7;});y+=4;
  const off=`UTC${K.off>=0?'+':''}${+(K.off/60).toFixed(2)}`;
  y=pairs(20,y,170,[[L('Name','नाम'),name],[L('Date and time','तारीख व समय'),info.when],[L('Place','स्थान'),info.place],[L('Time zone','समय क्षेत्र'),off],
    [L('Sunrise','सूर्योदय'),K.sunrise?ft(K.sunrise):'-'],[L('Ishta Kaal (from sunrise)','इष्टकाल (सूर्योदय से)'),ishta()],[L('Ayanamsa (Lahiri)','अयनांश (लाहिरी)'),dms(K.aya)],
    [L('Tithi','तिथि'),`${T(K.paksha)} ${T(K.tithi)}`],[L('Yoga','योग'),T(K.yoga)],[L('Karana','करण'),T(K.karana)]])+13;
  heading(L('Avakahada Chakra','अवकहड़ा चक्र'));
  const av=[[L('Lagna','लग्न'),T(Kundli.SIGNS[K.lagna])],[L('Rashi','राशि'),T(Kundli.SIGNS[sign])],[L('Rashi lord','राशि स्वामी'),T(Kundli.SIGN_LORD[sign])],
    [L('Nakshatra, Charan','नक्षत्र, चरण'),`${nak}, ${K.nak.pada}`],[L('Nakshatra lord','नक्षत्र स्वामी'),T(K.nak.lord)],[L('Name letter','नाम अक्षर'),hi()?LET_HI[ni][K.nak.pada-1]:K.letter]];
  const av2=[[L('Varna','वर्ण'),pick(VARNAN[VARNA[sign]-1])],[L('Vashya','वश्य'),pick(VASHYA[vashyaOf(P.Moon.lon)])],[L('Yoni','योनि'),pick(YONIN[YONI[ni]])],
    [L('Gana','गण'),pick(GANAN[GANA[ni]])],[L('Nadi','नाड़ी'),pick(NADI[[0,1,2,2,1,0][ni%6]])],[L('Paya (Nakshatra)','पाया (नक्षत्र)'),paya(payaNak())]];
  pairs(20,y,83,av);y=pairs(107,y,83,av2)+8;
  text(`${L('Gand Mool','गंड मूल')}: ${K.gand?L('Yes','हाँ'):L('No','नहीं')}   ·   ${L('Manglik','मांगलिक')}: ${[1,4,7,8,12].includes(P.Mars.house)?L('Yes (from Lagna)','हाँ (लग्न से)'):L('No (from Lagna)','नहीं (लग्न से)')}`,105,y,4,{color:RED,max:170});
  if(K.warn.length)text(L('Check birth time: ','जन्म समय जाँचें: ')+K.warn.map(T).join(' '),105,y+8,3.3,{color:SAF,max:170});

  // 3. charts
  page();
  chart(50,44,110,K.lagna,b=>b.sign,L('Lagna Kundli','लग्न कुंडली'),true);
  chart(20,174,80,sign,b=>b.sign,L('Chandra Kundli','चंद्र कुंडली'),true);
  chartD9(110,174,80);
  function chartD9(x,yy,size){chart(x,yy,size,P.Asc.nav,b=>b.nav,L('Navamsa Kundli','नवांश कुंडली'),false);}
  text('सूर्यादि नवग्रहाः शान्तिकरा भवन्तु ॥',105,271,4.2,{color:SAF});

  // 4. planets and dasha
  page();heading(L('Graha Spashta (Planets)','ग्रह स्पष्ट'));
  y=grid(17,y,[32,40,26,38,16,24],[[T('Graha'),T('Rashi'),T('Degree'),T('Nakshatra'),L('Pada','चरण'),T('House')],
    ...K.bodies.map(b=>[b.key==='Asc'?T('Lagna'):T(b.key)+(b.retro?L(' (R)',' (व)'):''),T(Kundli.SIGNS[b.sign]),dms(b.deg),T(b.nak.name),b.nak.pada,b.house])],5.5)+10;
  heading(L('Vimshottari Mahadasha','विंशोत्तरी महादशा'));
  text(first(),105,y-2,3.8,{max:170});y+=3;
  y=grid(30,y,[50,50,50],[[L('Lord','स्वामी'),L('From','से'),L('To','तक')],...K.dasha.list.map(m=>[T(m.lord),fd(m.start),fd(m.end)])],5.5)+10;
  const now=Date.now(), m=K.dasha.list.find(x=>now<x.end)||K.dasha.list[0];
  heading(L(`Antardasha in ${m.lord} Mahadasha`,`${T(m.lord)} महादशा में अंतर्दशा`));
  grid(30,y,[50,50,50],[[L('Lord','स्वामी'),L('From','से'),L('To','तक')],...m.sub.map(a=>[T(a.lord),fd(a.start),fd(a.end)])],5.5);

  // 5 onwards: reading in plain words, then life events
  page();heading(L('Phaladesh (Reading)','फलादेश'));
  const para=(str,mm=3.8,color=INK,indent=0)=>{
    const lh=mm*1.6;c.font=`${mm*S}px ${FONT}`;let row='';const rows=[];
    for(const w of str.split(' ')){if(row&&c.measureText(row+' '+w).width>(170-indent)*S){rows.push(row);row=w;}else row=row?row+' '+w:w;}rows.push(row);
    for(const r of rows){if(y>268){page();}text(r,20+indent,y,mm,{align:'left',color});y+=lh;}
  };
  const clean=x=>x.replace(/<small[^>]*>(.*?)<\/small>/g,' ($1)').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  for(const b of summaryBlocks()){if(y>255)page();y+=3;para(b[0],4.8,RED);b[1].forEach(x=>para('• '+clean(x),3.7,INK,2));}
  page();heading(L('Life Events: favourable times','जीवन घटनाएँ: अनुकूल समय'));
  lifeLines.forEach(x=>para('• '+x,3.7,INK,2));
  y+=8;if(y>250)page();
  text('॥ शुभं भवतु ॥',105,y+4,8,{color:RED});
  text(L('Traditional guidance, not a certainty. Please confirm important matters with your family astrologer.','परंपरागत मार्गदर्शन है, निश्चित भविष्य नहीं। महत्वपूर्ण निर्णय अपने ज्योतिषी से पूछकर लें।'),105,y+13,3.2,{max:170});

  const doc=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
  pages.forEach((cv,i)=>{if(i){doc.addPage();const g=cv.getContext('2d');g.font=`${3.4*S}px ${FONT}`;g.fillStyle=RED;g.textAlign='center';g.fillText(`— ${i+1} —`,105*S,281*S);}
    doc.addImage(cv.toDataURL('image/jpeg',0.86),'JPEG',0,0,210,297);});
  return doc;
};
makePdf=window.patrikaPdf;
})();
