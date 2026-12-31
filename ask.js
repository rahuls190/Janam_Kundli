// Ask (preset questions answered from the chart) and palm reading from a photo (asks Claude).
const QS=[
 ['',['When is a good time to change job?','नौकरी बदलने का अच्छा समय कब है?'],1],
 ['',['When is a good time for marriage?','विवाह का अच्छा समय कब है?'],2],
 ['',['When is a good time for children?','संतान के लिए अच्छा समय कब है?'],3],
 ['',['When is a good time to buy a house?','घर खरीदने का अच्छा समय कब है?'],4],
 ['',['When is a good time to study?','पढ़ाई के लिए अच्छा समय कब है?'],0],
 ['',['When is a good time for family harmony?','परिवार में सुख-शांति का अच्छा समय कब है?'],5],
 ['',['How is money for me?','मेरे लिए धन कैसा है?'],'money'],
 ['',['How is my current time?','मेरा अभी का समय कैसा है?'],'now']];
let asked=null;
function askView(){
  if(!K){$('ask').innerHTML=`<p>${L('Make your Kundli first.','पहले अपनी कुंडली बनाएँ।')}</p>`;return;}
  let ans='';
  if(asked!==null){
    const id=QS[asked][2], b=summaryBlocks();
    if(id==='money') ans=areas(facts2())[1][1]+'<br>'+L('Save a little every month, beta. Before a big money step, ask a qualified adviser.','हर महीने थोड़ा बचाइए, बेटा। बड़े पैसे के फ़ैसले से पहले किसी योग्य सलाहकार से पूछिए।');
    else if(id==='now') ans=b[1][1].join('<br>');
    else ans=lifeLines[id].split(' – ').slice(1).join(' – ');
    ans=`<p><b>${tr2(QS[asked][1])}</b><br>${ans}</p><p class="sub">${L('This is the word of tradition, not a certainty.','ये परंपरा की बात है, पक्की भविष्यवाणी नहीं।')}</p>`;
  }
  $('ask').innerHTML=QS.map((q,i)=>`<div class="row" style="margin:0 0 8px"><button type="button" data-q="${i}" aria-pressed="${asked===i}" style="flex:1;text-align:left">${tr2(q[1])}</button></div>${asked===i?ans:''}`).join('');
  for(const b of $('ask').querySelectorAll('[data-q]')) b.onclick=()=>{asked=+b.dataset.q;askView();};
}

// photo -> turn upright -> Claude reads what is visible in it
const palm={canvas:null,lines:null,faint:[],on:'',busy:'',text:'',error:'',lang:'',ctl:null};
let samplePromise=null;
const askClaude=()=>samplePromise||(samplePromise=window.claude?.use?.('sample')??Promise.resolve(null));
const jpeg=c=>new Promise(r=>c.toBlob(r,'image/jpeg',.9));
function turned(src,deg){
  const a=deg*Math.PI/180, w=src.width, h=src.height, c=document.createElement('canvas');
  c.width=Math.round(Math.abs(w*Math.cos(a))+Math.abs(h*Math.sin(a)));
  c.height=Math.round(Math.abs(w*Math.sin(a))+Math.abs(h*Math.cos(a)));
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
  g.translate(c.width/2,c.height/2);g.rotate(a);g.drawImage(src,-w/2,-h/2);
  return c;
}
async function loadPhoto(file){
  // the browser applies the camera's own rotation tag here
  const bmp=await createImageBitmap(file,{imageOrientation:'from-image'});
  const k=Math.min(1,1400/Math.max(bmp.width,bmp.height)), c=document.createElement('canvas');
  c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);
  c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);bmp.close();
  return c;
}
const palmError=code=>({
  not_granted:['Claude was not allowed, so the photo cannot be read. Reload the page to be asked again.','Claude को अनुमति नहीं मिली, इसलिए फोटो नहीं पढ़ी जा सकती। दोबारा पूछने के लिए पेज रीलोड करें।'],
  rate_limited:['Too many requests or your usage limit is reached. Try again later.','अभी बहुत अनुरोध हैं या आपकी सीमा पूरी हो गई है। थोड़ी देर बाद कोशिश करें।'],
  image_rejected:['This picture could not be used. Try another photo.','यह तस्वीर उपयोग नहीं हो सकी। दूसरी फोटो लें।'],
  off:['Reading a photo is not available here. Open this page inside Claude and sign in.','यहाँ फोटो से फल उपलब्ध नहीं है। यह पेज Claude में साइन इन करके खोलें।']
}[code]||['The reading did not finish. Tap “Ask Baba ji” to try again.','फल पूरा नहीं हुआ। दोबारा कोशिश के लिए “बाबा जी से पूछें” दबाएँ।']);
// the lines Claude traces on the photo; number and colour tie each one to its heading
const LINES={heart:['#e5202e','Heart line','हृदय रेखा'],head:['#1565e8','Head line','मस्तक रेखा'],life:['#0c9b45','Life line','जीवन रेखा'],
  fate:['#8e2fd0','Fate line','भाग्य रेखा'],sun:['#c96a00','Sun line','सूर्य रेखा'],marriage:['#d6248f','Marriage line','विवाह रेखा']};
