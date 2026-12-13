import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {JS} from '../src/app.js';
import {HTML} from '../src/ui.js';
import {REPORTS} from '../src/reports.js';
import {parse} from 'parse5';
function harness(){
 const nodes=new Map();function node(selector){if(!nodes.has(selector))nodes.set(selector,{hidden:false,value:'',textContent:'',children:[],attributes:{},style:{setProperty(){}},setAttribute(k,v){this.attributes[k]=v},getAttribute(k){return this.attributes[k]||null},removeAttribute(k){delete this.attributes[k]},replaceChildren(){this.children=[]},append(x){this.children.push(x)},scrollIntoView(){this.scrolled=true},focus(){this.focused=true}});return nodes.get(selector);}
 const audio=node('audio');audio.paused=true;audio.pause=()=>{audio.paused=true;audio.onpause?.()};audio.load=()=>audio.loaded=true;
 let response={status:200,ok:true,json:async()=>({csrf:'synthetic',episodes:[]})};
 const context=vm.createContext({document:{querySelector:node,createElement:()=>node('created-'+Math.random()),body:{classList:{add(){},remove(){}}}},matchMedia:()=>({matches:true}),fetch:async()=>response,cancelAnimationFrame(){},requestAnimationFrame(){},Uint8Array,Error,Number,String,URL});
 vm.runInContext(JS,context);
 return {node,audio,context,setResponse:r=>response=r,run:s=>vm.runInContext(s,context)};
}
const settle=()=>new Promise(r=>setImmediate(r));
function assertReset(h){assert.equal(h.node('#login').hidden,false);assert.equal(h.node('#player').hidden,true);assert.equal(h.audio.getAttribute('src'),null);assert.equal(h.audio.paused,true);assert.equal(h.audio.loaded,true);assert.equal(h.node('#pin').value,'');assert.equal(h.node('#seek').value,0);assert.equal(h.node('#episodes').children.length,0);assert.equal(h.node('#chapters').children.length,0);assert.equal(h.run('csrf'),undefined);}
async function unlocked(){const h=harness();await settle();h.audio.setAttribute('src','/api/media/synthetic');h.node('#pin').value='stale';h.node('#chapters').append({});h.node('#episodes').append({});return h;}
test('API 401 restores PIN form and clears private player state',async()=>{const h=await unlocked();h.setResponse({status:401,ok:false});await assert.rejects(h.run("api('/api/episodes')"));assertReset(h);assert.equal(h.node('#pin').focused,true)});
test('expired-session Lock player returns to login even when logout is 401',async()=>{const h=await unlocked();h.setResponse({status:401,ok:false});await h.node('#logout').onclick();assertReset(h)});
test('audio auth failure rechecks session and returns to login',async()=>{const h=await unlocked();h.setResponse({status:401,ok:false});await h.audio.onerror();assertReset(h)});
test('a non-auth audio failure preserves the unlocked player',async()=>{const h=await unlocked();await h.audio.onerror();assert.equal(h.node('#player').hidden,false);assert.match(h.node('#error').textContent,/Audio unavailable/)});
test('an in-flight episode load cannot reopen the player after reset',async()=>{const h=await unlocked();let finish;h.setResponse({status:200,ok:true,json:()=>new Promise(r=>finish=r)});const pending=h.run('load()');await settle();h.run('resetToLogin()');finish({episodes:[]});await assert.rejects(pending);assertReset(h)});
test('pause is synchronous and never requests the unreachable session endpoint',async()=>{const h=await unlocked();h.audio.paused=false;let requests=0;h.context.fetch=()=>{requests++;throw Error('Offline')};const pending=h.node('#play').onclick();assert.equal(h.audio.paused,true);assert.equal(requests,0);await pending;assert.equal(requests,0)});
test('initial play starts in the click gesture without Web Audio or session fetch',async()=>{const h=await unlocked();const calls=[];let played;h.context.AudioContext=class{constructor(){throw Error('Must use native playback')}};h.audio.play=()=>{calls.push('play');return new Promise(r=>played=r)};h.context.fetch=()=>{throw Error('Playback must not wait on session fetch')};const pending=h.node('#play').onclick();assert.deepEqual(calls,['play']);played();await pending;});
test('Previous contains existing public reports and no invented recordings',async()=>{const h=await unlocked();assert.equal(h.node('#reports').children.length,h.run('writtenArchive().length'));assert.match(h.node('#previous-audio').children[0].textContent,/No recordings/);h.node('#tab-previous').onclick();assert.equal(h.node('#previous').hidden,false);assert.equal(h.node('#latest').hidden,true);assert.equal(h.node('#tab-previous').attributes['aria-selected'],'true');h.node('#reports').children[h.run('writtenArchive().findIndex(e=>e.id===REPORTS[0].id)')].onclick();assert.equal(h.node('#viewer').hidden,false);assert.equal(h.node('#viewer-title').textContent,REPORTS[0].title);assert.ok(h.node('#reader-content').children.length>5);h.node('#reader-back').onclick();assert.equal(h.node('#viewer').hidden,true);});
test('Previous includes original-only dates newest first without duplicating verified reports',async()=>{
 const h=await unlocked();
 h.run("READER_DATES.push('2026-01-09'); singaporeDay=()=>READER_DATES[0]; renderReports()");
 const entries=Array.from(h.run('writtenArchive()'),e=>e.id);
 assert.deepEqual(entries,[...new Set(entries)].sort().reverse());
 const originalId='2026-01-09';
 const original=h.node('#reports').children[entries.indexOf(originalId)];
 assert.equal(original.children[1].children[1].textContent,'Original HTML');
 original.onclick();assert.equal(h.node('#brief').hidden,false);
 assert.match(h.node('#brief-frame').src,new RegExp('/originals/'+originalId+'\\.html'));
 const pairedId=h.run("READER_DATES.push(REPORTS[0].id); renderReports(); REPORTS[0].id");
 assert.equal(entries.filter(id=>id===pairedId).length,1);
 const verified=h.node('#reports').children[entries.indexOf(pairedId)];verified.onclick();
 assert.equal(h.node('#viewer').hidden,false);
 h.node('#reader-verified').onclick();assert.equal(h.node('#reader-content').hidden,false);
});
test('reader renders hostile markup as text and rejects active link schemes',async()=>{const h=await unlocked();h.run(`openReport({title:'Test',published_at:'2026-10-18',source:'javascript:alert(1)',blocks:[{type:'script',text:'<img src=x onerror=alert(1)>',links:['javascript:alert(1)','data:text/html,test','https://example.com/source']}]})`);assert.equal(h.node('#reader-content').children[0].textContent,'<img src=x onerror=alert(1)>');assert.equal(h.node('#reader-content').children[1].children.length,1);assert.equal(h.node('#reader-content').children[1].children[0].rel,'noopener noreferrer');assert.equal(h.node('#reader-source').hidden,true);assert.ok(!JS.includes('innerHTML'));});
test('expired recordings are excluded and a real current recording enables playback',async()=>{const h=await unlocked();const now=Date.now()/1000;h.setResponse({status:200,ok:true,json:async()=>({episodes:[{id:'expired',title:'Expired',created:now-800000,expires:now-1},{id:'current',title:'Current',created:now,expires:now+1000,chapters:[]}]})});await h.run('load()');assert.equal(h.node('#previous-audio').children.length,1);assert.equal(h.node('#title').textContent,'Current');assert.equal(h.node('#play').disabled,false);});
test('tabs support arrow key navigation and reset closes reader',async()=>{const h=await unlocked();h.node('#tab-latest').onkeydown({key:'ArrowRight',preventDefault(){}});assert.equal(h.node('#previous').hidden,false);assert.equal(h.node('#tab-previous').focused,true);h.node('#reports').children[0].onclick();h.run('resetToLogin()');assert.equal(h.node('#viewer').hidden,true);assert.equal(h.node('#reader-content').children.length,0);});
test('early-preview reader renders a safe PSI table with all six rows',async()=>{const h=await unlocked();const previewIndex=h.run("writtenArchive().findIndex(r=>r.id==='2026-10-18')");assert.ok(previewIndex>=0);h.node('#reports').children[previewIndex].onclick();const wrap=h.node('#reader-content').children.find(n=>n.className==='reader-table-wrap');assert.ok(wrap);assert.equal(wrap.attributes.role,'region');const table=wrap.children[0];assert.match(table.children[0].textContent,/24-hour PSI/);const rows=table.children[1].children;assert.equal(rows.length,6);assert.deepEqual(rows[3].children.map(c=>c.textContent),['West','225','142']);assert.ok(rows[0].children.every(c=>c.attributes.scope==='col'));});
test('runtime branding appears only after authenticated data and clears on reset',async()=>{const h=await unlocked();h.setResponse({status:200,ok:true,json:async()=>({episodes:[]})});await h.run("load({brand:'Example Daily',greeting:'Welcome to your quiet moment.'})");assert.equal(h.node('#brand-label').textContent,'Example Daily');assert.equal(h.context.document.title,'Example Daily · Listen');assert.equal(h.node('#hero-intro').textContent,'');assert.ok(h.node('#daily-quote').textContent.length>10);h.run('resetToLogin()');assert.equal(h.node('#brand-label').textContent,'the brief');assert.equal(h.context.document.title,'The Brief · Your daily perspective');assert.match(h.node('#quote-credit').textContent,/DAILY REFLECTION/);assert.ok(!HTML.includes('Example Daily'));assert.ok(!JS.includes('Example Daily'));});
test('failed authenticated data cannot apply private branding',async()=>{const h=await unlocked();h.setResponse({status:401,ok:false});await assert.rejects(h.run("load({brand:'Example Daily'})"));assert.equal(h.node('#brand-label').textContent,'the brief');assert.equal(h.node('#login').hidden,false);});
test('personalization is bounded plain text and never interpreted as HTML',async()=>{const h=await unlocked();h.run("applyPersonalization({brand:'<img src=x onerror=alert(1)>',greeting:'<script>test</script>'})");assert.equal(h.node('#brand-label').textContent,'<img src=x onerror=alert(1)>');assert.equal(h.node('#brand-label').children.length,0);assert.equal(h.node('#hero-intro').textContent,'');h.run("applyPersonalization({brand:'x'.repeat(100),greeting:'y'.repeat(250)})");assert.equal(h.node('#brand-label').textContent.length,80);assert.equal(h.node('#hero-intro').textContent,'');assert.ok(!h.node('#daily-quote').textContent.includes('<script>'));});
test('editorial title excludes trailing technical annotations while duration stays in player',async()=>{const h=await unlocked();const now=Date.now()/1000;h.setResponse({status:200,ok:true,json:async()=>({episodes:[{id:'current',title:'Morning brief · Draft edition · Narration profile · 10:13',created:now,expires:now+1000,chapters:[]}]})});await h.run('load()');assert.equal(h.node('#title').textContent,'Morning brief');const previous=h.node('#previous-audio').children[0];assert.equal(h.node('#episodes').children.length,0);assert.equal(previous.children[1].children[0].textContent,'Play Morning brief');h.audio.duration=613;h.audio.currentTime=0;h.audio.ontimeupdate();assert.equal(h.node('#duration').textContent,'10:13');});


