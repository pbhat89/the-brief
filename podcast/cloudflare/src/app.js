import {READER_DATES} from './reader-dates.js';
import {REPORTS} from './reports.js';
import {LOGBOOK_JS} from './logbook.js';
export const JS='const READER_DATES='+JSON.stringify(READER_DATES)+';\n'+'const REPORTS='+JSON.stringify(REPORTS)+';\n'+String.raw`
const $=s=>document.querySelector(s),audio=$('audio');
let currentReport=null,reportReturn='previous';
let csrf,context,analyser,frame,epoch=0,currentEpisode=null,viewing='latest',catalog={daily:[],personal:[]},selected={daily:null,personal:null},positions=new Map(),branding={},deleting=new Set(),removed=new Set();
const tabs=['latest','previous','brief','personal','logbook'];
const collectionOf=e=>e?.collection==='personal'?'personal':'daily';
const episodeAvailable=e=>!e.deleted&&(collectionOf(e)==='personal'?e.retention==='manual'&&e.expires===null:Number.isFinite(e.expires)&&e.expires>Date.now()/1000);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let motionEnabled=true;
function syncMotion(){const enabled=motionEnabled&&!reduced.matches;document.body.classList[enabled?'remove':'add']('motion-paused');$('#motion-toggle').setAttribute('aria-pressed',String(enabled));$('#motion-toggle').textContent=reduced.matches?'Motion off · system preference':enabled?'Motion on':'Motion off';$('#motion-toggle').disabled=reduced.matches;}
$('#motion-toggle').onclick=()=>{motionEnabled=!motionEnabled;syncMotion();};
reduced.addEventListener?.('change',syncMotion);syncMotion();

function resetToLogin(message='Please unlock the player.') {
 epoch++; clearEmailBrief(); clearReport(); resetLogbook(); csrf=undefined; currentEpisode=null; catalog={daily:[],personal:[]}; selected={daily:null,personal:null}; positions.clear(); deleting.clear(); removed.clear(); branding={}; resetBranding(); document.body.classList.remove('unlocked'); document.body.classList.remove('reader');
 audio.pause(); audio.removeAttribute('src'); audio.load(); audio.playbackRate=1;
 cancelAnimationFrame(frame); document.body.classList.remove('playing');
 $('#orb').style.setProperty('--energy',1);
 $('#episodes').replaceChildren(); $('#chapters').replaceChildren();renderEpisodeSource(null);
 $('#personal-episodes').replaceChildren(); $('#storage').textContent=''; $('#previous-audio').replaceChildren(); $('#reports').replaceChildren(); $('#reader-content').replaceChildren();
 $('#viewer').hidden=true; $('#archive-list').hidden=false; showTab('latest');
 $('#episode-date').textContent='YOUR NEXT MOMENT OF CLARITY';
 $('#title').textContent='Ready to listen'; $('#status').textContent='Select an episode below';
 $('#elapsed').textContent='0:00'; $('#duration').textContent='0:00'; $('#seek').value=0; $('#speed').value='1';
 $('#play').textContent='▶'; $('#play').setAttribute('aria-label','Play');
 $('#pin').value=''; $('#player').hidden=true; $('#login').hidden=false;
 $('#error').textContent=message; $('#pin').focus();
 setControls(false);
}
async function api(url,options={}) {
 const generation=epoch;
 const r=await fetch(url,{...options,cache:'no-store'});
 if(generation!==epoch)throw Error('Session changed. Please unlock again.');
 if(r.status===401){resetToLogin();throw Error('Please unlock the player.');}
 if(!r.ok){const failure=Error(r.status===429?'Too many attempts. Try again in 15 minutes.':'Request failed ('+r.status+').');failure.status=r.status;if(r.status===409){try{failure.currentRecord=(await r.json()).currentRecord;}catch{}}throw failure;}
 const data=await r.json();
 if(generation!==epoch)throw Error('Session changed. Please unlock again.');
 return data;
}
function error(e){$('#error').textContent=e.message;}
function time(t){return Number.isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';}
function date(t){const d=new Date(t);return Number.isFinite(d.getTime())?d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Singapore'}):'Written edition';}
const DAILY_REFLECTIONS=[
'Listen to understand before you speak to be understood.',
'A clear next step is often more useful than a perfect plan.',
'Make room for the person behind the opinion.',
'You can be kind without leaving the difficult thing unsaid.',
'Progress can be quiet. Notice it anyway.',
'The way you recover matters more than a flawless day.',
'Lead with curiosity; leave room to be surprised.',
'A pause can change the quality of your next decision.',
'Connection begins when attention stops being divided.',
'Choose one thing today that your future self will thank you for.',
'Confidence grows when your actions keep small promises.',
'Ask what is needed, not only what is missing.',
'Rest is part of a sustainable rhythm, not a reward for exhaustion.',
'The strongest room is one where people can disagree safely.',
'Let your standards be high and your manner humane.',
'Small steps count even when no one is watching.',
'Before solving the problem, make sure you have heard it.',
'Give your attention to what you can influence today.',
'A thoughtful question can open a door that certainty closes.',
'Notice the effort as well as the outcome.',
'You do not need to hurry every moment to move forward.',
'Let a short walk make space for a fresh perspective.',
'Trust grows through ordinary moments of consistency.',
'Be honest about what you know, and curious about what you do not.',
'A boundary can protect the energy you bring to others.',
'Celebrate the step you took, then choose the next one.',
'Clarity is a kindness you can offer your team.',
'You can change your mind without losing your direction.',
'Leave a little space between the feeling and the response.',
'Today is a chance to practice, not a test of perfection.'
];
function singaporeDay(value=Date.now()){const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Singapore',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(value));return ['year','month','day'].map(type=>parts.find(p=>p.type===type).value).join('-');}
function renderDailyQuote(){const day=singaporeDay(),index=Math.floor(Date.parse(day+'T00:00:00Z')/86400000)%DAILY_REFLECTIONS.length;$('#daily-quote').textContent=DAILY_REFLECTIONS[index];$('#quote-credit').textContent='DAILY REFLECTION · '+date(day+'T00:00:00+08:00');}
function resetBranding(){document.title='The Brief · Your daily perspective';$('#brand-label').textContent='the brief';$('#brand-dot').hidden=false;$('#brand-link').setAttribute('aria-label','The Brief home');renderDailyQuote();}
function applyPersonalization(value){const p=value&&typeof value==='object'?value:{};const clean=(x,max)=>typeof x==='string'?x.replace(/[\x00-\x1f\x7f]/g,'').trim().slice(0,max):'';const brand=clean(p.brand,80);$('#brand-label').textContent=brand||'the brief';$('#brand-dot').hidden=!!brand;$('#brand-link').setAttribute('aria-label',brand?brand+' home':'The Brief home');document.title=brand?brand+' · Listen':'The Brief · Listen';renderDailyQuote();}
function episodeDay(e){return /^\d{4}-\d{2}-\d{2}$/.test(e.edition||'')?e.edition:singaporeDay(e.created*1000);}
function dailyEpisodeDate(e){return date(episodeDay(e)+'T12:00:00+08:00');}
function todayEpisode(){return catalog.daily.find(e=>episodeDay(e)===singaporeDay())||null;}
function renderToday(){const report=REPORTS.find(r=>r.id===singaporeDay()),canonical=READER_DATES.includes(singaporeDay());$('#today-read').hidden=!report&&!canonical;$('#today-read-note').textContent=report?'Read today’s edition in its original design, or switch to the verified companion.':canonical?'Today’s original email edition is ready in HTML Brief.':'Today’s written brief is not available yet. Earlier editions remain in Previous or HTML Brief.';$('#today-read').onclick=()=>{if(report)openReport(report,'latest');else if(canonical){emailBriefDate=singaporeDay();openTab('brief');}};$('#today-empty').hidden=!!todayEpisode();}
// The first title segment is the editorial title. Technical annotations belong to metadata, not the heading.
function episodeTitle(episode){return typeof episode.title==='string'&&episode.title.trim()?episode.title.split('·')[0].trim():'Daily brief';}
function setControls(ready){for(const s of ['#play','#back','#forward','#seek','#speed'])$(s).disabled=!ready;}
function showTab(name){viewing=name;document.body.classList[name==='brief'?'add':'remove']('reading-tab');document.body.classList[['previous','logbook'].includes(name)?'add':'remove']('archive');for(const n of tabs){$('#'+n).hidden=n!==name;$('#tab-'+n).setAttribute('aria-selected',String(n===name));$('#tab-'+n).setAttribute('tabindex',n===name?'0':'-1');}$('#listening').hidden=name==='brief'||name==='logbook'||!!currentReport||!currentEpisode||(name==='personal'?collectionOf(currentEpisode)!=='personal':collectionOf(currentEpisode)!=='daily'||(name==='latest'&&episodeDay(currentEpisode)!==singaporeDay()));}
function openTab(name){closeCelebration(false);if(currentReport){clearReport();document.body.classList.remove('reader');$('#viewer').hidden=true;$('#archive-list').hidden=false;}renderDailyQuote();renderToday();showTab(name);if(name==='logbook'){openLogbook();return;}if(name==='brief'){openEmailBrief();return;}if(name==='previous')return;const episode=name==='latest'?todayEpisode():selected.personal||catalog.personal[0];if(episode&&currentEpisode?.id!==episode.id)chooseEpisode(episode);}
for(const name of tabs){$('#tab-'+name).onclick=()=>openTab(name);$('#tab-'+name).onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?tabs[0]:e.key==='End'?tabs.at(-1):tabs[(tabs.indexOf(name)+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];openTab(next);$('#tab-'+next).focus();}};}

// Only public canonical editions are read here. Local preferences contain no news or PIN.
let emailBriefDate=null,emailBriefPrefs={mode:'original',theme:'original',scale:100};
try{const saved=JSON.parse(localStorage.getItem('brief-reader-v1')||'null');if(saved){emailBriefPrefs.mode=saved.mode==='reader'?'reader':'original';emailBriefPrefs.theme=['light','sepia','dark'].includes(saved.theme)?saved.theme:'original';emailBriefPrefs.scale=Number.isFinite(saved.scale)?Math.min(180,Math.max(80,Math.round(saved.scale))):100;}}catch{}
function clearEmailBrief(){$('#brief-frame').removeAttribute('src');$('#brief-frame').hidden=true;}
function openEmailBrief(){
 const select=$('#brief-date');select.replaceChildren();
 const available=READER_DATES.filter(id=>id<=singaporeDay());
 for(const id of available){const option=document.createElement('option');option.value=id;option.textContent=date(id+'T12:00:00+08:00');select.append(option);}
 emailBriefDate=available.includes(emailBriefDate)?emailBriefDate:available[0]||null;
 select.value=emailBriefDate||'';select.disabled=!emailBriefDate;renderEmailBrief();
}
function renderEmailBrief(){
 const p=emailBriefPrefs;$('#brief-mode').value=p.mode;$('#brief-theme').value=p.theme;
 $('#brief-size-label').textContent=p.scale+'%';$('#brief-smaller').disabled=p.scale<=80;$('#brief-larger').disabled=p.scale>=180;
 const ready=!!emailBriefDate&&READER_DATES.includes(emailBriefDate);$('#brief-frame').hidden=!ready;$('#brief-source').hidden=!ready;
 if(!ready){clearEmailBrief();$('#brief-note').textContent='No original HTML edition is available yet. Please check again after the daily brief arrives.';return;}
 $('#brief-note').textContent=(emailBriefDate===singaporeDay()?'Today’s original edition. ':emailBriefDate===READER_DATES[0]?'Today’s edition is not available in the app yet. Showing the latest available: '+date(emailBriefDate+'T12:00:00+08:00')+'. ':'Original edition: '+date(emailBriefDate+'T12:00:00+08:00')+'. ')+(p.mode==='reader'?'All sections in one continuous read.':'Use the section tabs inside the brief.')+' Settings are saved on this browser.';
 $('#brief-source').href='https://pbhat89.github.io/the-brief/archive/'+emailBriefDate+'.html';
 $('#brief-frame').src='/originals/'+emailBriefDate+'.html?mode='+p.mode+'&theme='+p.theme+'&scale='+p.scale;
}
function saveEmailBriefPrefs(){try{localStorage.setItem('brief-reader-v1',JSON.stringify(emailBriefPrefs));}catch{}renderEmailBrief();}
$('#brief-date').onchange=()=>{if(READER_DATES.includes($('#brief-date').value)){emailBriefDate=$('#brief-date').value;renderEmailBrief();}};
$('#brief-mode').onchange=()=>{emailBriefPrefs.mode=$('#brief-mode').value==='reader'?'reader':'original';saveEmailBriefPrefs();};
$('#brief-theme').onchange=()=>{emailBriefPrefs.theme=['light','sepia','dark'].includes($('#brief-theme').value)?$('#brief-theme').value:'original';saveEmailBriefPrefs();};
$('#brief-smaller').onclick=()=>{emailBriefPrefs.scale=Math.max(80,emailBriefPrefs.scale-10);saveEmailBriefPrefs();};
$('#brief-larger').onclick=()=>{emailBriefPrefs.scale=Math.min(180,emailBriefPrefs.scale+10);saveEmailBriefPrefs();};
$('#brief-reset').onclick=()=>{emailBriefPrefs={mode:'original',theme:'original',scale:100};saveEmailBriefPrefs();};

function card(title,meta,icon,action){const b=document.createElement('button');b.className='edition-card';const badge=document.createElement('span');badge.className='card-icon';badge.textContent=icon;badge.setAttribute('aria-hidden','true');const body=document.createElement('span');body.className='card-body';const name=document.createElement('span');name.className='card-title';name.textContent=title;const detail=document.createElement('span');detail.className='card-meta';detail.textContent=meta;const arrow=document.createElement('span');arrow.className='card-arrow';arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');body.append(name);body.append(detail);b.append(badge);b.append(body);b.append(arrow);b.onclick=action;return b;}
function renderEpisodeSource(e){
 const link=$('#episode-source-link');link.removeAttribute('href');$('#episode-source').hidden=true;
 const raw=e?.sourceUrl;if(collectionOf(e)!=='personal'||typeof raw!=='string'||raw.length>2048||raw.trim()!==raw||/[\x00-\x20\x7f]/.test(raw))return;
 const href=safeURL(raw);if(!href)return;const u=new URL(href);if(u.username||u.password)return;
 link.setAttribute('href',href);$('#episode-source').hidden=false;
}
function chooseEpisode(e){
 if(removed.has(e.id)||!episodeAvailable(e)){error(Error('This recording has expired. Refresh to see available audio.'));return;}
 const kind=collectionOf(e);renderEpisodeSource(e);if(currentEpisode?.id===e.id){showTab(kind==='personal'?'personal':episodeDay(e)===singaporeDay()?'latest':'previous');return;}
 if(currentEpisode&&Number.isFinite(audio.currentTime))positions.set(currentEpisode.id,audio.currentTime);
 audio.pause();currentEpisode=e;selected[kind]=e;audio.src='/api/media/'+encodeURIComponent(e.id);audio.load();
 $('#error').textContent='';$('#title').textContent=episodeTitle(e);$('#episode-date').textContent=(kind==='personal'?'PERSONAL PODCAST · '+date(e.created*1000):dailyEpisodeDate(e)).toUpperCase();$('#status').textContent='Ready when you are';$('#seek').value=0;$('#elapsed').textContent=time(positions.get(e.id)||0);$('#duration').textContent=time(e.duration);$('#chapters').replaceChildren();setControls(true);
 for(const c of e.chapters||[]){const b=document.createElement('button');b.textContent=time(c.start)+' · '+c.title;b.onclick=()=>audio.currentTime=c.start;$('#chapters').append(b);}
 showTab(kind==='personal'?'personal':episodeDay(e)===singaporeDay()?'latest':'previous');
}
function playPreviousEpisode(e){
 chooseEpisode(e);
 if(currentEpisode?.id!==e.id||!episodeAvailable(e))return;
 $('#play').focus({preventScroll:true});$('#listening').scrollIntoView({block:'start',behavior:'auto'});
 return startPlayback();
}
function personalCard(e,label){const row=document.createElement('div');row.className='episode-row';row.append(card(episodeTitle(e),label,'♪',()=>chooseEpisode(e)));const remove=document.createElement('button');remove.className='delete-episode';remove.textContent='Delete';remove.setAttribute('aria-label','Delete '+episodeTitle(e));remove.onclick=()=>deleteEpisode(e,remove);row.append(remove);return row;}
async function deleteEpisode(e,button){
 if(deleting.has(e.id))return;
 if(!confirm('Permanently delete “'+episodeTitle(e)+'” from hosted storage? This removes its hosted audio for everyone with the shared PIN and cannot be undone here. Original chat attachments and downloaded copies are unaffected.'))return;
 deleting.add(e.id);button.disabled=true;const generation=epoch;let deleted=false;
 try{
  await api('/api/episodes/'+encodeURIComponent(e.id),{method:'DELETE',headers:{'X-CSRF-Token':csrf,'X-Brief-Delete':e.id}});
  deleted=true;
  if(currentEpisode?.id===e.id){audio.pause();audio.removeAttribute('src');audio.load();currentEpisode=null;renderEpisodeSource(null);$('#chapters').replaceChildren();setControls(false);}
  removed.add(e.id);selected.personal=selected.personal?.id===e.id?null:selected.personal;positions.delete(e.id);catalog.personal=catalog.personal.filter(item=>item.id!==e.id);renderPersonal();showTab('personal');
  await load(branding);openTab('personal');$('#error').textContent='Hosted audio deleted. Storage totals may take a moment to update.';
 }catch(e){if(generation===epoch)error(deleted?Error('Hosted audio was deleted, but the list could not refresh. Refresh the page to update storage totals.'):e);}finally{deleting.delete(e.id);button.disabled=false;}
}
async function refreshStorage(){try{const s=await api('/api/storage');if(!Number.isFinite(s.activeAudioBytes))throw Error('Unavailable');const mb=(s.activeAudioBytes/1000000).toFixed(1);const warning=s.activeAudioBytes>=s.freeStorageBytes*.8;$('#storage').className='storage-note'+(warning?' warning':'');$('#storage').textContent=(warning?'Storage is getting close to the free allowance. ':'')+'Available audio: '+mb+' MB across '+s.activeEpisodes+' recordings. '+(s.complete?'':'This is a partial count. ')+'The free KV allowance is 1 GB total. This estimate excludes retained metadata, unlisted files and pending expiry. Request and compute quotas also apply; deleting audio does not reset them. No paid upgrade is enabled.';}catch(e){if($('#player').hidden)return;$('#storage').textContent='Storage estimate is unavailable. The free plan also has request and compute limits.';}}
function safeURL(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}}
function appendLinks(parent,urls){const links=document.createElement('div');links.className='source-links';for(const raw of urls||[]){const href=safeURL(raw);if(!href)continue;const a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.textContent=new URL(href).hostname.replace(/^www\./,'');links.append(a);}if((urls||[]).length)parent.append(links);}
function renderBlock(parent,block){
 if(block.type==='h1')return;
 if(block.type==='table'){
  const wrap=document.createElement('div');wrap.className='reader-table-wrap';wrap.setAttribute('role','region');wrap.setAttribute('aria-label',block.text||'Report data table');wrap.setAttribute('tabindex','0');const table=document.createElement('table');
  if(block.text){const caption=document.createElement('caption');caption.textContent=block.text;table.append(caption);}
  const body=document.createElement('tbody');for(const row of block.rows||[]){const tr=document.createElement('tr');for(const cell of row){const td=document.createElement(cell.header?'th':'td');if(cell.header)td.setAttribute('scope','col');td.textContent=cell.text;appendLinks(td,cell.links);tr.append(td);}body.append(tr);}table.append(body);wrap.append(table);parent.append(wrap);return;
 }
 const tag=['h2','h3','p','li','blockquote'].includes(block.type)?block.type:'p';const p=document.createElement(tag==='li'?'p':tag);p.textContent=block.text;parent.append(p);appendLinks(parent,block.links);
}
function clearReport(){currentReport=null;$('#reader-original-frame').removeAttribute('src');$('#reader-original-frame').hidden=true;$('#reader-content').replaceChildren();}
function setReportView(kind){
 if(!currentReport)return;const original=kind==='original'&&currentReport.original;
 $('#reader-original').setAttribute('aria-pressed',String(!!original));$('#reader-verified').setAttribute('aria-pressed',String(!original));
 $('#reader-content').hidden=!!original;$('#reader-original-frame').hidden=!original;
 if(original){$('#reader-original-frame').src=currentReport.original.path;$('#reader-notice').textContent='Original design and content. For corrections and the fact used in the podcast, choose Verified companion.';}
 else{$('#reader-original-frame').removeAttribute('src');$('#reader-notice').textContent=(currentReport.original?'':'No original upstream HTML was available for this date. ' )+'Verified companion: checked headlines, corrections, sources and the fact used in the podcast.';}
 const source=safeURL(original?currentReport.original.source:currentReport.source);$('#reader-source').href=source||'';$('#reader-source').hidden=!source;$('#reader-source').textContent=original?'Open original brief in a new tab ↗':'Open verified companion in a new tab ↗';
}
function openReport(report,origin='previous'){clearReport();reportReturn=origin;showTab('previous');currentReport=report;$('#listening').hidden=true;$('#reader-back').textContent=origin==='latest'?'← Back to Today':'← All previous editions';document.body.classList.add('reader');$('#archive-list').hidden=true;$('#viewer').hidden=false;$('#viewer-title').textContent=report.title;$('#viewer-date').textContent=date(report.published_at);for(const block of report.blocks)renderBlock($('#reader-content'),block);$('#reader-original').disabled=!report.original;setReportView(report.original?'original':'verified');$('#viewer-title').focus();}
$('#reader-original').onclick=()=>setReportView('original');$('#reader-verified').onclick=()=>setReportView('verified');
$('#reader-back').onclick=()=>{clearReport();document.body.classList.remove('reader');$('#viewer').hidden=true;$('#archive-list').hidden=false;openTab(reportReturn);$(reportReturn==='latest'?'#today-read':'#tab-previous').focus();};
function writtenArchive(){
 const entries=new Map(REPORTS.map(r=>[r.id,{id:r.id,report:r}]));
 const today=singaporeDay();
 for(const id of READER_DATES)if(id<=today&&!entries.has(id))entries.set(id,{id,report:null});
 return [...entries.values()].sort((a,b)=>b.id.localeCompare(a.id));
}
function renderReports(){
 $('#reports').replaceChildren();
 for(const {id,report} of writtenArchive()){
  if(report)$('#reports').append(card(report.title,date(report.published_at)+' · Read edition','≡',()=>openReport(report)));
  else $('#reports').append(card(date(id+'T12:00:00+08:00')+' · Morning news','Original HTML','≡',()=>{emailBriefDate=id;openTab('brief');}));
 }
}
function renderPersonal(){
 $('#personal-episodes').replaceChildren();
 for(const e of catalog.personal){const label=date(e.created*1000)+(e.duration?' · '+time(e.duration):'')+' · '+(e.chapters?.length||0)+' chapters · Kept until you delete';$('#personal-episodes').append(personalCard(e,label));}
 if(!catalog.personal.length){const empty=document.createElement('div');empty.className='empty-state';empty.textContent='No personal podcasts available yet. Ask for a topic, and your researched recording will appear here. Personal podcasts stay until you delete them.';$('#personal-episodes').append(empty);}
}
async function load(personalization={}){
 const data=await api('/api/episodes?collection=all'); document.body.classList.add('unlocked'); branding=personalization;applyPersonalization(personalization); $('#login').hidden=true; $('#player').hidden=false; $('#episodes').replaceChildren();
 $('#previous-audio').replaceChildren();$('#personal-episodes').replaceChildren();renderReports();
 const active=data.episodes.filter(e=>episodeAvailable(e)&&!removed.has(e.id)).sort((a,b)=>b.created-a.created);
 catalog={daily:active.filter(e=>collectionOf(e)==='daily').slice(0,20),personal:active.filter(e=>collectionOf(e)==='personal')};
 for(const kind of ['daily','personal'])selected[kind]=catalog[kind].find(e=>e.id===selected[kind]?.id)||catalog[kind][0]||null;
 for(const e of catalog.daily){const label=dailyEpisodeDate(e)+(e.duration?' · '+time(e.duration):'')+' · Audio available until '+date(e.expires*1000);$('#previous-audio').append(card('Play '+episodeTitle(e),label,'▶',()=>playPreviousEpisode(e)));}
 renderPersonal();
 if(!catalog.daily.length){
  const note=document.createElement('div');note.className='empty-state';note.textContent='No recordings from the last seven days. Written editions are available below.';$('#previous-audio').append(note);
 }
 if(currentEpisode&&!active.some(e=>e.id===currentEpisode.id)){audio.pause();audio.removeAttribute('src');audio.load();currentEpisode=null;renderEpisodeSource(null);$('#chapters').replaceChildren();}
 if(currentEpisode){currentEpisode=active.find(e=>e.id===currentEpisode.id);renderEpisodeSource(currentEpisode);}
 if(!currentEpisode){setControls(false);$('#title').textContent='Ready when you are.';$('#status').textContent='Choose a recording to start listening.';$('#duration').textContent='0:00';$('#elapsed').textContent='0:00';}
 renderToday();openTab(viewing);await refreshStorage();
}
$('form').onsubmit=async e=>{e.preventDefault();try{
 const pin=$('#pin').value;$('#pin').value='';
 ({csrf}=await api('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pin})}));
 $('#error').textContent='';const session=await api('/api/session');csrf=session.csrf;await load(session.personalization);
}catch(e){error(e);}};
function animate(){if(!analyser||audio.paused||reduced.matches)return;const bins=new Uint8Array(analyser.frequencyBinCount);analyser.getByteFrequencyData(bins);const power=bins.reduce((a,b)=>a+b,0)/bins.length/255;$('#orb').style.setProperty('--energy',1+power*.35);frame=requestAnimationFrame(animate);}
async function startPlayback(){
 if(!audio.getAttribute('src'))return;
 $('#error').textContent='';
 // Native media playback avoids suspended/unsupported Web Audio muting the recording.
 // The decorative orb still animates through the existing playing class.
 // Call play in the original tap gesture, before any await (Android/iOS requirement).
 try{await audio.play();}catch(e){error(e);$('#status').textContent='Playback could not start: '+e.message;}
}
$('#play').onclick=async()=>{
 if(!audio.paused){audio.pause();return;}
 return startPlayback();
};
audio.onplay=()=>{document.body.classList.add('playing');$('#play').textContent='Ⅱ';$('#play').setAttribute('aria-label','Pause');$('#status').textContent='Now playing';animate();};
audio.onpause=()=>{document.body.classList.remove('playing');cancelAnimationFrame(frame);$('#orb').style.setProperty('--energy',1);$('#play').textContent='▶';$('#play').setAttribute('aria-label','Play');$('#status').textContent='Paused';};
audio.onended=audio.onpause;
// Media elements do not expose HTTP status. Recheck the session on a media failure.
audio.onerror=async()=>{
 if(!audio.getAttribute('src'))return;
 try{await api('/api/session');error(Error('Audio unavailable. Choose another episode.'));}catch(e){error(e);}
};
audio.onloadedmetadata=()=>{if(currentEpisode){audio.currentTime=Math.min(positions.get(currentEpisode.id)||0,Number.isFinite(audio.duration)?audio.duration:0);$('#duration').textContent=time(audio.duration);}};
audio.ontimeupdate=()=>{$('#elapsed').textContent=time(audio.currentTime);$('#duration').textContent=time(audio.duration);$('#seek').value=audio.duration?audio.currentTime/audio.duration*1000:0;};
$('#seek').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=+e.target.value/1000*audio.duration;};
$('#back').onclick=()=>audio.currentTime=Math.max(0,audio.currentTime-15);
$('#forward').onclick=()=>{if(Number.isFinite(audio.duration))audio.currentTime=Math.min(audio.duration,audio.currentTime+15);};
$('#speed').onchange=e=>audio.playbackRate=+e.target.value;
$('#logout').onclick=async()=>{try{
 await api('/api/logout',{method:'POST',headers:{'X-CSRF-Token':csrf}});resetToLogin('Player locked.');
}catch(e){resetToLogin(e.message);}};
renderDailyQuote();
if(typeof setInterval==='function')setInterval(()=>{renderDailyQuote();if(!$('#player').hidden){renderToday();if(viewing==='latest')openTab('latest');}},60000);
api('/api/session').then(s=>{csrf=s.csrf;return load(s.personalization);}).catch(()=>{});
`+LOGBOOK_JS;
