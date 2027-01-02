// Layout and shortcuts: grouped sidebar, birth summary slip, town search, last chart
const person=()=>{const c=$('country').value;return{name:$('name').value.trim(),date:$('date').value,time:$('time').value,country:c,state:$('state').value,town:c==='x'?'':(towns[$('place').value]||[])[0],lat:$('lat').value,lon:$('lon').value,tz:$('tz').value};};
async function loadPerson(p){
  for(const k of['name','date','time','lat','lon','tz']) $(k).value=p[k]||'';
  $('find').value='';
  $('country').value=p.country; await fillStates();
  if(p.country!=='x'){$('state').value=p.state;fillTowns();const i=towns.findIndex(t=>t[0]===p.town);$('place').value=i<0?'':i;}
  make();
}
(()=>{
const store=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const load=k=>{try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}};

// sidebar groups
const nav=$('tabs');
for(const[before,en,hin]of[['simple','Your chart','आपकी कुंडली'],['ask','Explore','और देखें'],['panch','Calendar','पंचांग व तारीख']]){
  const h=document.createElement('span');h.className='group';h.textContent=en;h.dataset.hi=hin;
  nav.insertBefore(h,nav.querySelector(`[data-t="${before}"]`));
}
const order=['simple','kundli','pred','life','dosha','ask','match','panch','rashi','dates','baby','fest'];
const heads=[...nav.querySelectorAll('.group')], btn=t=>nav.querySelector(`[data-t="${t}"]`);
nav.append(heads[0],...order.slice(0,5).map(btn),heads[1],...order.slice(5,7).map(btn),heads[2],...order.slice(7).map(btn));
// showTab() loops over tab children; give headings no pressed state
const shell=document.createElement('div');shell.id='shell';
const panel=document.createElement('div');panel.style.minWidth='0';
nav.before(shell);shell.append(nav,panel);
while(shell.nextSibling) panel.append(shell.nextSibling);

// the form folds into a slip once a chart is made
const slip=document.createElement('section');slip.id='slip';slip.className='card';slip.hidden=true;
$('form').after(slip);
function fold(on){
  $('form').hidden=on; slip.hidden=!K||!on; document.body.classList.toggle('made',!!K);
}
function fillSlip(){
  if(!K)return;
  const m=K.dasha.list.find(x=>Date.now()<x.end)||K.dasha.list[0];
  const f=[[L('Lagna','लग्न'),rashiIcon(K.lagna)+T(Kundli.SIGNS[K.lagna])],[L('Rashi','राशि'),rashiIcon(K.moonSign)+T(Kundli.SIGNS[K.moonSign])],[L('Nakshatra','नक्षत्र'),`${T(K.nak.name)} ${K.nak.pada}`],[L('Mahadasha now','वर्तमान महादशा'),T(m.lord)]];
  slip.innerHTML=`<div class="who"><b>${esc(info.name||L('Janam Kundli','जन्म कुंडली'))}</b>${esc(info.when)} · ${esc(info.place)}<dl>${f.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
    <div class="row"><button type="button" data-a="edit">${L('Edit details','विवरण बदलें')}</button><button type="button" data-a="new">${L('New person','नया व्यक्ति')}</button></div>`;
}
slip.onclick=e=>{
  const a=e.target.closest('button')?.dataset.a;if(!a)return;
  if(a==='new'){for(const k of['name','date','time','find'])$(k).value='';store('last',null);$('err').textContent='';}
  fold(false);$('name').focus();
};
const baseDraw=draw; draw=function(){baseDraw();fillSlip();document.body.classList.toggle('made',!!K);};
const baseMake=make; make=function(){
  $('err').textContent='';const before=K;baseMake();
  if(K&&K!==before&&!$('err').textContent){store('last',person());fold(true);}
};
// "Use as bride/groom" lives below the form, so offer the next person there
$('asG').insertAdjacentHTML('afterend','<button type="button" id="other" data-hi="दूसरे व्यक्ति का विवरण भरें">Enter another person</button>');
$('other').onclick=()=>{fold(false);for(const k of['name','date','time','find'])$(k).value='';$('form').scrollIntoView();$('name').focus();};

// on phones the sidebar is a dropdown under a button naming the open tab
const bar=document.createElement('div');bar.id='menubar';nav.before(bar);
const menu=document.createElement('button');menu.type='button';menu.id='menu';menu.setAttribute('aria-controls','tabs');
bar.append(menu,nav);
const setMenu=on=>{bar.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);};
const name=()=>{const t=nav.querySelector('[aria-pressed=true]')?.textContent||'';if(menu.textContent!==t)menu.textContent=t;};
new MutationObserver(name).observe(nav,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-pressed']});
name();setMenu(false);
menu.onclick=()=>setMenu(!bar.classList.contains('open'));
nav.addEventListener('click',e=>{
  if(!e.target.closest('button')||!bar.classList.contains('open'))return;
  setMenu(false);
  // bring the top of the new tab up if the reader was further down
  if(panel.getBoundingClientRect().top<0) window.scrollTo({top:scrollY+panel.getBoundingClientRect().top-bar.offsetHeight});
});
document.addEventListener('click',e=>{if(!bar.contains(e.target))setMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){setMenu(false);menu.focus();}});

// town search across all states of the chosen country
const label=(t,s)=>`${t}, ${s}`;
function suggest(){
  const q=$('find').value.trim().toLowerCase(), out=[];
  if(q.length>=2) for(const s in states){for(const t of states[s]){if(label(t[0],s).toLowerCase().startsWith(q))out.push(label(t[0],s));if(out.length>=40)break;}if(out.length>=40)break;}
  $('townlist').innerHTML=out.map(v=>`<option value="${esc(v)}"></option>`).join('');
}
function pick(){
  const q=$('find').value.trim().toLowerCase();if(!q)return;
  for(const s in states){const i=states[s].findIndex(t=>label(t[0],s).toLowerCase()===q);
    if(i>=0){$('state').value=s;fillTowns();$('place').value=i;$('err').textContent='';return;}}
}
$('find').oninput=()=>{suggest();pick();};
$('country').addEventListener('change',()=>{$('find').value='';$('townlist').innerHTML='';$('find').disabled=$('country').value==='x';});

if(typeof lang!=='undefined'&&lang==='hi') setLang('hi');
ready.then(()=>{const last=load('last');if(last&&!K)loadPerson(last);});
})();