test('Personal Podcasts is independent of daily latest and exposes duration/chapters/manual retention',async()=>{
 const h=await unlocked(),now=Date.now()/1000;const daily={id:'daily',title:'Daily edition',created:now-10,expires:now+1000,chapters:[]};const personal={id:'personal',collection:'personal',retention:'manual',title:'Example researched topic',duration:753,created:now,expires:null,chapters:[{title:'Context',start:30}]};
 h.setResponse({status:200,ok:true,json:async()=>({episodes:[personal,daily]})});await h.run('load()');assert.equal(h.node('#title').textContent,'Daily edition');assert.equal(h.node('#episodes').children.length,0);assert.equal(h.node('#previous-audio').children.length,1);assert.equal(h.node('#personal-episodes').children.length,1);
 const detail=h.node('#personal-episodes').children[0].children[0].children[1].children[1].textContent;assert.match(detail,/12:33/);assert.match(detail,/1 chapters/);assert.match(detail,/Kept until you delete/);
 h.node('#tab-personal').onclick();assert.equal(h.node('#personal').hidden,false);assert.equal(h.node('#latest').hidden,true);assert.equal(h.node('#title').textContent,'Example researched topic');assert.equal(h.node('#duration').textContent,'12:33');assert.equal(h.node('#chapters').children[0].textContent,'0:30 · Context');h.node('#chapters').children[0].onclick();assert.equal(h.audio.currentTime,30);
 h.node('#tab-latest').onclick();assert.equal(h.node('#title').textContent,'Daily edition');h.node('#tab-personal').onclick();h.audio.duration=753;h.audio.onloadedmetadata();assert.equal(h.audio.currentTime,30);const before=h.audio.src;h.node('#tab-personal').onclick();assert.equal(h.audio.src,before);h.run('resetToLogin()');assert.equal(h.node('#personal-episodes').children.length,0);assert.equal(h.node('#listening').hidden,true);
});
test('personal-only library leaves Today empty and keyboard tabs wrap through all four',async()=>{
 const h=await unlocked(),now=Date.now()/1000;h.setResponse({status:200,ok:true,json:async()=>({episodes:[{id:'topic',collection:'personal',retention:'manual',title:'Topic',created:now,expires:null,chapters:[]}]})});await h.run('load()');assert.equal(h.node('#listening').hidden,true);assert.equal(h.node('#play').disabled,true);h.node('#tab-latest').onkeydown({key:'ArrowLeft',preventDefault(){}});assert.equal(h.node('#tab-logbook').focused,true);assert.equal(h.node('#logbook').hidden,false);h.node('#tab-personal').onclick();assert.equal(h.node('#title').textContent,'Topic');h.node('#tab-personal').onkeydown({key:'Home',preventDefault(){}});assert.equal(h.node('#latest').hidden,false);h.node('#tab-latest').onkeydown({key:'End',preventDefault(){}});assert.equal(h.node('#logbook').hidden,false);
});
test('personal empty state is honest and expired topics never display',async()=>{
 const h=await unlocked();h.setResponse({status:200,ok:true,json:async()=>({episodes:[{id:'expired',collection:'personal',retention:'manual',title:'Expired topic',created:1,expires:2}]})});await h.run('load()');assert.match(h.node('#personal-episodes').children[0].textContent,/No personal podcasts/);assert.ok(!HTML.includes('Expired topic'));
});
test('cancelled delete never requests deletion and confirmation explains permanent/shared scope',async()=>{
 const h=await unlocked();let prompt,calls=0;h.context.confirm=text=>{prompt=text;return false};h.context.fetch=()=>{calls++;throw Error('must not request')};await h.run("deleteEpisode({id:'topic',title:'Example topic'}, {disabled:false})");assert.equal(calls,0);assert.match(prompt,/Permanently delete/);assert.match(prompt,/everyone with the shared PIN/);assert.match(prompt,/Original chat attachments/);
});
test('confirmed deletion is CSRF protected, repeat-click safe, and refresh cannot resurrect it',async()=>{
 const h=await unlocked(),now=Date.now()/1000,e={id:'topic',collection:'personal',retention:'manual',title:'Example topic',created:now,expires:null,chapters:[]};h.setResponse({status:200,ok:true,json:async()=>({episodes:[e]})});await h.run('load()');h.node('#tab-personal').onclick();h.context.confirm=()=>true;let finish,deletes=0;h.context.fetch=async(url,options)=>{if(options.method==='DELETE'){deletes++;assert.equal(options.headers['X-CSRF-Token'],'synthetic');assert.equal(options.headers['X-Brief-Delete'],'topic');return new Promise(r=>finish=()=>r({status:200,ok:true,json:async()=>({deleted:true})}));}return {status:200,ok:true,json:async()=>({episodes:[e]})}};
 const remove=h.node('#personal-episodes').children[0].children[1];const pending=remove.onclick();await settle();await remove.onclick();assert.equal(deletes,1);assert.equal(remove.disabled,true);finish();await pending;assert.equal(h.node('#listening').hidden,true);assert.match(h.node('#personal-episodes').children[0].textContent,/No personal podcasts/);assert.match(h.node('#error').textContent,/Hosted audio deleted/);
});
test('storage estimate warns near capacity and does not promise account-wide quota visibility',async()=>{
 const h=await unlocked();h.setResponse({status:200,ok:true,json:async()=>({activeAudioBytes:850000000,activeEpisodes:100,freeStorageBytes:1000000000,complete:false})});await h.run('refreshStorage()');const text=h.node('#storage').textContent;assert.match(text,/850.0 MB/);assert.match(text,/partial count/);assert.match(text,/Request and compute quotas/);assert.match(text,/excludes retained metadata/);assert.equal(h.node('#storage').className,'storage-note warning');
});
test('successful deletion stays removed and is reported honestly when list refresh fails',async()=>{
 const h=await unlocked(),now=Date.now()/1000;const e={id:'topic',collection:'personal',retention:'manual',title:'Example topic',created:now,expires:null,chapters:[]};h.setResponse({status:200,ok:true,json:async()=>({episodes:[e]})});await h.run('load()');h.node('#tab-personal').onclick();h.context.confirm=()=>true;
 h.context.fetch=async(url,options)=>{if(options.method==='DELETE')return {status:200,ok:true,json:async()=>({deleted:true})};throw Error('Synthetic network failure')};const oldCard=h.node('#personal-episodes').children[0].children[0];await h.node('#personal-episodes').children[0].children[1].onclick();assert.match(h.node('#personal-episodes').children[0].textContent,/No personal podcasts/);assert.match(h.node('#error').textContent,/was deleted, but the list could not refresh/);assert.equal(h.node('#listening').hidden,true);oldCard.onclick();assert.equal(h.node('#listening').hidden,true);
});