const lineNo=k=>Object.keys(LINES).indexOf(k)+1;
// a zoomed, higher-contrast copy of the palm with a numbered grid, so points can be read off it
function gridded(box){
  const src=palm.canvas,[x,y,w,h]=box,k=1200/Math.max(w,h),c=document.createElement('canvas');
  c.width=Math.round(w*k);c.height=Math.round(h*k);
  const g=c.getContext('2d');g.filter='contrast(1.7)';g.drawImage(src,x,y,w,h,0,0,c.width,c.height);g.filter='none';
  g.font='bold 18px sans-serif';g.lineWidth=1;
  for(let i=1;i<10;i++){
    const gx=c.width*i/10,gy=c.height*i/10;
    g.strokeStyle='rgba(255,255,255,.3)';g.beginPath();g.moveTo(gx,0);g.lineTo(gx,c.height);g.moveTo(0,gy);g.lineTo(c.width,gy);g.stroke();
    g.lineWidth=3;g.strokeStyle='#000';g.fillStyle='#fff';
    for(const [tx,ty] of[[gx+2,18],[2,gy-3]]){g.strokeText(i*100,tx,ty);g.fillText(i*100,tx,ty);}
    g.lineWidth=1;
  }
  return c;
}
async function palmBox(sample){
  const W=palm.canvas.width,H=palm.canvas.height,all=[0,0,W,H];
  const r=await sample.json('Reply with only JSON {"left":n,"top":n,"right":n,"bottom":n}: the box around the palm only, from the base of the fingers to the first wrist crease, including the base of the thumb. n runs from 0 to 1000 across the width and height of the image.',{images:await jpeg(palm.canvas),signal:palm.ctl.signal});
  const v=[r?.left,r?.top,r?.right,r?.bottom].map(Number);
  if(!v.every(Number.isFinite)) return all;
  const pad=50,x=Math.max(0,v[0]-pad)*W/1000,y=Math.max(0,v[1]-pad)*H/1000,
    w=Math.min(1000,v[2]+pad)*W/1000-x,h=Math.min(1000,v[3]+pad)*H/1000-y;
  return w>W*.2&&h>H*.2?[x,y,w,h]:all;
}
async function traceLines(){
  const sample=await askClaude(); if(!sample) throw{code:'off'};
  const box=await palmBox(sample),[bx,by,bw,bh]=box;
  const r=await sample.json(`This is a close-up of a palm with a grid. Grid labels give x (along the top) and y (down the left), each 0 to 1000. Trace the creases you can actually see and reply with only JSON {"heart":[[x,y],...],"head":...,"life":...,"fate":...,"sun":...,"marriage":...,"faint":["names of the lines that are faint or broken"]}. Give 8 to 14 points in order along each crease, reading each point against the grid and keeping it on the dark crease itself.
heart: the highest long crease across the palm, under the fingers, from the little-finger edge towards the index or middle finger.
head: the crease below it, starting at the edge between thumb and index finger and running across the palm.
life: starts at that same edge, curves around the fleshy base of the thumb and ends at or above the wrist crease, never on the wrist or arm.
fate: a roughly vertical crease up the middle towards the middle finger. sun: a vertical crease under the ring finger. marriage: short creases on the edge under the little finger.
Fate, sun and marriage creases are usually much fainter and shorter than the other three. Look for each of them carefully. A faint or partial crease counts: trace just the part you can see (2 or more points is enough) and name it in "faint". Use null only when there is no crease at all. Never invent one.`,{images:await jpeg(gridded(box)),signal:palm.ctl.signal});
  const out={};
  for(const k in LINES){
    const pts=(Array.isArray(r?.[k])?r[k]:[]).filter(q=>Array.isArray(q)&&q.length===2&&q.every(Number.isFinite))
      .map(([x,y])=>[bx+Math.min(1000,Math.max(0,x))*bw/1000,by+Math.min(1000,Math.max(0,y))*bh/1000]);
    if(pts.length>1) out[k]=pts;
  }
  palm.faint=Array.isArray(r?.faint)?r.faint:[];
  return Object.keys(out).length?out:null;
}
const smooth=p=>p.slice(1).reduce((d,c,i)=>{const a=p[i-1]||p[i],b=p[i],e=p[i+2]||c;
  return d+`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c[0]} ${c[1]}`;},`M${p[0]}`);
