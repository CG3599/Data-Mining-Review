globalThis.dmW12Pages = [
  {
    "page": 1,
    "title": "Clustering 分群分析",
    "body": "本週延續分群分析。Clustering 是非監督式學習，不先提供類別標籤，而依資料相似性找出群組。理想結果是群內相似度高、群間相似度低。\n\n本週依序介紹 BIRCH 的摘要樹、密度式 DBSCAN／OPTICS／HDBSCAN、機率模型 GMM／EM，最後討論分群傾向、群數選擇與品質評估。不同方法對「群」有不同假設，須配合資料形狀與分析目的選擇。"
  },
  {
    "page": 2,
    "title": "階層式方法的限制與改進",
    "body": "傳統階層式分群的合併或分裂通常不可逆：一旦決定就不會重新修正；資料增加時，時間與記憶體成本也可能很高。\n\n| 方法 | 如何改善 |\n|---|---|\n| BIRCH | 逐筆建立 CF-tree，先壓縮成 micro-clusters，再對摘要進行全域分群 |\n| CURE | 以多個分散的代表點描述群組，避免單一中心失去形狀資訊 |\n| CHAMELEON | 使用 k-nearest neighbor graph 與圖分割處理群組結構 |\n\n本週深入的是 BIRCH。閱讀時應分清「壓縮資料的摘要結構」與「最終分群結果」。"
  },
  {
    "page": 3,
    "title": "BIRCH：先壓縮，再分群",
    "body": "BIRCH 全名為 Balanced Iterative Reducing and Clustering Using Hierarchies，針對大量資料以增量方式建立階層摘要。講義採用簡化的兩階段觀點。\n\n1. Micro-clustering：掃描資料庫，建立 CF-tree，把鄰近資料濃縮成多個小群的統計摘要。\n2. Macro-clustering：對葉端 CF entries 使用全域分群方法，例如 K-means，得到最終群組。\n\n補充例：若一百萬筆資料可濃縮成一千個 micro-clusters，後續主要處理摘要而非每次重掃所有點。壓縮保留的是統計特徵，不是每一筆原始資料的完整幾何細節。"
  },
  {
    "page": 4,
    "title": "Clustering Feature：CF 的三項摘要",
    "body": "\\[CF=(n,LS,SS),\\qquad LS=\\sum_{i=1}^n x_i,\\qquad SS=\\sum_{i=1}^n\\lVert x_i\\rVert^2\\]\n\n\\(n\\) 是點數，\\(LS\\) 是逐座標相加的向量，\\(SS\\) 是每個點平方範數的總和，為純量。不能把 \\(SS\\) 與 \\(\\lVert LS\\rVert^2\\) 混淆：前者先平方再加，後者先加再平方。\n\n分享整理的補充例：點 (1,2)、(3,4)、(5,6) 得到 \\(n=3,LS=(9,12),SS=91\\)，所以 \\(CF=(3,(9,12),91)\\)。\n\n互不重疊的兩群可直接合併摘要：\n\\[CF_1+CF_2=(n_1+n_2,LS_1+LS_2,SS_1+SS_2)\\]\n加入新點只需更新三項統計值，這是快速增量更新的基礎。"
  },
  {
    "page": 5,
    "title": "Centroid、Radius 與 Diameter",
    "body": "群中心是平均座標：\n\\[x_0=\\frac{LS}{n}\\]\nRadius 是點到中心距離的均方根：\n\\[R=\\sqrt{\\frac{\\sum_i\\lVert x_i-x_0\\rVert^2}{n}}=\\sqrt{\\frac{SS}{n}-\\frac{\\lVert LS\\rVert^2}{n^2}}\\]\nDiameter 是不同點對距離的均方根：\n\\[D=\\sqrt{\\frac{\\sum_i\\sum_j\\lVert x_i-x_j\\rVert^2}{n(n-1)}}=\\sqrt{\\frac{2nSS-2\\lVert LS\\rVert^2}{n(n-1)}}\\]\n\n半徑越小通常代表群內越集中。此處 Diameter **不是最遠兩點距離**，與第 68 頁 Dunn Index 的直徑不同。補充：單點群半徑為 0；上式直徑在 \\(n=1\\) 時分母為零，實作須特別處理，不能直接代入。"
  },
  {
    "page": 6,
    "title": "CF 完整計算例",
    "body": "講義五點為 (3,4)、(2,6)、(4,5)、(4,7)、(3,8)。右圖將五點與群中心放在座標平面，重點是「點的位置可以壓縮為 CF」。\n\n\\[n=5,\\quad LS=(3+2+4+4+3,4+6+5+7+8)=(16,30)\\]\n\\[SS=(9+4+16+16+9)+(16+36+25+49+64)=54+190=244\\]\n\\[x_0=(16/5,30/5)=(3.2,6)\\]\n\\[R=\\sqrt{244/5-(16^2+30^2)/25}=\\sqrt{2.56}=1.6\\]\n\\[D=\\sqrt{\\frac{2(5)(244)-2(16^2+30^2)}{5(4)}}=\\sqrt{6.4}\\approx2.530\\]\n\n計算順序是點數、向量和、平方和、中心、半徑、直徑。半徑內的 2.56 是平方距離平均，最後必須開根號。"
  },
  {
    "page": 7,
    "title": "從 CF 推導半徑與直徑",
    "body": "半徑推導先展開平方範數：\n\\[\\lVert x_i-x_0\\rVert^2=\\lVert x_i\\rVert^2-2x_i^Tx_0+\\lVert x_0\\rVert^2\\]\n加總後，三項分別化為 \\(SS\\)、\\(-2LS^Tx_0\\)、\\(n\\lVert x_0\\rVert^2\\)。代入 \\(x_0=LS/n\\) 即得 \\(R^2=SS/n-\\lVert LS\\rVert^2/n^2\\)。\n\n直徑使用 \\(\\lVert x_i-x_j\\rVert^2=\\lVert x_i\\rVert^2+\\lVert x_j\\rVert^2-2x_i^Tx_j\\)。跨點內積總和可用 \\(\\lVert LS\\rVert^2\\) 表示，最後得到 \\(D^2=(2nSS-2\\lVert LS\\rVert^2)/(n(n-1))\\)。\n\n原圖紅圈強調展開後各項與 CF 的對應。推導的意義是證明摘要足以計算這兩個統計量，不必保留全部點。"
  },
  {
    "page": 8,
    "title": "CF-tree：參數與第一個點",
    "body": "| 參數 | 控制內容 |\n|---|---|\n| T：Threshold | 一個 micro-cluster 容許的半徑或直徑 |\n| B：Branching factor | 非葉節點的最大子項目數 |\n| L：Leaf capacity | 葉節點的最大 CF entry 數 |\n\n本例固定 \\(B=2,L=2\\)，用半徑判斷能否吸收。P1 進入空樹後，建立 Leaf node 1 與 CF1。圖中藍色是樹節點、黑色是 CF entry、綠色是資料點示意。CF1 目前的點數為 1。"
  },
  {
    "page": 9,
    "title": "P2 被 CF1 吸收",
    "body": "只有 CF1 可選，先試算 P1、P2 合併後的半徑。講義寫 \\(R<T\\) 時吸收，因此更新 CF1 的點數、線性和、平方和，不新增 entry。\n\\[CF_1=(2,x_1+x_2,\\lVert x_1\\rVert^2+\\lVert x_2\\rVert^2)\\]\n\n分享整理用 \\(R\\le T\\) 描述門檻；教材圖例只示範小於與大於，沒有規定恰好等於的邊界。此處沿用教材小於時吸收的情境，實作時需一致定義等號。"
  },
  {
    "page": 10,
    "title": "P3 建立新 CF2",
    "body": "先找最接近的 CF1，試算 P1、P2、P3 的合併半徑，結果超過 T，表示把 P3 吸收會使小群太分散，因此建立 CF2，只代表 P3。\n\nLeaf node 1 現在有 CF1、CF2 兩個 entries，符合 \\(L=2\\)，不必分裂。樹中已有三個原始點，但只占兩個 CF entries：容量限制計算摘要數，不是原始點數。"
  },
  {
    "page": 11,
    "title": "P4 插入造成葉節點溢位",
    "body": "P4 嘗試加入最近的 CF1，合併半徑仍超過 T，因此新增 CF3 代表 P4。原葉節點此時有 CF1、CF2、CF3 三個 entries。\n\\[3>L=2\\]\n紅框指出葉容量違規，需要 Split。注意兩個判斷依序進行：先用 T 判斷能否吸收，再用 L 判斷新增 entry 後是否超量。"
  },
  {
    "page": 12,
    "title": "以最遠中心為分裂種子",
    "body": "比較三個 CF 的中心，找出距離最遠的兩個作為 seeds。圖中選中 CF1 與 CF2，並以紅框標示。\n\n剩餘 CF3 的中心較靠近 CF1，故與 CF1 分配到同一邊；CF2 留在另一邊。這裡分配的是整個 CF entry，不是把 CF1 裡的 P1、P2 拆開。"
  },
  {
    "page": 13,
    "title": "建立 Root 管理兩個葉節點",
    "body": "原葉節點分裂後，Root 管理兩個子節點：Leaf 1 放 CF1、CF3，Leaf 2 放 CF2。對應原始資料為 Leaf 1 代表 P1、P2、P4；Leaf 2 代表 P3。\n\nRoot 子節點數為 2，符合 B；兩個葉節點 entry 數分別為 2 與 1，符合 L。內部摘要應隨子樹內容更新，以供後續新點選擇路徑。"
  },
  {
    "page": 14,
    "title": "P5 自 Root 向下搜尋",
    "body": "多層樹不需逐一比較所有 CF，而從 Root 開始逐層選擇最近的子節點。本例路徑是 Root → Leaf node 1 → CF3。\n\n「最近」只決定候選吸收位置；還必須檢查吸收後半徑。P5 加入 CF3 後 \\(R>T\\)，所以即使最近也不能直接吸收。"
  },
  {
    "page": 15,
    "title": "新增 CF4，葉節點再次溢位",
    "body": "P5 無法被 CF3 吸收，新增 CF4。Leaf 1 暫時包含 CF1、CF3、CF4，超過 L。\n\n本次最遠種子是 CF1 與 CF3；CF4 中心靠近 CF3，故分到 CF3 那邊。分裂依據是此次待分裂葉節點的摘要，不能套用前一次的 CF1、CF2 種子。"
  },
  {
    "page": 16,
    "title": "第二次葉分裂的結果",
    "body": "| 葉節點 | CF entries | 代表原始點 |\n|---|---|---|\n| Leaf 1 | CF1 | P1、P2 |\n| Leaf 3 | CF3、CF4 | P4、P5 |\n| Leaf 2（未改動） | CF2 | P3 |\n\n圖中只畫本次分裂的兩葉；原來的 Leaf 2 仍在樹裡。各葉已符合容量，但必須繼續檢查父節點是否因新增子節點而溢位。"
  },
  {
    "page": 17,
    "title": "Root 的分支數溢位",
    "body": "Root 現在有三個葉子節點，超過 \\(B=2\\)，需要向上分裂。講義註明若 B 改為 3，此處便可結束。\n\n以子節點摘要的中心比較，Leaf 2 較接近 Leaf 1，因此這兩葉分到同一個新的非葉節點，Leaf 3 分到另一側。B 管非葉分支數，L 管葉內 entry 數，兩者不可混用。"
  },
  {
    "page": 18,
    "title": "最終 CF-tree 結構",
    "body": "Root 分成兩個非葉節點。Non-leaf 1 管理 Leaf 1（CF1：P1、P2）與 Leaf 2（CF2：P3）；Non-leaf 2 管理 Leaf 3（CF3：P4、CF4：P5）。\n\n從根到葉的層數增加，但每個節點皆符合 B 與 L。綠色原始點只是說明 CF 代表哪些資料，並非 CF 必須存下所有原始座標。完整流程可記為：搜尋最近摘要、試算門檻、吸收或新增、溢位分裂、更新祖先。"
  },
  {
    "page": 19,
    "title": "用橢圓觀察 P1 至 P4 的插入",
    "body": "這頁以空間包覆圖重新呈現第 8–13 頁。小圓代表 micro-cluster，大橢圓代表葉節點；橢圓中的包含關係對應右上方 Root 的樹連結。\n\nP1 建 CF，P2 被吸收，P3 另建 CF，P4 新增 entry 後觸發分裂。應同時追蹤空間上的鄰近關係與結構上的容量限制：兩個條件共同決定樹的變化。"
  },
  {
    "page": 20,
    "title": "P5 的空間位置與搜尋路徑",
    "body": "圖中的 P5 比較靠近包含 P1、P2、P4 的 Leaf 1，因此先往該葉搜尋，再選擇其中最近的 CF。\n\n接著試算吸收半徑，無法通過 T 才新增 CF。圖中大橢圓表示樹節點涵蓋的摘要，不應將大橢圓本身誤認為最終分群邊界。"
  },
  {
    "page": 21,
    "title": "三個葉節點的空間配置",
    "body": "插入 P5 並分裂後，三個葉分別代表 P1、P2；P3；P4、P5。Leaf 3 內部仍含兩個 CF entries，並非 P4、P5 已合併為一個 CF。\n\n教材辨析：本頁部分 CF 計數標示與前後流程不一致；包含 P1、P2 的 CF 依插入流程應有 \\(n=2\\)。網站保留原始投影片，講解以第 8–18 頁連續流程核對，避免照抄圖中文字造成點數矛盾。"
  },
  {
    "page": 22,
    "title": "Root 分裂增加樹高",
    "body": "黃色區域表示新非葉節點，綠色區域表示葉節點與 CF。右側樹狀圖與第 18 頁對應，顯示 Leaf 1、Leaf 2 同在一側，Leaf 3 在另一側。\n\n樹的高度由容量溢位向上傳遞而增加，不是每加入一筆資料就長一層。根分裂後仍維持由上往下尋找最近摘要的操作方式。"
  },
  {
    "page": 23,
    "title": "對葉端摘要做全域分群",
    "body": "CF-tree 建好後，葉端 entries 是 micro-clusters，並不直接等於最終的 macro-clusters。講義以各 CF 的中心作代表，再用 K-means 等全域演算法分組。\n\n補充：若 CF A 代表 1,000 點、CF B 只有 1 點，可考慮以 n 加權，避免把兩個摘要視為同樣份量。當以群內 SSE 為目標時，CF 的點數與內部平方和也有意義。此加權觀念是分享整理的延伸說明。"
  },
  {
    "page": 24,
    "title": "Density-Based Approach",
    "body": "進入密度式分群。K-means 著重點到中心的距離；密度式方法則以鄰域的密集程度與可連通性決定群組。\n\n接下來依序學習 DBSCAN 的密度擴張、OPTICS 的可達排序，以及 HDBSCAN 的密度階層與穩定群組選擇。"
  },
  {
    "page": 25,
    "title": "密度式分群的優點與成本",
    "body": "將高密度區域視為群，低密度區域作為分隔，可辨識非圓形、非凸形群組。DBSCAN、HDBSCAN 也可把低密度資料標記為雜訊。\n\n補充例：同心圓可能被 K-means 的最近中心分界切成左右兩邊；密度連通方法在合適參數下可找出內、外圈。這並不表示任意參數都能得到正確群組。運算成本取決於鄰域搜尋、資料維度及索引結構。"
  },
  {
    "page": 26,
    "title": "DBSCAN 的 Eps 與 MinPts",
    "body": "DBSCAN 全名是 Density-Based Spatial Clustering of Applications with Noise，以鄰域內點數估計局部密度。\n\n| 參數 | 意義 |\n|---|---|\n| Eps（\\(\\varepsilon\\)） | 鄰居搜尋的最大半徑 |\n| MinPts | 鄰域內成為核心點所需的最少點數，包含自己 |\n\n補充例：\\(\\varepsilon=2,MinPts=4\\)，即半徑 2 內至少 4 點才足以作核心點。DBSCAN 不指定 K，群數由密度連通結構決定；其群可理解為極大的密度相連點集合。"
  },
  {
    "page": 27,
    "title": "Core、Border、Noise",
    "body": "核心點 Core：\\(\\lvert N_\\varepsilon(p)\\rvert\\ge MinPts\\)，可以向鄰居擴張。邊界點 Border：自身不是核心，但在某核心點鄰域內。雜訊點 Noise：既非核心也非邊界。\n\n只有核心點能繼續擴張；邊界點可以加入群，卻不能靠自己把更遠的點拉進來。點的類型依參數而定，改變 Eps 或 MinPts 可能使同一點的身分改變。"
  },
  {
    "page": 28,
    "title": "A、B、C 與紅點 D 的判斷",
    "body": "原圖設定 MinPts=7，標示 A 為核心、B 為邊界、C 為雜訊，並詢問 D。圓表示 Eps 鄰域，不能把所有相交的圓直接視為同群。\n\nD 位於 B 的鄰域，而 B 不能擴張。因此若 D 自己不足 7 個鄰域點，且沒有位於任何其他核心點的鄰域，D 為 Noise。結論要附這兩個條件；僅憑 D 靠近 B，不能推出 D 可從 A 密度可達。"
  },
  {
    "page": 29,
    "title": "直接密度可達",
    "body": "\\[N_\\varepsilon(q)=\\{p\\in D\\mid dist(p,q)\\le\\varepsilon\\}\\]\n若 \\(p\\in N_\\varepsilon(q)\\)，且 q 是核心點，就說 p 從 q 直接密度可達。圖例使用 MinPts=5、Eps=1 cm，起點 q 的鄰域必須達門檻。\n\n這是有方向的關係。q 核心、p 邊界時，q 可到 p，但 p 不能反向擴張到 q；若兩點均為核心且互為鄰居，才可雙向直接可達。"
  },
  {
    "page": 30,
    "title": "密度可達",
    "body": "當存在點鏈 \\(q\\to p_1\\to p_2\\to p\\)，而每一步皆為直接密度可達，p 就可從 q 密度可達。\n\n原圖的重疊圓表示核心點逐步延伸。負責下一步擴張的中間點必須是核心，最後一點可以是邊界，因此密度可達仍不一定對稱。不能用任意「鄰近點鏈」取代核心點鏈。"
  },
  {
    "page": 31,
    "title": "密度相連與三種關係",
    "body": "若存在共同核心起點 o，使 p、q 均可從 o 密度可達，則 p、q 密度相連。圖中兩端可都是邊界點，仍可透過中間核心區相連。\n\n| 關係 | 條件 | 對稱性 |\n|---|---|---|\n| Directly density-reachable | 從核心直接到鄰居 | 不一定 |\n| Density-reachable | 沿核心擴張鏈抵達 | 不一定 |\n| Density-connected | 存在共同可達起點 | 是 |\n\n判題先確認起點身分，再檢查距離與核心鏈，最後判斷是否有共同起點。"
  },
  {
    "page": 32,
    "title": "DBSCAN 完整流程",
    "body": "1. 選未訪問的點 p，標記已訪問並查詢鄰域。\n2. 若為核心，建立群並檢查核心點的鄰居；核心與邊界都可加入，但只有核心繼續擴張。\n3. 若不是核心，暫時標為雜訊。\n4. 重複至沒有未訪問點。\n\n「暫時雜訊」可能在後續核心點擴張時成為邊界點，因此不能永久排除所有先被標記 Noise 的點。補充：共享多群鄰域的邊界點歸屬可能受遍歷順序影響，核心點形成的密度連通結構是判讀重點。"
  },
  {
    "page": 33,
    "title": "DBSCAN 視覺化實驗",
    "body": "講義提供 [DBSCAN 互動示範](https://www.naftaliharris.com/blog/visualizing-dbscan-clustering/)。可觀察半徑與最少鄰居數對群數、核心點、邊界點、雜訊的影響。\n\n本頁另附自編固定資料集互動圖。先固定 MinPts 調整 Eps，再固定 Eps 調整 MinPts，分別觀察參數影響；畫面標示每一類點的意義，讓參數改變能對照實際點群。"
  },
  {
    "page": 34,
    "title": "Eps 小幅改變也可能改變結果",
    "body": "原圖固定 MinPts=4，比較 Eps=9.92 與 9.75。只差 0.17 就可能移除連接兩區的核心鏈，導致原本相連的群被拆開。\n\n| 改變 | 常見效果 |\n|---|---|\n| Eps 太小 | 群碎裂、雜訊增加 |\n| Eps 太大 | 原本不同群被連起來 |\n| MinPts 太小 | 容易接受小型密集區 |\n| MinPts 太大 | 較稀疏群可能變成雜訊 |\n\n不同密度群共存時，單一 Eps 難兼顧；這是引入 OPTICS 的動機。"
  },
  {
    "page": 35,
    "title": "OPTICS：核心距離與可達距離",
    "body": "OPTICS 是 Ordering Points to Identify the Clustering Structure。它產生密度可達排序並記錄距離，讓人觀察多種密度尺度。\n\nCore distance 是 p 到第 MinPts 個最近鄰的距離，包含自己。補充例：距離 0、1、2、3、5、8，MinPts=4，核心距離為 3；若最大搜尋半徑內點不足，則未定義。\n\\[RD(q\\mid p)=\\max\\{CoreDist(p),d(p,q)\\}\\]\n對核心起點 p，可達距離不能小於它的核心距離。此式只用起點的核心距離，不是兩端都取。"
  },
  {
    "page": 36,
    "title": "OPTICS 可達距離計算",
    "body": "原圖設定 MinPts=5，\\(CoreDist(A)=0.4489609\\)，F 是決定該距離的鄰居。\n\n| 終點 | 到 A 的距離 | 從 A 的可達距離 |\n|---|---|---|\n| B | 0.3452897 | 0.4489609 |\n| F | 0.4489609 | 0.4489609 |\n| D | 0.9740773 | 0.9740773 |\n\nB 比 F 更近，但兩者都被核心距離「墊高」到相同值；D 較遠，因此採實際距離。每列均依 max 公式計算，而非相加或平均。"
  },
  {
    "page": 37,
    "title": "OPTICS 初始化與種子佇列",
    "body": "選尚未處理的 p，以 MinPts 及 \\(\\varepsilon_{max}\\) 查鄰域並計算核心距離。若 p 為核心，更新未處理鄰居的可達距離，放入 seed priority queue；非核心不由此新增鄰居。\n\n優先佇列讓可達距離最小者先被處理，偏向先走入較緊密相連區域。起始點沒有前驅提供可達距離，圖表或實作通常須另行標示未定義值。"
  },
  {
    "page": 38,
    "title": "OPTICS 更新與排序",
    "body": "反覆取出優先佇列中可達距離最小的 q，加入輸出排序。若 q 為核心，重新計算未處理鄰居從 q 出發的候選可達距離。\n\n只有候選值更小時才更新。例如舊值 5、新值 3，更新為 3；若新值 7 則保留 5。佇列空後再選未處理點起頭，直到全部完成。輸出是排序及距離資訊，須另依門檻或萃取規則決定最終群。"
  },
  {
    "page": 39,
    "title": "Reachability Plot 的低谷與高峰",
    "body": "左圖是座標點群，右圖是依 OPTICS 順序排列的可達距離。橫軸不是原始 x 座標，而是處理順序；縱軸才是 reachability distance。\n\n連續低谷代表密集群，高峰通常表示群間較疏的連接。較深低谷通常對應更密集結構。圖中藍、橘、綠群可對照各段低谷；灰色點提醒並非所有資料都有強群聚歸屬。切割高度不同可呈現不同尺度群組。"
  },
  {
    "page": 40,
    "title": "HDBSCAN：選出穩定密度群",
    "body": "HDBSCAN 將密度方法與階層結構結合：跨多個密度層級建樹，選擇穩定存在的群，允許不同群有不同密度，未歸入所選群的點視為雜訊。\n\n它不以單一固定 Eps 直接決定所有最終群組。MinPts 與 min_cluster_size 分別影響局部密度估計與群大小，仍需理解參數意義。"
  },
  {
    "page": 41,
    "title": "Mutual Reachability Distance",
    "body": "\\[d_{mreach}(p,q)=\\max\\{d_{core}(p),d_{core}(q),d(p,q)\\}\\]\n與 OPTICS 不同，此式同時考慮兩端核心距離，因此對稱。稀疏點的核心距離較大，會墊高邊的有效距離，減弱稀疏橋接。\n\n分享整理補充例：兩端核心距離為 2、5，實際距離 3。OPTICS 從 p 到 q 為 max(2,3)=3，反向可為 5；HDBSCAN 兩方向皆為 max(2,5,3)=5。"
  },
  {
    "page": 42,
    "title": "HDBSCAN 的五個步驟",
    "body": "1. 計算 mutual reachability distances。\n2. 用此邊權建立 minimum spanning tree（MST）。\n3. 由大到小移除 MST 邊，得到密度階層。\n4. 依 min_cluster_size 精簡樹，排除太小的分支。\n5. 依穩定度選出最終群組。\n\nMST 以最小總邊權連通所有點；移除較長邊相當於先切斷較弱密度連結。注意此處 MST 邊權已經過 mutual reachability 轉換，不能直接以原始距離代替。"
  },
  {
    "page": 43,
    "title": "Condensed Tree 與穩定度",
    "body": "原圖設定 min_cluster_size=3，以 \\(\\lambda=1/\\varepsilon\\) 表示密度層級；\\(\\lambda\\) 越大代表更高密度。N 在 \\(1/18\\) 離開，其餘點在 \\(1/8\\) 分為 {A,B,C} 與 {D,E,F}。\n\\[Stability(C)=\\sum_{p\\in C}(\\lambda_p-\\lambda_{birth})\\]\n\\(\\lambda_{birth}\\) 是群出生的層級，\\(\\lambda_p\\) 是點離開該群的層級。沿圖補算：\n\\[S(ABC)=3(1/2-1/8)=9/8=1.125\\]\n\\[S(DEF)=3(1/4-1/8)=3/8=0.375\\]\n穩定度同時累計點數與存續密度範圍，不只是存在幾層或群內有多少點。"
  },
  {
    "page": 44,
    "title": "EOM 選父群或子群",
    "body": "Excess of Mass 比較父群穩定度與子樹中最佳可選群集合的穩定度總和。原圖父群 P=8、子群 C1=6、C2=5，所以 \\(6+5=11>8\\)，選 C1、C2。\n\n若父群改為 15，則保留父群並取消其子樹中的群，避免同一批點同時被父群與子群重複分配。依講義規則，父群嚴格較大才選父群，否則選後代。"
  },
  {
    "page": 45,
    "title": "多層 EOM 由下往上算",
    "body": "原圖 A=10，下有 B=5 與 C=8；B 下有 D=3 與 E=4。\n\n先處理 B：\\(S(D)+S(E)=7>5\\)，因此 B 子樹最佳集合是 D、E。\n\n再處理 A：應比較 \\(3+4+8=15\\) 與 A 的 10，而不是直接把 B 的原值 5 加到 C。結果選 C、D、E，總穩定度為 15。\n\n| 方法 | 主要結果 | 不同密度 |\n|---|---|---|\n| DBSCAN | 固定參數下的群與雜訊 | 單一 Eps 常難兼顧 |\n| OPTICS | 排序與可達距離圖 | 呈現多種密度尺度 |\n| HDBSCAN | 階層、穩定群與雜訊 | 依穩定度選群 |"
  },
  {
    "page": 46,
    "title": "Model-Based Approach",
    "body": "模型式分群以機率分布描述群，而不只給每群一個中心或一塊密集區域。資料點可對不同潛在群有不同的後驗歸屬機率。\n\n先理解 hard 與 soft assignment，再引入 mixture model，最後用 EM 在不知道資料來源群的情況下估計參數。"
  },
  {
    "page": 47,
    "title": "Fuzzy Set 與軟式分群",
    "body": "Hard clustering 將每筆非雜訊資料分到一群；soft assignment 允許一筆資料對多群有不同程度的歸屬。\n\n講義以電玩同時涉及 entertainment 與 software 為例。分享整理補充示意：硬式可寫為 (1,0)，軟式可寫為 (0.6,0.4)。數字表達多重歸屬，但 fuzzy membership 與 probabilistic posterior 具有不同數學意義，不能一概叫作機率。"
  },
  {
    "page": 48,
    "title": "Fuzzy Partition Matrix",
    "body": "C1 描述 digital camera 與 lens，C2 描述 computer。矩陣每列是一篇文章，每欄是一個群。\n\n| 文章關鍵詞 | C1 | C2 |\n|---|---|---|\n| R1：digital camera, lens | 1 | 0 |\n| R2：digital camera | 1 | 0 |\n| R3：lens | 1 | 0 |\n| R4：digital camera, lens, computer | 2/3 | 1/3 |\n| R5：computer, CPU | 0 | 1 |\n| R6：computer, computer game | 0 | 1 |\n\n\\[0\\le w_{ij}\\le1,\\qquad\\sum_{j=1}^k w_{ij}=1,\\qquad0<\\sum_{i=1}^n w_{ij}<n\\]\n第一式限制權重，第二式要求每筆分配總和為 1，第三式避免空群或單群完全吸收所有資料。R4 的 2/3、1/3 是教材示例，並非一般文本分群唯一的權重算法。"
  },
  {
    "page": 49,
    "title": "以機率分布描述群",
    "body": "講義用 consumer 與 professional 相機價格分布說明：低價與高價產品有各自分布，但中間區域可能重疊。不能只因某價格落在重疊區就排除其中一類。\n\\[p(o_i)=\\pi_1f_1(o_i)+\\pi_2f_2(o_i)\\]\n\\(\\pi_j\\) 是產生自 component j 的先驗權重，\\(f_j\\) 是該分量的密度。圖上兩條曲線示意不同市場的價格分布；整體密度是加權混合，而非把曲線高度直接當作後驗歸屬機率。"
  },
  {
    "page": 50,
    "title": "Mixture Model 混合模型",
    "body": "\\[p(o_i)=\\sum_{j=1}^k\\pi_j f_j(o_i\\mid\\theta_j),\\qquad\\sum_j\\pi_j=1,\\quad\\pi_j\\ge0\\]\n每筆觀測假設由某一個未知分量產生，\\(\\theta_j\\) 描述分量參數。任務是從觀測資料估計參數與混合權重。\n\nGMM 假設各分量為 Gaussian。對一維分量，參數包含平均與變異數；混合權重反映各分量的相對份量。\\(\\pi_j\\) 是先驗，而 responsibility 是看到資料值後更新的後驗，兩者不能混用。"
  },
  {
    "page": 51,
    "title": "Maximum Likelihood",
    "body": "在各觀測獨立的假設下：\n\\[p(D\\mid\\Theta)=\\prod_{i=1}^n p(o_i\\mid\\Theta)=\\prod_{i=1}^n\\sum_{j=1}^k\\pi_j f_j(o_i\\mid\\theta_j)\\]\n目標是找使資料概似最大的 \\(\\Theta\\)。一維高斯密度為：\n\\[f_j(o_i)=\\frac{1}{\\sqrt{2\\pi}\\sigma_j}\\exp\\left[-\\frac{(o_i-\\mu_j)^2}{2\\sigma_j^2}\\right]\\]\n\n密度不是單點機率；連續變數某個精確值的機率為零，區間機率才由密度積分得到。因分量身分未知，直接最佳化帶有求和與乘積的目標不方便，因此引入 EM。補充：實作常最大化等價的 log-likelihood 以降低數值下溢風險。"
  },
  {
    "page": 52,
    "title": "EM 的兩個步驟",
    "body": "EM 是 Expectation Maximization，以交替估計處理潛在分量身分。\n\nE-step：以目前參數計算每點屬於各群的 responsibility。M-step：把責任值當權重，更新各群分布參數與混合權重。\n\n原表每列責任值加總為 1；每欄加總是有效點數 \\(N_j\\)。分享整理補充例：三列為 (0.9,0.1)、(0.6,0.4)、(0.2,0.8)，故有效點數為 1.7、1.3，合計仍為 3，不必是整數。"
  },
  {
    "page": 53,
    "title": "K-means 與 GMM-EM 比較",
    "body": "| 比較 | K-means | 本章 GMM-EM |\n|---|---|---|\n| 分配 | 最近中心、硬式 | 後驗機率、軟式 |\n| 更新 | 群中心 | 平均、變異與混合權重 |\n| 模型 | 中心與距離 | 機率分布 |\n| 目標 | 最小化 SSE | 最大化 likelihood |\n\n兩者均交替「分配／更新」。重疊區資料在 K-means 被強制選一群，在 EM 則可保留多群責任值。補充：EM 是通用估計框架，此處的軟式分群比較針對教材 GMM，不代表所有使用 EM 的問題都是分群。"
  },
  {
    "page": 54,
    "title": "EM 更新公式",
    "body": "E-step 以加權密度正規化：\n\\[r_{ij}=\\frac{\\pi_j f_j(o_i\\mid\\theta_j)}{\\sum_{l=1}^k\\pi_l f_l(o_i\\mid\\theta_l)}\\]\nM-step 先算有效點數，再求加權平均、加權變異與新權重：\n\\[N_j=\\sum_i r_{ij},\\qquad\\mu_j^{new}=\\frac{\\sum_i r_{ij}o_i}{N_j}\\]\n\\[\\sigma_j^{new}=\\sqrt{\\frac{\\sum_i r_{ij}(o_i-\\mu_j^{new})^2}{N_j}},\\qquad\\pi_j^{new}=\\frac{N_j}{n}\\]\n\n更新標準差時用**新的平均值**。分母為有效點數，不是固定 n，也不是無偏樣本變異數的 n−1。這是一維 Gaussian 的最大概似更新；多維版本需估計協方差矩陣。"
  },
  {
    "page": 55,
    "title": "一次 EM iteration 的完整算例",
    "body": "觀測值 2、5、8；A 初始平均 3、B 平均 7，兩群標準差皆 1、權重皆 0.5。沿用教材近似密度：\n\n| 點 | fA | fB | rA | rB |\n|---|---|---|---|---|\n| 2 | 0.24 | 約 0 | 1 | 0 |\n| 5 | 0.05 | 0.05 | 0.5 | 0.5 |\n| 8 | 約 0 | 0.24 | 0 | 1 |\n\n例如中點 5 的 A 責任值為 \\(0.5(0.05)/(0.5(0.05)+0.5(0.05))=0.5\\)。\n\\[N_A=1+0.5=1.5,\\quad\\mu_A^{new}=\\frac{1(2)+0.5(5)}{1.5}=3\\]\n\\[\\sigma_A^{new}=\\sqrt{\\frac{1(2-3)^2+0.5(5-3)^2}{1.5}}=\\sqrt2\\approx1.414\\]\n\\[\\pi_A^{new}=1.5/3=0.5\\]\nB 同理得到平均 7、標準差 1.414、權重 0.5。一次迭代後平均與權重沒變，但分布變寬；須再用新參數重算 E-step，不能據此說已收斂。\n\n教材把極小高斯密度近似為 0，故 1、0 的責任值與更新結果是近似計算；以完整精度計算時會略有差異。"
  },
  {
    "page": 56,
    "title": "為什麼需要分群評估",
    "body": "接下來由「如何分」轉向「分得是否合理」。分群沒有預先提供訓練用的正確群標籤，不能一律直接套分類 Accuracy。\n\n可以檢查資料是否有自然結構、群數是否合適、結果是否緊密分離；若另外有真實標籤，也可作外部比較。"
  },
  {
    "page": 57,
    "title": "三種評估用途",
    "body": "講義列出：判斷資料是否具有有意義群組結構、比較不同方法或參數、比較兩個分群結果。\n\n分享整理例：同一資料以 K=2、3、4、5 做 K-means，須用適合目標的指標比較。比較前應固定資料、距離定義與前處理，否則分數變化可能來自尺度差異。"
  },
  {
    "page": 58,
    "title": "Cluster Validity",
    "body": "分類常用 Accuracy、Precision、Recall，是因有已知標籤可對照。分群更關心形成的群是否合理、有意義、群內集中與群間分離。\n\n若 Ground Truth 可取得，可拿來評估，但不代表分群訓練必須使用它。外部分數衡量與該標籤的相似程度；若標籤與分析目的不同，仍須檢視群的實際意義。"
  },
  {
    "page": 59,
    "title": "分群評估的三個問題",
    "body": "| 方向 | 問題 | 後續內容 |\n|---|---|---|\n| Clustering tendency | 資料有自然群聚嗎？ | Hopkins |\n| Number of clusters | 應分幾群？ | 經驗法、Elbow、交叉驗證 |\n| Clustering quality | 分群結果好嗎？ | 外部與內部指標 |\n\n先檢查結構傾向，再選參數與群數，最後評估品質。演算法即使能回傳 K 群，也不能證明資料真的有 K 個自然群。"
  },
  {
    "page": 60,
    "title": "Hopkins 的兩種抽樣",
    "body": "第一組 P 從資料空間均勻產生 m 點，計算到 D 最近點的距離 \\(x_i=\\min_{v\\in D}dist(p_i,v)\\)。第二組 Q 從真實資料不放回抽 m 點，計算到**其他**真實點的距離：\n\\[y_i=\\min_{v\\in D,\\ v\\ne q_i}dist(q_i,v)\\]\n\n若群聚明顯，真實點常靠近同群鄰居，y 小；均勻產生的點可能落在群間空隙，x 大。Q 搜尋時若沒有排除自己，距離全是 0，會造成錯誤結果。"
  },
  {
    "page": 61,
    "title": "Hopkins 實算與數值方向",
    "body": "\\[H=\\frac{\\sum x_i}{\\sum x_i+\\sum y_i}\\]\nD={0.9,1,1.3,1.4,1.5,1.8,2,2.1,4.1,7,7.4,7.5,7.7,7.8,7.9,8.1}；P={1.9,4,6,8}，Q={1.3,1.8,7.5,7.9}。\n\n| 抽樣組 | 各最近鄰距離 | 總和 |\n|---|---|---|\n| P 到真實資料 | 0.1、0.1、1.0、0.1 | 1.3 |\n| Q 到其他真實點 | 0.1、0.2、0.1、0.1 | 0.5 |\n\n\\[H=1.3/(1.3+0.5)=13/18\\approx0.7222\\]\n依教材定義，空間隨機分布約 0.5，緊密群聚趨近 1；本例有一定群聚傾向。補充：規則間隔分布通常較靠近 0；不同文獻可能交換分子或使用距離次方，判題以這份講義公式為準。"
  },
  {
    "page": 62,
    "title": "群數：經驗法與 Elbow",
    "body": "經驗法 \\(k\\approx\\sqrt{n/2}\\)，例如 n=200 得 k≈10，平均群大小約 \\(n/k\\approx\\sqrt{2n}=20\\)。這是初估，不保證最適群數。\n\nElbow method 比較不同 K 的 WCSS：\n\\[WCSS=\\sum_{j=1}^k\\sum_{x_i\\in C_j}\\lVert x_i-\\mu_j\\rVert^2\\]\n原圖從快速下降轉為平緩的位置是候選肘點。K 增加時最佳可達的 SSE 不增，但不能只選最小值，否則每點一群即可為零。本頁自編曲線讓你檢查「改善幅度」與肘點，而不是只盯著 SSE 數值。"
  },
  {
    "page": 63,
    "title": "用交叉驗證比較群數",
    "body": "將資料分成 m 份，每次用 m−1 份建立中心，剩餘一份作測試。測試點分配給最近的訓練中心，加總平方距離；每個 K 輪流測試全部 m 份，再比較整體誤差。\n\n與分類交叉驗證相同之處是訓練與測試分開；不同之處是此處衡量到中心的平方距離，非分類正確率。補充：增加 K 仍可能降低測試 SSE，單一距離誤差未必能唯一決定 K，應搭配簡潔性、肘點或分析目的。"
  },
  {
    "page": 64,
    "title": "Extrinsic 與 Intrinsic",
    "body": "| 評估方式 | 依據 | 例子 |\n|---|---|---|\n| Extrinsic 外部評估 | 對照 Ground Truth | Purity、RI、ARI |\n| Intrinsic 內部評估 | 距離、群內緊密與群間分離 | Dunn、Silhouette、DBI |\n\n沒有單一永遠最好的指標。外部指標回答與參考標籤有多像；內部指標回答在所選距離下群結構如何。非球形或不同密度的合理群，未必在所有中心式指標得到最高分。"
  },
  {
    "page": 65,
    "title": "Purity 的加權計算",
    "body": "每群取最多的真實類別所占比例：\n\\[Purity(C_i)=\\frac{\\max_j\\lvert C_i\\cap G_j\\rvert}{\\lvert C_i\\rvert}\\]\n整體是依群大小加權，不是各群純度直接平均：\n\\[Purity=\\frac1n\\sum_i\\max_j\\lvert C_i\\cap G_j\\rvert\\]\n分享整理的補充例：三群共 20 點，多數類別數各為 6、5、5，則純度 (6+5+5)/20=0.8。群名稱不必等於類別名稱，每群各自選最多的真實類別即可。"
  },
  {
    "page": 66,
    "title": "Purity A、B 比較及限制",
    "body": "教材共 11 個物件 a–k，G1 有 6 點、G2 有 4 點、G3 有 1 點。A 將 G1 再拆成兩群，四群多數數量為 4、2、4、1，因此：\n\\[Purity_A=(4+2+4+1)/11=1\\]\nB 的群組組成為 C1：2 個 G1、2 個 G2；C2：3 個 G1、2 個 G2；C3：1 個 G1、1 個 G3。\n\\[Purity_B=(2+3+1)/11=6/11\\approx0.5455\\]\nA 純度為 1 卻不完全等於真實分組，因它把 G1 拆開。極端地每點一群，Purity 必為 1，所以不能只靠純度決定群數。"
  },
  {
    "page": 67,
    "title": "RI 與 ARI：用點對比較",
    "body": "| 真實關係 | 預測同群 | 預測不同群 |\n|---|---|---|\n| 真實同類 | TP | FN |\n| 真實不同類 | FP | TN |\n\n\\[RI=\\frac{TP+TN}{\\binom n2},\\qquad\\binom n2=n(n-1)/2\\]\n分享整理補充例：n=5、TP=3、TN=5、FP=1、FN=1，RI=8/10=0.8。RI 可能受大量 TN 影響，故 ARI 校正隨機一致的期望。\n\\[ARI=\\frac{TP-E}{M-E}\\]\n\\[E=\\frac{(\\sum_i\\binom{a_i}{2})(\\sum_j\\binom{b_j}{2})}{\\binom n2},\\qquad M=\\frac{\\sum_i\\binom{a_i}{2}+\\sum_j\\binom{b_j}{2}}2\\]\n\\(a_i\\) 為真實類別大小、\\(b_j\\) 為預測群大小。ARI=1 表示分組一致，約 0 為隨機期望，負值比隨機期望差；對調群名稱不改變結果。退化情況分母為零時須按所採指標實作的慣例處理。"
  },
  {
    "page": 68,
    "title": "Dunn Index",
    "body": "\\[DI=\\frac{\\delta}{\\Delta},\\qquad\\delta=\\min_{C(o_i)\\ne C(o_j)}d(o_i,o_j),\\qquad\\Delta=\\max_{C(o_i)=C(o_j)}d(o_i,o_j)\\]\n分子是不同群點對中的最近距離，分母是同群點對中的最遠距離。希望群間遠、群內近，因此 Dunn 越大越好。\n\n分享整理補充例：\\(\\delta=12,\\Delta=4\\)，得 DI=3。此直徑是最大距離，不是 BIRCH 均方根直徑。由於取極值，離群點可能顯著影響分數；\\(\\Delta=0\\) 需另行處理。"
  },
  {
    "page": 69,
    "title": "Silhouette 與 Davies–Bouldin",
    "body": "輪廓係數對每點計算：\n\\[s_i=\\frac{b_i-a_i}{\\max(a_i,b_i)},\\qquad S=\\frac1n\\sum_i s_i\\]\n\\(a_i\\) 是到同群其他點的平均距離；\\(b_i\\) 是到其他各群的平均距離中最小者，**不是最近一個外群點的距離**。接近 1 表示良好，接近 0 在邊界，負值可能分錯。補充例 a=2、b=8，得到 0.75；單點群常依慣例設為 0。\n\nDBI 則以群為單位：\n\\[DBI=\\frac1k\\sum_{i=1}^k\\max_{j\\ne i}\\frac{a_i+a_j}{d_{ij}}\\]\n這裡 \\(a_i\\) 改為群 i 的點到中心平均距離，\\(d_{ij}\\) 為中心間歐氏距離，與輪廓公式的符號意義不同。每群取最難分離的其他群，再對群平均。\n\n補充例只有兩群、散布 2 與 3、中心距離 10，兩個比值均為 0.5，因此 DBI=0.5。DBI 越小越好，與 Dunn、Silhouette 方向相反。"
  },
  {
    "page": 70,
    "title": "四大方法與複習總表",
    "body": "| 類型 | 代表方法 | 核心想法 |\n|---|---|---|\n| Partitioning | K-means、K-medoids | 依代表點分配 |\n| Hierarchical | 合併式、分裂式、BIRCH | 階層結構或階層摘要 |\n| Density-based | DBSCAN、OPTICS、HDBSCAN | 密度連通與穩定群 |\n| Model-based | GMM、EM | 潛在分量與機率估計 |\n\n| 評估量 | 需真實標籤 | 解讀方向 |\n|---|---|---|\n| Hopkins（教材定義） | 否 | 接近 1 群聚傾向強 |\n| SSE／WCSS | 否 | 同 K、同資料下越小越好 |\n| Purity、RI、ARI | 是 | 越大越好，注意各自限制 |\n| Dunn、Silhouette | 否 | 越大越好 |\n| DBI | 否 | 越小越好 |\n\n複習順序可依 CF 計算（P.4–7）、CF-tree 插入（P.8–23）、密度可達（P.26–32）、OPTICS 距離（P.35–39）、穩定度與 EOM（P.40–45）、EM 更新（P.52–55）、Hopkins（P.60–61）、群數（P.62–63）、品質指標（P.64–69）。這是學習建議，不是老師公布的正式考試配分。\n\n重要英文對照：Clustering Feature 分群特徵；Threshold 門檻；Core／Border／Noise 核心／邊界／雜訊；Reachability 可達性；Stability 穩定度；Responsibility 責任值；Likelihood 概似；Compactness 緊密程度；Separation 分離程度。"
  }
];
