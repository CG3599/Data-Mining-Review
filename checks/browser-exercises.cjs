const {chromium}=require('playwright');
const assert=require('assert');
const base='file:///C:/Users/user/Documents/ChatGPT/Data%20Mining/repository/index.html';
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--allow-file-access-from-files']}),page=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'#week-6/slide-34');await page.locator('#p27').waitFor();await page.locator('#p27').evaluate(e=>e.open=true);
 const fp=page.locator('.algorithm-exercise').filter({hasText:'FP-tree 完整建樹'});await fp.waitFor();await fp.locator('textarea').fill('C:3>C+A:2>C+A+B:1, C:3>C+B:1');await fp.locator('button').click();assert.match(await fp.locator('output').textContent(),/答對了/);await fp.locator('textarea').fill('wrong');await fp.locator('button').click();assert.match(await fp.locator('output').textContent(),/尚未完全正確/);
 await page.goto(base+'#week-11/slide-78');await page.locator('#p78').evaluate(e=>e.open=true);const mst=page.locator('.algorithm-exercise').filter({hasText:'MST｜Kruskal 建 MST'});await mst.waitFor();await mst.locator('textarea').fill('CD, AB, BC');await mst.locator('button').click();assert.match(await mst.locator('output').textContent(),/答對了/);
 await page.setViewportSize({width:390,height:844});await page.goto(base+'#week-12/slide-43');await page.locator('#p40').evaluate(e=>e.open=true);await page.locator('.algorithm-exercise').first().waitFor();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth),false);assert.equal(errors.length,0,errors.join('\n'));
 console.log('Browser exercises: ordered/set checking, incorrect feedback, deep links and 390px mobile layout passed.');await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