function lineArt(){
  const w=palm.canvas.width,u=w/100;
  return `<svg viewBox="0 0 ${w} ${palm.canvas.height}" aria-hidden="true">${Object.entries(palm.lines).map(([k,p])=>{
    const [x,y]=p[Math.floor(p.length*.7)],d=smooth(p);
    return `<g data-line="${k}"><path d="${d}" stroke="#fff" stroke-width="${u*1.7}"${palm.faint.includes(k)?` stroke-dasharray="${u*2.5} ${u*2}"`:''}/><path d="${d}" stroke="${LINES[k][0]}" stroke-width="${u}"${palm.faint.includes(k)?` stroke-dasharray="${u*2.5} ${u*2}"`:''}/><path d="${d}" stroke="transparent" stroke-width="${u*6}"/><circle cx="${x}" cy="${y}" r="${u*3}" fill="${LINES[k][0]}" stroke="#fff" stroke-width="${u*.5}"/><text x="${x}" y="${y}" style="font-size:${u*4}px">${lineNo(k)}</text></g>`;}).join('')}</svg>`;
}
const legend=()=>`<div class="legend">${Object.keys(LINES).map(k=>{
    const name=L(LINES[k][1],LINES[k][2]);
    if(!palm.lines[k]) return `<span class="none"><i>${lineNo(k)}</i>${name}: ${L('not clear','साफ़ नहीं')}</span>`;
    return `<button type="button" data-line="${k}" style="--lc:${LINES[k][0]}" aria-pressed="false"><i>${lineNo(k)}</i>${name}${palm.faint.includes(k)?L(' (faint)',' (हल्की)'):''}</button>`;}).join('')}</div>
  <p class="sub">${L('Tap a colour to see its line and reading. Dashed means faint. A side-on photo in daylight shows faint lines better. Claude traces the lines, so they can be a little off.','किसी रंग को दबाकर उसकी रेखा और फल देखें। टूटी रेखा का अर्थ है हल्की रेखा। दिन की रोशनी में थोड़ा तिरछा रखकर ली फोटो में हल्की रेखाएँ बेहतर दिखती हैं। रेखाएँ Claude बनाता है, इसलिए थोड़ी इधर-उधर हो सकती हैं।')}</p>`;
