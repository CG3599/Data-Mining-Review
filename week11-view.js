function renderWeek11Reading(s){
 return '<p><a class="lecture" href="lectures/DM_week11.pdf#page='+s.start+'" target="_blank" rel="noopener">對照原始講義 · '+s.range+' ↗</a></p><p class="source-note">依 DM_week11.pdf 實際頁序整理。自編例題、補充與教材排版辨析均於文內標示。</p>'+s.pages.map(p=>{
 const src='figures/week11/DM_week11-'+p.page+'.webp';
 return '<section class="lecture-page"><div class="page-target" id="slide-'+p.page+'" tabindex="-1">'+mathMarkdown('### 第 '+p.page+' 頁｜'+p.title)+'</div>'+teacherExamPageBadge(11,p.page)+noteButton(11,'slide-'+p.page,'第 '+p.page+' 頁筆記')+'<div class="page-source"><a href="lectures/DM_week11.pdf#page='+p.page+'" target="_blank" rel="noopener">對照 PDF 第 '+p.page+' 頁 ↗</a><a href="#week-11/slide-'+p.page+'">本頁連結</a></div>'+mathMarkdown(p.body)+week11Supplement(p.page)+(typeof algorithmExercisesAt==='function'?algorithmExercisesAt(11,p.page):'')+drills[11].filter(q=>q[0]===p.page).map(q=>drillForm(11,q)).join('')+'<details class="slide-original"><summary>展開原始投影片 · 第 '+p.page+' 頁</summary><a href="'+src+'" target="_blank" rel="noopener"><img loading="lazy" width="1248" height="702" src="'+src+'" alt="原始投影片，第 '+p.page+' 頁：'+escapeText(p.title)+'"></a></details></section>';
 }).join('');
}
function week11Supplement(page){
 const f=week11Figures[page];let result=f?'<figure class="diagram topic-example"><div class="kicker">'+escapeText(f.kind)+' · P. '+page+'</div><h4>'+escapeText(f.title)+'</h4><a href="'+f.src+'" target="_blank" rel="noopener"><img src="'+f.src+'" alt="'+escapeText(f.title)+'" loading="lazy"></a><figcaption>'+escapeText(f.caption)+' <a href="'+f.src+'" target="_blank" rel="noopener">放大圖解 ↗</a></figcaption></figure>':'';
 if(page===67)result+='<figure class="diagram linkage-demo"><div class="kicker">自編互動例</div><h4>相同兩群，換規則就有不同距離</h4><p>一維資料 A={0,2}、B={5,9}，使用絕對距離。</p><label class="page-picker">群間距離規則 <select data-linkage><option value="single">Single</option><option value="complete">Complete</option><option value="average">Average</option><option value="centroid">Centroid</option><option value="ward">Ward（SSE 增量）</option></select></label><div class="linkage-result" role="status">'+week11LinkageResult('single')+'</div></figure>';
 return result;
}
function week11LinkageResult(kind){
 const rows={single:['最小跨群距離','min(5,9,3,7) = 3'],complete:['最大跨群距離','max(5,9,3,7) = 9'],average:['平均跨群距離','(5+9+3+7)/4 = 6'],centroid:['中心距離','|1−7| = 6'],ward:['合併成本增加','合併中心為 4；合併 SSE=46，原 SSE=2+8=10，ΔSSE=36']};const r=rows[kind];return '<p><strong>'+r[0]+'</strong>：'+r[1]+'</p><p>Ward 比較的是平方誤差增量，與前四項的距離不是相同單位，不能只按數字大小判斷哪種方法較好。</p>';
}
document.addEventListener('change',e=>{if(e.target.matches('[data-linkage]'))e.target.closest('.linkage-demo').querySelector('.linkage-result').innerHTML=week11LinkageResult(e.target.value)});
function week11FigureIndex(){
 return '<details class="figure-index"><summary>輔助圖解與互動索引<span class="arrow">›</span></summary><ul>'+Object.entries(week11Figures).map(([p,f])=>'<li><a href="#week-11/slide-'+p+'">P. '+p+' · '+escapeText(f.title)+(p==='67'?'（含互動比較）':'')+'</a></li>').join('')+'</ul></details>';
}
function week11Overview(){return '<figure class="diagram"><div class="kicker">分群閱讀路線</div><p><strong>資料表示與距離 → 群的定義 → 分派／合併／切分 → 目標與限制</strong></p><p>先確定相似性的意義，再選擇演算法。點群的顏色是結果，距離、目標與更新規則才是解讀依據。</p></figure>';}
