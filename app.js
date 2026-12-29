const $=id=>document.getElementById(id);
const roman=['I','II','III','IV','V','VI','VII','VIII'];
const base='https://www.skagitsymphony.com/time-periods-in-music-history';
let saved=true, state={notes:{},done:{},reviews:{}}, ctx;
try{state=JSON.parse(localStorage.getItem('tempo-v1'))||state}catch{saved=false}
function save(){
  try{localStorage.setItem('tempo-v1',JSON.stringify(state))}
  catch{saved=false}
}
function storageMessage(){
  return saved?'Saved in this browser on this device.':'Storage unavailable. Your work lasts only until you close or refresh this page.'
}
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const key=(i,t)=>i+'-'+t;
const link=(i,t=0)=>'#'+eras[i].name.toLowerCase()+'/'+(t+1);
const count=i=>eras[i].tracks.filter((_,t)=>state.done[key(i,t)]).length;
const finished=i=>count(i)===4 && !!state.reviews[i];
const externalLink=(url,name)=>`<a href="${url}" target="_blank" rel="noopener">${name} ↗</a>`;
const button=(url,name)=>`<a class="btn" href="${url}">${name} <span aria-hidden="true">→</span></a>`;
function home(){
  const total=eras.filter((_,i)=>finished(i)).length;
  let next=state.last||[0,0];
  if(total===8)next=[0,0];
  $('app').innerHTML=`<section class="hero">
    <div><div class="kicker">A guided listening tour</div>
    <h1>A journey through<br><em>music history</em></h1>
    <p>From the first surviving melodies to the sounds of today, explore eight eras of Western music through the people and ideas that shaped them.</p>
    ${button(link(...next),total===8?'Revisit the tour':state.last?'Resume '+eras[next[0]].name:'Begin the tour')}
    </div><figure>${scene}</figure>
  </section>
  <section id="timeline"><div class="row"><h2>Explore the timeline</h2>
    <div class="progress"><progress aria-label="Eras completed" value="${total}" max="8"></progress>${total} of 8 eras complete</div></div>
    <div class="rail">${eras.map((e,i)=>`<a class="period ${next[0]===i?'current':''}" href="${link(i,state.last?.[0]===i?state.last[1]:0)}">
    <span class="medal">${finished(i)?'✓':roman[i]}</span><b>${e.name}</b><small>${e.dates}</small></a>`).join('')}</div>
    <p class="fine">Allow 30–60 minutes per era &nbsp; · &nbsp; 4 recordings, guided replays and a listening review</p>
  </section>`;
}
function tourHeader(i,t){
  const e=eras[i];
  return `<div class="row top"><a href="#timeline">← Timeline</a>
  <select id="jump" aria-label="Jump to a recording or review">${eras.map((era,j)=>`<optgroup label="${era.name}">${[...era.tracks.map(r=>r[1]),'Listening review'].map((name,n)=>`<option value="${link(j,n)}" ${j===i&&n===t?'selected':''}>${roman[j]} · ${n+1}. ${name}</option>`).join('')}</optgroup>`).join('')}</select></div>
  <div class="row"><h2>${e.name} <small>${e.dates}</small></h2><small>${count(i)}/4 heard</small></div>`;
}
function journalField(id,q){
  return `<label for="note"><strong>In your journal</strong><br>${q}</label>
  <textarea id="note" rows="3" placeholder="Write an observation…">${safe(state.notes[id]||'')}</textarea><small id="save">${storageMessage()}</small>`;
}
function listen(i,t){
  const e=eras[i],id=key(i,t),[video,title,credit,heading,context,first,replay,q]=e.tracks[t];
  $('app').innerHTML=tourHeader(i,t)+`<div class="lesson">
    <aside>
    <div class="screen" id="player"><button id="play"><span aria-hidden="true">▶</span>Load recording on YouTube</button></div>
    <div class="row fine">${externalLink('https://www.youtube.com/watch?v='+video,'Open on YouTube')}${externalLink('https://www.youtube.com/results?search_query='+encodeURIComponent(credit.split(' · ')[0]+' '+title),'Find another performance')}</div>
    <div class="tracklist">${[...e.tracks.map(a=>a[1]),'Listening review'].map((a,n)=>`<a class="track ${n===t?'active':''}" href="${link(i,n)}"><span>${state.done[key(i,n)]?'✓':n===4?'◇':'0'+(n+1)}</span><b>${a}</b></a>`).join('')}</div>
    </aside>
    <article><div class="tag">Recording 0${t+1} / 04 &nbsp; · &nbsp; 8 min activity</div>
    <h1>${title}</h1><div>${credit}</div>
    <details ${t===0?'open':''}><summary>${e.title}</summary><p>${e.intro}</p>
    <p class="fine">Allow 4 minutes to set the scene, 8 per recording and 4 for review. At each stop spend 3 minutes listening, 2 replaying and 3 reading and reflecting. Repeat short pieces or pause longer ones. Stay for the full performance if you have time.</p></details>
    <h2>${heading}</h2><p>${context}</p>
    <p><strong>First listen</strong> &nbsp;${first}</p><p><strong>Replay</strong> &nbsp;${replay}</p>
    ${journalField(id,q)}
    <div class="row actions"><button class="btn" id="done">${t===3?'Mark heard & review':'Mark heard & continue'} <span>→</span></button><a href="${link(i,t+1)}">Skip for now</a></div>
    ${t?'<a href="'+link(i,t-1)+'">← Previous recording</a>':''}</article></div>`;
  $('play').onclick=()=>{
    const player=document.createElement('iframe');
    player.title=title;
    player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.referrerPolicy='strict-origin-when-cross-origin';
    player.src='https://www.youtube-nocookie.com/embed/'+video+'?autoplay=1&playsinline=1&rel=0';
    $('player').replaceChildren(player);
  };
  $('done').onclick=()=>{state.done[id]=true;save();location.hash=link(i,t+1)};
}
// Original short ear-training studies. Each event is [onset, pitch, length, waveform, level].
const tune=[60,64,67,65,62,60];
const line=(notes=tune,step=.38,start=0,type='sine',len=step*.87)=>notes.map((p,n)=>[start+n*step,p,len,type,.11]);
const quizzes=[
  ['Which sound rings on longer after each attack?','B','The notes start at the same times. The longer fade in B lets the notes overlap, like strings left to ring.',line(tune,.42,0,'sine',.12),line(tune,.42,0,'sine',1.3)],
  ['Which example adds a long low note below a moving tune?','A','In A, the bass holds still while the upper part moves. Think back to the stretched chant in Pérotin.',[...line(),[0,48,2.65,'triangle',.14]],line()],
  ['Which example has a second voice entering late with the same tune?','B','In B the higher voice imitates the first after two beats. In A both parts move together.',[...line(),...line(tune.map(n=>n+7))],[...line(),...line(tune.map(n=>n+7),.38,.76)]],
  ['Which bass repeats the same descending four notes under both phrases?','A','A repeats the descent under a changing upper line. That independence is the secret of a ground bass.',...[ [51,50,49,48],[48,49,50,51] ].map(end=>[...line([51,50,49,48,...end],.48,0,'triangle'),...line([67,69,67,65,64,65,68,69,72,71,69,71,68,69,67,65],.24)])],
  ['Which version breaks a chord into a stream of individual notes below the melody?','B','In B the low notes alternate, like Mozart’s Alberti bass. In A you hear them struck together.',...[false,true].map(b=>[...line([72,76,74,72],.72),...(b?line(Array(4).fill([48,55,52,55]).flat(),.18):[48,52,55].flatMap(n=>line([n,n,n,n],.72)))])],
  ['Which melody decorates the long notes with quick turns?','B','The first note of each beat still outlines the tune in B. The quick notes around it act like a singer’s ornaments.',line([64,67,65,64],.7),[...line([64,65,64,62,67,69,67,65,65,67,65,62],.175),[2.1,64,.68]]],
  ['Both examples keep the same pulse. Which one has irregular loud accents?','A','The loud strikes in A land at changing distances. A steady foot tap reveals the underlying pulse.',...[[0,3,5,9,10,14],[0,4,8,12]].map(hits=>line(Array(16).fill(57),.23,0,'triangle').map((a,n)=>[...a.slice(0,4),hits.includes(n)?.23:.038]))],
  ['Which pair starts together and then shifts one part by a single step?','A','In A, the higher taps move one step later halfway through. Reich develops this simple idea across an entire duet.',...[1,0].map(shift=>[0,1,3,6,8,9,11,14,16,17,19,22,24,25,27,30].flatMap(n=>[[n*.145,57,.12,'triangle'],[(n+(n>=16?shift:0))*.145,76,.09]]))]
];
let bus;
function silence(){
  if(bus){bus.disconnect();bus=null}
}
async function study(events){
  silence();
  ctx??=new AudioContext();
  await ctx.resume();
  bus=ctx.createGain();bus.connect(ctx.destination);
  const start=ctx.currentTime+.05;
  for(const [at,p,d,type='sine',v=.11] of events){
    const osc=ctx.createOscillator(),gain=ctx.createGain(),s=start+at;
    osc.type=type;osc.frequency.value=440*2**((p-69)/12);
    osc.connect(gain);gain.connect(bus);
    gain.gain.setValueAtTime(0,s);gain.gain.linearRampToValueAtTime(v,s+.009);
    gain.gain.exponentialRampToValueAtTime(.0001,s+d);
    osc.start(s);osc.stop(s+d+.01);
  }
}
function review(i){
  const e=eras[i],[question,answer,why,a,b]=quizzes[i],miss=e.tracks.findIndex((_,n)=>!state.done[key(i,n)]);
  $('app').innerHTML=tourHeader(i,4)+`<article class="review">
  <div class="kicker">Listening review · 4 min</div><h1>${e.title}</h1>
  <p>${e.compare}</p>
  <section class="quiz"><h3>Test your ear</h3><p class="fine">Two short sound examples created for this tour. Replay as often as you like.</p>
  <button id="a">▷ Play A</button><button id="b">▷ Play B</button>
  <p>${question}</p><button id="pickA">Choose A</button><button id="pickB">Choose B</button>
  <div id="result" role="status"></div><details><summary>Show explanation</summary>${answer} · ${why}</details></section>
  ${journalField(key(i,4),'Which sound will you remember from this era?')}
  <h2>${i===7?'Full circle':'Listen ahead'}</h2><p>${e.bridge}</p>
  ${e.source?externalLink(e.source[1],e.source[0]):externalLink(base,'Period guide by Skagit Symphony')}
  <div class="row actions">${miss>=0?button(link(i,miss),'Return to recording '+(miss+1)):'<button class="btn" id="finish">Finish era & continue →</button>'}
  <a href="${link(i,3)}">← Last recording</a></div></article>`;
  $('a').onclick=()=>study(a).catch(()=>$('result').textContent='Audio unavailable. Open the explanation below.');
  $('b').onclick=()=>study(b).catch(()=>$('result').textContent='Audio unavailable. Open the explanation below.');
  for(const option of ['A','B'])$('pick'+option).onclick=()=>{
    for(const x of ['A','B'])$('pick'+x).setAttribute('aria-pressed',String(x===option));
    $('result').textContent=option===answer?'Correct. '+why:'Try the other example. '+why;
  };
  if($('finish'))$('finish').onclick=()=>{
    state.reviews[i]=true;
    const next=eras.findIndex((_,n)=>!finished(n));
    state.last=[next<0?0:next,0];save();
    location.hash=next<0?'#complete':link(i<7?i+1:next);
  };
}
function about(){
  $('app').innerHTML=`<section class="about"><div class="kicker">About Tempo</div><h1>How to take the tour</h1>
  <p>Start at the beginning or choose any era. No music reading is needed. At a comfortable volume, play the recording and read alongside it. On a phone, use the recording menu above the player to jump between pieces.</p>
  <p>Plan on about 40 minutes per era. You can skip recordings, then return to mark them heard. Finish the review after all four to complete an era. Journal entries and quiz answers are optional. ${storageMessage()} Progress tracks recording stops, not video timestamps.</p>
  <h2>Whose history?</h2><p>This route follows the eight named sections of ${externalLink(base,'Skagit Symphony’s period guide')}. It follows a mostly Western classical tradition, one of many musical histories. Dates overlap. We extend Antiquity through the centuries before 500 CE to include surviving Greek music. The ancient examples are reconstructions, and the Ugarit hymn offers context from the eastern Mediterranean.</p>
  <p>For further exploration, see ${externalLink(eras[0].source[1],'Ancient Music at Oxford')} and ${externalLink(eras[7].source[1],'Steve Reich on Clapping Music')}. Each recording links to its YouTube page for performance credits.</p>
  <h2>Playback and privacy</h2><p>Loading a recording connects to YouTube. If a video is unavailable or an embed is blocked, use the direct link or look for another performance. Original listening tests play locally. Notes stay in this browser’s local storage, which is shared with anyone using this browser profile and can be cleared with site data.</p>${button('#timeline','Explore the timeline')}</section>`;
}
$('journal').onclick=()=>{
  $('entries').innerHTML='<h2>My journal</h2><small>'+storageMessage()+'</small>'+ (eras.map((e,i)=>{
    let entries=[...e.tracks.map(a=>a[1]),'Review'].map((name,t)=>{
      const note=state.notes[key(i,t)];
      return note?.trim()?`<section><a href="${link(i,t)}">${name} ↗</a><p>${safe(note)}</p></section>`:'';
    }).join('');
    return entries?'<h3>'+e.name+'</h3>'+entries:'';
  }).join('')||'<p>Write a note beneath a recording to see it here.</p>');
  $('book').showModal();
};
$('entries').onclick=e=>{if(e.target.closest('a'))$('book').close()};
function route(){
  silence();
  if($('book').open)$('book').close();
  const [slug,n]=location.hash.slice(1).split('/'),i=eras.findIndex(e=>e.name.toLowerCase()===slug);
  const t=/^[1-5]$/.test(n)?Number(n)-1:0;
  document.title=(i>=0?eras[i].name:'A guided history of music')+' • Tempo';
  if(i>=0){
    state.last=[i,t];save();
    if(t===4)review(i);else listen(i,t);
    $('jump').onchange=e=>location.hash=e.target.value;
    $('note').oninput=e=>{state.notes[key(i,t)]=e.target.value;save();$('save').textContent=storageMessage()};
  }else if(slug==='about')about();
  else if(slug==='complete'&&eras.every((_,j)=>finished(j))){
    $('app').innerHTML=`<section class="about"><div class="kicker">8 eras · 32 recordings</div><h1>You’ve completed the tour.</h1><p>Return to your earliest journal entry. Which sounds would you describe differently today? Try listening to the lyre and then to Roomful of Teeth, back to back.</p>${button('#timeline','Revisit the timeline')}</section>`;
  }else home();
  $('app').focus({preventScroll:true});
  if(slug==='timeline')$('timeline').scrollIntoView();else window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