// highlight one line everywhere and bring the other end of the link into view
function showLine(k,to){
  palm.on=k;
  const box=$('palm');
  for(const g of box.querySelectorAll('svg [data-line]')) g.style.opacity=g.dataset.line===k?1:.25;
  for(const b of box.querySelectorAll('.legend [data-line]')) b.setAttribute('aria-pressed',b.dataset.line===k);
  const el=box.querySelector(to==='text'?`h3[data-line="${k}"]`:'.palmwrap');
  el?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:to==='text'?'start':'center'});
}
function linkLines(){
  for(const el of $('palm').querySelectorAll('[data-line]')){
    const to=el.tagName==='H3'?'photo':'text';
    el.onclick=()=>showLine(el.dataset.line,to);
    if(el.tagName==='H3') el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showLine(el.dataset.line,to);}};
  }
}
// line rules condensed from Cheiro, "Palmistry for All" (1916), Benham (1900) and Indian hast rekha usage
const PALM_RULES=`Reference rules (apply only to what is visible):
HAND: square palm = practical; spread, broad fingertips = active; long knotted fingers = thoughtful; tapering = artistic. Fingers about as long as the palm = balanced; longer = idealistic, detail-minded; shorter = quick, direct. Index = Guru (ambition), middle = Shani (duty), ring = Surya (expression), little = Budh (speech, trade). Longer thumb = willpower; flexible thumb = generous; held close = cautious.
HEAD (Mastak Rekha), the most telling line: starts joined to life line = careful, sensitive; apart, outside it = independent, quick; inside it = timid, easily upset. Straight = practical, determined; sloping to the Moon mount = imaginative. Deep and clean = concentration; broad = acts more than reflects. Fork at end = sees both the practical and imaginative side. Chained or islanded stretch = scattered, strained thinking. Joined with heart line as one straight crease = intense, single-minded.
HEART (Hriday Rekha): ends on the index mount = idealistic, loyal; between index and middle = calm, deep; under the middle finger = self-reliant in love. Long = devoted, can be possessive. Chained or broken = changeable feelings. Fine without branches = reserved. High = head guides feelings; low, near head line = feelings guide decisions. Fork under the index = balanced, happy affections.
LIFE (Jeevan Rekha): wide curve into the palm = energetic, outgoing; hugging the thumb = reserved, careful of energy. Rising high towards index = self-control. Rising branches = bursts of effort. Deep and clear = steady stamina; chained or broken = times of change that need care. Its length says nothing about lifespan. A parallel inner line (Mangal Rekha) = backing and resilience.
FATE (Bhagya Rekha), towards the middle finger: from life line = success by own effort; from wrist = clear direction early; from Moon mount = helped by other people; from mid palm = a harder start, later footing. Breaks = changes of work or path. Faint or absent = self-made, flexible. Branch to index = responsibility; to ring = recognition; to little = business.
SUN (Surya Rekha), towards ring finger: clear = recognition, joy in work; from head line = success after middle life; from heart line = contentment later; absent = recognition takes effort.
MARRIAGE (Vivah Rekha), short lines at the edge below little finger: clear and straight = steady partnership; faint short ones = close attachments; forked = differences needing patience. Travel, intuition, Venus girdle, wrist bracelets: mention only if plainly visible.
MOUNTS: Guru below index, Shani below middle, Surya below ring, Budh below little, Shukra at thumb base, Chandra opposite it, Mangal between. A full, firm-looking mount, or one with a single clear upright line, is strong; many crossing lines = that quality scattered. Name the strongest mount and type only if the photo shows it.
MARKS: star or triangle = achievement, square = protection, cross or island = a challenge, upward branch = favourable.
HAND CHOICE: the writing hand shows what a person has made of themselves; the other shows inborn leanings.`;
const palmPrompt=()=>`You are Baba ji, an old, kind Indian palm reader (Hast Rekha). The person sits in front of you and has put their hand in yours. The photo shows that hand. Give a full traditional reading of what you can actually see in it.
Speak the way a real baba talks, not like a report: talk straight to the person, call them "beta" now and then, open with a short warm greeting and end with a short blessing. Use short spoken sentences, everyday words and a homely comparison now and then (a river, a diya, a mango tree). Say "look here, beta" when you point to a line. Vary how each section begins. No formal phrases such as "this indicates", "it is said that", "overall" or "in conclusion", no long dashes, and nothing about photos, images or being an AI. In Hindi use natural spoken Hindi with आप, and do not assume the person is a man or a woman. Stay honest and gentle: no frightening talk, no promises, no selling of stones, puja or remedies.
Write in ${hi()?'simple Hindi (Devanagari)':'simple English'}.
Use these sections, each starting with "## " and a short title: hand shape and fingers; heart line; head line; life line; fate line; sun line and other lines; mounts and thumb; love and marriage; work and money; strengths and things to take care of; summary.
Put a tag right after "## " on these five headings, always in English: [heart], [head], [life], [fate], [sun], and [marriage] on love and marriage. Example: "## [heart] Heart line".
In each line section first say in one sentence what you see on this hand (length, depth, curve, breaks), then what palmistry traditionally says about it. If a line or mount is not clear in the photo, say so and do not invent it.
Do not predict illness, death, accidents or length of life, and do not guess age, identity or health from the photo. Present it as tradition, not certainty. Use the Indian line names alongside the common ones. Join the signs together in the summary instead of listing them again. No tables. Under 800 words.
${PALM_RULES}
If there is no open palm in the photo, reply only with one sentence asking for a clear photo of an open palm.`;
async function straighten(){
  const sample=await askClaude(); if(!sample) throw{code:'off'};
  const r=await sample.json('Look at this photo of a hand. Reply with only JSON {"hand":true|false,"angle":number}. "hand" is whether an open palm is visible. "angle" is the direction the middle finger points, from the wrist to the fingertip, in degrees clockwise from straight up in the image: 0 up, 90 right, 180 down, 270 left.',{images:await jpeg(palm.canvas),signal:palm.ctl.signal});
  if(r.hand===false) return false;
  const a=((Number(r.angle)||0)%360+360)%360;
  if(a>6&&a<354) palm.canvas=turned(palm.canvas,-a);
  return true;
}
async function readPalm(autoTurn){
  if(!palm.canvas||palm.busy)return;
  const ctl=palm.ctl=new AbortController();
  Object.assign(palm,{lines:null,on:'',text:'',error:'',lang:lang,busy:autoTurn?'turn':'read'});palmView();
  try{
    const sample=await askClaude(); if(!sample) throw{code:'off'};
    if(autoTurn){
      const found=await straighten();
      if(ctl.signal.aborted)return;
      if(!found){palm.error='nohand';return;}
      palm.busy='read';palmView();
    }
    // the reading still goes ahead when tracing fails
    try{const found=await traceLines();if(ctl!==palm.ctl)return;palm.lines=found;palmView();}catch(e){if(e?.code==='cancelled'||e?.code==='not_granted'||e?.code==='rate_limited')throw e;}
    if(ctl.signal.aborted)return;
    const {text}=await sample(palmPrompt(),{images:await jpeg(palm.canvas),signal:ctl.signal,
      onText:({text})=>{if(ctl!==palm.ctl)return;palm.text=text;const out=$('palmout');if(out){out.innerHTML=readingHtml(text);linkLines();}}});
    if(ctl===palm.ctl)palm.text=text;
  }catch(e){
    if(ctl===palm.ctl&&e?.code!=='cancelled'){palm.error=e?.code||'other';if(e?.text)palm.text=e.text;if(e?.code==='refused')palm.text='';}
  }finally{
    if(ctl===palm.ctl){palm.busy='';palmView();}
  }
}
function heading(t){
  const [,k,rest]=t.match(/^(?:\[(\w+)\])?\s*(.*)$/);
  if(!palm.lines?.[k]) return `<h3>${rest}</h3>`;
  return `<h3 class="linked" data-line="${k}" tabindex="0" role="button" style="--lc:${LINES[k][0]}"><i>${lineNo(k)}</i>${rest}</h3>`;
}
// headings, bullets and paragraphs only; everything is escaped first
const readingHtml=t=>esc(t).replace(/\*\*/g,'').split('\n').map(l=>l.trim()).filter(Boolean)
  .map(l=>/^#+\s/.test(l)?heading(l.replace(/^#+\s*/,'')):/^[-*•]\s/.test(l)?`<p>• ${l.slice(2)}</p>`:`<p>${l}</p>`).join('');
function palmView(){
  const pick=(id,label,capture)=>`<label class="filebtn${palm.busy?' off':''}">${label}<input type="file" id="${id}" accept="image/*"${capture?' capture="environment"':''}${palm.busy?' disabled':''}></label>`;
  const err=palm.error==='nohand'?L('No open palm was found. Take a clear photo of your open hand.','खुली हथेली नहीं दिखी। अपने खुले हाथ की साफ़ फोटो लें।'):palm.error?tr2(palmError(palm.error)):'';
  $('palm').innerHTML=`<p>${L('Take or upload a photo of your open writing hand, in good light.','अच्छी रोशनी में अपने लिखने वाले खुले हाथ की फोटो लें या अपलोड करें।')}</p>
    <div class="row" style="margin-top:8px">${pick('palmcam',L('Take photo','फोटो लें'),true)}${pick('palmfile',L('Upload photo','फोटो अपलोड करें'))}</div>
    <p class="sub">${L('The photo is sent to Claude to be read, using your Claude account. This app does not save it.','फोटो पढ़ने के लिए आपके Claude खाते से Claude को भेजी जाती है। यह ऐप उसे सहेजता नहीं है।')}</p>
    <div id="palmpic"></div>
    ${palm.canvas?`<div class="row"><button type="button" id="turnl"${palm.busy?' disabled':''}>↺ ${L('Turn left','बाएँ घुमाएँ')}</button><button type="button" id="turnr"${palm.busy?' disabled':''}>↻ ${L('Turn right','दाएँ घुमाएँ')}</button>${palm.busy?`<button type="button" id="palmstop">${L('Stop','रोकें')}</button>`:`<button type="button" class="main" id="palmgo">${L('Ask Baba ji','बाबा जी से पूछें')}</button>`}</div>`:''}
    <p role="status">${palm.busy==='turn'?L('Turning the photo upright…','फोटो सीधी की जा रही है…'):palm.busy&&!palm.text?L('Baba ji is looking at your hand. This can take a minute…','बाबा जी आपका हाथ देख रहे हैं। एक मिनट लग सकता है…'):''}</p>
    ${err?`<p><b>${err}</b></p>`:''}
    <div id="palmout">${readingHtml(palm.text)}</div>
    <p class="sub">${L('Readings follow Cheiro, Benham and Indian hast rekha. Palmistry is a tradition for reflection, not proof. It cannot show illness or lifespan.','फल शीरो, बेनहम और भारतीय हस्तरेखा परंपरा पर आधारित है। हस्तरेखा परंपरा है, प्रमाण नहीं। इससे बीमारी या आयु का पता नहीं चलता।')}</p>`;
  if(palm.canvas){
    palm.canvas.id='palmcanvas';palm.canvas.setAttribute('aria-label',L('Your hand photo','आपके हाथ की फोटो'));
    const wrap=document.createElement('div');wrap.className='palmwrap';wrap.append(palm.canvas);
    $('palmpic').append(wrap);
    if(palm.lines){wrap.insertAdjacentHTML('beforeend',lineArt());$('palmpic').insertAdjacentHTML('beforeend',legend());linkLines();}
  }
  for(const id of['palmcam','palmfile']) $(id).onchange=async e=>{
    const f=e.target.files[0]; if(!f)return;
    try{palm.canvas=await loadPhoto(f);}catch(x){palm.error='image_rejected';palmView();return;}
    Object.assign(palm,{lines:null,text:'',error:''});palmView();readPalm(true);
  };
  if(!palm.canvas)return;
  for(const [id,deg] of[['turnl',-90],['turnr',90]]) $(id).onclick=()=>{palm.canvas=turned(palm.canvas,deg);Object.assign(palm,{lines:null,text:'',error:''});palmView();};
  if($('palmgo')) $('palmgo').onclick=()=>readPalm(false);
  if($('palmstop')) $('palmstop').onclick=()=>{palm.ctl.abort();palm.busy='';palmView();};
}
