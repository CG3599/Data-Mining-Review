// Teacher-provided Week 13 exam outline, mapped to the physical lecture pages.
const teacherExamOutline = [
 ['Frequent Pattern Mining',['Frequent itemsets：Maximal、Closed','Apriori：Join Step、Prune Step','FP-Growth：Construct FP-tree、Mining FP-tree','Rule evaluation：Support、Confidence、Lift']],
 ['Classification',['Class labels','Decision Tree：best split、Information Gain、Gain Ratio、Gini impurity','Naïve Bayes：依屬性決定預測','Support Vector Machine：SVM objective','Ensemble：計算模型錯誤率（error rate）','Evaluation：Overfitting、Confusion Matrix、ROC curve']],
 ['Clustering',['Types of input matrix','K-means：properties and limitations','Hierarchical clustering：bottom-up（agglomerative）、linkage','DBSCAN：types of points']]
];

const teacherExamRanges = {
 4:[
  {start:2,end:12,label:'Frequent itemsets'},
  {start:13,end:20,label:'Rule evaluation：Support／Confidence'},
  {start:29,end:38,label:'Maximal／Closed'},
  {start:40,end:60,label:'Apriori：Join／Prune'}
 ],
 6:[
  {start:27,end:68,label:'FP-Growth：建立／探勘 FP-tree'},
  {start:72,end:80,label:'Rule evaluation：Lift'}
 ],
 7:[
  {start:5,end:16,label:'Class labels'},
  {start:17,end:71,label:'Decision Tree：best split／IG／Gain Ratio／Gini'},
  {start:75,end:92,label:'Naïve Bayes：依屬性決定預測'}
 ],
 9:[
  {start:29,end:38,label:'SVM objective'},
  {start:50,end:54,label:'Ensemble error rate'}
 ],
 10:[
  {file:'DM_week10',start:10,end:18,label:'Model overfitting'},
  {file:'DM_week10',start:24,end:41,label:'Confusion Matrix／ROC curve'}
 ],
 11:[
  {start:23,end:34,label:'Types of input matrix'},
  {start:37,end:50,label:'K-means：properties／limitations'},
  {start:59,end:73,label:'Hierarchical：agglomerative／linkage'}
 ],
 12:[{start:24,end:28,label:'DBSCAN：core／border／noise'}]
};

const teacherExamExtra = {};
const scopeEscape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

function teacherRangesForPage(week,page,file){
 return (teacherExamRanges[week]||[]).filter(r=>(!r.file||r.file===file)&&page>=r.start&&page<=r.end);
}
function teacherExamPageBadge(week,page,file){
 const ranges=teacherRangesForPage(week,page,file);
 if(!ranges.length)return '';
 return '<div class="teacher-exam-page" role="note" aria-label="老師指定考試範圍"><strong>老師指定考試範圍</strong><span>'+ranges.map(r=>scopeEscape(r.label)).join('；')+'</span></div>';
}
function teacherExamSectionInfo(week,section){
 const start=week===10?section.first:section.start,end=week===10?section.last:section.end,file=week===10?section.file:undefined;
 const ranges=(teacherExamRanges[week]||[]).filter(r=>(!r.file||r.file===file)&&r.start<=end&&r.end>=start);
 if(!ranges.length)return null;
 const parts=ranges.map(r=>{
  const a=Math.max(start,r.start),b=Math.min(end,r.end);
  return 'P. '+(a===b?a:a+'–'+b)+' · '+r.label;
 });
 return {label:parts.join('；'),ranges};
}
function teacherExamWeekNotice(week){
 const ranges=teacherExamRanges[week]||[];
 if(!ranges.length&&!teacherExamExtra[week])return '';
 const groups=ranges.map(r=>'<li><strong>'+(r.file==='DM_week10'?'分類實務講義 · ':'')+'P. '+(r.start===r.end?r.start:r.start+'–'+r.end)+'</strong> '+scopeEscape(r.label)+'</li>').join('');
 return '<section class="teacher-exam-week"><div><span class="teacher-exam-tag">老師指定考試範圍</span><ul>'+groups+(teacherExamExtra[week]?'<li>'+scopeEscape(teacherExamExtra[week])+'</li>':'')+'</ul></div><a href="exam.html#exam-0">查看完整考試範圍 →</a></section>';
}
function teacherExamOfficialPanel(){
 return '<section class="teacher-exam-official" aria-labelledby="teacher-exam-title"><div class="teacher-exam-tag">Week 13 · 老師公告</div><h2 id="teacher-exam-title">老師指定期中考範圍</h2><p>以下依老師提供的考試參考方向整理；網站中的講義頁面已用相同標記對照。</p><div class="teacher-exam-columns">'+teacherExamOutline.map(([title,items])=>'<section><h3>'+scopeEscape(title)+'</h3><ul>'+items.map(item=>'<li>'+scopeEscape(item)+'</li>').join('')+'</ul></section>').join('')+'</div></section>';
}
