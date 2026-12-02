const storageKey = 'dm.course.chapter-progress.v1';
let completed = new Set();
let storageOK = true;
try {
 const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
 if (Array.isArray(saved)) completed = new Set(saved.filter(x => typeof x === 'string'));
} catch {storageOK = false}
const weekNumber = () => Number(location.hash.match(/^#week-([1-9]\d*)(?:$|\/)/)?.[1] || 1);
const sectionKey = (n,start) => {const s=n===10?sectionLists[10].find(s=>s.start===start):null;return s?'w10-'+s.file+'-p'+s.first:'w'+n+'-p'+start;};
function compactPageList(pages){
 const ranges=[];
 for(const page of pages){const last=ranges.at(-1);if(last&&page===last[1]+1)last[1]=page;else ranges.push([page,page])}
 return ranges.map(([start,end])=>start===end?start:start+'–'+end).join('、');
}
function sectionsFor(n) {
 if (!weeks[n]) return [];
 if(n===10)return chapters(n);
 const list=chapters(n).map(s=>{const [start,end]=s.range.match(/\d+/g).map(Number);return {...s,start,end}});
 const last=list.at(-1).end;
 if(last<weeks[n][2])list.push({start:last+1,end:weeks[n][2],range:'P. '+(last+1)+' – '+weeks[n][2],title:'接續講義與複習',content:''});
 return list;
}
const sectionLists=Object.fromEntries(Object.keys(weeks).map(n=>[n,sectionsFor(Number(n))]));
// Convert old whole-module completion once; retain all existing personal notes.
let migratedWeek10=false;
for(let i=1;i<=4;i++)if(completed.has('w10-p'+i)){
 for(const s of sectionLists[10].filter(s=>s.moduleIndex===i))completed.add(sectionKey(10,s.start));
 completed.delete('w10-p'+i);migratedWeek10=true;
}
if(migratedWeek10)try{localStorage.setItem(storageKey,JSON.stringify([...completed]))}catch{storageOK=false}
function pagePicker(start,end,label){
 const options=[];
 const week=weekNumber();
 for(let page=start;page<=end;page++)options.push('<option value="'+page+'">第 '+page+' 頁'+(teacherRangesForPage(week,page).length?' ★ 考試':'')+'</option>');
 return '<label class="page-picker">'+label+' <select data-page-picker><option value="">選擇頁數</option>'+options.join('')+'</select></label>';
}
function chapterReadBar(key,range,position){
 return '<div class="readbar readbar-'+position+'"><label><input type="checkbox" data-key="'+key+'" '+(completed.has(key)?'checked':'')+'> 已讀本章</label><span>'+range+'</span></div>';
}
function drillForm(n,q){
 const [p,title,prompt]=q;
 return '<form class="drill" data-week="'+n+'" data-question="'+drills[n].indexOf(q)+'" data-page="'+p+'"'+(q[5]?' data-file="'+q[5]+'"':'')+'><div class="practice-tag">'+(n>=10?'自編計算題':'計算題')+' · P. '+p+'</div><h4>'+title+'</h4><p>'+prompt+'</p>'+(n>=10?'<p class="exercise-hint">非整數可輸入分數，或四捨五入至小數第 3 位。</p>':'')+'<label>你的答案 <input name="answer" autocomplete="off" placeholder="數值、百分比或分數" required></label> <button>送出答案</button><output aria-live="polite"></output></form>';
}
function algorithmExerciseForm(e){
 const i=algorithmExercises.indexOf(e),kind={algorithm:'演算法逐步推算',structure:'畫樹／結構建構',visual:'圖表／矩陣推算'}[e.kind];
 const hint=e.mode==='set'?'項目順序不限，以逗號分隔':e.mode==='ordered'?'依順序輸入，以逗號分隔':e.mode==='keywords'?'用文字描述關鍵判斷':'輸入答案';
 return '<form class="drill algorithm-exercise" data-algorithm-exercise="'+i+'"><div class="practice-tag">'+kind+' · P. '+e.page+'</div><h4>'+escapeText(e.topic+'｜'+e.title)+'</h4><p>'+escapeText(e.prompt)+'</p><p class="exercise-hint">'+hint+'；可用 Enter、→、分號或逗號分隔步驟。</p><label>你的答案 <textarea name="answer" rows="2" autocomplete="off" required></textarea></label> <button>檢查答案</button><output aria-live="polite"></output><details class="worked-solution"><summary>查看完整解析<span class="arrow">›</span></summary><div>'+escapeText(e.solution)+'</div></details></form>';
}
function algorithmExercisesAt(week,page,file=''){
 return algorithmExercises.filter(e=>e.week===week&&e.page===page&&(!e.file||e.file===file)).map(algorithmExerciseForm).join('');
}
function normalizedExerciseTokens(raw){
 return raw.normalize('NFKC').toLowerCase().replace(/[{}\[\]()]/g,'').replace(/\s+/g,'').replace(/→|->|；|;|\n/g,',').replace(/，/g,',').split(',').filter(Boolean);
}
function checkAlgorithmExercise(e,raw){
 const got=normalizedExerciseTokens(raw),want=normalizedExerciseTokens(e.answer);
 if(e.mode==='set')return got.length===want.length&&got.every(x=>want.includes(x));
 if(e.mode==='keywords')return want.every(x=>got.join(',').includes(x));
 return got.join('|')===want.join('|');
}
function answerValue(raw){
 const s=raw.normalize('NFKC').trim().replace(/\s+/g,'');
 const number='[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)';
 const m=s.match(new RegExp('^('+number+')(?:/('+number+')|(%))?$'));
 if(!m)return NaN;
 return Number(m[1])/(m[3]?100:m[2]?Number(m[2]):1);
}
function originalSlideDetails(week,page,title){
 const source='lectures/'+lectureFiles[week]+'#page='+page;
 const alt=escapeText('Week '+week+'，PDF 第 '+page+' 頁：'+title.replace(/^#{1,6}\s*/,'').replaceAll('*',''));
 return '<details class="slide-original"><summary>展開原始投影片 · 第 '+page+' 頁</summary><a href="'+source+'" target="_blank" rel="noopener"><img loading="lazy" width="1248" height="702" src="figures/slides/week'+week+'/'+page+'.webp" alt="'+alt+'"></a></details>';
}
function renderReading(n,s){
 if(n===10)return renderWeek10Reading(s);
 if(n===11)return renderWeek11Reading(s);
 if(n===12)return renderWeek12Reading(s);
 const qs=drills[n].filter(q=>q[0]>=s.start && q[0]<=s.end);
 const images=new Map(figures[n].filter(([p])=>p>=s.start && p<=s.end));
 const blocks=s.content.split(/(?=^(?:### |\*\*)(?:P\.?\s*\d+|第\s*\d+\s*頁))/m);
 let html='',placed=new Set();
 for(const block of blocks){
  if(!block.trim())continue;
  const page=Number(block.match(/^(?:### |\*\*)(?:P\.?\s*|第\s*)(\d+)/)?.[1]);
  let pageTitle='';
  if(page){
   const firstLine=block.indexOf('\n');
   const title=firstLine<0?block:block.slice(0,firstLine);
   pageTitle=title;
   html+='<div class="page-target" id="slide-'+page+'" tabindex="-1">'+mathMarkdown(title)+'</div>'+teacherExamPageBadge(n,page)+noteButton(n,'slide-'+page,'第 '+page+' 頁筆記');
   if(firstLine>=0)html+=mathMarkdown(block.slice(firstLine+1));
  }else html+=mathMarkdown(block);
  if(n===4 && page===44)html+='<p>通過支持度門檻的頻繁項目集，必定屬於同一層的候選項目集。</p>'+typeset('L_{k+1} \\subseteq C_{k+1}',true);
  if(images.has(page)){
   html+='<div class="gallery inline-figure">'+lectureCard(n,page,images.get(page))+'</div>'+workedExample(n,page);
   images.delete(page);
  }
  const figure=topicFigures[n]?.[page];
  if(figure){
   const [title,caption]=figure;
   const src='figures/example-w'+n+'-p'+page+'.svg';
   html+='<figure class="diagram topic-example"><div class="kicker">自編範例 · P. '+page+'</div><h4>'+title+'</h4><a href="'+src+'" target="_blank" rel="noopener"><img loading="lazy" src="'+src+'" alt="'+title+'"></a><figcaption>'+caption+'</figcaption></figure>';
  }
  const plot=coordinatePlots[n+'-'+page];
  if(plot){
   const [title,caption]=plot;
   const src='figures/plot-w'+n+'-p'+page+'.svg';
   html+='<figure class="diagram topic-example"><div class="kicker">座標圖 · P. '+page+'</div><h4>'+title+'</h4><a href="'+src+'" target="_blank" rel="noopener"><img loading="lazy" src="'+src+'" alt="'+title+'"></a><figcaption>'+caption+'</figcaption></figure>';
  }
  html+=courseSupplement(n,page);
  html+=algorithmExercisesAt(n,page);
  for(const q of qs.filter(q=>q[0]===page)){html+=drillForm(n,q);placed.add(q)}
  if(page)html+=originalSlideDetails(n,page,pageTitle);
 }
 if(!s.content)html+='<p><a class="lecture" target="_blank" rel="noopener" href="lectures/'+lectureFiles[n]+'#page='+s.start+'">從 P. '+s.start+' 開啟講義 ↗</a></p>';
 for(const [page,title] of images){
  html+='<div class="gallery inline-figure">'+lectureCard(n,page,title)+'</div>'+workedExample(n,page);
 }
 if(n===10 && s.file){
  html='<p><a class="lecture" href="lectures/'+encodeURIComponent(s.file)+'.pdf" target="_blank" rel="noopener">開啟 '+escapeText(s.file)+'.pdf 完整講義 ↗</a></p>'+html;
 }
 return html+qs.filter(q=>!placed.has(q)).map(q=>drillForm(n,q)).join('');
}
function rail(n){
 const nav=document.querySelector('nav');
 nav.innerHTML='<a class="week-link" href="exam.html"><span><strong>考試重點整理</strong><small>Week 1–11 · 公式／圖解／模擬測驗</small></span></a>'+Object.keys(weeks).map(Number).map(w=>{
  const list=sectionLists[w],done=list.filter(s=>completed.has(sectionKey(w,s.start))).length,noteBlocks=personalNoteBlocks(w);
  let links='';
  if(w===n&&list.length){
   links='<div class="subnav"><a href="#week-'+n+'/visual">圖解複習</a>'+list.map(s=>{
    const read=completed.has(sectionKey(n,s.start));
    const examInfo=teacherExamSectionInfo(n,s);
    const pageNotes=n===10?s.pages.filter(p=>noteBlocks.has(week10PageId(s.file,p.page))).map(p=>p.page):Array.from({length:s.end-s.start+1},(_,i)=>s.start+i).filter(p=>noteBlocks.has('slide-'+p));
    const sectionBlock=n===10?'topic-'+s.file+'-'+s.first:'chapter-'+s.start;
    const hasNote=pageNotes.length>0||noteBlocks.has(sectionBlock);
    const noteLabel=pageNotes.length?'筆記 P. '+compactPageList(pageNotes):'本主題已有筆記';
    return (n===10&&s.firstTopic?'<div class="module-nav-title">'+escapeText(s.moduleTitle)+'</div>':'')+'<a class="'+(read?'is-read ':'')+(hasNote?'has-note ':'')+(examInfo?'is-exam':'')+'" href="#week-'+n+'/p'+s.start+'"><span>'+(read?'✓':'○')+'</span>'+ '<span>'+escapeText(s.title)+'<small class="side-pages">'+(n===10?s.range:'P. '+s.start+'–'+s.end)+'</small>'+(examInfo?'<small class="side-exam-pages">考試 · '+scopeEscape(examInfo.label)+'</small>':'')+(hasNote?'<small class="side-note-pages" aria-label="'+noteLabel+'">📝 '+noteLabel+'</small>':'')+'</span></a>'
   }).join('')+'</div>';
  }
  return '<div class="weekblock"><a class="week-link '+(w===n?'active ':'')+(list.length?'':'pending')+'" href="#week-'+w+'"><span><strong>Week '+w+'</strong><small>'+(weeks[w]?.[0]||'尚無筆記')+'</small></span><span class="rail-status">'+((teacherExamRanges[w]||teacherExamExtra[w])?'<span class="exam-badge" aria-label="老師指定考試範圍">考試</span>':'')+(noteBlocks.size?'<span class="note-badge" title="已有 '+noteBlocks.size+' 處筆記" aria-label="已有筆記">📝</span>':'')+(list.length?'<span class="counter" aria-label="已讀章節">'+(done===list.length?'✓ ':'')+done+'/'+list.length+'</span>':'')+'</span></a>'+links+'</div>';
 }).join('');
 nav.querySelectorAll('a').forEach(a=>{if(a.hash===location.hash)a.setAttribute('aria-current','location')});
}
document.addEventListener('course-note-change',()=>rail(weekNumber()));
document.addEventListener('dm-cloud-state-applied',event=>{
 if(event.detail?.key!==storageKey)return;
 try{
  const saved=JSON.parse(event.detail.value||'[]');
  if(!Array.isArray(saved))return;
  completed=new Set(saved.filter(key=>typeof key==='string'));
  document.querySelectorAll('[data-key]').forEach(input=>input.checked=completed.has(input.dataset.key));
  rail(weekNumber());
 }catch{}
});
function jump(){
 if(weekNumber()===10 && jumpWeek10Page()){rail(10);return}
 const n=weekNumber(),target=location.hash.split('/')[1];
 openCoursePage(n,target);
 const el=target&&document.getElementById(target);
 if(el){if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView({block:'start'})}
 else window.scrollTo(0,0);
 rail(n);
 document.querySelector('aside').classList.remove('open');
 document.querySelector('#menu').setAttribute('aria-expanded','false');
}
let currentWeek;
function showWeek(){
 if (!weeks[weekNumber()]) { location.replace("#week-1"); return }
 const n=weekNumber();
 if(currentWeek!==n){
  currentWeek=n;
  render();
  if(weeks[n]){
   const article=document.querySelector('article');
   const headings=article.querySelectorAll('.sectiontitle');
   const cards=figures[n].map(([p,t])=>lectureCard(n,p,t));
   const gallery=n===10?week10FigureIndex():n===11?week11FigureIndex():n===12?week12FigureIndex():'<details class="figure-index"><summary>本週講義圖表（'+cards.length+' 張）<span class="arrow">›</span></summary><div class="gallery">'+cards.join('')+'</div></details>';
   headings[1].insertAdjacentHTML('beforebegin','<section id="visual"><div class="sectiontitle"><h2>圖解複習</h2></div>'+(n===12?week12Overview():n===11?week11Overview():studyDiagram(n))+gallery+(n>=10?'':courseFigureIndex(n))+'</section>');
   article.querySelector('.hero').insertAdjacentHTML('afterbegin',noteButton(n,'overview','本週總筆記'));
   article.querySelector('.hero').insertAdjacentHTML('beforeend',n===10?week10OverviewPicker():pagePicker(1,weeks[n][2],'跳到本週講義頁'));
   article.querySelector('.hero').insertAdjacentHTML('afterend',teacherExamWeekNotice(n));
   headings[0].insertAdjacentHTML('afterend',noteButton(n,'highlights','本週重點筆記'));
   headings[1].insertAdjacentHTML('afterend',noteButton(n,'chapters','章節總筆記'));
   article.querySelectorAll('.card').forEach((card,i)=>card.insertAdjacentHTML('afterbegin',noteButton(n,'concept-'+i,card.querySelector('h3').textContent+'筆記')));
   article.querySelector('#visual .sectiontitle').insertAdjacentHTML('afterend',noteButton(n,'visual','圖解複習筆記'));
   article.querySelectorAll(':scope > details').forEach(el=>el.remove());
   sectionLists[n].forEach(s=>{
    if(n===10&&s.firstTopic){const group=document.createElement('section');group.className='week10-module-heading';group.innerHTML='<h3>'+escapeText(s.moduleTitle)+'</h3><span>P. 1–'+s.totalPages+' · '+s.totalPages+' 頁</span>'+noteButton(10,'chapter-'+s.moduleIndex,s.moduleTitle+'總筆記');article.append(group)}
    const key=sectionKey(n,s.start),qs=drills[n].filter(q=>n===10?q[5]===s.file&&q[0]>=s.first&&q[0]<=s.last:q[0]>=s.start&&q[0]<=s.end),aqs=algorithmExercises.filter(e=>e.week===n&&(n===10?e.file===s.file&&e.page>=s.first&&e.page<=s.last:e.page>=s.start&&e.page<=s.end));
    const el=document.createElement('details');el.id='p'+s.start;
    el.innerHTML='<summary><span>'+escapeText(s.title)+'</span>'+(qs.length?'<small class="practice-tag">計算題 ×'+qs.length+'</small>':'')+(aqs.length?'<small class="practice-tag algorithm-tag">完整推演 ×'+aqs.length+'</small>':'')+'<span class="range">'+s.range+'</span><span class="arrow">›</span></summary>'+chapterReadBar(key,s.range,'top')+'<div class="reading"></div>'+chapterReadBar(key,s.range,'bottom');
    el.querySelector('summary').insertAdjacentHTML('afterend',(n===10?week10Picker(s):pagePicker(s.start,s.end,'跳到本章講義頁'))+noteButton(n,n===10?'topic-'+s.file+'-'+s.first:'chapter-'+s.start,s.title+'筆記'));
    el.addEventListener('toggle',()=>{const body=el.querySelector('.reading');if(el.open&&!body.hasChildNodes()){body.innerHTML=renderReading(n,s);convertPlainMath(body)}});
    article.append(el);
   });
   if(!storageOK)article.insertAdjacentHTML('beforeend','<p>目前瀏覽器無法儲存進度，勾選僅保留於本次閱讀。</p>');
   addLectureLink();convertPlainMath(article);
  }
 }
 jump();
}
document.addEventListener('change',e=>{
 if(e.target.matches('[data-page-picker]')){
  const page=Number(e.target.value),week=weekNumber();
  if(!page)return;
  e.target.value='';
  const section=sectionLists[week].find(s=>s.start<=page && page<=s.end);
  if(section){
   const chapter=document.getElementById('p'+section.start);
   chapter.open=true;
   const body=chapter.querySelector('.reading');
   if(!body.hasChildNodes()){body.innerHTML=renderReading(week,section);convertPlainMath(body)}
   const target=document.getElementById('slide-'+page);
   if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'start'});return}
  }
  location.assign('lectures/'+lectureFiles[week]+'#page='+page);
  return;
 }
 if(!e.target.matches('[data-key]'))return;
 const key=e.target.dataset.key;e.target.checked?completed.add(key):completed.delete(key);
 document.querySelectorAll('[data-key="'+CSS.escape(key)+'"]').forEach(input=>input.checked=e.target.checked);
 try{localStorage.setItem(storageKey,JSON.stringify([...completed]))}catch{if(!document.querySelector('.storage-warning'))document.querySelector('.readbar').insertAdjacentHTML('afterend','<p class="storage-warning">此瀏覽器無法儲存進度，勾選僅保留於本次閱讀。</p>')}
 document.dispatchEvent(new CustomEvent('dm-local-state-change',{detail:{key:storageKey,value:JSON.stringify([...completed])}}));
 rail(weekNumber());
});
document.addEventListener('submit',e=>{
 if(e.target.matches('.algorithm-exercise')){
  e.preventDefault();const f=e.target,item=algorithmExercises[Number(f.dataset.algorithmExercise)],out=f.querySelector('output'),right=checkAlgorithmExercise(item,f.elements.answer.value);
  out.className=right?'correct':'incorrect';out.textContent=right?'答對了。可展開完整解析核對每一步。':'尚未完全正確。參考答案：'+item.answer+'。可展開完整解析找出差異。';return;
 }
 if(!e.target.matches('.drill'))return;
 e.preventDefault();const f=e.target,q=drills[f.dataset.week][Number(f.dataset.question)],v=answerValue(f.elements.answer.value),out=f.querySelector('output');
 if(!Number.isFinite(v)){out.textContent='請輸入有效數字、百分比或分數，例如 0.5、50% 或 1/2。';return}
 const right=Math.abs(v-q[3])<=0.000501;
 out.className=right?'correct':'incorrect';out.textContent=(right?'答對了。':'答錯了。')+q[4];convertPlainMath(out);
});
document.querySelector('nav').addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 const hash=a.hash;
 if(hash===location.hash)jump();
 const highlight=()=>{
  if(location.hash!==hash)return;
  const id=hash.split('/')[1];
  const container=id?document.getElementById(id):document.querySelector('.hero');
  const select=container?.querySelector('[data-page-picker], [data-week10-picker], [data-week10-overview]');
  if(!select)return;
  select.classList.remove('picker-highlight');
  void select.offsetWidth;
  select.classList.add('picker-highlight');
 };
 if(hash===location.hash)highlight();
 else window.addEventListener('hashchange',highlight,{once:true});
});
window.addEventListener('hashchange',showWeek);
showWeek();









