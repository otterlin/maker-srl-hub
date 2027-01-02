// Shared Unit Catalog for 🛠️ 國中創客與生活科技（4 旗艦專題 ＋ 創意雷切工坊） (Student & Teacher Dual Islands)
window.MAKER_UNITS = [
      {
        id: '3d-printing', omrId: 56, sem: 'live', ch: 'm-fab', theme: 'indigo',
        chap: '創客專題 01｜數位製造與設計思考（原理・種類・Onshape・切片・FDM・光固化）',
        title: '🛠️ 3D 列印全攻略（Onshape 建模・切片原理・FDM 與光固化）',
        comic: '🛠️ 原創 AI 日系彩漫：《創客神匠製造所：從 Onshape 雲端建模、G-code 切片到 FDM × 光固化大對決》',
        desc: '五組 FDM 層高與列印時間實測、3 關 Onshape SOP／切片防炒麵／光固化安全後處理排序、8 格全架構 SVG 填圖，以及超好玩 3 模式 3D 列印即時模擬器！',
        pills: ['📐 Onshape雲端建模', '🔪 切片G-code模擬', '🧵 FDM vs 💜光固化', '🎨 原創AI彩漫單'],
        hubUrl: 'https://otterlin.github.io/maker-srl-hub/3d-printing-lesson-hub/',
        labUrl: 'https://otterlin.github.io/maker-srl-hub/3d-printing-lab/',
        orderParam: 'order', labelParam: 'label',
        wsPdf: 'https://otterlin.github.io/maker-srl-hub/3d-printing-lesson-hub/downloads/' + encodeURIComponent('01_3D 列印原理、Onshape 建模、切片與 FDM／光固化實務_漫畫任務自主學習單.pdf'),
        keyPdf: 'https://otterlin.github.io/maker-srl-hub/3d-printing-lesson-hub/downloads/' + encodeURIComponent('02_3D 列印原理、Onshape 建模、切片與 FDM／光固化實務_漫畫任務自主學習單_教師參考答案版.pdf'),
        signPdf: 'https://otterlin.github.io/maker-srl-hub/3d-printing-lesson-hub/downloads/' + encodeURIComponent('03_公開授課觀課簽到單.pdf'),
        pptxUrl: 'https://otterlin.github.io/maker-srl-hub/3d-printing-lesson-hub/downloads/' + encodeURIComponent('01_3D 列印原理、Onshape 建模、切片與 FDM／光固化實務_圖解教學簡報.pptx')
      },
      {
        id: 'laser-cutting', omrId: 57, sem: 'live', ch: 'm-fab', theme: 'amber',
        chap: '創客專題 02｜數位製造與機構設計（聚焦原理・向量點陣・功率速度・Kerf 卡榫・禁切 PVC）',
        title: '🔥 雷射切割設計全攻略（2D 向量・Kerf 割縫補償・卡榫與防火安全）',
        comic: '🔥 原創 AI 日系彩漫：《光束神匠設計室：向量路徑、Kerf 零誤差卡榫與 PVC 防毒防火大作戰》',
        desc: '五組移動速度切深實測、3 關防跑位加工順序（先雕→劃線→內孔→外框）與卡榫安全 SOP 排序、8 格雷切全架構 SVG 填圖，以及 3 模式雷射聚焦・Kerf 割縫與 PVC 警報互動模擬器！',
        pills: ['🔦 聚焦與功率×速度', '📐 SVG向量 vs PNG點陣', '🧩 Kerf割縫與活頁切縫', '☠️ 禁切PVC防毒防火'],
        hubUrl: 'https://otterlin.github.io/maker-srl-hub/laser-cutting-lesson-hub/',
        labUrl: 'https://otterlin.github.io/maker-srl-hub/laser-cutting-lab/',
        orderParam: 'order', labelParam: 'label',
        wsPdf: 'https://otterlin.github.io/maker-srl-hub/laser-cutting-lesson-hub/downloads/' + encodeURIComponent('01_雷射切割原理、2D 向量設計、割縫補償與卡榫機構實務_漫畫任務自主學習單.pdf'),
        keyPdf: 'https://otterlin.github.io/maker-srl-hub/laser-cutting-lesson-hub/downloads/' + encodeURIComponent('02_雷射切割原理、2D 向量設計、割縫補償與卡榫機構實務_漫畫任務自主學習單_教師參考答案版.pdf'),
        signPdf: 'https://otterlin.github.io/maker-srl-hub/laser-cutting-lesson-hub/downloads/' + encodeURIComponent('03_公開授課觀課簽到單.pdf'),
        pptxUrl: 'https://otterlin.github.io/maker-srl-hub/laser-cutting-lesson-hub/downloads/' + encodeURIComponent('01_雷射切割原理、2D 向量設計、割縫補償與卡榫機構實務_圖解教學簡報.pptx')
      },
      {
        id: 'onshape-3d', omrId: 58, sem: 'live', ch: 'm-cad', theme: 'sky',
        chap: '創客專題 03｜Onshape 實戰教材（Ch1～5・7～8・3DP 認證）',
        title: '📐 Onshape 3D 繪圖與機構組裝實戰（馬克杯・凸輪模擬・608ZZ 陀螺）',
        comic: '📐 原創 AI 日系彩漫：《雲端 CAD 特訓班：從小動物薄殼、曲線馬克杯到凸輪機構與 608ZZ 指尖陀螺》',
        desc: '五組 608ZZ 軸承孔徑公差實測、3 關馬克杯旋轉掃出／Assembly 四結合／獨立 STL 匯出排序、8 格特徵結合填圖，以及 3 模式 Onshape 特徵工廠與凸輪即時動態模擬器！',
        pills: ['🧩 擠出新/新增與薄殼', '☕ 旋轉掃出馬克杯', '⚙️ 凸輪四結合動畫', '🎨 原創AI彩漫單'],
        hubUrl: 'https://otterlin.github.io/maker-srl-hub/onshape-3d-lesson-hub/',
        labUrl: 'https://otterlin.github.io/maker-srl-hub/onshape-3d-lab/',
        orderParam: 'order', labelParam: 'label',
        wsPdf: 'https://otterlin.github.io/maker-srl-hub/onshape-3d-lesson-hub/downloads/' + encodeURIComponent('01_Onshape 3D 繪圖、進階特徵與機構動態組裝實務_漫畫任務自主學習單.pdf'),
        keyPdf: 'https://otterlin.github.io/maker-srl-hub/onshape-3d-lesson-hub/downloads/' + encodeURIComponent('02_Onshape 3D 繪圖、進階特徵與機構動態組裝實務_漫畫任務自主學習單_教師參考答案版.pdf'),
        signPdf: 'https://otterlin.github.io/maker-srl-hub/onshape-3d-lesson-hub/downloads/' + encodeURIComponent('03_公開授課觀課簽到單.pdf'),
        pptxUrl: 'https://otterlin.github.io/maker-srl-hub/onshape-3d-lesson-hub/downloads/' + encodeURIComponent('01_Onshape 3D 繪圖、進階特徵與機構動態組裝實務_圖解教學簡報.pptx')
      },
      {
        id: 'onshape-laser', omrId: 59, sem: 'live', ch: 'm-cad', theme: 'teal',
        chap: '創客專題 04｜Onshape 實戰教材（Ch6 三角龍拼圖・Ch7 雷切 1:1 DXF）',
        title: '🦕 Onshape 雷切繪圖實戰（三角龍立體拼圖・點垂直斜面與 1:1 DXF）',
        comic: '🦕 原創 AI 日系彩漫：《三角龍拼圖工坊：從插圖描邊、空間虛擬斜面、半透明開槽到 1:1 DXF 零誤差雷切》',
        desc: '五組 3 mm 木板 Kerf 槽寬實測、3 關插圖描繪轉移／點垂直斜面合併範圍／工程圖 1:1 刪框 DXF 排序、8 格雷切 CAD 填圖，以及 3 模式十字卡榫・斜面防誤切與 DXF 防呆模擬器！',
        pills: ['🦕 三角龍3D對稱擠出', '📐 點垂直斜面與合併範圍', '📄 刪框1:1匯出DXF', '🎨 原創AI彩漫單'],
        hubUrl: 'https://otterlin.github.io/maker-srl-hub/onshape-laser-lesson-hub/',
        labUrl: 'https://otterlin.github.io/maker-srl-hub/onshape-laser-lab/',
        orderParam: 'order', labelParam: 'label',
        wsPdf: 'https://otterlin.github.io/maker-srl-hub/onshape-laser-lesson-hub/downloads/' + encodeURIComponent('01_Onshape 雷切繪圖、立體動物拼圖與 1_1 DXF 輸出實務_漫畫任務自主學習單.pdf'),
        keyPdf: 'https://otterlin.github.io/maker-srl-hub/onshape-laser-lesson-hub/downloads/' + encodeURIComponent('02_Onshape 雷切繪圖、立體動物拼圖與 1_1 DXF 輸出實務_漫畫任務自主學習單_教師參考答案版.pdf'),
        signPdf: 'https://otterlin.github.io/maker-srl-hub/onshape-laser-lesson-hub/downloads/' + encodeURIComponent('03_公開授課觀課簽到單.pdf'),
        pptxUrl: 'https://otterlin.github.io/maker-srl-hub/onshape-laser-lesson-hub/downloads/' + encodeURIComponent('01_Onshape 雷切繪圖、立體動物拼圖與 1_1 DXF 輸出實務_圖解教學簡報.pptx')
      }
    ];
