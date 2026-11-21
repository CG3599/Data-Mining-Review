const week11Figures = {
  "17": {
    "title": "群代表：平均位置與實際樣本",
    "src": "figures/week11-examples/representatives.svg",
    "caption": "自編一維示例。Medoid 使用絕對距離，選 1、2、9 的成本分別為 9、8、15，故選 2。",
    "kind": "自編教學示意"
  },
  "28": {
    "title": "二元差異：分母為何不同",
    "src": "figures/week11-examples/binary.svg",
    "caption": "自編列聯計數，對稱分母為 2+1+3=6；非對稱分母為 2+1=3。兩式都是差異，越小越接近。",
    "kind": "自編教學示意"
  },
  "31": {
    "title": "同一對點：直線、折線與最大軸差",
    "src": "figures/week11-examples/distances.svg",
    "caption": "教材兩點重繪。黃線表示歐氏直線距離，綠色折線表示 Manhattan 路徑；座標軸僅作方向示意。",
    "kind": "自編教學示意"
  },
  "34": {
    "title": "Gower：各欄先可比較，再加權平均",
    "src": "figures/week11-examples/gower.svg",
    "caption": "依教材物件 1、2 的三欄計算。數值全距取整欄 64−22=42，不是只看兩個物件的差。",
    "kind": "自編教學示意"
  },
  "42": {
    "title": "K-means：指派與中心更新分開看",
    "src": "figures/week11-examples/kmeans.svg",
    "caption": "自編一維算例，每個點恰距所屬中心 0.5。圖中的停止條件是指派不再改變。",
    "kind": "自編教學示意"
  },
  "52": {
    "title": "K-means++：距離平方作抽樣權重",
    "src": "figures/week11-examples/seeding.svg",
    "caption": "自編三個候選點，機率分母是 1²+2²+3²=14。每次加入新中心後都要更新最近距離。",
    "kind": "自編教學示意"
  },
  "67": {
    "title": "同一份資料，不同群間距離",
    "src": "figures/week11-examples/linkage.svg",
    "caption": "自編絕對距離示例。Average 與 Centroid 本例恰好同值，並不代表它們一般等價；下方可互動比較 Ward。",
    "kind": "自編教學示意"
  },
  "73": {
    "title": "Ward：比較增加多少，不是總共有多少",
    "src": "figures/week11-examples/ward.svg",
    "caption": "自編一維例題。先求各群與合併群的平均，再計算平方誤差；ΔSSE 是成本增加量。",
    "kind": "自編教學示意"
  },
  "82": {
    "title": "MST 切邊：刪邊數與群數",
    "src": "figures/week11-examples/mst.svg",
    "caption": "自編鏈狀樹，紅色虛線表示要移除的橋邊。此計數關係以開始時為一棵連通樹為前提。",
    "kind": "自編教學示意"
  }
};
