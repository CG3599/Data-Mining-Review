const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({drills:{},figures:{},document:{addEventListener(){}}});
for(const f of ['week11-pages','week11','week11-drills','week11-figures','week11-view'])vm.runInContext(fs.readFileSync(path.join(root,f+'.js'),'utf8'),ctx);
const pages=ctx.dmW11Pages,sections=vm.runInContext('week11Sections()',ctx),figs=vm.runInContext('week11Figures',ctx),katex=require(path.join(root,'katex.min.js'));
assert.deepEqual(Array.from(pages,p=>p.page),Array.from({length:84},(_,i)=>i+1));assert.deepEqual(Array.from(sections.flatMap(s=>s.pages),p=>p.page),Array.from(pages,p=>p.page));assert.equal(sections.length,12);
let formulas=0;for(const p of pages){assert(p.body.length>=100,'Brief page '+p.page);assert(!/[\uE200-\uE202]|&(?:lt|gt|amp);/.test(p.body));for(const m of p.body.matchAll(/\\\[([\s\S]*?)\\\]|\\\((.*?)\\\)/g)){katex.renderToString(m[1]??m[2],{throwOnError:true,strict:'ignore'});formulas++}assert(fs.existsSync(path.join(root,'figures/week11/DM_week11-'+p.page+'.webp')));}
const manifest=JSON.parse(fs.readFileSync(path.join(root,'week11-sources.json'),'utf8'));assert.equal(manifest.pages,84);assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'lectures/DM_week11.pdf'))).digest('hex'),manifest.sha256);
const expected=[10*9/2,2/5,1/3,Math.sqrt(13),2/3,(1+1+23/42)/3,11/3,100*3*4,9/14,1+0+7,26-20,5-1,3,9,24/4,20-2-2,5-1,10-1,3+2+2+8+8+7+4+1+3,4-1];
assert.equal(ctx.drills[11].length,20);ctx.drills[11].forEach((q,i)=>{assert(Math.abs(q[3]-expected[i])<1e-10);assert(pages.some(p=>p.page===q[0]));});assert.equal(Object.keys(figs).length,9);for(const f of Object.values(figs))assert(fs.existsSync(path.join(root,f.src)));
assert(vm.runInContext("week11LinkageResult('ward')",ctx).includes('ΔSSE=36'));
console.log(JSON.stringify({pages:84,sections:12,figures:9,exercises:20,formulas,pdfHash:'verified'}));
