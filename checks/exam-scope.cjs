const fs=require('fs'),vm=require('vm'),assert=require('assert');
const code=fs.readFileSync('exam-scope.js','utf8')+'\n;globalThis.result={teacherExamOutline,teacherExamRanges,teacherExamExtra,teacherRangesForPage,teacherExamPageBadge,teacherExamSectionInfo,teacherExamWeekNotice,teacherExamOfficialPanel};';
assert(!code.includes('<aside class="teacher-exam-page"'),'per-page exam marker must not use the globally fixed sidebar element');
const box={};vm.createContext(box);vm.runInContext(code,box);const x=box.result;
assert.strictEqual(x.teacherExamOutline.length,3);
for(const term of ['Maximal','Closed','Join Step','Prune Step','Construct FP-tree','Mining FP-tree','Lift','Class labels','Information Gain','Gain Ratio','Gini impurity','Naïve Bayes','SVM objective','error rate','Overfitting','Confusion Matrix','ROC curve','Types of input matrix','K-means','agglomerative','linkage','DBSCAN','types of points'])assert(x.teacherExamOfficialPanel().includes(term),term);
const totals={4:70,6:82,7:92,9:67,10:50,11:84,12:70};
for(const [week,ranges] of Object.entries(x.teacherExamRanges))for(const range of ranges){assert(range.start>=1);assert(range.end>=range.start);assert(range.end<=totals[week]);}
assert(x.teacherExamPageBadge(12,24).includes('DBSCAN'));
assert.strictEqual(x.teacherExamPageBadge(12,23),'');
assert(x.teacherExamPageBadge(10,25,'DM_week10').includes('Confusion'));
assert.strictEqual(x.teacherExamPageBadge(10,25,'DM_recommendation'),'');
assert(x.teacherExamPageBadge(7,90).includes('Naïve Bayes'));
assert(x.teacherExamPageBadge(6,79).includes('Lift'));
assert(x.teacherExamSectionInfo(11,{start:23,end:34}).label.includes('input matrix'));
assert(x.teacherExamWeekNotice(7).includes('Naïve Bayes'));
console.log(JSON.stringify({categories:3,weeks:Object.keys(x.teacherExamRanges).length,ranges:Object.values(x.teacherExamRanges).flat().length}));