test('four-tab HTML has unique IDs, associated panels and shared playback outside tab panels',()=>{
 const ids=new Map(),ancestors=new Map();function walk(node,parents=[]){const id=node.attrs?.find(a=>a.name==='id')?.value;if(id){assert.ok(!ids.has(id),'duplicate ID '+id);ids.set(id,node);ancestors.set(id,parents);}for(const child of node.childNodes||[])walk(child,[...parents,node]);}walk(parse(HTML));
 for(const name of ['latest','previous','personal','logbook']){const tab=ids.get('tab-'+name),panel=ids.get(name);assert.ok(tab);assert.ok(panel);assert.equal(tab.attrs.find(a=>a.name==='aria-controls').value,name);assert.equal(panel.attrs.find(a=>a.name==='aria-labelledby').value,'tab-'+name);}
 assert.ok(!ancestors.get('listening').some(n=>n.attrs?.some(a=>a.name==='role'&&a.value==='tabpanel')));assert.ok(ids.has('personal-episodes'));assert.ok(ids.has('storage'));
});

test('original and verified reader views switch, fall back, and clean up on Back and Lock',async()=>{
 const h=await unlocked();h.run("openReport(REPORTS.find(r=>r.id==='2026-10-22'))");assert.equal(h.node('#reader-original-frame').hidden,false);assert.equal(h.node('#reader-content').hidden,true);assert.equal(h.node('#reader-original').attributes['aria-pressed'],'true');
 h.node('#reader-verified').onclick();assert.equal(h.node('#reader-content').hidden,false);assert.equal(h.node('#reader-original-frame').hidden,true);assert.equal(h.node('#reader-original-frame').getAttribute('src'),null);
 h.node('#reader-original').onclick();assert.equal(h.node('#reader-original-frame').hidden,false);h.node('#reader-back').onclick();assert.equal(h.run('currentReport'),null);assert.equal(h.node('#reader-original-frame').getAttribute('src'),null);
 h.run("openReport(REPORTS.find(r=>r.id==='2026-10-21'))");assert.equal(h.node('#reader-original').disabled,true);assert.match(h.node('#reader-notice').textContent,/No original upstream/);assert.equal(h.node('#reader-content').hidden,false);
 h.run("openReport(REPORTS.find(r=>r.id==='2026-10-22'));resetToLogin()");assert.equal(h.run('currentReport'),null);assert.equal(h.node('#reader-original-frame').hidden,true);assert.equal(h.node('#reader-original-frame').getAttribute('src'),null);
});

