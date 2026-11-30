// Completed lecture pages that were missing from the original imported notes.
const tailPages={
2:[
[81,'Data Cleaning（資料清理）',String.raw`真實資料常因儀器、人為輸入、軟體或傳輸失敗而變髒。教材分成四類：Incomplete（缺值）、Noisy（隨機誤差或離群）、Inconsistent（編碼或欄位互相矛盾），以及 Intentional（刻意用不合理值掩飾缺漏，例如大量生日都填 2/29）。處理前要先辨認問題類型；不尋常的值也可能是真實而重要的異常。`],
[82,'Missing Data（遺漏資料）',String.raw`缺漏可能發生在單一屬性，也可能整筆紀錄都不存在。常見原因包括設備失效、漏填、驗證後刪除、原本沒有蒐集，以及傳輸或紀錄系統失敗。重要觀念是先問「為什麼缺」，再選擇刪除或補值；不同缺漏原因用同一方法處理，可能引入偏差。`],
[83,'遺漏值處理：刪除與人工補值',String.raw`刪除紀錄適合缺漏比例很小、近似隨機，而且刪除不會嚴重改變族群分布的情況。領域專家人工補值可能較準確，但耗時、主觀，無法擴展到大型資料。若少數族群特別容易缺漏，直接刪除會低估該族群。`],
[84,'遺漏值處理：自動補值',String.raw`自動方法包括填入常數 unknown、數值用平均數或中位數、類別用眾數、在有意義的群組內補值，以及用迴歸、決策樹或 k-NN 預測。

**避免資料洩漏：補值參數只能由訓練集估計，再套用到驗證集與測試集。**`],
[85,'Noisy Data（雜訊資料）',String.raw`教材用下式描述觀測值：

\[\text{Observed value}=\text{True value}+\text{Noise}\]

雜訊可能來自環境干擾、輸入或傳輸錯誤，以及量測精度限制。溫度序列 25.1、25.0、79.8、25.2 中的 79.8 很可疑，但仍需搭配設備與情境判斷。`],
[86,'如何處理雜訊',String.raw`Binning 先排序分箱，再以箱內平均數、中位數或邊界平滑；Clustering 找出不明顯屬於任何群的潛在離群點；Regression 擬合趨勢，利用大殘差找異常。三者分別從局部平滑、資料密度與偏離趨勢的角度處理。`],
[87,'Equal-width 與 Equal-frequency 分箱',String.raw`等寬分箱把範圍切成 \(N\) 個同寬區間：

\[w=\frac{\max(X)-\min(X)}{N}\]

它容易受離群值與偏態影響。等頻分箱先排序，讓每箱約有相同筆數；每箱寬度可能差很多，而且相近數值可能被邊界分開。`],
[88,'Binning 計算範例',String.raw`資料 4, 8, 9, 15, 21, 21, 24, 25, 26, 28, 29, 34 等頻分三箱，每箱四筆。以平均數平滑後約為 9、23、29；以邊界平滑時，每個值改成該箱最近的最小或最大值，例如第一箱變成 4, 4, 4, 15。`],
[89,'Data Integration（資料整合）',String.raw`資料整合把多個來源合成一致檢視，讓分析者看到較完整的實體資訊並跨系統分析。它不是單純把表格接在一起，而要處理識別碼、欄位、格式與語意差異。`],
[90,'資料整合的常見衝突',String.raw`常見問題包括 student_id 與 sid 的命名衝突、kg 與 lb 的單位差異、重複紀錄、學號與姓名的實體對應，以及同一學生在不同來源出現不同系所。通常先做 Entity Resolution，再統一 Schema、格式與單位，最後處理重複與衝突。`],
[91,'資料整合流程圖解',String.raw`圖中把註冊、學習平台與圖書館三個來源送進 Data Integration：比對學生身分、對齊欄位與格式、移除重複並檢查衝突，最後形成 Unified Student Profile。整合後才能回答學習活動、作業成績與圖書館使用之間的跨來源問題。`],
[92,'處理衝突值',String.raw`同一實體同一欄位出現不同值時，可優先採用權威或較可靠來源，在合理情況下取最新值；證據不足時則保留多個值與來源，不應強迫合成單一答案。衝突也可能只是公制與英制等表示差異，先轉換單位即可。`],
[93,'處理冗餘資料',String.raw`冗餘可能來自同一屬性有不同名稱、同一實體有不同識別碼，或某欄能由其他欄推導，例如：

\[R_{year}=\sum_{m=1}^{12}R_m\]

相關與共變異分析可協助發現候選，但高度相關不代表必然冗餘；兩欄可能仍有不同語意。`],
[94,'Data Transformation（資料轉換）',String.raw`教材列出 Feature Construction、Normalization、Standardization、Discretization 與 Concept Hierarchy Generation。例如由身高與體重建立 BMI 是特徵建構；把收入縮放到 0–1 是正規化；把年齡切成青年／中年／高齡是離散化。`],
[95,'Normalization 與 Standardization',String.raw`Min-max 映射到 \([a,b]\)：

\[x_i'=(b-a)\frac{x_i-\min(X)}{\max(X)-\min(X)}+a\]

Z-score 為 \(z_i=(x_i-\mu_X)/\sigma_X\)。Decimal scaling 為 \(x_i'=x_i/10^j\)，選最小 \(j\) 使最大絕對值小於 1。尺度參數只能由訓練集估計。`],
[96,'Discretization（離散化）',String.raw`離散化把連續屬性轉成有限區間或類別，例如準確率轉成 C、B、A、S、SS。等寬法讓區間寬度相同；等頻法讓每箱筆數近似相同。好處是規則容易解釋、對微小波動較不敏感；代價是失去部分精細資訊。`],
[97,'數值型概念階層',String.raw`圖中把 \((0,1000]\) 逐層概括：先切成每 200 元的區間，再細分為每 100 元區間。向上是 Generalization（概括），向下是 Specialization（細化）。同一金額可依分析需求呈現精細規則或高階摘要。`],
[98,'類別型概念階層',String.raw`類別資料可依 Street → City → State → Country 概括，也可人工分組，例如 Lakers、Spurs、Warriors → WEST，再由 WEST、EAST → NBA。階層必須保持語意一致，否則技術上能合併也可能產生誤導。`],
[99,'Data Reduction（資料縮減）',String.raw`資料縮減要用更小表示保留分析所需的大部分資訊。目的包括節省儲存與記憶體、加速模型訓練、簡化視覺化，並盡量維持相近的分析結論。縮減後仍要檢查重要族群、變異與任務訊號是否保留。`],
[100,'資料縮減策略',String.raw`三類策略是 Compression 用較少位元編碼、Sampling 減少資料物件數量、Dimensionality Reduction 減少屬性數量，例如 Feature Selection 與 PCA。可記成「少位元、少列、少欄」。`],
[101,'Data Compression（資料壓縮）',String.raw`Lossless 可完全還原原資料，例如 ZIP、gzip、PNG、FLAC；Lossy 捨棄部分資訊換取更高壓縮率，例如 JPEG、MP3、AAC、H.264。結構化或需精確數值的資料通常偏向無損；影音常能容忍少量感知差異。`],
[102,'Sampling（抽樣）',String.raw`從完整資料 \(D\) 選較小子集 \(S\)：

\[S\subseteq D,\qquad |S|=s\ll N=|D|\]

樣本能降低運算與記憶體，但小型隨機樣本可能漏掉罕見族群，偏誤抽樣也會產生偏誤結論。核心要求是代表性。`],
[103,'抽樣方法',String.raw`Simple Random Sampling 讓每個物件有相同被選機率；Without Replacement 表示抽到後不放回，不會重複；With Replacement 表示放回，可能重複。

教材此頁兩句說明上下對調，應以上述定義為準。Stratified Sampling 先切成互不重疊的層，再從每層抽樣。`],
[104,'Stratified Sampling 圖解',String.raw`圖中母體有 5 位大學部、4 位碩士、3 位博士，分層後分別抽 2、1、1 位，再合併成樣本。每個子群都有代表，因此比同樣大小的純隨機樣本更能保障少數群體。若刻意提高少數層抽樣率，分析時通常需要加權。`],
[105,'Dimensionality Reduction（降維）',String.raw`維度增加時資料愈來愈稀疏，距離與密度直覺也可能失效。降維把 \(d\) 維轉成 \(k\) 維：

\[\mathbb{R}^{d}\rightarrow\mathbb{R}^{k},\qquad k<d\]

目的包括移除無關或重複資訊、降低成本，以及讓資料能以 2D／3D 顯示。`],
[106,'Feature Selection 與 Feature Extraction',String.raw`Feature Selection 保留原始特徵子集，例如 \(\{x_1,\ldots,x_d\}\to\{x_2,x_5,x_8\}\)。Feature Extraction 建立新的低維特徵：

\[z=W^Tx,\qquad z\in\mathbb{R}^{k},\ x\in\mathbb{R}^{d}\]

Attribute Subset Selection 屬於前者，PCA 屬於後者。`],
[107,'Attribute Subset Selection',String.raw`Forward Selection 從空集合開始，每次加入目前最好的特徵；Backward Elimination 從全部特徵開始，每次移除最差特徵；也可交替加入與刪除。Decision Tree 用實際參與分割的屬性形成候選子集。這些方法是 Heuristic，不保證全域最佳。`],
[108,'屬性選擇方法圖解',String.raw`圖中 Forward、Backward 與 Decision Tree 都得到 \(\{A_1,A_4,A_6\}\)。Forward 依序加入，Backward 依序刪除；Decision Tree 由實際使用的分割欄位形成子集。結果相同不代表搜尋路徑相同，其他資料上也可能選出不同集合。`],
[109,'Principal Component Analysis（PCA）',String.raw`PCA 找出互相正交的方向，依解釋變異量由大到小排序。第一主成分捕捉最大變異，第二主成分在與第一正交下捕捉次大變異。PCA 保存的是 Variance，不保證保存對目標分類最有用的訊息，因此是非監督式降維。`],
[110,'PCA 座標旋轉圖解',String.raw`散布點沿左下到右上延伸。PCA 找到新軸 \(Y_1\) 沿最大伸展方向，\(Y_2\) 與它正交。若只保留 \(Y_1\)，二維點可投影成一維並保留大部分變異；被捨棄的 \(Y_2\) 是較小的垂直變動。`],
[111,'PCA 計算流程',String.raw`流程是中心化資料、計算共變異矩陣、求特徵向量與特徵值。特徵向量給出方向，特徵值表示捕捉的變異量，選最大特徵值對應方向形成投影矩陣。若各欄單位或尺度差異大，應先標準化；標準 PCA 的輸入是數值矩陣。`]
],
4:[
[62,'由 Apriori 項目集產生規則',String.raw`Apriori 先得到頻繁項目集 \(X=\{a,b,e\}\)，再把每個非空真子集當前件，其補集當後件。三個項目可產生 \(2^3-2=6\) 條規則。例如 \(\{a,b\}\to\{e\}\) 的信賴度為 \(sup(a,b,e)/sup(a,b)\)。Support count 可存入雜湊表，讓分母查詢更快。`],
[63,'Apriori 第一次掃描：建立 L1',String.raw`九筆交易、最小支持次數 2。掃描後 \(a:6,b:7,c:6,d:2,e:2,f:1\)，因此：

\[L_1=\{a,b,c,d,e\}\]

只有 \(f\) 因 count 1 被刪除，後續候選也不能包含 f。`],
[64,'由 L1 產生並篩選 L2',String.raw`將 \(L_1\) 自連接產生所有 2-itemset，再掃描計數。達門檻者為：

\[L_2=\{ab:4,ac:4,ae:2,bc:4,bd:2,be:2\}\]

\(ad,cd,ce,de\) 未達門檻。`],
[65,'由 L2 產生 C3：Join 與 Prune',String.raw`Join 產生 abc、abe、ace、bcd、bce、bde。Prune 檢查所有 2-item 子集：abc 的 ab、ac、bc 與 abe 的 ab、ae、be 都頻繁，所以保留；ace 含 ce、bcd 含 cd、bce 含 ce、bde 含 de，因此不必掃描就可剪掉。`],
[66,'C4 為空：Apriori 停止條件',String.raw`\(L_3=\{abc:2,abe:2\}\)。Join 可能得到 abce，但其 3-item 子集 ace 與 bce 不在 \(L_3\)，所以被剪枝。沒有候選表示 \(L_4=\varnothing\)，演算法停止，輸出是 \(L_1\cup L_2\cup L_3\)。`],
[67,'由 L2 產生二項規則',String.raw`每個頻繁 2-itemset 產生兩個方向。例如 \(ab:4\)：

\[conf(a\to b)=4/6=66.7\%,\qquad conf(b\to a)=4/7=57.1\%\]

同一項目集的規則 Support 相同，但前件不同使 Confidence 不同。`],
[68,'由 L3 產生三項規則',String.raw`abc 與 abe 各可產生 6 條規則。例如：

\[conf(ab\to c)=2/4=50\%,\qquad conf(c\to ab)=2/6=33.3\%\]

對 abe 而言，\(e\to ab=2/2=100\%\)，而 \(a\to be=2/6=33.3\%\)。項目集頻繁不代表全部規則都通過 minconf。`],
[69,'Minimum Confidence 篩選 Strong Rules',String.raw`設定 minconf=60%。\(e\to a\)、\(d\to b\)、\(e\to b\)、\(e\to ab\)、\(ae\to b\)、\(be\to a\) 都是 100%；\(a\to b\)、\(a\to c\)、\(c\to a\)、\(c\to b\) 約 66.7%，也通過。\(b\to a\) 與 \(b\to c\) 約 57.1%，未達門檻。`],
[70,'本週總結與後續方法',String.raw`本週完成 Apriori 的 Candidate Generation、Join、Prune、資料庫掃描與規則產生。下一週將介紹 Hash-based、Transaction Reduction、Partitioning、Sampling，以及不產生候選集合的 FP-Tree／FP-Growth。

複習主線：\(C_k\to L_k\to C_{k+1}\)，直到候選為空，再由頻繁項目集產生並篩選規則。`]
],
6:[
[68,'完成 m 的 Conditional FP-tree',String.raw`m 的條件樹是單一路徑 \(f:3\to c:3\to a:3\)。所有非空組合都可與 m 合併，得到 \(fm,cm,am,fcm,fam,cam,fcam\)，支持次數皆為 3，加上 \(m:3\)。圖中的箭頭表示遞迴加入後綴，完成整個 FP-Growth 範例。`],
[69,'Quantitative Attributes（數值屬性）',String.raw`交易項目多為離散值；關聯式資料常含年齡、薪資、價格等數值屬性。若把每個精確數值當成不同 item，支持度會很低，因此需要先離散化或建立概念階層。`],
[70,'Quantitative Association Rules',String.raw`量化關聯規則先用離散化或概念階層把 age、salary 等轉成區間，再把每個類別值或區間視為 item。例如 \(age=27\) 轉成 \(age\in[20,29]\)，即可產生 \(age\in[20,29]\to buys=laptop\)。`],
[71,'數值離散化方法比較',String.raw`Equal-width 讓區間寬度相同；Equal-frequency 讓每箱約有相同筆數；Clustering-based 依距離分組。價格 7,20,22,50,51,53 在距離法會自然形成 \(\{7\},\{20,22\},\{50,51,53\}\)。不同方法會產生不同 item 與規則。`],
[72,'Which Patterns Are Interesting?',String.raw`進入 Pattern Evaluation。Support 與 Confidence 只能先過濾規則，不能保證規則真的有用；接下來要判斷規則是否符合使用者目標，並檢查統計關聯。`],
[73,'Subjective 與 Objective Interestingness',String.raw`Subjective Interestingness 取決於使用者目標，同一規則對不同角色價值不同。Objective Interestingness 使用統計量排序或篩選規則。客觀指標提供證據，但不能取代最後的領域判斷。`],
[74,'為何 Support／Confidence 還不夠',String.raw`即使設了 minsup 與 minconf，尤其在低支持門檻或長樣式搜尋時，仍可能產生大量規則。Correlation Analysis 要檢查 X 出現後，Y 是否真的比基準情況更常出現。`],
[75,'Strong Rule 不一定有趣：遊戲與影片',String.raw`10,000 筆交易中，買 game 有 6,000、買 video 有 7,500、兩者同買 4,000：

\[support=4000/10000=40\%,\quad confidence=4000/6000=66.7\%\]

數值看似不低，但仍需和 video 本身的 75% 基準率比較。`],
[76,'加入 Consequent 的基準率',String.raw`整體 \(P(video)=0.75\)，但 \(P(video\mid game)=0.667\)。買 game 的人反而比隨機交易更少買 video。列聯表另可得 \(P(video\mid not\ game)=3500/4000=87.5\%\)，所以只看原規則 Confidence 會誤判方向。`],
[77,'正相關、獨立與負相關',String.raw`若 \(conf(X\to Y)>support(Y)\)，X 使 Y 更可能出現，為正相關；相等表示獨立；小於表示負相關。game → video 的 66.7% 小於 video 的 75%，因此是負相關，即使通過 minsup 與 minconf。`],
[78,'條件機率形式',String.raw`因 \(conf(X\to Y)=P(Y\mid X)\)：

\[P(Y\mid X)\begin{cases}>P(Y)&正相關\\=P(Y)&獨立\\<P(Y)&負相關\end{cases}\]

這等價於檢查實際共現是否高於獨立假設下的期望共現。`],
[79,'Lift（提升度）',String.raw`Lift 定義為：

\[lift(X,Y)=\frac{P(X\cap Y)}{P(X)P(Y)}=\frac{conf(X\to Y)}{support(Y)}\]

Lift=1 表示獨立，>1 正相關，<1 負相關。game 與 video 為 \(0.40/(0.60\times0.75)=0.889\)，確認負相關。`],
[80,'規則的三層評估',String.raw`完整規則可記成 \(X\to Y\,[support,confidence,correlation]\)。Support 衡量普遍程度，Confidence 衡量條件命中率，Lift 與後件基準率比較。三者要一起看，並回到使用情境判斷是否能解釋、能行動。`],
[81,'其他規則評估指標',String.raw`教材列出 Chi-square、All-confidence、Max-confidence、Kulczynski 與 Cosine。它們從不同角度衡量共現偏離獨立的程度、方向對稱性或最弱方向的可靠度。本週核心仍是 Support、Confidence 與 Lift。`],
[82,'Week 6 總結',String.raw`本週涵蓋 Maximal／Closed、Apriori 效率改善、FP-Tree／FP-Growth、量化關聯規則與 Lift。Apriori 逐層產生候選；FP-Growth 壓縮交易並遞迴探勘條件樹；Pattern Evaluation 避免把高 Confidence 誤當成正相關。`]
],
7:[
[72,'Decision Tree 轉成 IF–THEN Rules',String.raw`從根到每個葉節點建立一條規則：路徑上的分割條件以 AND 串接，葉節點給出預測類別。每條路徑代表不同決策區域。規則通常比整棵樹容易閱讀，也能直接說明某筆資料為何得到該預測。`],
[73,'Decision Tree 規則範例',String.raw`buy_computer 樹可轉成五條規則，例如 IF age=youth AND student=no THEN no；IF age=middle THEN yes；IF age=senior AND credit_rating=fair THEN yes。這些規則完整對應樹的所有根到葉路徑。`],
[74,'Optional：Regression Tree',String.raw`迴歸樹的葉節點輸出連續值，通常取節點內目標值平均數。比較候選切點時使用：

\[RSS=\sum_i(y_i-\hat y_i)^2\]

教材比較切點 1.5 與 2.5；每側用各自平均數預測，選總 RSS 最小者。好分割會讓子節點內數值更一致。`],
[75,'Bayes Classification Methods',String.raw`本頁是貝氏分類章節分隔。接下來用機率回答：觀察到一組屬性後，資料屬於每個類別的可能性是多少？`],
[76,'Bayesian Classifier',String.raw`貝氏分類器是統計分類器，估計 tuple \(X\) 屬於每個類別的機率，並以 Bayes’ Theorem 更新。教材先介紹最簡單的 Naïve Bayes。`],
[77,'Bayes’ Theorem 基本式',String.raw`令 \(H\) 為假設、\(X=(x_1,\ldots,x_d)\) 為觀察屬性：

\[P(H\mid X)=\frac{P(X\mid H)P(H)}{P(X)}\]

例：H 是「顧客會買電腦」，X 是顧客年齡與收入。`],
[78,'Posterior Probability（後驗機率）',String.raw`\(P(H\mid X)\) 是看到屬性 X 後，對假設 H 更新後的相信程度。例如已知年齡與收入後，顧客購買電腦的機率。Posterior 是分類真正要比較的量。`],
[79,'Prior Probability（先驗機率）',String.raw`\(P(H)\) 是尚未觀察 X 前，假設 H 原本的機率。若訓練資料 14 人中 9 人買電腦，則 \(P(buy)=9/14\)。先驗反映類別本身的基準比例。`],
[80,'Likelihood（概似）',String.raw`\(P(X\mid H)\) 表示若 H 成立，觀察到這組屬性 X 的可能性，衡量特徵和該類別有多相容。Likelihood 不是 \(P(H\mid X)\)，兩者條件方向不同。`],
[81,'Evidence（證據）',String.raw`\(P(X)\) 是不限定類別時觀察到 X 的整體機率，用來把分子正規化成真正 Posterior。對同一筆 X 比較不同類別時，\(P(X)\) 都相同，因此只求最大類別時可省略。`],
[82,'Bayes 公式各部分整合',String.raw`Prior 是觀察前信念，Likelihood 說明假設如何解釋觀察，Evidence 是觀察本身的整體機率，Posterior 是更新後信念。可記成：Posterior ∝ Likelihood × Prior。`],
[83,'Bayes 計算：陰天與下雨',String.raw`已知 \(P(cloudy\mid rain)=0.5\)、\(P(rain)=0.1\)、\(P(cloudy)=0.4\)：

\[P(rain\mid cloudy)=\frac{0.5\times0.1}{0.4}=0.125\]

陰天早晨下雨機率為 12.5%，不是 50%；50% 是反方向條件機率。`],
[84,'Bayesian Classifier 決策',String.raw`對每個候選類別計算 Posterior，預測最大者：

\[\hat C=\arg\max_{C_i}P(C_i\mid X)=\arg\max_{C_i}P(X\mid C_i)P(C_i)\]

第二個等號省略共同分母 \(P(X)\)。`],
[85,'Naïve Bayes 的條件獨立假設',String.raw`直接估計多維聯合概似很困難。Naïve Bayes 假設給定類別後，各特徵條件獨立：

\[P(X\mid C_i)=\prod_{k=1}^{d}P(x_k\mid C_i)\]

因此只需估計每個特徵值在各類別中的條件機率。`],
[86,'Play Golf 訓練資料',String.raw`教材有 14 筆天氣資料，特徵為 Outlook、Temperature、Humidity、Windy；類別 Play golf 中 Yes 有 9 筆、No 有 5 筆。先驗為 \(P(Yes)=9/14\)、\(P(No)=5/14\)，後續逐欄建立 Frequency 與 Likelihood Table。`],
[87,'Outlook 條件機率表',String.raw`Outlook 在 Yes／No 的次數為 sunny 3／2、overcast 4／0、rainy 2／3。因此：

\[P(sunny\mid Yes)=3/9,\qquad P(sunny\mid No)=2/5\]

分母是該類別總筆數，不是全體 14 筆。`],
[88,'只用 Outlook 預測 Sunny',String.raw`對 X=Sunny，比較分數：

\[score(Yes)=\frac39\frac9{14}=\frac3{14},\quad score(No)=\frac25\frac5{14}=\frac2{14}\]

正規化後為 0.6 與 0.4，因此預測 Play golf=Yes。`],
[89,'四個特徵的 Naïve Bayes 設定',String.raw`待預測資料為 rainy、cool、high、true。對 Yes 與 No 分別計算：

\[score(C)=P(rainy\mid C)P(cool\mid C)P(high\mid C)P(true\mid C)P(C)\]

分類只需比較兩個 score，共同 Evidence 不必計算。`],
[90,'Naïve Bayes 完整預測',String.raw`Yes 分數為 \((2/9)(3/9)(3/9)(3/9)(9/14)=0.00529\)；No 分數為 \((3/5)(1/5)(4/5)(3/5)(5/14)=0.02057\)。因此預測 Play golf=No。若要真正 Posterior，再把兩分數除以總和。`],
[91,'Zero-Probability 與 Laplace Smoothing',String.raw`若任何特徵條件機率為 0，整個乘積就變 0。Add-one smoothing 對每個可能值計數加 1。若特徵有 \(V\) 種值：

\[P(x=v\mid C)=\frac{count(v,C)+1}{count(C)+V}\]

這能避免零機率並保留相對頻率差異。`],
[92,'Optional：連續數值特徵',String.raw`連續特徵常假設在各類別內服從 Gaussian：

\[p(x\mid C)=\frac{1}{\sqrt{2\pi}\sigma_C}\exp\left[-\frac{(x-\mu_C)^2}{2\sigma_C^2}\right]\]

例如 age=35、Yes 類別 \(\mu=38,\sigma=12\)，代入密度函數，再與其他 likelihood 及 prior 相乘。`]
],
9:[
[66,'Random Forest 為何隨機選特徵',String.raw`若有一個特別強的特徵，每棵樹看全部特徵時常在根節點選同一欄，導致樹高度相關；多數決就像重複同一意見。Random Forest 在每個節點只抽 \(m\) 個特徵供分割，迫使樹探索不同結構，提高 Diversity、降低相關性。`],
[67,'下週：分類實務議題',String.raw`下一週從演算法轉向 Feature Selection／Engineering、Overfitting 與 Model Complexity、Model Evaluation／Selection，以及 Class Imbalance。模型能分類訓練資料不代表能泛化到新資料，必須用正確切分、指標與模型選擇流程驗證。`]
]
};

