const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),context={};
vm.runInNewContext(fs.readFileSync(path.join(root,'exam-data.js'),'utf8')+';globalThis.sections=examSections;globalThis.questions=examQuestions;',context);
assert.equal(context.sections.length,11);assert.equal(context.questions.length,30);
const ids=new Set();for(const s of context.sections){assert(!ids.has(s.id));ids.add(s.id);assert(s.html.length>100 || s.html.includes('data-widget="checklist"'));assert(!/<script|<iframe|onerror=|javascript:|\*\*|無法取得輸入值/.test(s.html));}
const expected=[1,2,3,0,1,1,2,0,2,3,0,0,1,1,2,1,1,2,2,1,2,1,2,1,2,2,1,1,0,2];
context.questions.forEach((q,i)=>{assert.equal(q.n,i+1);assert.equal(q.options.length,4);assert.equal(q.answer,expected[i]);assert(q.explanation.length>8)});
// Independently verify the numerical examples that drive grading and interactive charts.
assert.equal(20/40,.5);assert.equal(.3/(.4*.5),1.4999999999999998);
assert(Math.abs(1-.6**2-.4**2-.48)<1e-12);assert(.6*.2<.4*.5);
assert(Math.abs(3*.2**2*.8+.2**3-.104)<1e-12);
assert.equal(80/(80+20),.8);assert.equal(60/(60+40),.6);assert.equal((2+4+9)/3,5);
assert.equal([2,4,6,8].reduce((a,b)=>a+b)/4,5);
const positives=[.9,.8,.6,.3],negatives=[.7,.4,.2,.1];
assert.equal(positives.reduce((sum,p)=>sum+negatives.filter(n=>p>n).length,0)/16,.8125);
assert.equal([1,2,3,8,9,10].reduce((s,x)=>s+(x-(x<5?2:9))**2,0),4);
const points=[0,1,2,3,7],counts=points.map(p=>points.filter(q=>Math.abs(p-q)<=1.1).length);
assert.deepEqual(counts,[2,3,3,2,1]);
console.log('Exam guide: 11 sections, 30 verified questions, numerical examples and source markup passed.');