test('written dates remain in Singapore even when the browser is in UTC',()=>{const h=harness();assert.equal(h.run("date('2026-10-21T23:00:00Z')"),'22 October 2026')});

test('HTML Brief opens current canonical independently of companion, changes presentation safely and clears on Lock',async()=>{
 const h=await unlocked();h.run("singaporeDay=()=>READER_DATES[0]; renderToday()");
 assert.equal(h.node('#today-read').hidden,false);
 h.node('#tab-brief').onclick();assert.equal(h.node('#brief').hidden,false);assert.equal(h.node('#listening').hidden,true);
 assert.match(h.node('#brief-frame').src,/^\/originals\/\d{4}-\d{2}-\d{2}\.html\?mode=original&theme=original&scale=100$/);
 h.node('#brief-mode').value='reader';h.node('#brief-mode').onchange();assert.match(h.node('#brief-frame').src,/mode=reader/);
 h.node('#brief-theme').value='sepia';h.node('#brief-theme').onchange();assert.match(h.node('#brief-frame').src,/theme=sepia/);
 for(let i=0;i<20;i++)h.node('#brief-larger').onclick();assert.equal(h.node('#brief-size-label').textContent,'180%');assert.equal(h.node('#brief-larger').disabled,true);
 h.node('#brief-reset').onclick();assert.equal(h.node('#brief-size-label').textContent,'100%');
 h.run('resetToLogin()');assert.equal(h.node('#brief-frame').getAttribute('src'),null);assert.equal(h.node('#brief-frame').hidden,true);
});
test('reader preferences are limited to presentation and tolerate unavailable browser storage',async()=>{
 const h=await unlocked(),writes=[];h.context.localStorage={setItem:(k,v)=>writes.push([k,JSON.parse(v)])};h.node('#tab-brief').onclick();h.node('#brief-larger').onclick();
 assert.equal(writes[0][0],'brief-reader-v1');assert.deepEqual(Object.keys(writes[0][1]),['mode','theme','scale']);assert.equal(writes[0][1].scale,110);
 h.node('#brief-theme').value='</style><script>bad()</script>';h.node('#brief-theme').onchange();assert.equal(writes[1][1].theme,'original');
});

