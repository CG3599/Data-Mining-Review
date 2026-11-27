const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx={globalThis:null};ctx.globalThis=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync('algorithm-exercises.js','utf8'),ctx);
assert.equal(ctx.algorithmExercises.length,80);
assert.deepEqual({...ctx.algorithmExerciseCounts},{algorithm:40,structure:20,visual:20});
const limits={1:65,2:111,4:70,6:80,7:88,9:67,10:999,11:84,12:70};
for(const [i,e] of ctx.algorithmExercises.entries()){
 assert(limits[e.week]&&e.page>=1&&e.page<=limits[e.week],`invalid page at ${i}`);
 for(const key of ['topic','title','prompt','mode','answer','solution'])assert(String(e[key]||'').trim(),`missing ${key} at ${i}`);
 assert(['algorithm','structure','visual'].includes(e.kind),`invalid kind at ${i}`);
 assert(['ordered','set','choice','keywords'].includes(e.mode),`invalid mode at ${i}`);
}
for(const topic of ['Apriori','FP-Growth','Decision Tree','Naive Bayes','K-means','Hierarchical','DBSCAN','ROC'])assert(ctx.algorithmExercises.some(e=>e.topic===topic),`missing priority topic ${topic}`);
for(const topic of ['FP-Tree','Decision Tree','Dendrogram','MST','CF-Tree','Condensed Tree'])assert(ctx.algorithmExercises.some(e=>e.kind==='structure'&&e.topic===topic),`missing structure ${topic}`);
console.log('80 exercises verified: 40 algorithm, 20 structure, 20 graph/matrix; priority topics and pages passed.');
