// Physical PDF page ranges; original lecture and explanations stay aligned.
const week11Ranges=[
 [1,8,'分群導論與理想性質'],[9,22,'群的歧義、定義與應用'],
 [23,29,'資料表示與名目／二元差異'],[30,34,'數值、順序與混合距離'],
 [35,43,'分割式分群與 K-means 流程'],[44,53,'初始化、限制與 K-means++'],
 [54,58,'K-medoids、PAM 與其他代表點'],[59,66,'階層式分群與矩陣更新'],
 [67,73,'Linkage 與 Ward 計算'],[74,77,'分裂式與 Bisecting K-means'],
 [78,82,'最小生成樹與切邊分群'],[83,84,'方法限制與下週預告']
];
function week11Sections(){return week11Ranges.map(([start,end,title])=>({start,end,title,range:'P. '+start+' – '+end,content:'',pages:dmW11Pages.filter(p=>p.page>=start&&p.page<=end)}));}