test('Previous tap plays in the gesture, reveals player, and same-card retry works after Singapore rollover',async()=>{
 const h=await unlocked(),now=Date.now()/1000;
 Object.defineProperty(h.audio,'src',{get(){return this.getAttribute('src')},set(value){this.setAttribute('src',value)}});
 let scrolls=0,plays=0;h.node('#listening').scrollIntoView=()=>scrolls++;
 h.audio.play=()=>{plays++;h.audio.paused=false;h.audio.onplay();return Promise.resolve()};
 // Web Audio is unavailable, as on some Android/WebView configurations.
 h.context.AudioContext=class{constructor(){throw Error('Visualization unavailable')}};
 h.setResponse({status:200,ok:true,json:async()=>({episodes:[{id:'previous-real-shape',edition:'2026-11-13',title:'Previous daily brief',created:now-86400,expires:now+500000,duration:600,chapters:[]}]})});
 h.run("singaporeDay=()=> '2026-11-14'");await h.run('load()');
 h.node('#tab-previous').onclick();assert.equal(plays,0);
 const card=h.node('#previous-audio').children[0];assert.equal(card.children[1].children[0].textContent,'Play Previous daily brief');
 const pending=card.onclick();assert.equal(plays,1);assert.equal(h.audio.src,'/api/media/previous-real-shape');assert.equal(h.node('#listening').hidden,false);assert.equal(h.node('#play').focused,true);assert.equal(scrolls,1);await pending;
 h.audio.pause();await card.onclick();assert.equal(plays,2);assert.equal(scrolls,2);
 h.node('#tab-brief').onclick();assert.equal(plays,2);h.node('#tab-latest').onclick();assert.equal(h.node('#listening').hidden,true);
 h.node('#tab-previous').onclick();await card.onclick();assert.equal(plays,3);
 h.audio.play=()=>Promise.reject(Error('Media unavailable'));await card.onclick();assert.match(h.node('#status').textContent,/Media unavailable/);assert.match(h.node('#error').textContent,/Media unavailable/);
});

