// Full-process exercises. Kinds: algorithm (40), structure (20), visual (20).
// Answers use ordered sequences, unordered sets, choices, or required keywords.
globalThis.algorithmExercises=[];
const ax=(week,page,kind,topic,title,prompt,mode,answer,solution,file)=>algorithmExercises.push({week,page,kind,topic,title,prompt,mode,answer,solution,file:file||''});
const A='algorithm',S='structure',V='visual';

// Algorithm step-by-step (40)
ax(2,83,A,'Binning','等頻分箱與平均平滑','將 4, 8, 9, 15, 21, 21 分成 3 個等頻箱（每箱 2 筆），再以各箱平均值平滑。請依箱序輸入平滑後序列。','ordered','6,6,12,12,21,21','①資料已排序。②分箱：(4,8)、(9,15)、(21,21)。③箱平均為 6、12、21。④答案：6,6,12,12,21,21。');
ax(4,33,A,'Apriori','Apriori 第一層','交易 T1={A,B,C}, T2={A,B}, T3={A,C}, T4={B,C}，minsup=2。輸入 L1（項目以逗號分隔）。','set','A,B,C','支持度 A=3、B=3、C=3，皆達 2，故 L1={A,B,C}。');
ax(4,38,A,'Apriori','Join 產生 C2','沿用上一題的 L1={A,B,C}，輸入 C2 的所有候選（項內用 +，候選用逗號）。','set','A+B,A+C,B+C','由所有 1-itemsets 兩兩連接：AB、AC、BC；k=2 時沒有非頻繁子集可剪。');
ax(4,44,A,'Apriori','計數與剪枝得到 L2','沿用四筆交易與 minsup=2，輸入 L2。','set','A+B,A+C,B+C','掃描後 sup(AB)=2、sup(AC)=2、sup(BC)=2，三者皆保留。');
ax(4,45,A,'Apriori','C3 與 L3','由 L2={AB,AC,BC} 產生並檢查 C3；輸入最後的 L3。','set','A+B+C','Join 得 ABC；其三個 2-子集皆在 L2，未被剪。sup(ABC)=1，低於題設 minsup=2，因此嚴格說 L3 應為空。','');
// Correct the intentionally checked target above to the final empty-set token.
algorithmExercises.at(-1).answer='空集合'; algorithmExercises.at(-1).solution='Join 得 ABC；三個 2-子集皆頻繁，所以進入 C3；但 sup(ABC)=1<2，故 L3=空集合。';
ax(6,14,A,'Apriori','候選剪枝','L2={AB,AC,BC,BD}。由 ABC、ABD、BCD 三個 C3 候選中，哪些通過 Apriori 子集剪枝？','set','A+B+C','ABC 的 AB、AC、BC 都在 L2；ABD 缺 AD，BCD 缺 CD，故只剩 ABC。');
ax(6,18,A,'DHP','雜湊桶剪枝','2-item 候選 AB,AC,AD,BC 的桶計數依序為 3,1,4,2，minsup=3。輸入可保留候選。','set','A+B,A+D','桶計數是支持度上界；AC 與 BC 的桶小於 3 必剪，AB、AD 才需正式計數。');
ax(6,22,A,'FP-Growth','建立 Header 排序','A:4, B:3, C:5, D:2，minsup=3。輸入頻繁項目的全域降冪順序；同支持度按字母。','ordered','C,A,B','先移除 D；支持度 5>4>3，順序 C,A,B。');
ax(6,34,A,'FP-Growth','交易重排與插入','Header 順序 C>A>B。交易 {A,B,C}、{A,C}、{B,C} 依序插入。輸入根節點第一層各節點與計數（格式 C:數字）。','set','C:3','三筆交易重排後都以 C 開頭，因此根下只有 C，計數 3；其下再分 A 與 B。');
ax(6,45,A,'FP-Growth','Conditional Pattern Base','FP-tree 中通往 B 的三條前綴路徑（不含 B）為 C A:2、C:1、A:1。輸入 B 的條件樣式基底（路徑:計數）。','set','C+A:2,C:1,A:1','沿 node-link 逐一回溯到根，刪除 B 本身，保留各前綴及 B 節點計數。');
ax(6,49,A,'FP-Growth','條件樹剪枝','沿用 B 的 CPB；條件 minsup=2。輸入條件樹保留的項目及條件支持度。','set','C:3,A:3','條件計數 C=2+1=3；A=2+1=3，皆保留；接著依條件支持度排序建立 B 的 conditional FP-tree。');
ax(7,22,A,'Decision Tree','ID3 根節點選擇','候選屬性 Weather 的 Gain=0.247、Wind=0.048、Humidity=0.152。ID3 根節點選哪個？','choice','Weather','ID3 取 Information Gain 最大者；0.247 最大，因此選 Weather。');
ax(7,46,A,'Decision Tree','遞迴分割','根為 Weather；Sunny 子集的 Humidity Gain=0.971、Wind Gain=0.020。輸入 Sunny 分支下一個節點。','choice','Humidity','只在 Sunny 子集重算，Humidity 的 Gain 最大，故用它分割；不能沿用全資料的 Gain。');
ax(7,55,A,'Decision Tree','Gini 最佳切點','排序值 1,2,3,8，標籤 N,N,Y,Y。候選切點 1.5、2.5、5.5，輸入使加權 Gini 最小的切點。','choice','2.5','2.5 左側全 N、右側全 Y，加權 Gini=0；其他切點至少一側混雜。');
ax(7,57,A,'Decision Tree','剪枝判斷','子樹驗證錯誤 3/20，改成葉節點錯誤 2/20。Reduced-error pruning 應採取哪個動作？','choice','剪枝','葉節點錯誤較低，替換子樹可改善驗證表現，因此剪枝。');
ax(7,68,A,'Naive Bayes','未平滑分類','P(Y)=P(N)=0.5；P(Red|Y)=0.8、P(Small|Y)=0.5；P(Red|N)=0.2、P(Small|N)=0.6。輸入 MAP 類別。','choice','Y','未正規化分數：Y=0.5×0.8×0.5=0.20；N=0.5×0.2×0.6=0.06，選 Y。');
ax(7,73,A,'Naive Bayes','Laplace 平滑','某類別有 3 筆，二元屬性 Red 出現 0 次。用 add-one 平滑，輸入 P(Red|類別) 的分數。','choice','1/5','二元屬性有 2 種可能，(0+1)/(3+2)=1/5。');
ax(9,11,A,'K-NN','距離、排序、投票','訓練點 A0(N)、A2(N)、A5(Y)、A6(Y)，查詢 x=4，k=3。輸入由近到遠的點名。','ordered','A5,A2,A6','距離依序：A5=1、A2=2、A6=2、A0=4；同距離依題目列序，三鄰居 Y,N,Y，預測 Y。');
ax(9,36,A,'SVM','決策函數分類','線性 SVM f(x)=2x1−x2−1。對 x=(2,1)，輸入預測符號。','choice','+1','f=4−1−1=2>0，故預測 +1。');
ax(9,45,A,'SVM','Margin 比較','兩個可分超平面法向量長度分別為 ||w1||=2、||w2||=4，皆用 canonical scaling。輸入 margin 較大的模型。','choice','w1','幾何 margin=2/||w||；w1 為 1，w2 為 0.5，選 w1。');
ax(9,57,A,'Ensemble','多數決','五個分類器預測 A,A,B,A,B。輸入集成結果。','choice','A','A 有 3 票、B 有 2 票，多數決為 A。');
ax(9,62,A,'AdaBoost','弱分類器權重','加權錯誤率 e=0.2，α=0.5 ln((1−e)/e)。輸入 α（小數三位）。','choice','0.693','α=0.5 ln(4)=0.6931。錯分樣本下一輪相對權重提高。');
ax(9,63,A,'AdaBoost','樣本權重更新','α=ln 2。某正確樣本舊權重 0.2、錯誤樣本舊權重 0.1；未正規化更新後兩者權重依序為？','ordered','0.1,0.2','正確乘 e^(−α)=1/2 得 0.1；錯誤乘 e^α=2 得 0.2。');
ax(10,29,A,'ROC','Threshold 掃描','分數與標籤：0.9(+),0.8(−),0.7(+),0.4(−)。門檻由高往低，每納入一筆後輸入 (TP,FP) 序列。','ordered','1:0,1:1,2:1,2:2','按分數降冪逐筆加入：正例使 TP+1，負例使 FP+1，得到 (1,0)→(1,1)→(2,1)→(2,2)。', 'DM_week10');
ax(10,30,A,'ROC','AUC 梯形累積','ROC 點為 (0,0),(0,0.5),(0.5,0.5),(0.5,1),(1,1)。輸入 AUC。','choice','0.75','水平區段面積 0.5×0.5=0.25 與 0.5×1=0.5；垂直段寬 0，合計 0.75。','DM_week10');
ax(10,43,A,'Collaborative Filtering','鄰居加權預測','使用者均值 3；兩鄰居相似度 0.8、0.2，評分偏差 +1、−2。以相似度絕對值和正規化，輸入預測評分。','choice','3.4','3+(0.8×1+0.2×−2)/(0.8+0.2)=3.4。','DM_recommendation');
ax(10,48,A,'Collaborative Filtering','Top-k 選鄰居','與目標使用者的相似度：A=.9、B=−.8、C=.4、D=.7。若取正相似度最高 2 人，輸入人名。','set','A,D','先排除負相似度 B，再由 .9、.7、.4 取 A、D。','DM_recommendation');
ax(10,48,A,'LTM','線性門檻擴散','路徑 A—B—C，門檻皆 0.5，邊權 1；t0 僅 A 活化，已活化不復原。輸入 t0,t1,t2 的活化集合。','ordered','A,A+B,A+B+C','t1：B 收到 A 的權重 1≥.5；t2：C 收到 B 的 1≥.5，故逐輪擴散。','DM_social_network');
ax(11,42,A,'K-means','完整迭代','X={1,2,3,8,9}，K=2，初始中心 1、3；平手給第一群。輸入每輪更新後中心，直到收斂（每輪格式 c1:c2）。','ordered','1.5:6.667,2:8.5,2:8.5','輪1 群 {1,2}/{3,8,9}→(1.5,6.667)；輪2 {1,2,3}/{8,9}→(2,8.5)；輪3 分配不變，收斂。');
ax(11,46,A,'K-means','最終 SSE','沿用最終群 {1,2,3}、{8,9} 與中心 2、8.5。輸入 SSE。','choice','2.5','第一群 SSE=1+0+1=2；第二群=.25+.25=.5；總計 2.5。');
ax(11,54,A,'PAM','Medoid 交換','資料 0,2,9,10，現 medoids 0,9，總成本 3。交換 0→2 後計算新成本並判斷接受／拒絕（輸入 新成本,動作）。','ordered','3,拒絕','新 medoids 2,9：距離成本 2+0+0+1=3；未嚴格改善，所以拒絕。');
ax(11,62,A,'Hierarchical','Single linkage 合併序列','距離 AB=2, AC=6, AD=10, BC=5, BD=9, CD=4。Single linkage 依序輸入前兩次合併。','ordered','A+B,C+D','最短 AB=2 先合併；更新 d(AB,C)=min(6,5)=5、d(AB,D)=9，剩餘最短 CD=4。');
ax(11,68,A,'Hierarchical','Complete linkage 更新','A,B 先合併；AC=6、BC=5、AD=10、BD=9。輸入 d(AB,C),d(AB,D)。','ordered','6,10','Complete linkage 取跨群最大值：max(6,5)=6；max(10,9)=10。');
ax(11,73,A,'Hierarchical','Ward 合併選擇','候選合併的 ΔSSE：AB=2、AC=5、BC=3。輸入下一次合併。','choice','A+B','Ward 每步選 ΔSSE 最小者，因此合併 AB。');
ax(11,78,A,'MST','Kruskal 選邊','邊 AB1, BC2, AC3, CD4, BD5。輸入 Kruskal 選取順序。','ordered','AB,BC,CD','按權重：AB、BC；AC 會與 AB,BC 成環所以略過；再選 CD，已取得 |V|−1=3 邊。');
ax(12,16,A,'BIRCH','CF-tree 插入','葉中 CF1 中心(0,0)、CF2 中心(10,0)，新點(2,0)，以最近中心選 entry。輸入選到的 entry。','choice','CF1','到 CF1 距離 2、到 CF2 距離 8，先嘗試吸收至 CF1，再檢查 threshold。');
ax(12,31,A,'DBSCAN','密度擴張','ε=1.1、MinPts=2（含自身），一維點 A=0,B=1,C=3。輸入 Core 點集合。','set','A,B','A 鄰域 {A,B}、B 鄰域 {A,B}，皆達 2；C 只有自己，非 core。');
ax(12,38,A,'OPTICS','種子佇列更新','CoreDist(A)=2，A 到 B,C 的距離為 1,4。輸入從 A 更新出的 RD(B),RD(C)。','ordered','2,4','RD(q|A)=max(CoreDist(A),d(A,q))，所以 max(2,1)=2、max(2,4)=4。');
ax(12,44,A,'HDBSCAN','EOM 選群','父群 P stability=9；子群 C1=6、C2=5。輸入 EOM 選擇。','set','C1,C2','子群穩定度和 11>父群 9，因此選兩個子群，不選 P。');
ax(12,55,A,'EM','一次 E/M step','兩點 x=0,10；對分量 A 的 responsibility 為 .8,.2。輸入更新後 μA。','choice','2','μA=(.8×0+.2×10)/(.8+.2)=2；responsibility 作為軟權重。');

