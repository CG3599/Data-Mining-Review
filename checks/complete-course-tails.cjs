const fs=require('fs'),vm=require('vm'),assert=require('assert');
const code=fs.readFileSync('week-tail-notes.js','utf8')+'\n;globalThis.result={tailPages,tailSectionPlan,completedTailSections};';
const box={};vm.createContext(box);vm.runInContext(code,box);const x=box.result;
const expected={2:[81,111],4:[62,70],6:[68,82],7:[72,92],9:[66,67]};
let total=0;
for(const [week,[start,end]] of Object.entries(expected)){
 const pages=x.tailPages[week].map(p=>p[0]);
 assert.deepStrictEqual(Array.from(pages),Array.from({length:end-start+1},(_,i)=>start+i),`Week ${week} page coverage`);
 assert(x.tailPages[week].every(p=>p[1].trim()&&p[2].trim().length>45),`Week ${week} detailed content`);
 const sections=x.completedTailSections(Number(week));
 assert.strictEqual(sections[0].start,start);
 assert.strictEqual(sections.at(-1).end,end);
 assert(!sections.some(s=>s.title.includes('接續講義與複習')));
 total+=pages.length;
}
assert.strictEqual(total,78);
assert(x.tailPages[2].find(p=>p[0]===103)[2].includes('上下對調'));
assert(x.tailPages[7].find(p=>p[0]===90)[2].includes('0.02057'));
assert(x.tailPages[6].find(p=>p[0]===79)[2].includes('0.889'));
console.log(JSON.stringify({weeks:5,pages:total,sections:Object.values(x.tailSectionPlan).flat().length}));