test('backfilled daily cards and playback show edition date, not upload date',async()=>{
 const h=await unlocked(),created=Date.parse('2026-12-13T01:55:00Z')/1000;
 // The harness uses the real clock for filtering, not the fixture's calendar.
 const e={id:'backfilled',edition:'2026-12-07',title:'7 Dec Morning Brief',created,expires:Date.now()/1000+604800,duration:381,chapters:[]};
 h.setResponse({status:200,ok:true,json:async()=>({episodes:[e]})});h.audio.play=async()=>{};await h.run('load()');
 const card=h.node('#previous-audio').children[0];
 assert.match(card.children[1].children[1].textContent,/^7 December 2026 · 6:21 · Audio available until /);
 await card.onclick();assert.equal(h.node('#episode-date').textContent,'7 DECEMBER 2026');
 assert.equal(h.run("dailyEpisodeDate({created:Date.parse('2026-12-06T22:45:00Z')/1000})"),'7 December 2026');
});
test('Orbit preserves the tab strip and native playback while respecting reduced motion',async()=>{
 const h=await unlocked();assert.equal(h.node('#motion-toggle').disabled,true);assert.equal(h.node('#motion-toggle').textContent,'Motion off · system preference');
 h.run('Object.defineProperty(reduced,"matches",{value:false,configurable:true});syncMotion()');
 assert.equal(h.node('#motion-toggle').disabled,false);assert.equal(h.node('#motion-toggle').attributes['aria-pressed'],'true');h.node('#motion-toggle').onclick();assert.equal(h.node('#motion-toggle').attributes['aria-pressed'],'false');
 h.run('Object.defineProperty(reduced,"matches",{value:true,configurable:true});syncMotion()');assert.equal(h.node('#motion-toggle').disabled,true);
 assert.ok(HTML.indexOf('class="toolbar"')<HTML.indexOf('id="listening"'));
 assert.ok(HTML.includes('class="outer-orbit"'));assert.ok(!JS.includes('new AudioContext'));
});