// Tree / structure construction (20)
ax(4,28,S,'Itemset Lattice','項目集格狀結構','I={A,B,C}。輸入格狀結構第 0、1、2、3 層的節點數。','ordered','1,3,3,1','各層為組合數 C(3,k)：1、3、3、1；層間連到只多一項的超集合。');
ax(4,49,S,'Hash Tree','候選 Hash Tree','C3={ABC,ABD,ACE,BCE}，根以第一項分桶 A/B/C。輸入 A 桶與 B 桶的候選集合（格式 A:...;B:...）。','ordered','A:ABC+ABD+ACE,B:BCE','前三個第一項為 A；BCE 第一項為 B；C 桶空。');
ax(6,34,S,'FP-Tree','FP-tree 完整建樹','Header C>A>B；插入 CAB、CA、CB。輸入樹的路徑與計數（路徑用 >）。','set','C:3>C+A:2>C+A+B:1,C:3>C+B:1','三筆共享 C:3；前兩筆共享 C-A:2，其中第一筆再接 B:1；第三筆建立 C-B:1。');
ax(6,45,S,'Conditional FP-Tree','B 的條件樹','B 的 CPB 為 CA:2、C:1、A:1，條件 minsup=2，排序 C>A。輸入條件 FP-tree 路徑。','set','C:3>C+A:2,A:1','插入 CA:2 得 C:2-A:2；插入 C:1 使 C:3；插入 A:1 在根下另建 A:1。');
ax(6,49,S,'FP-Tree','Node-link 串接','樹中 B 節點依 DFS 出現於路徑 C-A-B、C-B、A-B。輸入 header B 的 node-link 順序。','ordered','C>A>B,C>B,A>B','Header table 以 node-link 串起同名節點；依題設 DFS 次序連接三個 B。');
ax(7,46,S,'Decision Tree','ID3 建樹','資料規則：Weather=Rain 全為 N；Sunny 時 Humidity=High 為 N、Normal 為 Y。輸入三條根到葉規則。','set','Weather=Rain>N,Weather=Sunny+Humidity=High>N,Weather=Sunny+Humidity=Normal>Y','根用 Weather；Rain 已純；Sunny 再依 Humidity 分裂成兩個純葉。');
ax(7,55,S,'Decision Tree','CART 二元樹','x≤2 全 N、x>2 全 Y。輸入根節點與左右葉（格式 根;左;右）。','ordered','x<=2,N,Y','切點 2 使左右皆純；CART 建立二元分支，左 N、右 Y。');
ax(7,57,S,'Decision Tree','悲觀剪枝後結構','子樹根 A 有兩個葉 N、Y；剪枝評估決定以多數類 N 取代。輸入剪枝後樹。','choice','單一葉N','移除 A 與兩個子葉，以該節點訓練資料的多數類 N 作為單一葉。');
ax(11,62,S,'Dendrogram','Single-link Dendrogram','合併 AB@2、CD@4、ABCD@5。輸入由低到高的樹節點標記。','ordered','A+B@2,C+D@4,AB+CD@5','葉 A/B 在高度2合併，C/D 在4合併，兩大群在5合併；高度就是 linkage distance。');
ax(11,68,S,'Dendrogram','Complete-link Dendrogram','A,B@2；AB,C@6；ABC,D@10。輸入根節點高度。','choice','10','最後一次合併發生於 complete-link distance 10，所以 dendrogram 根高度為 10。');
ax(11,71,S,'Dendrogram','Average-link 樹','AB@2，CD@4，AB 與 CD 的四個跨群距離 6,8,5,7。輸入最終合併高度。','choice','6.5','平均=(6+8+5+7)/4=6.5，故最終橫線畫在 6.5。');
ax(11,73,S,'Dendrogram','Ward 樹高度','Ward 的三次 ΔSSE 為 1、3、8。若高度採累積 SSE，輸入三個節點高度。','ordered','1,4,12','累積 SSE：1、1+3=4、4+8=12；必須先確認教材高度定義是 Δ 或累積值。');
ax(11,78,S,'MST','Kruskal 建 MST','四點邊 AB1,BC2,AC3,CD4,BD5。輸入 MST 邊集合。','set','AB,BC,CD','AB、BC 後 AC 成環跳過，再用 CD 接入 D；共 3 邊且連通。');
ax(11,79,S,'MST','Prim 建 MST','從 A 起；邊 AB1,AC4,BC2,BD6,CD3。輸入選邊順序。','ordered','AB,BC,CD','從 A 先選 AB1；跨割邊最小 BC2；再選 CD3 接入 D。');
ax(11,82,S,'MST Clustering','切 MST 成群','MST 路徑 A-B(1)-C(7)-D(2)-E(8)-F(1)，切兩條最大邊得到 3 群。輸入群集合。','set','A+B,C+D,E+F','刪除 DE=8 與 BC=7，剩三個連通分量 {A,B}、{C,D}、{E,F}。');
ax(12,11,S,'CF-Tree','葉節點分裂','葉容量 L=2，原 entries A,B；插入 C 後以最遠 pair A,C 作種子，B 靠 A。輸入兩個新葉。','set','A+B,C','分裂以 A、C 為種子；依題設 B 靠 A，因此新葉為 {A,B} 與 {C}。');
ax(12,17,S,'CF-Tree','根節點分裂','根容量 B=2，分裂後三個子葉 L1,L2,L3；L1,L2 最近。輸入新根的兩個子樹。','set','L1+L2,L3','先把最近的 L1、L2 配到同一側，L3 另一側；建立新根連向兩個內部節點。');
ax(12,23,S,'CF-Tree','完整摘要樹','葉 entries E1(n=2)、E2(n=3) 同葉；E3(n=4) 另一葉。輸入根的兩個 CF 計數。','set','5,4','父 CF 等於子 entries 相加；第一葉 N=2+3=5，第二葉 N=4。');
ax(12,43,S,'Condensed Tree','凝縮樹剪枝','min_cluster_size=3。節點 P 分成 C1(size4) 與 C2(size2)，C2 應視為點離開。輸入保留的群節點。','set','P,C1','C1 達最小群大小而保留；C2 太小不成為群分支，其點記錄為從 P 離開。');
ax(12,45,S,'Condensed Tree','EOM 樹選擇','根 R 下有 A(stability10)、B(8)；A 下 A1(7)、A2(6)。輸入最終選群。','set','A1,A2,B','A1+A2=13>A=10，所以 A 子樹選 A1,A2；B 無更優子群保留 B。');

