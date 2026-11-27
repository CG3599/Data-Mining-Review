const week12Ranges=[
 [1,7,'BIRCH 與 Clustering Feature 計算'],
 [8,13,'CF-tree：P1–P4 插入與葉分裂'],
 [14,18,'CF-tree：P5 插入與根分裂'],
 [19,23,'CF-tree 空間圖與全域分群'],
 [24,28,'密度式方法與 DBSCAN 點類型'],
 [29,34,'DBSCAN 可達性、演算法與參數'],
 [35,39,'OPTICS 距離、排序與低谷圖'],
 [40,45,'HDBSCAN 階層、穩定度與 EOM'],
 [46,51,'模糊分群與機率混合模型'],
 [52,55,'EM 演算法與完整計算'],
 [56,61,'分群評估與 Hopkins 統計量'],
 [62,64,'群數選擇與評估分類'],
 [65,67,'外部評估：Purity、RI 與 ARI'],
 [68,70,'內部評估與本週總整理']
];
function week12Sections(){return week12Ranges.map(([start,end,title])=>({start,end,title,range:'P. '+start+' – '+end,content:'',pages:dmW12Pages.filter(p=>p.page>=start&&p.page<=end)}));}