test('article link appears below chapters, changes with selected personal episode and clears on Lock',async()=>{
 const h=await unlocked(),now=Date.now()/1000;
 h.context.first={id:'first',title:'First',collection:'personal',created:now,retention:'manual',expires:null,sourceUrl:'https://example.com/first',chapters:[]};
 h.context.second={...h.context.first,id:'second',sourceUrl:'https://example.org/second'};
 h.run('chooseEpisode(first)');assert.equal(h.node('#episode-source').hidden,false);assert.equal(h.node('#episode-source-link').getAttribute('href'),'https://example.com/first');
 h.run('chooseEpisode(second)');assert.equal(h.node('#episode-source-link').getAttribute('href'),'https://example.org/second');
 h.run('chooseEpisode({...second,sourceUrl:"https://example.org/corrected"})');assert.equal(h.node('#episode-source-link').getAttribute('href'),'https://example.org/corrected');
 h.run('chooseEpisode({...first,id:"old",sourceUrl:undefined})');assert.equal(h.node('#episode-source').hidden,true);assert.equal(h.node('#episode-source-link').getAttribute('href'),null);
 h.run('chooseEpisode(first); resetToLogin()');assert.equal(h.node('#episode-source').hidden,true);assert.equal(h.node('#episode-source-link').getAttribute('href'),null);
 assert.ok(HTML.indexOf('id="episode-source"')>HTML.indexOf('id="chapters"'));assert.match(HTML,/id="episode-source-link"[^>]+target="_blank"[^>]+rel="noopener noreferrer"[^>]+referrerpolicy="no-referrer"/);
});
test('article link rejects unsafe source metadata and never leaks into daily player',async()=>{
 const h=await unlocked(),now=Date.now()/1000;h.context.base={id:'x',collection:'personal',title:'x',created:now,retention:'manual',expires:null};
 for(const sourceUrl of ['javascript:alert(1)','data:text/html,hi','/relative','https://user:password@example.com','https://example.com/a b',' https://example.com']){h.context.bad=sourceUrl;h.run('renderEpisodeSource({...base,sourceUrl:bad})');assert.equal(h.node('#episode-source').hidden,true);assert.equal(h.node('#episode-source-link').getAttribute('href'),null);}
 h.run('renderEpisodeSource({...base,collection:"daily",sourceUrl:"https://example.com"})');assert.equal(h.node('#episode-source').hidden,true);
});