// Graph / matrix exercises (20)
ax(2,60,V,'Covariance Matrix','填入共變異數矩陣','Var(X)=4、Var(Y)=9、Cov(X,Y)=−2。輸入矩陣逐列值。','ordered','4,-2,-2,9','Σ 對角線是變異數，非對角線對稱，故 [[4,−2],[−2,9]]。');
ax(2,62,V,'Contingency Matrix','卡方期望矩陣','2×2 表列總和 30,70；欄總和 40,60；N=100。輸入四格期望次數逐列。','ordered','12,18,28,42','Eij=列總×欄總/N，得到 12、18、28、42。');
ax(4,28,V,'Itemset Graph','支持度反單調圖','若 ABC 不頻繁，從 ABC 向上的超集合 ABCD、ABCE 是否仍需計數？','choice','不需要','Apriori 反單調性：不頻繁集合的所有超集合必不頻繁，可整個上方子圖剪除。');
ax(4,35,V,'Support Matrix','交易—項目矩陣','T1=AB,T2=AC,T3=ABC。輸入 A,B,C 的欄和。','ordered','3,2,2','建立 0/1 矩陣後逐欄加總：A 三次，B 兩次，C 兩次。');
ax(6,18,V,'Hash Bucket Matrix','DHP 桶表','h(AB)=0,h(AC)=1,h(BC)=0；交易 AB、ABC。輸入兩桶計數 bucket0,bucket1。','ordered','3,1','AB 交易貢獻桶0一次；ABC 產生 AB、AC、BC，桶0再二次、桶1一次，合計 3,1。');
ax(6,47,V,'FP Header Table','Header 計數表','FP-tree 節點 A 計數 2、1；B 計數 1、2、1。輸入 header A,B 支持度。','ordered','3,4','沿各 item 的 node-link 加總節點計數：A=3、B=4。');
ax(7,46,V,'Confusion Matrix','決策樹混淆矩陣','真實 Y 的預測為 Y,Y,N；真實 N 的預測為 Y,N,N。輸入 TP,FN,FP,TN。','ordered','2,1,1,2','按真實列、預測欄整理：Y→Y 2、Y→N 1、N→Y 1、N→N 2。');
ax(7,68,V,'Probability Table','Naive Bayes 表格','類 Y 有 4 筆：Red 3、Blue 1；類 N 有 6 筆：Red 2、Blue 4。輸入 P(Red|Y),P(Red|N)。','ordered','3/4,1/3','按類別欄內正規化：3/4 與 2/6=1/3。');
ax(9,12,V,'Distance Matrix','k-NN 距離矩陣','一維點 A=0,B=2,Q=1。輸入對稱距離矩陣上三角 AB,AQ,BQ。','ordered','2,1,1','絕對距離：|0−2|=2、|0−1|=1、|2−1|=1；矩陣對角為0且對稱。');
ax(9,36,V,'Margin Plot','SVM 圖上判斷','分隔線 x=0，margin 線 x=−1 與 x=1。點 P=(2,0) 位於哪一側且是否在 margin 外？','keywords','正側,外','x=2>0 在正側，且 |x|=2>1，落在 margin 外。');
ax(9,57,V,'Vote Matrix','集成投票矩陣','三模型對樣本 S1 投 A,B,A；S2 投 B,B,A。輸入 S1,S2 最終類別。','ordered','A,B','逐欄多數決：S1 的 A 2票；S2 的 B 2票。');
ax(10,29,V,'ROC Table','混淆矩陣到 ROC 點','TP=3,FN=1,FP=2,TN=4。輸入 FPR,TPR（分數）。','ordered','1/3,3/4','FPR=FP/(FP+TN)=2/6=1/3；TPR=TP/(TP+FN)=3/4。','DM_week10');
ax(10,30,V,'ROC Curve','比較 ROC 點','模型 A 點 (FPR=.2,TPR=.8)，B 點 (.3,.8)。在相同 TPR 下哪個較佳？','choice','A','TPR 相同時 FPR 越低越好，A 更靠左。','DM_week10');
ax(10,40,V,'Similarity Matrix','使用者相似度矩陣','sim(A,B)=.8、sim(A,C)=−.2、sim(B,C)=.1。輸入 3×3 矩陣逐列。','ordered','1,.8,-.2,.8,1,.1,-.2,.1,1','相似度矩陣對稱且自身相似度為1，依給定三個非對角元素鏡射。','DM_recommendation');
ax(10,50,V,'Adjacency Matrix','社群鄰接矩陣','無向邊 AB、BC，節點順序 A,B,C。輸入矩陣逐列。','ordered','0,1,0,1,0,1,0,1,0','無向矩陣對稱；有邊填1、無自環對角填0。','DM_social_network');
ax(11,34,V,'Distance Matrix','Gower 距離矩陣','三點兩兩距離 dAB=.2,dAC=.8,dBC=.6。輸入完整 3×3 矩陣逐列。','ordered','0,.2,.8,.2,0,.6,.8,.6,0','差異矩陣對稱、對角為0，把三個距離填入對稱位置。');
ax(11,68,V,'Linkage Matrix','合併後距離矩陣','Single linkage：dAB=2 先合併，dAC=6,dBC=5,dAD=10,dBD=9,dCD=4。輸入 AB,C,D 的上三角距離。','ordered','5,9,4','d(AB,C)=min(6,5)=5；d(AB,D)=min(10,9)=9；d(C,D)=4。');
ax(11,78,V,'Weighted Graph','MST 圖剪環','目前已選 AB、BC；候選 AC、CD。哪條邊會因成環被略過？','choice','AC','AB+BC 已連通 A 到 C，再加 AC 形成三角環；CD 則接入新節點 D。');
ax(12,31,V,'Neighborhood Graph','DBSCAN ε-neighborhood graph','一維 A=0,B=1,C=2.4，ε=1.5。輸入無向邊集合。','set','AB,BC','AB距1、BC距1.4 連邊；AC距2.4不連。');
ax(12,41,V,'Mutual Reachability Matrix','相互可達矩陣','core(A)=2,core(B)=3,d(A,B)=1。輸入 2×2 矩陣逐列（對角採各點 core distance）。','ordered','2,3,3,3','非對角 mreach=max(2,3,1)=3；依題設對角分別記 core distance 2、3。');

globalThis.algorithmExerciseCounts=algorithmExercises.reduce((m,e)=>(m[e.kind]=(m[e.kind]||0)+1,m),{});