const tailSectionPlan={
 2:[[81,88,'資料清理、缺值與雜訊'],[89,93,'資料整合與衝突處理'],[94,98,'資料轉換與概念階層'],[99,104,'資料縮減、壓縮與抽樣'],[105,111,'降維、特徵選擇與 PCA']],
 4:[[62,69,'由頻繁項目集產生關聯規則'],[70,70,'Apriori 總結與後續方法']],
 6:[[68,68,'FP-Growth 範例收尾'],[69,71,'Quantitative Association Rules'],[72,82,'Pattern Evaluation 與 Lift']],
 7:[[72,74,'Decision Tree 規則與迴歸樹'],[75,84,'Bayes’ Theorem 與機率分類'],[85,92,'Naïve Bayes 完整計算']],
 9:[[66,67,'Random Forest 收尾與分類實務銜接']]
};

function completedTailSections(week){
 const pages=new Map((tailPages[week]||[]).map(p=>[p[0],p]));
 return (tailSectionPlan[week]||[]).map(([start,end,title])=>({
  title,start,end,range:'P. '+start+' – '+end,
  content:Array.from({length:end-start+1},(_,i)=>{
   const [page,pageTitle,body]=pages.get(start+i);
   const label=week===7||week===9?'第 '+page+' 頁':'P.'+page;
   return '### '+label+'｜'+pageTitle+'\n\n'+body;
  }).join('\n\n')
 }));
}
