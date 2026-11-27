const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');const ctx=vm.createContext({drills:{},figures:{},document:{addEventListener(){}},escapeText:s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),noteButton:()=>'',teacherExamPageBadge:()=>'',drillForm:()=>'',marked:require(path.join(root,'marked.js')),katex:require(path.join(root,'katex.min.js'))});
for(const name of ['week12-pages','week12','week12-drills','math-layout','week12-view'])vm.runInContext(fs.readFileSync(path.join(root,name+'.js'),'utf8'),ctx);
const pages=ctx.dmW12Pages,sections=vm.runInContext('week12Sections()',ctx);
assert.deepEqual(Array.from(pages,p=>p.page),Array.from({length:70},(_,i)=>i+1));
assert.deepEqual(Array.from(sections.flatMap(s=>s.pages),p=>p.page),Array.from(pages,p=>p.page));assert.equal(sections.length,14);
let formulas=0;for(const p of pages){assert(p.body.length>=90,'Short page '+p.page);for(const m of p.body.matchAll(/\\\[([\s\S]*?)\\\]|\\\((.*?)\\\)/g)){ctx.katex.renderToString(m[1]??m[2],{throwOnError:true,strict:'ignore'});formulas++;}assert(fs.existsSync(path.join(root,'figures/week12/DM_week12-'+p.page+'.webp')));}
for(const s of sections){ctx.section=s;const html=vm.runInContext('renderWeek12Reading(section)',ctx);assert(!/undefined|NaN|\[object Object\]|katex-error/.test(html));assert.equal((html.match(/class="lecture-page"/g)||[]).length,s.pages.length);}
const manifest=JSON.parse(fs.readFileSync(path.join(root,'week12-sources.json'),'utf8'));assert.equal(manifest.pages,70);assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'lectures/DM_week12.pdf'))).digest('hex'),manifest.sha256);
const expected=[91,5,1.6,Math.sqrt(6.4),1,3,4,4,3,.9740773,5,9/8,15,1/3,.8,1.5,Math.sqrt(2),13/18,10,6/11,.8,.5,3,.75,.5];assert.equal(ctx.drills[12].length,expected.length);ctx.drills[12].forEach((q,i)=>{assert(Math.abs(q[3]-expected[i])<1e-10);assert(pages.some(p=>p.page===q[0]));});
// The small-radius case has no cores; the larger radius must reconnect both grids.
const isolated=vm.runInContext('week12Dbscan(10,5)',ctx),normal=vm.runInContext('week12Dbscan(32,5)',ctx),joined=vm.runInContext('week12Dbscan(180,5)',ctx);
assert.equal(isolated.count,0);assert.equal(normal.count,2);assert.equal(joined.count,1);
for(const r of [isolated,normal,joined])assert(r.core.every((core,i)=>!core||r.labels[i]>=0));
assert(vm.runInContext('w12Silhouette(2,8)',ctx).includes('0.7500'));assert(vm.runInContext('w12Silhouette(8,2)',ctx).includes('-0.7500'));
console.log(JSON.stringify({pages:pages.length,sections:sections.length,exercises:expected.length,visuals:11,formulas,pdfHash:'verified',dbscan:'verified'}));
