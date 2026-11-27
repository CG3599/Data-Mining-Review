const week12Visuals={6:'CF 五點與群中心',18:'CF-tree 插入流程',28:'核心、邊界與雜訊',33:'DBSCAN 參數實驗',39:'OPTICS 低谷圖',45:'EOM 由下往上選群',55:'EM 責任值分配',61:'Hopkins 兩種距離',62:'Elbow 肘點實驗',66:'Purity 結果比較',69:'Silhouette 計算器'};
function renderWeek12Reading(s){
 return '<p><a class="lecture" href="lectures/DM_week12.pdf#page='+s.start+'" target="_blank" rel="noopener">對照原始講義 · '+s.range+'</a></p><p class="source-note">依原始 PDF 與<a href="https://chatgpt.com/share/6b095e97-2604-83ee-8b51-be4b266419f8" target="_blank" rel="noopener">指定分享整理</a>核對；補充範例、互動示意與教材辨析均於文內標示。</p>'+s.pages.map(p=>{
 const src='figures/week12/DM_week12-'+p.page+'.webp';
 return '<section class="lecture-page"><div class="page-target" id="slide-'+p.page+'" tabindex="-1">'+mathMarkdown('### 第 '+p.page+' 頁｜'+p.title)+'</div>'+teacherExamPageBadge(12,p.page)+noteButton(12,'slide-'+p.page,'第 '+p.page+' 頁筆記')+'<div class="page-source"><a href="lectures/DM_week12.pdf#page='+p.page+'" target="_blank" rel="noopener">對照 PDF 第 '+p.page+' 頁</a><a href="#week-12/slide-'+p.page+'">本頁連結</a></div>'+mathMarkdown(p.body)+week12Supplement(p.page)+(typeof algorithmExercisesAt==='function'?algorithmExercisesAt(12,p.page):'')+drills[12].filter(q=>q[0]===p.page).map(q=>drillForm(12,q)).join('')+'<details class="slide-original"><summary>展開原始投影片 · 第 '+p.page+' 頁</summary><a href="'+src+'" target="_blank" rel="noopener"><img loading="lazy" width="1248" height="702" src="'+src+'" alt="原始投影片，第 '+p.page+' 頁：'+escapeText(p.title)+'"></a></details></section>';
 }).join('');
}
function week12Overview(){return '<figure class="diagram"><div class="kicker">本週閱讀路線</div><p><strong>統計摘要（BIRCH） → 密度連通（DBSCAN／OPTICS／HDBSCAN） → 機率分配（GMM／EM） → 分群評估</strong></p><p>共 70 頁、14 個主題範圍。逐頁對照原圖，並以計算題與互動示範確認理解。</p></figure>';}
function week12FigureIndex(){return '<details class="figure-index"><summary>輔助圖解與互動索引<span class="arrow">›</span></summary><ul>'+Object.entries(week12Visuals).map(([p,t])=>'<li><a href="#week-12/slide-'+p+'">P. '+p+' · '+t+'</a></li>').join('')+'</ul></details>';}
function w12Svg(label,body,height=260){return '<svg viewBox="0 0 640 '+height+'" role="img" aria-label="'+label+'">'+body+'</svg>';}
function w12Text(x,y,text,color='#edf4ff'){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+color+';font-size:16px">'+text+'</text>';}
function w12Line(x1,y1,x2,y2){return '<path class="edge" d="M'+x1+' '+y1+' L'+x2+' '+y2+'"/>';}
function w12Node(x,y,text,selected=false){return '<rect x="'+(x-74)+'" y="'+(y-23)+'" width="148" height="46" rx="8" style="fill:'+(selected?'#245c57':'#183e68')+'"/>'+w12Text(x,y+5,text);}
function w12CfTree(step){
 const states=[
 ['P1：建立 CF1','Root／Leaf 1','CF1：P1'],
 ['P2：通過門檻，吸收','Root／Leaf 1','CF1：P1、P2'],
 ['P3：新增 CF2','Root／Leaf 1','CF1：P1、P2','CF2：P3'],
 ['P4：葉分裂','Root','Leaf 1：CF1、CF3','Leaf 2：CF2'],
 ['P5：葉與根分裂','Root','Non-leaf 1','Non-leaf 2']
 ];const s=states[step];let art=w12Text(320,24,s[0])+w12Node(320,70,s[1]);
 if(step<2)art+=w12Line(320,93,320,137)+w12Node(320,160,s[2]);
 else {art+=w12Line(320,93,180,137)+w12Line(320,93,460,137)+w12Node(180,160,s[2])+w12Node(460,160,s[3]);}
 if(step===3)art+=w12Text(180,220,'P1、P2、P4')+w12Text(460,220,'P3');
 if(step===4)art+=w12Line(180,183,100,237)+w12Line(180,183,290,237)+w12Line(460,183,510,237)+w12Node(100,260,'Leaf 1：CF1')+w12Node(290,260,'Leaf 2：CF2')+w12Node(510,260,'Leaf 3：CF3、4')+w12Text(100,310,'P1、P2')+w12Text(290,310,'P3')+w12Text(510,310,'P4、P5');
 return w12Svg('CF-tree 插入結構',art,step===4?340:250)+'<p>B=2、L=2；此圖重繪教材結構，不假設原圖未給出的精確座標。</p>';
}
const w12DbPoints=[...Array.from({length:25},(_,i)=>[110+(i%5)*16,62+Math.floor(i/5)*16]),...Array.from({length:25},(_,i)=>[330+(i%5)*23,82+Math.floor(i/5)*23]),[190,94],[468,128],[260,32],[560,220],[40,240]];
function week12Dbscan(eps,minPts){
 const near=w12DbPoints.map(p=>w12DbPoints.map((q,j)=>Math.hypot(p[0]-q[0],p[1]-q[1])<=eps?j:-1).filter(j=>j>=0));
 const core=near.map(v=>v.length>=minPts),labels=Array(w12DbPoints.length).fill(-1);let count=0;
 for(let i=0;i<labels.length;i++)if(core[i]&&labels[i]===-1){labels[i]=count;const queue=[i];for(let k=0;k<queue.length;k++)for(const j of near[queue[k]])if(labels[j]===-1){labels[j]=count;if(core[j])queue.push(j)}count++;}
 return {core,labels,count};
}
function w12DbResult(eps,minPts){
 const r=week12Dbscan(eps,minPts),colors=['#8ac6ff','#ffcd8e','#91dec4','#d8a8ff','#ffadad'];
 let art='<circle cx="142" cy="94" r="'+eps+'" style="fill:none;stroke:#8ac6ff;stroke-dasharray:5 4"/>';
 w12DbPoints.forEach(([x,y],i)=>{const color=r.labels[i]<0?'#8c97a6':colors[r.labels[i]%colors.length];art+='<circle cx="'+x+'" cy="'+y+'" r="'+(r.core[i]?6:4)+'" style="fill:'+color+';stroke:'+color+';opacity:'+(r.core[i]?1:.65)+'"/>';});
 return '<p>Eps='+eps+'；MinPts='+minPts+'；群數 '+r.count+'；核心 '+r.core.filter(Boolean).length+'；雜訊 '+r.labels.filter(v=>v<0).length+'</p>'+w12Svg('自編固定點群的 DBSCAN 結果',art,280)+'<p>大實心點：核心；同色小點：邊界；灰點：雜訊。虛線圓示意 Eps。鄰域包含自己；數值以此圖座標單位計算。</p>';
}
function w12Elbow(k){const values=[1200,620,320,250,210,185,168,155];let art=w12Line(50,210,610,210)+w12Line(50,20,50,210);const pts=values.map((v,i)=>[75+i*73,210-v/7]);art+='<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" style="fill:none;stroke:#8ac6ff;stroke-width:3"/>';pts.forEach(([x,y],i)=>{art+='<circle cx="'+x+'" cy="'+y+'" r="'+(i===k-1?8:4)+'" style="fill:'+(i===k-1?'#ffcd8e':'#8ac6ff')+'"/>'+w12Text(x,238,String(i+1));});return w12Svg('自編 SSE 肘點曲線，橫軸 K，縱軸 SSE',art)+'<p>K='+k+'；SSE='+values[k-1]+'；'+(k>1?'較前一個 K 減少 '+(values[k-2]-values[k-1]):'無前一個 K 可比較')+'。此為自編示意資料，K=3 後改善變小。</p>';}
function w12Silhouette(a,b){const score=Math.max(a,b)===0?0:(b-a)/Math.max(a,b);return '<p>s = ('+b+' − '+a+') / max('+a+', '+b+') = <strong>'+score.toFixed(4)+'</strong></p>'+w12Svg('輪廓係數在負一到一之間的位置',w12Line(60,50,580,50)+w12Text(60,85,'−1')+w12Text(320,85,'0')+w12Text(580,85,'+1')+'<circle cx="'+(320+260*score)+'" cy="50" r="9" style="fill:#ffcd8e"/>',110)+'<p>'+(score>0?'平均而言更靠近自己群。':score<0?'更靠近另一群，可能分錯。':'群內與外群距離相同；兩者皆零時以 0 示意。')+'</p>';}
function week12Supplement(page){
 if(!week12Visuals[page])return '';let body='';
 if(page===6){let art=w12Line(65,230,570,230)+w12Line(65,230,65,25);for(const [x,y] of [[3,4],[2,6],[4,5],[4,7],[3,8]]){const px=90+x*90,py=230-(y-3)*35;art+='<circle cx="'+px+'" cy="'+py+'" r="6"/>'+w12Text(px+35,py-8,'('+x+','+y+')');}const cx=90+3.2*90,cy=125;art+='<path d="M'+(cx-10)+' '+(cy-10)+' l20 20 m0 -20 l-20 20" style="stroke:#ffcd8e;stroke-width:4"/>'+w12Text(300,270,'藍點：教材五點；橘色 ×：中心 (3.2,6)');body=w12Svg('五點與平均中心',art,300);}
 if(page===18)body='<label class="page-picker">插入步驟 <select data-w12-cf>'+['P1','P2','P3','P4','P5'].map((v,i)=>'<option value="'+i+'" '+(i===4?'selected':'')+'>'+v+'</option>').join('')+'</select></label><div class="w12-result">'+w12CfTree(4)+'</div>';
 if(page===28)body=w12Svg('核心可擴張至邊界，邊界不能繼續擴張',w12Node(110,70,'A：核心',true)+w12Node(320,70,'B：邊界')+w12Node(530,70,'D：待判斷')+w12Line(184,70,246,70)+w12Text(215,45,'可達')+w12Line(394,70,456,70)+w12Text(425,45,'不可據此擴張')+w12Text(320,150,'若 D 非核心，且不在任何核心鄰域：雜訊'),190);
 if(page===33)body='<label class="page-picker">Eps <input type="range" min="10" max="180" value="32" step="1" data-w12-eps></label><label class="page-picker">MinPts <select data-w12-min>'+[3,4,5,7,10].map(v=>'<option '+(v===5?'selected':'')+'>'+v+'</option>').join('')+'</select></label><div class="w12-result" aria-live="polite">'+w12DbResult(32,5)+'</div>';
 if(page===39){const h=[8,2,1,1,2,1,8,3,2,2,3,2,9,2,2,1,2];body=w12Svg('OPTICS 示意：低谷對應群，高峰分隔群',h.map((v,i)=>'<rect x="'+(40+i*33)+'" y="'+(210-v*18)+'" width="23" height="'+v*18+'" style="fill:'+(i<6?'#91dec4':i<12?'#ffcd8e':'#8ac6ff')+';stroke:none"/>').join('')+w12Text(320,245,'橫軸：OPTICS 排序；縱軸：可達距離'),270)+'<p>自編低谷示意，非原圖精確數值。高低描述密度，不是原始座標高度。</p>';}
 if(page===45)body=w12Svg('EOM 保留 C D E',w12Line(320,68,180,105)+w12Line(320,68,470,105)+w12Line(180,151,90,205)+w12Line(180,151,285,205)+w12Node(320,45,'A：10')+w12Node(180,128,'B：5')+w12Node(470,128,'C：8',true)+w12Node(90,228,'D：3',true)+w12Node(285,228,'E：4',true),280)+'<p>綠色選中：C、D、E。先比較 3+4 與 5，再比較 7+8 與 10。</p>';
 if(page===55){body=w12Svg('EM 三點對 A B 的責任值',[1,.5,0].map((a,i)=>w12Text(75,45+i*65,['O1=2','O2=5','O3=8'][i])+'<rect x="150" y="'+(23+i*65)+'" width="'+(400*a)+'" height="32" style="fill:#8ac6ff;stroke:none"/><rect x="'+(150+400*a)+'" y="'+(23+i*65)+'" width="'+(400*(1-a))+'" height="32" style="fill:#ffcd8e;stroke:none"/>'+w12Text(350,46+i*65,'A '+a+' ／ B '+(1-a),'#08111d')).join('')+w12Text(320,240,'藍色：A；橘色：B；每列總和 = 1'),270);}
 if(page===61)body=w12Svg('Hopkins 距離總和',w12Text(100,55,'Σx = 1.3')+'<rect x="200" y="30" width="325" height="32" style="fill:#8ac6ff"/>'+w12Text(100,125,'Σy = 0.5')+'<rect x="200" y="100" width="125" height="32" style="fill:#ffcd8e"/>'+w12Text(320,190,'H = 1.3 / (1.3 + 0.5) ≈ 0.7222'),225);
 if(page===62)body='<label class="page-picker">群數 K <select data-w12-k>'+Array.from({length:8},(_,i)=>'<option '+(i===2?'selected':'')+'>'+(i+1)+'</option>').join('')+'</select></label><div class="w12-result">'+w12Elbow(3)+'</div>';
 if(page===66)body=w12Svg('純度比較 A 為 1 B 為 6/11',w12Text(85,65,'A：1.000')+'<rect x="180" y="40" width="400" height="35"/>'+w12Text(85,135,'B：0.545')+'<rect x="180" y="110" width="218" height="35" style="fill:#ffcd8e"/>'+w12Text(320,205,'A 將 G1 拆成兩群，純度 1 不代表分組完全一致'),240);
 if(page===69)body='<label class="page-picker">a：群內平均距離 <input type="range" min="0" max="12" step="0.5" value="2" data-w12-a></label><label class="page-picker">b：最近外群平均距離 <input type="range" min="0" max="12" step="0.5" value="8" data-w12-b></label><div class="w12-result" aria-live="polite">'+w12Silhouette(2,8)+'</div>';
 return '<figure class="diagram topic-example w12-widget"><div class="kicker">補充重繪／自編互動 · P. '+page+'</div><h4>'+week12Visuals[page]+'</h4>'+body+'</figure>';
}
function updateWeek12Widget(e){const el=e.target,box=el.closest('.w12-widget');if(!box)return;const result=box.querySelector('.w12-result');if(!result)return;
 if(el.matches('[data-w12-cf]'))result.innerHTML=w12CfTree(Number(el.value));
 if(el.matches('[data-w12-eps],[data-w12-min]'))result.innerHTML=w12DbResult(Number(box.querySelector('[data-w12-eps]').value),Number(box.querySelector('[data-w12-min]').value));
 if(el.matches('[data-w12-k]'))result.innerHTML=w12Elbow(Number(el.value));
 if(el.matches('[data-w12-a],[data-w12-b]'))result.innerHTML=w12Silhouette(Number(box.querySelector('[data-w12-a]').value),Number(box.querySelector('[data-w12-b]').value));
}
document.addEventListener('input',updateWeek12Widget);
document.addEventListener('change',updateWeek12Widget);
