const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert');

const expected={1:70,2:111,4:70,6:82,7:92,9:67};
const study=fs.readFileSync('study.js','utf8');
assert.match(study,/function originalSlideDetails/,'slide preview renderer exists');
assert.match(study,/if\(page\)html\+=originalSlideDetails/,'every parsed page gets a preview');
assert.match(study,/展開原始投影片 · 第/,'Week 10 disclosure wording is reused');

let total=0;
for(const [week,pages] of Object.entries(expected)){
 const directory=path.join('figures','slides','week'+week);
 const files=fs.readdirSync(directory).filter(file=>file.endsWith('.webp'));
 assert.equal(files.length,pages,'Week '+week+' preview count');
 for(let page=1;page<=pages;page++){
  const file=path.join(directory,page+'.webp');
  const data=fs.readFileSync(file);
  assert(data.length>1000,file+' is not empty');
  assert.equal(data.subarray(0,4).toString(),'RIFF',file+' has RIFF header');
  assert.equal(data.subarray(8,12).toString(),'WEBP',file+' has WEBP header');
 }
 total+=pages;
}
assert.equal(total,492);
console.log(JSON.stringify({weeks:6,slides:total,disclosure:'Week 10 design'}));
