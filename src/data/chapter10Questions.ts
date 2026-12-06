import { Question } from '../types/study';

export const CHAPTER_10_BANK_VERSION = 2;

export const CHAPTER_10_QUESTIONS: Question[] = [
  {
    "id": "ch10-v2-q-001",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2022 台灣第 2 型糖尿病臨床照護指引》第十二章與《屏東111考題》，糖尿病常見的三大「急性併發症」為何？其中哪兩者合稱為「高血糖危象（或高血糖急症）」？",
    "options": [
      "糖尿病酮酸血症（DKA）、高血糖高滲透壓狀態（HHS）、低血糖；前兩者合稱高血糖急症",
      "視網膜病變、腎病變、神經病變；前兩者合稱高血糖急症",
      "腦中風、心肌梗塞、周邊動脈疾病；後兩者合稱高血糖急症",
      "乳酸性酸中毒、高血鉀、低血鈉；前兩者合稱高血糖急症"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十二章及《屏東111考題》，糖尿病常見急性併發症包括 DKA、HHS 與低血糖；其中 DKA 與 HHS 合稱為高血糖危象或高血糖急症。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000000000
  },
  {
    "id": "ch10-v2-q-002",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》第 16 章流行病學統計，高血糖危象（DKA 與 HHS）約佔所有糖尿病患住院總數的多少比例？",
    "options": [
      "約 1%",
      "約 10%",
      "約 25%",
      "約 50%"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 16，高血糖危象約佔糖尿病患所有住院人次的 1%；《2022 T2DM 指引》亦指出 HHS 入院率低於 DKA，佔原發性糖尿病入院率不到 1%。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000001000
  },
  {
    "id": "ch10-v2-q-003",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於「糖尿病酮酸血症（DKA）」與「高血糖高滲透壓狀態（HHS）」的流行病學與死亡率比較，下列哪些敘述正確？",
    "options": [
      "DKA 多見於較年輕（< 65 歲）的患者，HHS 則較常見於 65 歲以上年長者",
      "HHS 患者的住院率高於 DKA，但死亡率低於 DKA",
      "HHS 的死亡率約在 10%–20%（《屏東111考題》列約 15%），大約是 DKA 患者的 10 倍",
      "《2026 ADA 指引》指出混合型 DKA-HHS（約與純症重疊表現）的住院死亡率高於單純 DKA 或單純 HHS",
      "在美國，DKA 住院死亡率近年已降至 1% 以下（2014 年約 0.4%），但過去十年 DKA/HHS 在第 1 型與第 2 型糖尿病的發生率均呈上升趨勢"
    ],
    "answer": "ACDE",
    "explanation": "依據《2022 T2DM 指引》與《2026 ADA 指引》，DKA 較常見於年輕族群、HHS 較常見於年長者；HHS 入院率低於 DKA，但死亡率（10%–20%）約為 DKA 的 10 倍，故 (B) 錯誤；《2026 ADA 指引》亦指出混合型 DKA-HHS 住院死亡率高於單一型態。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000002000
  },
  {
    "id": "ch10-v2-q-004",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Section 16 引用的出院後追蹤研究，曾經歷一次糖尿病酮酸血症（DKA）事件而出院的患者，其 1 年內年齡校正後死亡率是一般族群的幾倍？",
    "options": [
      "1.5 倍",
      "3 倍",
      "13 倍",
      "50 倍"
    ],
    "answer": "C",
    "explanation": "依據《2026 ADA 指引》Section 16（引用 Shand et al., 2022），因 DKA 住院治療後出院的患者，其 1 年年齡校正死亡率比一般人群高出 13 倍。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000003000
  },
  {
    "id": "ch10-v2-q-005",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2022 台灣第 2 型糖尿病臨床照護指引》引用的「台灣健保資料庫」本土高血糖危象研究，下列哪些結論正確？",
    "options": [
      "高血糖危象（DKA/HHS）不僅增加急性期死亡風險，在發生後「1 個月內」死亡風險最高",
      "在高血糖危象事件發生「4 至 8 年後」，對死亡風險增加仍具有顯著影響，且在老年與非老年病患皆可觀察到",
      "台灣本土 10 年世代研究發現，「慢性胰臟炎」病患是發生 DKA 與 HHS 的高危險群",
      "台灣住院 15 年回溯研究顯示，「高齡」與「中風」與 DKA 及 HHS 死亡率增加顯著相關；「心肌梗塞」與較高的「Charlson 指數」是 HHS 死亡率較高的重要預測因子",
      "台灣研究顯示只要年紀小於 65 歲，發生高血糖危象出院後死亡率即完全恢復與健康人相同"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》第十二章引用台灣健保資料庫研究（Huang et al., 2015; Kao et al., 2016; Lin et al., 2020; Chen et al., 2010），上述 (A)–(D) 皆為台灣本土重要實證結論；(E) 錯誤。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000004000
  },
  {
    "id": "ch10-v2-q-006",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "「高血糖高滲透壓狀態（HHS）」在過去的臨床文獻與考題中，曾有哪些舊稱？（《屏東111考題》）",
    "options": [
      "非酮酸高血糖（NKH）與高血糖高滲透壓非酮體性昏迷（HHNK）",
      "猛爆性第 1 型糖尿病（Fulminant T1DM）",
      "黎明現象（Dawn phenomenon）",
      "梭莫基現象（Somogyi effect）"
    ],
    "answer": "A",
    "explanation": "依據《屏東111考題》「高血糖急症」章節，HHS 過去亦稱為非酮酸高血糖（nonketotic hyperglycemia, NKH）或高血糖高滲透壓非酮體性昏迷（HHNK）。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000005000
  },
  {
    "id": "ch10-v2-q-007",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於「糖尿病酮酸血症（DKA）」的核心病理生理機轉，下列哪些敘述正確？",
    "options": [
      "在「極度胰島素缺乏」加上「升糖素（及其他拮抗荷爾蒙）過多」的狀態下發生",
      "肝臟葡萄糖生成增加，且骨骼肌等周邊組織對葡萄糖攝取與利用下降，引發高血糖與滲透性利尿脫水",
      "脂肪分解（lipolysis）大幅增加，使血中游離脂肪酸（FFA）上升並大量運送至肝臟進行 β-氧化，產生大量酮體",
      "因為患者體內尚有足夠的基礎胰島素抑制脂肪分解，所以完全不會產生酮體",
      "病程進展通常較為迅速，多於發病 2 至 3 日內即出現明顯臨床症狀"
    ],
    "answer": "ABCE",
    "explanation": "依據《2022 T2DM 指引》第十二章與《屏東111考題》，DKA 係因極度胰島素缺乏與升糖素過多導致高血糖、脫水及脂肪分解產生酮酸血症，病程發展迅速（< 3 天或 2–3 日）；「尚有足夠胰島素抑制脂肪分解而無明顯酮體」則是 HHS 的機轉，故 (D) 錯誤。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000006000
  },
  {
    "id": "ch10-v2-q-008",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "相較於 DKA，為什麼「高血糖高滲透壓狀態（HHS）」患者雖然血糖極高（常 > 600 mg/dL），卻通常不會產生明顯的酮血症與代謝性酸中毒？",
    "options": [
      "因為 HHS 患者體內仍保有少許殘餘胰島素，足以抑制脂肪分解與酮體生成，但不足以抑制肝糖輸出與促進周邊葡萄糖利用",
      "因為 HHS 患者的肝臟完全無法合成酮體",
      "因為 HHS 患者飲水過多把酮體全部稀釋",
      "因為 HHS 只發生在完全沒有胰島素分泌的第 1 型糖尿病患"
    ],
    "answer": "A",
    "explanation": "依據《屏東111考題》及《2022 T2DM 指引》，HHS 好發於第 2 型糖尿病年長者，因胰島素缺乏相對較不嚴重（尚有足夠胰島素抑制脂肪分解），故不易產生大量酮體與酸中毒，但高血糖引發嚴重滲透性利尿與脫水。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000007000
  },
  {
    "id": "ch10-v2-q-009",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "下列哪一項最常被列為誘發糖尿病酮酸血症（DKA）與高血糖高滲透壓狀態（HHS）的最常見「促發因子（Precipitating factor）」？",
    "options": [
      "感染症（如肺炎、泌尿道感染、敗血症）",
      "輕微近視",
      "每日飲水 2,000 mL",
      "規律每天散步 30 分鐘"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》與《屏東111考題》，感染（肺炎、泌尿道感染等）是最常見的高血糖危象觸發因子；其他常見誘因包含中斷或劑量不足之胰島素治療、急性心肌梗塞、腦中風、胰臟炎、創傷及特定藥物。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000008000
  },
  {
    "id": "ch10-v2-q-010",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2022 T2DM 指引》第十二章，除了感染與停打胰島素外，下列哪些藥物或共病事件亦可能誘發高血糖急症（DKA 或 HHS）？",
    "options": [
      "非典型抗精神病藥物 Olanzapine 與鋰鹽（Lithium）",
      "類固醇（Steroids）與利尿劑（Diuretics）",
      "SGLT2 抑制劑（特別是併用生酮飲食、禁食或術前未停藥時）",
      "急性心肌梗塞、腦中風與急性／慢性胰臟炎",
      "單純補充每日建議劑量（600 IU）之維生素 D"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》第十二章，DKA 促發因子列有肺炎、泌尿道感染、心肌梗塞、腦中風、胰臟炎、創傷、olanzapine、鋰鹽、SGLT2i 及突然停用胰島素等；HHS 常見誘因包含感染、中風、心梗、類固醇與利尿劑。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000009000
  },
  {
    "id": "ch10-v2-q-011",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "比較 DKA 與 HHS 患者發病時的全身平均「缺水量（Fluid deficit）」，下列何者正確？",
    "options": [
      "DKA 約缺水 3–6 公升；HHS 脫水更嚴重，約缺水 8–10 公升",
      "DKA 約缺水 10–15 公升；HHS 約缺水 1–2 公升",
      "兩者皆不超過 1 公升",
      "兩者皆必然超過 20 公升"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十二章，DKA 病人一般約缺水 3–6 L，而 HHS 病人因病程較緩慢且滲透性利尿持續時間長，缺水現象（約 8–10 L）較 DKA 更嚴重。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000010000
  },
  {
    "id": "ch10-v2-q-012",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《屏東111考題》「糖尿病酮酸中毒指標」表格與《2022 T2DM 指引》，DKA 患者常出現下列哪些臨床徵候與症狀？",
    "options": [
      "深且快的喘息性呼吸（Kussmaul 庫氏呼吸）與呼氣有丙酮／水果味",
      "噁心、嘔吐、腹痛與食慾下降等腸胃道症狀",
      "血液容積減少、姿位性低血壓、平躺時頸靜脈／頸動脈缺乏血液填充與皮膚失去彈性",
      "「眼球軟化（soft eyeballs）」常作為成人嚴重脫水的晚期表現",
      "必定出現持續 40°C 以上的高燒（發燒是酮體本身直接產生的症狀）"
    ],
    "answer": "ABCD",
    "explanation": "依據《屏東111考題》DKA 指標表，DKA 徵候包含庫氏呼吸、水果味呼氣、噁心嘔吐腹痛、姿位性低血壓、皮膚失去彈性（小孩較早產生）及眼球軟化（成人嚴重脫水晚期表現）；原考題第 11 題指出「發燒」並非酮體產生的直接症狀（發燒常來自潛在感染），故 (E) 錯誤。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000011000
  },
  {
    "id": "ch10-v2-q-013",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "為什麼高齡患者特別容易發展成「高血糖高滲透壓狀態（HHS）」且較易延誤就醫？",
    "options": [
      "因為年長者口渴中樞感覺減退與自行喝水補充能力變差，病程發展緩慢（> 5–10 天）且初期症狀不明顯",
      "因為年長者一定不會發生感染",
      "因為年長者完全沒有腎臟排尿功能",
      "因為年長者絕對不會出現意識改變"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》與《屏東111考題》，HHS 好發於年長者（或受傷行動不便獨居老人），病程緩慢（> 5 天或 7–10 天），因口渴中樞減退、自行補水能力差，初期症狀不明顯而逐漸進展至嚴重脫水與昏迷。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000012000
  },
  {
    "id": "ch10-v2-q-014",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於「第 2 型糖尿病患」是否會發生糖尿病酮酸血症（DKA），下列敘述何者正確？（《屏東111考題》）",
    "options": [
      "第 2 型糖尿病患「也可能」在嚴重感染、壓力或使用 SGLT2 抑制劑等誘因下併發 DKA，並非絕不會發生",
      "第 2 型糖尿病患在任何情況下都絕對不會發生 DKA",
      "發生 DKA 的人 100% 都是第 1 型糖尿病兒童",
      "第 2 型糖尿病患發生 DKA 比第 1 型更常見"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》、《2026 ADA 指引》及《屏東111考題》，DKA 雖較常發生於第 1 型糖尿病，但第 2 型糖尿病患在嚴重誘發因子或特定藥物（如 SGLT2i）影響下亦可能併發 DKA。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000013000
  },
  {
    "id": "ch10-v2-q-015",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於 DKA 與 HHS 臨床症狀表現之差異比較，下列哪些敘述正確？",
    "options": [
      "DKA 病情發展迅速（通常 < 3 天）；HHS 病程較緩慢（通常 > 5 天或 7–10 天）",
      "DKA 噁心、嘔吐、腹痛等腸胃道症狀較明顯；HHS 腸胃道症狀較少",
      "DKA 有明顯庫氏呼吸（Kussmaul breathing）與丙酮水果味；HHS 因無明顯酸中毒故庫氏呼吸少見",
      "僅 DKA 會出現意識障礙與昏迷，HHS 患者意識永遠保持清醒",
      "DKA 血糖一般介於 > 250 至 < 600 mg/dL（但亦可能更高或 < 200 mg/dL）；HHS 血糖常 > 600 mg/dL（甚至 > 1,000 mg/dL）"
    ],
    "answer": "ABCE",
    "explanation": "依據《屏東111考題》表 1 與《2022 T2DM 指引》，HHS 因嚴重高滲透壓與脫水，極常出現嗜睡、意識不清、木僵（stupor）甚至昏迷，故 (D) 錯誤。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000014000
  },
  {
    "id": "ch10-v2-q-016",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2022 T2DM 指引》參考文獻提及之「猛爆性第 1 型糖尿病（Fulminant Type 1 Diabetes）」，其臨床與實驗室典型表現為何？",
    "options": [
      "發病極為急速、常於短時間內迅速進展至 DKA、缺乏典型糖尿病相關自體抗體、且發病時 HbA1c 常接近正常或僅輕微升高",
      "病程長達 10 年以上才緩慢出現輕微高血糖",
      "必定伴隨極高濃度的 GAD 自體抗體",
      "只發生在肥胖且無酮體的 80 歲長者"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十二章及第一章引述（Imagawa et al., 2000/2012），猛爆性第 1 型糖尿病特徵為極快速起病並進展為 DKA、缺乏胰島自體抗體，且因高血糖發生時間極短，就診時 HbA1c 相對不高。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000015000
  },
  {
    "id": "ch10-v2-q-017",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《屏東111考題》「糖尿病酮酸中毒指標」表格，下列哪一組常規血液檢查指標在 DKA 脫水時會「代償性或濃縮性上升」？",
    "options": [
      "血色素（Hb）、血球比容（Hct）、總蛋白質濃度、血液尿素氮（BUN）與肌酸酐（Cr）",
      "動脈血酸鹼值（pH）與重碳酸鹽（HCO3-）",
      "動脈血二氧化碳分壓（PCO2）大幅上升至 > 60 mmHg",
      "血漿滲透壓必然降至 < 250 mOsm/kg"
    ],
    "answer": "A",
    "explanation": "依據《屏東111考題》指標表，DKA 因嚴重血液濃縮與脫水，血色素、血球比容、總蛋白質濃度、BUN 與肌酸酐均可能上升；而代謝性酸中毒代償換氣會使 pH < 7.3、HCO3- < 18 mEq/L 且 PCO2 下降（< 35 mmHg）。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000016000
  },
  {
    "id": "ch10-v2-q-018",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "為何 DKA 患者就診時，其血清「鉀離子（K+）」檢驗數值在抽血當下常呈現「正常甚至偏高（例如 5.2 mEq/L）」，但體內其實處於「總鉀量嚴重缺乏」狀態？",
    "options": [
      "因胰島素缺乏、細胞外滲透壓升高及酸中毒（H+ 進入細胞換出 K+），促使細胞內鉀離子大量移出至血液中，隨後又經滲透性利尿從尿液大量流失",
      "因為 DKA 患者腎臟完全停止排泄鉀離子",
      "因為肝臟合成過多鉀離子",
      "因為丙酮會直接轉化為鉀離子"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》與《屏東111考題》，DKA 時雖然血鉀濃度在初診時可能正常或偏高（因酸中毒、高滲透壓與缺胰島素導致細胞內鉀移向細胞外），但實際上全身總鉀儲備已因長期滲透性利尿與嘔吐而嚴重流失。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000017000
  },
  {
    "id": "ch10-v2-q-019",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "當臨床醫師在 DKA 病患身上觀察到「Kussmaul 庫氏呼吸（深且快的呼吸）」時，對應的動脈血液氣體分析（ABG）通常會出現哪些變化？",
    "options": [
      "動脈血 pH 值下降（< 7.30）",
      "血清重碳酸鹽（HCO3-）下降（< 18 mmol/L 或 mEq/L）",
      "動脈血二氧化碳分壓（PCO2）代償性下降（< 35 mmHg）",
      "血清陰離子間隙（Anion gap）擴大（> 10–12 mEq/L）",
      "動脈血 pH 值上升至 > 7.55 之嚴重代謝性鹼中毒"
    ],
    "answer": "ABCD",
    "explanation": "依據《屏東111考題》DKA 指標表與《2022 T2DM 指引》，庫氏呼吸是身體對嚴重代謝性酸中毒（pH < 7.3、HCO3- < 18、Anion gap 擴大）進行的呼吸代償（過度換氣排出 CO2，故 PCO2 < 35 mmHg）。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000018000
  },
  {
    "id": "ch10-v2-q-020",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "一位 78 歲獨居長者罹患第 2 型糖尿病 15 年，近期因泌尿道感染發燒且食慾水份攝取減少一週，被家人發現嗜睡、意識模糊送急診。檢查發現血糖 860 mg/dL、有效滲透壓 345 mOsm/kg、動脈血 pH 7.36、HCO3- 21 mEq/L、血酮 0.4 mmol/L。最可能的診斷為何？",
    "options": [
      "單純性第 1 級低血糖",
      "高血糖高滲透壓狀態（HHS）",
      "嚴重糖尿病酮酸血症（Severe DKA）",
      "正常血糖酮酸中毒（Euglycemic DKA）"
    ],
    "answer": "B",
    "explanation": "本個案為年長 T2DM 合併感染誘因、病程較慢（一週）、血糖 ≥ 600 mg/dL、有效滲透壓 > 320（或 > 300）mOsm/kg、且無明顯酸中毒（pH ≥ 7.3）與酮血症（BOHB < 0.6 mmol/L），完全符合 HHS 診斷。",
    "topic": "流行病學、台灣本土實證、致病機轉與臨床表現",
    "isSample": false,
    "createdAt": 1766000019000
  },
  {
    "id": "ch10-v2-q-021",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Table 16.1 最新共識標準（Umpierrez et al., 2024），確立「糖尿病酮酸血症（DKA）」診斷必須同時滿足三大要件，下列敘述何者正確？",
    "options": [
      "(1) 血糖 ≥ 200 mg/dL（11.1 mmol/L）或有糖尿病史；(2) β-羥基丁酸 ≥ 3.0 mmol/L 或尿酮試紙 ≥ 2+；(3) 代謝性酸中毒（pH < 7.3 且／或 HCO3- < 18 mmol/L）",
      "只要隨機血糖 > 140 mg/dL 即可診斷 DKA，不需測酮體與酸鹼值",
      "血糖必須 > 600 mg/dL 且有效滲透壓 > 320 mOsm/kg",
      "必須動脈血 pH < 7.0 且完全昏迷才算 DKA"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Table 16.1，2024 共識已將 DKA 血糖門檻由過去的 > 250 mg/dL 調整為「≥ 200 mg/dL 或有糖尿病病史」（以涵蓋 euglycemic DKA），加上酮症（BOHB ≥ 3.0 mmol/L 或尿酮 ≥ 2+）及代謝性酸中毒（pH < 7.3 且／或 HCO3- < 18 mmol/L）。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000020000
  },
  {
    "id": "ch10-v2-q-022",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2026 ADA 指引》Table 16.1，確立「高血糖高滲透壓狀態（HHS）」診斷必須同時符合下列哪幾項條件？",
    "options": [
      "血漿葡萄糖 ≥ 600 mg/dL（33.3 mmol/L）",
      "計算有效血漿滲透壓 > 300 mOsm/kg，或總血漿滲透壓 > 320 mOsm/kg",
      "無顯著酮血症：β-羥基丁酸 < 3.0 mmol/L 或尿酮試紙 < 2+",
      "無顯著酸中毒：pH ≥ 7.3 且重碳酸鹽（HCO3-）濃度 ≥ 15 mmol/L（《2022 T2DM》ADA 傳統表列 > 18 mEq/L）",
      "血中陰離子間隙必須大於 25 mEq/L 且尿酮必須 ≥ 3+"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Table 16.1，HHS 診斷必須滿足：(1) 血糖 ≥ 600 mg/dL、(2) 有效滲透壓 > 300 mOsm/kg 或總滲透壓 > 320 mOsm/kg、(3) BOHB < 3.0 mmol/L 或尿酮 < 2+、(4) pH ≥ 7.3 且 HCO3- ≥ 15 mmol/L。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000021000
  },
  {
    "id": "ch10-v2-q-023",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "比較《2022 T2DM 指引》表一中所列的「ADA 傳統 DKA 診斷表」與「英國（UK）DKA 診斷標準」，下列敘述何者錯誤？",
    "options": [
      "ADA 傳統分級依嚴重度將 DKA 分為 Mild、Moderate、Severe 三級，血糖皆列 > 250 mg/dL",
      "英國（UK）標準將 DKA 血糖門檻訂為 > 200 mg/dL、HCO3- < 15 mEq/L、血酮 > 3.0 mmol/L 或尿酮 > 2+",
      "英國（UK）標準對 HHS 的血糖定義為 > 540 mg/dL（> 30 mmol/L）",
      "英國（UK）標準完全不使用血酮 β-羥基丁酸數值，且將 DKA 動脈血 pH 訂為 > 7.45"
    ],
    "answer": "D",
    "explanation": "依據《2022 T2DM 指引》表一，UK 標準明確將血中 β-羥基丁酸 > 3.0 mmol/L 列為 DKA 診斷核心指標之一，且 pH < 7.3，故 (D) 錯誤。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000022000
  },
  {
    "id": "ch10-v2-q-024",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2022 T2DM 指引》表一，當一位 DKA 患者動脈血 pH 為 7.15、血清 HCO3- 為 12 mEq/L、陰離子間隙 > 12、β-羥基丁酸為 5.5 mmol/L、意識狀態呈嗜睡（drowsy），其 DKA 嚴重度分級屬於哪一級？",
    "options": [
      "輕度（Mild DKA）",
      "中度（Moderate DKA）",
      "重度（Severe DKA）",
      "不符合 DKA"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》表一，中度 DKA 特徵為：pH 7.00–7.24、HCO3- 10 至 < 15 mEq/L、BOHB 4–8 mmol/L、Anion gap > 12、意識狀態為 Alert/drowsy。（輕度為 pH 7.25–7.30、HCO3- 15–18；重度為 pH < 7.00、HCO3- < 10、Stupor/coma）。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000023000
  },
  {
    "id": "ch10-v2-q-025",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "承上題，依據《2022 T2DM 指引》表一，「重度（Severe）DKA」的典型動脈血 pH、HCO3- 與意識狀態表現分別為何？",
    "options": [
      "pH < 7.00；HCO3- < 10 mEq/L；木僵或昏迷（Stupor/coma）",
      "pH 7.25–7.30；HCO3- 15–18 mEq/L；清醒（Alert）",
      "pH > 7.30；HCO3- > 18 mEq/L；完全清醒",
      "pH 7.10–7.20；HCO3- 12–14 mEq/L；僅輕微焦慮"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》表一，Severe DKA 定義為動脈血 pH < 7.00、HCO3- < 10 mEq/L、BOHB > 8 mmol/L、Anion gap > 12、且常呈現 stupor/coma 意識狀態。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000024000
  },
  {
    "id": "ch10-v2-q-026",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於 DKA 體內產生並累積的「三種酮體」與臨床檢測特性，下列哪些敘述正確？",
    "options": [
      "三種酮體分別為：乙醯乙酸（Acetoacetic acid）、β-羥基丁酸（β-hydroxybutyric acid）與丙酮（Acetone）",
      "「丙酮（Acetone）」屬於酮體，但化學上「不是酸」，且具揮發性導致呼氣有水果味",
      "傳統「硝普鈉試驗（Nitroprusside test）」主要偵測乙醯乙酸（與少量丙酮），「無法」偵測 β-羥基丁酸",
      "在 DKA 急性期，血中「β-羥基丁酸」常為最主要累積的酮酸；當開始胰島素治療改善後，β-羥基丁酸會先被氧化轉變回乙醯乙酸，可能使尿酮短暫看似未下降甚至更明顯",
      "尿酮檢查比直接測血中 β-羥基丁酸更能精準即時地追蹤 DKA 治療反應"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》第十二章，DKA 累積三種酮體，丙酮不是酸；硝普鈉法僅測乙醯乙酸（及丙酮），無法測 β-羥基丁酸；直接測定血中 β-羥基丁酸才是監測治療反應的最佳選擇，故 (E) 錯誤。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000025000
  },
  {
    "id": "ch10-v2-q-027",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2022 T2DM 指引》第十二章與臨床檢驗原則，計算「有效血漿滲透壓（Effective serum osmolality）」時，公式中的鈉離子濃度（Na）應代入哪一個數值？",
    "options": [
      "實際測量的血漿鈉離子濃度（Measured Na），「而非」經過高血糖校正後的鈉離子濃度",
      "經過 2.4 係數校正後的鈉離子濃度",
      "經過 1.6 係數校正後的鈉離子濃度",
      "尿液鈉離子濃度"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十二章（引用 Hirsch et al., UpToDate 2021），計算有效 Posm = [2 × Na (mEq/L)] + [葡萄糖 (mg/dL) ÷ 18] 時，公式中的 Na 濃度是「實際測量的血漿 Na 濃度」，而不是校正後的 Na 濃度。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000026000
  },
  {
    "id": "ch10-v2-q-028",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "某位 HHS 病患送至急診，實驗室檢驗顯示：實際測量血鈉（Measured Na）= 140 mEq/L，血漿葡萄糖（Glucose）= 900 mg/dL，BUN = 42 mg/dL。請問該病患的「有效血漿滲透壓（Effective Posm）」約為多少 mOsm/kg？",
    "options": [
      "280 mOsm/kg",
      "330 mOsm/kg",
      "345 mOsm/kg",
      "400 mOsm/kg"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》有效滲透壓公式：Effective Posm = [2 × Measured Na] + [Glucose / 18] = (2 × 140) + (900 ÷ 18) = 280 + 50 = 330 mOsm/kg（已超過 > 300 或 > 320 mOsm/kg 之 HHS 診斷標準；計算有效滲透壓不計入 BUN/Urea，因尿素可自由通過細胞膜）。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000027000
  },
  {
    "id": "ch10-v2-q-029",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "嚴重高血糖會因滲透壓將細胞內水分拉至細胞外液，導致抽血測得的血鈉濃度被低估（假性低血鈉）。依據《2022 T2DM 指引》第十二章列出的兩種常見「校正鈉離子（Corrected Na）」計算公式，下列哪些正確？",
    "options": [
      "Corrected Na = measured Na + 1.6 × (Glucose − 100) / 100",
      "Corrected Na = measured Na + 2.4 × (Glucose − 100) / 100（特別當血糖明顯升高如 > 400 mg/dL 時文獻常用此係數）",
      "Corrected Na = measured Na − 1.6 × (Glucose − 100) / 100",
      "Corrected Na = measured Na + 10 × (Glucose / 18)",
      "依據校正後的血鈉數值，可協助醫師評估病患真正的體液鈉狀態以決定後續輸液選擇（如 0.9% NaCl vs 0.45% NaCl）"
    ],
    "answer": "ABE",
    "explanation": "依據《2022 T2DM 指引》第十二章，假性低血鈉在不同文獻中有兩種常用校正法：measured Na + 2.4 × (Glucose-100)/100 與 measured Na + 1.6 × (Glucose-100)/100，用於評估真實鈉狀態以調整輸液成分。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000028000
  },
  {
    "id": "ch10-v2-q-030",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "承第 28 題，若一位 DKA 病患實際測量血鈉為 130 mEq/L，血糖為 600 mg/dL。若使用「每升高 100 mg/dL 加 1.6 mEq/L」的校正公式計算，其校正後血鈉濃度應為多少 mEq/L？",
    "options": [
      "122 mEq/L",
      "130 mEq/L",
      "138 mEq/L",
      "142 mEq/L"
    ],
    "answer": "C",
    "explanation": "Corrected Na = 130 + 1.6 × (600 − 100) / 100 = 130 + (1.6 × 5) = 130 + 8 = 138 mEq/L。（若用 2.4 係數則為 130 + 12 = 142 mEq/L；本題明確指定使用 1.6 公式，故為 138 mEq/L）。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000029000
  },
  {
    "id": "ch10-v2-q-031",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2022 T2DM 指引》第十二章，血清「陰離子間隙（Serum anion gap）」的標準計算公式為何？DKA 時通常大於多少 mEq/L？",
    "options": [
      "Serum Na − (Serum Cl + Serum HCO3-)；大於 10–12 mEq/L",
      "Serum Na + Serum K + Serum Cl；小於 5 mEq/L",
      "Serum Cl − (Serum Na + Serum HCO3-)；大於 20 mEq/L",
      "(2 × Serum Na) + (Glucose / 18)；大於 320 mEq/L"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十二章，Serum anion gap = Serum sodium − (serum chloride + bicarbonate)，DKA 患者因體內累積大量未測定的酮酸陰離子，Anion gap 通常 > 10–12 mEq/L。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000030000
  },
  {
    "id": "ch10-v2-q-032",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "某位第 1 型糖尿病患因嘔吐腹痛送急診，檢驗結果：Na = 134 mEq/L、Cl = 96 mEq/L、HCO3- = 12 mEq/L、pH = 7.18、血糖 = 420 mg/dL、血酮 = 6.2 mmol/L。關於此病患的檢驗判讀，下列哪些正確？",
    "options": [
      "血清陰離子間隙（Anion gap）為 26 mEq/L，屬於高陰離子間隙代謝性酸中毒",
      "有效血漿滲透壓約為 291.3 mOsm/kg（未達 HHS > 300 或 > 320 標準）",
      "依《2022 T2DM》表一分級，此個案屬於中度（Moderate）DKA",
      "血糖為 420 mg/dL，屬於正常血糖酮酸中毒（Euglycemic DKA）",
      "依《2026 ADA》Table 16.1，此個案已完全符合 DKA 診斷標準"
    ],
    "answer": "ABCE",
    "explanation": "計算：Anion gap = 134 − (96 + 12) = 26 mEq/L（> 12）；Effective Posm = (2 × 134) + (420/18) = 268 + 23.3 = 291.3 mOsm/kg；pH 7.18、HCO3- 12、BOHB 6.2 符合 Moderate DKA（《2022 T2DM》）及 DKA 診斷（《2026 ADA》）。血糖 420 mg/dL 非 euglycemic DKA（< 200 mg/dL），故 (D) 錯誤。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000031000
  },
  {
    "id": "ch10-v2-q-033",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "比較《2026 ADA 指引》Table 16.1 與傳統舊標準對「總血漿滲透壓（Total serum osmolality）」與「有效血漿滲透壓（Effective serum osmolality）」的計算差異，兩者主要差別在於總滲透壓多計入了哪一項溶質？",
    "options": [
      "血中尿素（Urea / BUN）濃度",
      "血中白蛋白（Albumin）濃度",
      "血中乳酸（Lactate）濃度",
      "血中鈣離子濃度"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Table 16.1，有效血漿滲透壓公式為 [2 × Na+ (mmol/L) + glucose (mmol/L)]（標準 > 300 mOsm/kg）；總血漿滲透壓則再加計 urea (mmol/L)（標準 > 320 mOsm/kg）。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000032000
  },
  {
    "id": "ch10-v2-q-034",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "為何《2026 ADA 指引》與《2022 T2DM 指引》皆強烈建議在 DKA 診斷與治療監測時，優先使用「直接測定血中 β-羥基丁酸（BOHB）」而非僅依賴「尿酮硝普鈉試紙」？",
    "options": [
      "因為硝普鈉法不測主要酮酸 β-羥基丁酸、尿酮反映膀胱積存尿液會有時間延遲，且受治療後 BOHB 轉回乙醯乙酸影響易誤判病情",
      "因為尿酮試紙無法保存超過 1 天",
      "因為血中 β-羥基丁酸濃度永遠與血糖完全成等比例",
      "因為健康人的尿液每天都會呈現 3+ 強陽性尿酮"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》與《2026 ADA 指引》，直接測定血中 β-羥基丁酸能即時反映當下血中主要酮酸濃度與胰島素治療清除反應；尿酮受膀胱滯留及硝普鈉法原理限制，治療初期可能出現假性持續陽性或加重。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000033000
  },
  {
    "id": "ch10-v2-q-035",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2022 T2DM 指引》與《2026 ADA 指引》，使用傳統「硝普鈉試驗（Nitroprusside test）」檢測酮體時，可能受到下列哪些臨床情況或藥物的干擾而產生「偽陰性」或「偽陽性」判讀困擾？",
    "options": [
      "急性早期 DKA 以 β-羥基丁酸為主且乙醯乙酸比例尚低時，硝普鈉試紙可能低估實際酮酸嚴重度（甚至偽陰性）",
      "試紙過期或受潮曝露於空氣中，容易出現偽陰性",
      "含巰基（sulfhydryl group）藥物如 Captopril 等可能與硝普鈉反應造成偽陽性",
      "治療緩解過程中，β-羥基丁酸氧化為乙醯乙酸，導致尿酮檢驗看似遲遲無法轉陰",
      "服用每日 600 IU 維生素 D 會使硝普鈉試紙立即變成深黑色"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》及臨床酮體檢測原理，硝普鈉法僅測乙醯乙酸不測 BOHB，易在早期低估及後期延遲轉陰；且試紙受潮過期易偽陰性、含巰基藥物（如 Captopril）可致偽陽性。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000034000
  },
  {
    "id": "ch10-v2-q-036",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Table 16.1，要區分單純「高血糖高滲透壓狀態（HHS）」與「混合型 DKA-HHS」，下列哪一組數據最支持「混合型 DKA-HHS」？",
    "options": [
      "血糖 780 mg/dL、有效滲透壓 335 mOsm/kg、同時合併 pH 7.12、HCO3- 11 mmol/L 及 β-羥基丁酸 4.8 mmol/L",
      "血糖 780 mg/dL、有效滲透壓 335 mOsm/kg、pH 7.38、HCO3- 22 mmol/L、β-羥基丁酸 0.3 mmol/L",
      "血糖 320 mg/dL、有效滲透壓 285 mOsm/kg、pH 7.15、HCO3- 12 mmol/L、β-羥基丁酸 5.0 mmol/L",
      "血糖 150 mg/dL、有效滲透壓 275 mOsm/kg、pH 7.20、HCO3- 13 mmol/L、β-羥基丁酸 4.2 mmol/L"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Table 16.1，(A) 同時符合 HHS 的極高血糖與高滲透壓（≥ 600 mg/dL、> 300/320 mOsm/kg）以及 DKA 的代謝性酸中毒與顯著酮症（pH < 7.3、HCO3- < 18、BOHB ≥ 3.0 mmol/L），屬於高死亡風險的混合型 DKA-HHS。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000035000
  },
  {
    "id": "ch10-v2-q-037",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "當急診室接獲一位疑似 DKA 或 HHS 的病患時，除了血糖、動脈／靜脈血氣體分析（pH、HCO3-）、血酮／尿酮、電解質（Na、K、Cl）、BUN/Cr 外，還應進行哪些檢查以找出「潛在促發因子」？",
    "options": [
      "完整血液計數（CBC）、尿液分析與細菌培養、血液培養、胸部 X 光與心電圖（ECG）等",
      "僅需測一次糖化血色素即可，不需任何感染或心臟檢查",
      "必須先做骨密度 DXA 檢查",
      "必須先做 75 克口服葡萄糖耐受試驗（OGTT）"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十二章與《2026 ADA 指引》Section 16，高血糖危象的死亡率主要由潛在誘發疾病（敗血症、肺炎、UTI、心肌梗塞、腦中風等）引起，診斷時務必積極檢驗感染源與心血管事件（絕對禁止對急性高血糖危象做 OGTT）。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000036000
  },
  {
    "id": "ch10-v2-q-038",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於「靜脈血氣體（Venous blood gas, VBG）」與「動脈血氣體（Arterial blood gas, ABG）」在評估與追蹤 DKA 酸鹼值時的臨床實務原則，下列哪些正確？",
    "options": [
      "《2026 ADA 指引》Figure 16.1 在治療監測與 DKA 緩解定義中，明確採用「靜脈 pH（Venous pH）> 7.3」作為評估標準",
      "若無嚴重呼吸衰竭或休克需精確測氧分壓，追蹤期使用靜脈血 pH（與動脈血 pH 差距極小，約差 0.02–0.03）可減少反覆動脈穿刺疼痛與併發症",
      "治療期間應每 2–4 小時追蹤電解質、腎功能、靜脈 pH、滲透壓與血糖直到穩定",
      "追蹤 DKA 緩解時不可抽靜脈血，必須每小時執行股動脈穿刺",
      "《2022 T2DM》表一在初始診斷表格列有動脈血 pH 分級（7.25–7.30 / 7.00–7.24 / < 7.00）"
    ],
    "answer": "ABCE",
    "explanation": "依據《2026 ADA 指引》Figure 16.1，治療過程中每 2–4 小時檢查電解質、腎功能、靜脈 pH、滲透壓及血糖，並以「Venous pH > 7.3」作為 DKA 緩解標準之一，實務上不需每小時反覆動脈穿刺。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000037000
  },
  {
    "id": "ch10-v2-q-039",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "一位第 1 型糖尿病兒童出現多尿、體重減輕、腹痛嘔吐且呼吸帶有水果味送醫。若依《屏東111考題》DKA 指標表格，在體徵評估中，哪一項脫水徵候在「小孩」身上會比成人更早出現？",
    "options": [
      "皮膚失去彈性（skin turgor 下降）",
      "眼球軟化（成人嚴重脫水的晚期表現）",
      "膝關節退化",
      "手指末端鈣化"
    ],
    "answer": "A",
    "explanation": "依據《屏東111考題》「糖尿病酮酸中毒指標」表格，脫水徵候欄明確記載：「皮膚失去彈性（小孩較早產生）」，而「眼球軟化是成人嚴重脫水的晚期表現」。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000038000
  },
  {
    "id": "ch10-v2-q-040",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "在「糖尿病酮酸血症（DKA）」與「酒精性酮酸中毒（Alcoholic ketoacidosis）」或「飢餓性酮症（Starvation ketosis）」的鑑別診斷中，下列何者是區分 DKA 與單純飢餓性酮症的最關鍵特徵？",
    "options": [
      "單純飢餓性酮症的血清重碳酸鹽（HCO3-）通常維持正常或僅輕微下降（一般 > 18 mmol/L）且無明顯高血糖；DKA 則伴隨顯著代謝性酸中毒（pH < 7.3、HCO3- < 18）與糖尿病史或高血糖",
      "飢餓性酮症的血糖必定 > 600 mg/dL",
      "飢餓性酮症的動脈血 pH 必定 < 6.8",
      "飢餓性酮症只會產生乳酸，不會產生酮體"
    ],
    "answer": "A",
    "explanation": "依據臨床鑑別與《2026 ADA 指引》Table 16.1，DKA 必須同時具備糖尿病史／高血糖、顯著酮症（BOHB ≥ 3.0）及「代謝性酸中毒（pH < 7.3 且／或 HCO3- < 18 mmol/L）」，而單純飢餓性酮症通常不會造成顯著酸中毒或高血糖。",
    "topic": "診斷標準、分級比較與實驗室指標計算",
    "isSample": false,
    "createdAt": 1766000039000
  },
  {
    "id": "ch10-v2-q-041",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於「正常血糖糖尿病酮酸血症（Euglycemic DKA）」的流行病學與定義，下列哪些敘述正確？",
    "options": [
      "研究顯示正常血糖 DKA 約佔所有 DKA 事件的 10%",
      "定義為血漿葡萄糖 < 200 mg/dL（< 11.1 mmol/L），但同時存在顯著酮血症／酮尿與代謝性酸中毒",
      "因血糖不高而極易被病人或臨床人員忽略，導致延遲診斷與治療",
      "正常血糖 DKA 因血糖未達 250 mg/dL，屬於良性狀態，不需要靜脈胰島素與輸液治療",
      "《2026 ADA 指引》因此將 DKA 診斷之血糖項目修訂為「≥ 200 mg/dL 或有既往糖尿病史」，以避免遺漏"
    ],
    "answer": "ABCE",
    "explanation": "依據《2022 T2DM 指引》第十二章與《2026 ADA 指引》Section 16，Euglycemic DKA 約佔 DKA 的 10%，定義為血糖 < 200 mg/dL 卻發生酮酸中毒，仍屬於危急狀態必須立即治療，故 (D) 錯誤。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000040000
  },
  {
    "id": "ch10-v2-q-042",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "下列哪一類近年廣泛用於心腎保護的第 2 型糖尿病口服藥物，最常被報導與「正常血糖糖尿病酮酸血症（Euglycemic DKA）」的發生風險相關？",
    "options": [
      "SGLT2 抑制劑（如 Empagliflozin、Dapagliflozin、Canagliflozin、Ertugliflozin）",
      "DPP-4 抑制劑（如 Sitagliptin、Linagliptin）",
      "Thiazolidinediones（TZDs，如 Pioglitazone）",
      "α-葡萄糖苷酶抑制劑（如 Acarbose）"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十二／二十一章與《2026 ADA 指引》Section 6/16，SGLT2 抑制劑會透過促進尿糖排出降低血糖，同時提高升糖素／胰島素比值促進脂肪分解與酮體生成，在誘因下極易引發正常血糖 DKA。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000041000
  },
  {
    "id": "ch10-v2-q-043",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "除了使用 SGLT2 抑制劑外，下列哪些臨床情境或誘因亦可能導致「正常血糖糖尿病酮酸血症（Euglycemic DKA）」？",
    "options": [
      "近期減少胰島素劑量或胰島素不足",
      "熱量／醣類攝取極度不足（如極低醣生酮飲食或長期禁食）",
      "懷孕期間（特別是合併妊娠劇吐或第 1 型孕前糖尿病）",
      "重度酒精攝取、慢性肝病／肝衰竭或肝醣儲存障礙",
      "每日攝取均衡澱粉且未合併任何急性壓力或禁食"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》第十二章與《2026 ADA 指引》Section 6/16，Euglycemic DKA 常見病因／誘因包括 SGLT2i 治療、極低醣／生酮飲食、減少熱量攝取或長期禁食、脫水、重度飲酒、懷孕、慢性肝病／肝衰竭、近期減少胰島素及自體免疫（胰島素缺乏）。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000042000
  },
  {
    "id": "ch10-v2-q-044",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2022 T2DM 指引》第二十一章引用美國 FDA 建議，預備接受「擇期手術（Elective surgery）」或預期長期禁食的糖尿病患，應於手術前幾天停用 SGLT2 抑制劑以防正常血糖 DKA？",
    "options": [
      "手術前 3 天停用（Ertugliflozin 建議手術前 4 天停藥）",
      "手術前 1 小時停用即可",
      "手術後再停用 1 天即可",
      "完全不需停用，可照常服用至進開刀房"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第二十一章，FDA 建議手術前 3 天停用 SGLT2 inhibitors，其中 ertugliflozin 因半衰期考量建議於手術前 4 天停藥。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000043000
  },
  {
    "id": "ch10-v2-q-045",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於「懷孕期間發生糖尿病酮酸血症（DKA in pregnancy）」，依據《2026 ADA 指引》Section 6 與《2025 台灣妊娠糖尿病照護指引》，下列哪些敘述正確？",
    "options": [
      "高達約 2% 的「孕前糖尿病（PGDM，最常見為第 1 型糖尿病）」懷孕會併發 DKA；而妊娠糖尿病（GDM）發生 DKA 的機率較低（< 0.1%）",
      "孕婦發生 DKA 時，常以「正常血糖 DKA（血糖 < 200 mg/dL）」表現",
      "懷孕期間若合併「妊娠劇吐（hyperemesis）」，常造成混合性酸鹼平衡障礙，容易干擾並延誤 DKA 的診斷",
      "懷孕期 DKA 對母體與胎兒（fetomaternal harm）皆具有高度致命威脅，孕婦一旦出現不明原因噁心、嘔吐、乏力時應立即測酮體並迅速就醫",
      "因為妊娠糖尿病（GDM）孕婦不會發生酮症，所以 GDM 孕婦應採取嚴格無醣生酮飲食"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Section 6 與《2025 GDM 指引》，PGDM 懷孕併發 DKA 高達 2%、GDM < 0.1%；孕期常表現為 euglycemic DKA 且易被妊娠劇吐的混合性酸鹼失衡掩蓋；《2025 GDM 指引》明確禁止孕婦採生酮飲食，並建議有噁心嘔吐乏力時及時測酮體，故 (E) 錯誤。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000044000
  },
  {
    "id": "ch10-v2-q-046",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "針對「第 1 型糖尿病患」若在特定情況下（如研究或個案管理）使用 SGLT 抑制劑，依據《2026 ADA 指引》Section 6 引用的國際共識風險緩解方案（如 STICH / STOP DKA protocol），以及 Section 9 立場，下列敘述何者正確？",
    "options": [
      "《2026 ADA 指引》指出「曾發生過 DKA 的患者，不應再接受 SGLT 抑制劑治療」，且使用 SGLT2i 者若合併空腹血酮 ≥ 0.8 mmol/L，未來 1 個月發生 DKA 風險增為 3.2 倍",
      "第 1 型糖尿病患使用 SGLT2i 完全不會增加 DKA 風險",
      "當第 1 型糖尿病患測得血酮上升時，應立即完全停用所有基礎與餐前胰島素",
      "STICH 方案建議病人禁止喝水以減少尿酮排出"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 6 與 Section 9，曾發生過 DKA 的病人不應再使用 SGLT 抑制劑；在 T1D 研究中空腹 β-羥基丁酸 ≥ 0.8 mmol/L 者未來一個月 DKA 風險增加 3.2 倍；出現酮症時應補充水分、醣類與「額外胰島素」並停用 SGLT 抑制劑（STOP/STICH 原則）。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000045000
  },
  {
    "id": "ch10-v2-q-047",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "在治療「正常血糖糖尿病酮酸血症（Euglycemic DKA，血糖 < 200 mg/dL 且血酮 BOHB 陽性）」時，根據《2026 ADA 指引》Figure 16.1，其靜脈輸液與胰島素治療與一般高血糖 DKA 最關鍵的不同之處為何？",
    "options": [
      "必須在「胰島素治療開始的同時」，即併行給予含「5% 或 10% 葡萄糖（Dextrose）」的靜脈輸液與 0.9% NaCl／晶體液，而非等到血糖降至 250 mg/dL 才加糖水",
      "因為血糖正常，絕對不可給予任何胰島素",
      "必須先等到血糖升高至 > 400 mg/dL 才開始給胰島素與生理食鹽水",
      "只需要口服開水即可，不需靜脈輸液"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Figure 16.1，在 euglycemic DKA（血糖 < 200 mg/dL 且 BOHB 陽性）中，為了能在不造成嚴重低血糖的前提下給予足夠胰島素來清除酮體與矯正酸中毒，必須在「開始胰島素治療時即同時啟動 5% 或 10% 葡萄糖液合併 0.9% NaCl／晶體液」。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000046000
  },
  {
    "id": "ch10-v2-q-048",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2026 ADA 指引》Section 16 與《2022 T2DM 指引》，關於「住院患者使用 SGLT2 抑制劑」的規範，下列哪些正確？",
    "options": [
      "不建議將 SGLT2 抑制劑作為住院患者常規「降血糖」治療首選",
      "若第 2 型糖尿病患因「心臟衰竭」住院，在沒有禁忌症且度過急性期病情恢復穩定後，可依指引起始或續用 SGLT2 抑制劑（ADA 16.11）",
      "急重症住院患者、已有酮血症或尿酮陽性者、長期禁食（NPO）或預備手術者應避免或停用 SGLT2 抑制劑",
      "胃口不佳的住院病患若繼續服用 SGLT2 抑制劑，須高度警覺 normal-glucose（euglycemic）DKA 的發生",
      "所有住院 DKA 患者應在急診立即加開大劑量 Empagliflozin 加速排糖"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Recommendation 16.11 與《2022 T2DM 指引》第二十一章，SGLT2i 不可用於急性高血糖／DKA／禁食／術前，但心衰住院患者在急性疾病穩定且無禁忌症後可啟動或續用。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000047000
  },
  {
    "id": "ch10-v2-q-049",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "臨床上遇到一位長期使用 SGLT2 抑制劑的第 2 型糖尿病患，因急性腸胃炎就醫，指尖血糖僅 145 mg/dL，但患者主訴劇烈噁心、嘔吐、全身乏力且呼吸略微急促。此時第一步最不可遺漏的檢查為何？",
    "options": [
      "立即檢測血酮（β-羥基丁酸）或尿酮，以及靜脈／動脈血氣體分析與陰離子間隙，排除正常血糖 DKA",
      "告訴病人血糖只有 145 mg/dL 非常完美，請他回家休息即可",
      "立即請病人喝兩杯含糖果汁防止低血糖",
      "立即安排門診大腸鏡檢查"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 6/16 與《2022 T2DM 指引》，服用 SGLT2i 者出現腸胃症狀、乏力或氣促時，即使血糖正常（< 200 mg/dL），也必須高度懷疑正常血糖 DKA 並立即檢測酮體與酸鹼值。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000048000
  },
  {
    "id": "ch10-v2-q-050",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "除了第 1 型糖尿病之外，某位非裔或亞裔「酮症傾向第 2 型糖尿病（Ketosis-prone diabetes）」患者在初診斷時即以 DKA 表現，經過急性期住院治療與短期胰島素穩定後，依據《2026 ADA 指引》Section 16 與出院照護原則，下列敘述何者正確？",
    "options": [
      "出院時仍應強調 DKA 預防衛教與酮體監測工具備妥，並於專門糖尿病照護門診追蹤評估 β 細胞功能恢復情形以調整後續治療",
      "此類患者出院後 100% 終身不需再測血糖",
      "此類患者最適合出院立即改採極端生酮飲食搭配 SGLT2i",
      "此類患者絕對不可使用任何基礎胰島素"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 16（16.17 及參考文獻 Maldonado et al., 2003），所有曾發生 DKA 的高風險或酮症傾向糖尿病患，出院計畫皆應包含 DKA 辨識、預防與管理衛教及轉銜追蹤，且禁止再使用 SGLT 抑制劑。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000049000
  },
  {
    "id": "ch10-v2-q-051",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "「混合型 DKA-HHS（Mixed DKA-HHS）」在臨床上同時具備嚴重高滲透壓脫水與酮酸中毒，治療時除了積極輸液與靜脈胰島素外，特別需要注意下列哪一項風險？",
    "options": [
      "因為高滲透壓急遽下降可能引發腦水腫（特別是年輕患者），以及混合型態本身具有比單純 DKA 或 HHS 更高的住院死亡率，須每 1–2 小時密切監測血糖、每 2–4 小時追蹤滲透壓與電解質",
      "混合型態死亡率為 0%，不需入住加護病房監測",
      "混合型態只需口服生理食鹽水即可",
      "混合型態不可補充鉀離子"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 16（引用 Pasquel et al., 2020）與《2022 T2DM 指引》，混合型 DKA-HHS 住院死亡率高於單純 DKA 或 HHS，需嚴密監測生命徵象、血糖、滲透壓（校正速度不宜過快）與電解質。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000050000
  },
  {
    "id": "ch10-v2-q-052",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "下列哪一項「不是」造成高血糖患者出現「代謝性酸中毒」時必須鑑別的非糖尿病酮症病因？",
    "options": [
      "酗酒引起的酒精性酮酸中毒（AKA）",
      "嚴重敗血症、組織缺氧或 Metformin 相關乳酸性酸中毒（Lactic acidosis）",
      "水楊酸（Salicylate）或甲醇／乙二醇中毒",
      "單純飲用過量無糖綠茶"
    ],
    "answer": "D",
    "explanation": "依據臨床急診高陰離子間隙酸中毒鑑別原則（對應《2022 T2DM 指引》與《2026 ADA 指引》DKA 診斷需合併酮症與排除其他酸中毒），酒精性酮酸中毒、乳酸性酸中毒與毒性醇類／水楊酸中毒皆為重要鑑別診斷；無糖綠茶不會引起代謝性酸中毒。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000051000
  },
  {
    "id": "ch10-v2-q-053",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "某位第 1 型糖尿病患使用「自動胰島素輸注系統（AID）胰島素幫浦」，半夜因幫浦導管脫落或阻塞導致胰島素輸注中斷超過 4 小時，病患未察覺。清晨醒來測血糖 310 mg/dL 並伴隨噁心嘔吐。為何胰島素幫浦使用者比每日多次注射（MDI）長效基礎胰島素者更容易快速進展為 DKA？",
    "options": [
      "因為幫浦內只裝填「速效胰島素（皮下無長效基礎胰島素儲備庫）」，一旦輸注中斷數小時內體內胰島素即完全耗盡，迅速誘發脂肪分解與酮酸中毒",
      "因為幫浦內的胰島素會自動轉化為升糖素",
      "因為幫浦管路阻塞會直接引起急性腎衰竭",
      "因為幫浦使用者每天攝取的鹽分較高"
    ],
    "answer": "A",
    "explanation": "依據胰島素幫浦藥理特性與《2026 ADA 指引》生病日／技術章節，CSII／AID 幫浦僅持續輸注速效胰島素（無皮下長效胰島素存留），當管路阻塞、脫落或胰島素失效時，幾小時內即可能引發高血糖與 DKA，因此遇不明原因高血糖須立即檢查管路、測酮體並改以筆針皮下注射補正。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000052000
  },
  {
    "id": "ch10-v2-q-054",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "承上題，當使用胰島素幫浦的第 1 型糖尿病患出現不明原因血糖 > 250 mg/dL 且血酮升高（≥ 0.6 或 ≥ 1.5 mmol/L）時，正確的居家處置第一步為何？",
    "options": [
      "不可僅靠故障或可能阻塞的幫浦重複推注，應立即改用「傳統胰島素筆針或針筒」皮下注射速效胰島素補正，並檢查／更換整組幫浦輸注管路與胰島素儲藥槽，同時補充水分與監測血酮",
      "繼續按壓幫浦推注 10 次，直到幫浦螢幕顯示正常為止",
      "拔掉幫浦後去睡覺 8 小時再看看",
      "立即停用所有胰島素並喝含糖運動飲料"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 6/7 幫浦故障應變與 DKA 預防原則，面對疑似幫浦輸注失敗的高酮血症，應立即透過備用筆針／注射器給予胰島素，再更換幫浦耗材與儲藥器，以防延誤清除酮體。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000053000
  },
  {
    "id": "ch10-v2-q-055",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2025 台灣妊娠糖尿病照護指引（第三版）》，針對「孕前糖尿病（PGDM）或妊娠糖尿病（GDM）」孕婦，臨床上監測「酮尿（ketonuria）」的雙重意義為何？",
    "options": [
      "(1) 及時偵測孕婦碳水化合物或熱量攝取不足（飢餓性酮症）；(2) 作為早期糖尿病酮酸中毒（DKA）的預測警訊標誌",
      "(1) 用來診斷妊娠高血壓；(2) 用來取代產後 75g OGTT",
      "(1) 評估胎兒性別；(2) 決定是否需要補鈣",
      "僅用於預測產後是否能順利哺餵母乳"
    ],
    "answer": "A",
    "explanation": "依據《2025 台灣妊娠糖尿病照護指引》第二節「酮尿監測」，酮尿有助於及時偵測孕婦碳水化合物或能量獲取不足，亦可用作早期 DKA 之預測標誌，出現不明原因噁心、嘔吐、乏力時應及時監測。",
    "topic": "正常血糖酮酸中毒（Euglycemic DKA）、懷孕與特殊型態",
    "isSample": false,
    "createdAt": 1766000054000
  },
  {
    "id": "ch10-v2-q-056",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Recommendation 16.16 與《2022 T2DM 指引》第十二章，治療成人高血糖急症（DKA 與 HHS）的三大核心支柱依序為何？",
    "options": [
      "補充靜脈輸液（改善循環體積與降低滲透壓）、給予胰島素（降血糖與抑制酮體生成）、校正電解質異常（尤其是鉀離子），並同時治療潛在促發因子",
      "立即給予大量重碳酸鈉、禁止任何輸液、以及給予口服 SGLT2 抑制劑",
      "先給予高劑量利尿劑、再給予升糖素、最後給予抗生素",
      "單純給予皮下基礎胰島素即可，不需靜脈補水與電解質"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》16.16 與《2022 T2DM 指引》，DKA 與 HHS 治療必須包括補充水分（IV fluids）、胰島素治療與校正電解質異常，並同時識別與治療潛在促發因子。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000055000
  },
  {
    "id": "ch10-v2-q-057",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2026 ADA 指引》Figure 16.1 與《2022 T2DM 指引》，關於高血糖急症初始「靜脈輸液復甦（I.V. Fluids）」原則，下列哪些敘述正確？",
    "options": [
      "對於嚴重低血容積（Severe hypovolemia）或休克風險者，首選以 0.9% NaCl（生理食鹽水）或其他等張晶體液，約以 1.0 L/h（10–20 mL/kg/hr）速率快速輸注",
      "目標是在最初的 8 至 12 小時內，補充約 50% 的估計體液缺失量",
      "若患者合併「心臟功能受損（Cardiac compromise）」，應採血流動力學監測（如中央靜脈壓或必要時 Swan-Ganz）與升壓劑評估，謹慎調整輸液速率以防肺水腫／心衰竭",
      "不論患者心腎功能如何，所有 80 歲以上 HHS 長者一律在 1 小時內強行灌注 5 公升生理食鹽水",
      "治療期間應密切記錄水分進出量（I/O）並依生命徵象與血鈉濃度調整輸液成分（如後續轉為 0.45% NaCl）"
    ],
    "answer": "ABCE",
    "explanation": "依據《2026 ADA 指引》Figure 16.1 與《2022 T2DM 指引》第十二章，嚴重低血容積以 0.9% NaCl 約 1.0 L/h 起始，8–12 小時補回 50% 缺水量；心臟受損或高齡心肺腎較差者須嚴密監測血流動力學謹慎輸液，絕不可無差別大量灌注，故 (D) 錯誤。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000056000
  },
  {
    "id": "ch10-v2-q-058",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "在治療高滲透壓與高血糖狀態（特別是 HHS）時，依據《2022 T2DM 指引》第十二章，每小時「血糖下降速率」與「血漿滲透壓校正速率」分別建議控制在多少範圍內最為安全？",
    "options": [
      "血糖下降約 50–75 mg/dL/hr（UK 建議約 90 mg/dL/hr）；滲透壓校正控制在 3–8 mOsmol/kg/hr",
      "血糖每小時必須下降 > 300 mg/dL；滲透壓每小時下降 > 30 mOsmol/kg",
      "血糖每小時下降 < 5 mg/dL；滲透壓完全不可改變",
      "血糖應在 30 分鐘內從 900 mg/dL 降至 70 mg/dL"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十二章，一般血糖下降速率建議約 50–75 mg/dL/hr（英國約 5 mmol/L/hr ≈ 90 mg/dL/hr），且滲透壓下降速率應控制在 3–8 mOsmol/kg/hr，避免滲透壓驟降引發腦水腫。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000057000
  },
  {
    "id": "ch10-v2-q-059",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Figure 16.1，當處理「中度或重度 DKA（Moderate or severe DKA）」時，靜脈胰島素（I.V. insulin）的標準起始固定流速（Fixed-rate I.V. infusion）為何？",
    "options": [
      "0.1 units/kg/h 短效胰島素（若建立靜脈輸注有延遲，可考慮先給 0.1 units/kg IV bolus）",
      "0.01 units/kg/h 長效 Glargine",
      "1.0 units/kg/h 預混型 70/30 胰島素",
      "僅在血糖 > 500 mg/dL 時每 6 小時皮下注射 2 單位"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Figure 16.1，中重度 DKA 標準處置為固定速率靜脈輸注短效胰島素 0.1 units/kg/h（若幫浦建立延遲可考慮 0.1 U/kg IV bolus），或依護理師驅動之可變速率方案（不低於 1 unit/h）。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000058000
  },
  {
    "id": "ch10-v2-q-060",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Figure 16.1，相較於中重度 DKA，單純「高血糖高滲透壓狀態（HHS）」的靜脈短效胰島素建議起始流速為何？且有哪一項額外註記？",
    "options": [
      "起始流速較低，為「0.05 units/kg/h」固定速率靜脈輸注（部分專家建議可先給予輸液直到單靠補水不再降血糖時才開始給胰島素）",
      "起始流速必須為 DKA 的兩倍（0.2 units/kg/h）",
      "一律先肌肉注射 50 單位 NPH 胰島素",
      "HHS 絕對禁止使用任何胰島素"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Figure 16.1，HHS 因本身對胰島素較敏感且主要問題為極度脫水（單靠補充生理食鹽水即會因血液稀釋與腎臟灌流改善使血糖顯著下降），故建議較低的起始流速 0.05 units/kg/h（並加註部分建議在輸液使血糖停止下降後再給胰島素）。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000059000
  },
  {
    "id": "ch10-v2-q-061",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於「輕度且無併發症的 DKA（Mild and uncomplicated DKA）」在急診或非加護病房的胰島素治療選擇，依據《2026 ADA 指引》Figure 16.1 及內文與《2022 T2DM 指引》，下列哪些正確？",
    "options": [
      "可考慮使用「皮下注射速效胰島素類似物（s.c. rapid-acting insulin analog）」替代靜脈連續輸注，預後不遜於靜脈短效胰島素，且可能更安全具成本效益",
      "具體劑量流程為：先給予 0.1 units/kg 皮下負荷劑量（bolus），之後每 1 小時給 0.1 units/kg 或每 2 小時給 0.2 units/kg",
      "當血糖降至 < 250 mg/dL 時，可將皮下速效劑量減半為每 2 小時 0.1 units/kg（或 0.05 units/kg/h）",
      "採用皮下方案時，仍必須搭配足夠的靜脈／口服水分補充、密集床邊血糖監測與感染治療",
      "所有嚴重昏迷休克的 DKA 患者也應在一般病房直接用皮下方案且不需輸液"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Figure 16.1 及內文與《2022 T2DM 指引》第二十一章，輕度（或無併發症中度）DKA 在急診或非加護單位可使用皮下速效胰島素方案（0.1 U/kg s.c. bolus 後每小時 0.1 U/kg 或每 2 小時 0.2 U/kg），配合積極補水與監測；重症或意識不清者仍須用靜脈胰島素幫浦。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000060000
  },
  {
    "id": "ch10-v2-q-062",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "在 DKA 治療過程中，依據《2026 ADA 指引》Figure 16.1，當病患血糖降至多少以下時，應將靜脈短效胰島素流速調降（例如由 0.1 降至 0.05 units/kg/h）並於輸液中加入「5% 或 10% 葡萄糖（Dextrose）」？",
    "options": [
      "< 250 mg/dL（隨後將血糖維持在 150–200 mg/dL 直到 DKA 緩解）",
      "< 70 mg/dL",
      "< 400 mg/dL",
      "< 100 mg/dL"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Figure 16.1，當 DKA 患者血糖降至 < 250 mg/dL 時，應加入 5% 或 10% dextrose 至 0.9% NaCl/晶體液中，並將靜脈胰島素降至 0.05 units/kg/h，使 DKA 血糖維持在 150–200 mg/dL（HHS 則維持在 200–250 mg/dL）直到緩解，切忌因血糖下降就過早停掉胰島素導致酮酸未清。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000061000
  },
  {
    "id": "ch10-v2-q-063",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "承上題，在「HHS」治療過程中，當血糖降至 < 250 mg/dL（《2022 T2DM》列 250–300 mg/dL）時，應加入 5% 或 10% 葡萄糖液，並將血糖維持在下列哪一個目標區間直到高滲透壓緩解？",
    "options": [
      "70–100 mg/dL",
      "110–140 mg/dL",
      "200–250 mg/dL",
      "350–400 mg/dL"
    ],
    "answer": "C",
    "explanation": "依據《2026 ADA 指引》Figure 16.1，DKA 緩解前目標血糖維持在 150–200 mg/dL；HHS 緩解前目標血糖則維持在 200–250 mg/dL，以防滲透壓下降過快引起腦水腫與低血糖。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000062000
  },
  {
    "id": "ch10-v2-q-064",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於 DKA／HHS 治療期間「補充鉀離子（Potassium）」的時機與血鉀分級處理原則，依據《2026 ADA 指引》Figure 16.1 與《2022 T2DM 指引》，下列哪些正確？",
    "options": [
      "開始補鉀前必須先確認腎功能與排尿功能適當（例如尿量約 ≥ 0.5 mL/kg/h）",
      "若起始血鉀 K+ < 3.5 mmol/L（《2022 T2DM》列 < 3.3 mEq/L），應「暫緩給予胰島素」，優先每小時補充 10–20 mmol/L（或 20–40 mEq）鉀離子直到 K+ > 3.5 mmol/L（更快速補鉀需經由中央靜脈導管）",
      "若血鉀 K+ 介於 3.5–5.0 mmol/L，應於每公升靜脈輸液中加入 10–20 mmol/L（《2022 T2DM》列 20–40 mEq）鉀離子，目標將血鉀維持在 4–5 mmol/L",
      "若血鉀 K+ > 5.0 mmol/L，應開始胰島素治療，但「暫不給予鉀離子」，並每 2 小時追蹤血鉀",
      "若病人呈現無尿（Anuria）且血鉀高達 6.5 mmol/L，仍應立即每小時靜脈灌注 40 mEq KCl"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Figure 16.1 與《2022 T2DM 指引》，補鉀前須確認尿量適當（~0.5 mL/kg/h）；K+ < 3.5（或 3.3）先補鉀再給胰島素；K+ 3.5–5.0 隨輸液補鉀維持 4–5 mmol/L；K+ > 5.0 不補鉀但可給胰島素並每 2 小時複檢。無尿且高血鉀時補鉀會引發致命心律不整，故 (E) 錯誤。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000063000
  },
  {
    "id": "ch10-v2-q-065",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "為何當 DKA 病患初始血鉀低於 3.3–3.5 mmol/L 時，必須「先補鉀、暫緩給胰島素」？",
    "options": [
      "因為胰島素與輸液矯正酸中毒會立即驅使大量血液中的鉀離子快速進入細胞內，若在低血鉀狀態下給胰島素，會引發致命性的嚴重低血鉀、呼吸肌麻痺與心律不整",
      "因為低血鉀會使靜脈點滴管路結冰",
      "因為胰島素在低血鉀時會轉變為毒性物質",
      "因為低血鉀會導致血糖立即上升至 2,000 mg/dL"
    ],
    "answer": "A",
    "explanation": "胰島素透過活化 Na+/K+-ATPase 泵促進細胞攝取鉀離子，加上酸中毒改善，會使血鉀快速下降，若起始已低血鉀卻先給胰島素將導致致命心律不整。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000064000
  },
  {
    "id": "ch10-v2-q-066",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Figure 16.1 及內文與《2022 T2DM 指引》第二十一章，關於 DKA 治療中使用「重碳酸鈉（Bicarbonate）」矯正酸中毒的臨床立場為何？",
    "options": [
      "多項研究顯示常規使用重碳酸鈉對酸中毒緩解或住院時間沒有助益，一般「不建議使用」；僅在極嚴重酸血症（pH < 7.0）時才考慮使用",
      "只要動脈血 pH < 7.30，所有 DKA 患者皆應立即大量靜脈推注重碳酸鈉",
      "重碳酸鈉可以完全取代胰島素清除酮體",
      "重碳酸鈉只用於治療 HHS，不可用於 DKA"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Figure 16.1 與 Section 16 內文以及《2022 T2DM 指引》第二十一章，一般不建議常規使用 bicarbonate（可能增加低血鉀、腦水腫與反彈性鹼中毒風險），僅在 pH < 7.0 時考慮。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000065000
  },
  {
    "id": "ch10-v2-q-067",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Figure 16.1，關於 DKA 治療過程中「補充磷酸鹽（Phosphate）」的規範為何？",
    "options": [
      "不建議常規補充磷酸鹽；除非患者同時出現「肌肉無力、呼吸功能受損」，且血磷低於 < 1.0 mg/dL（或 < 0.32 mmol/L）時才考慮補充",
      "所有 DKA 患者一律必須每天補充 100 mmol 磷酸鹽",
      "只要血磷低於 4.0 mg/dL 即應立即靜脈推注磷酸鈣",
      "磷酸鹽可用來取代生理食鹽水擴充血容積"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Figure 16.1 註腳，不應常規給予磷酸鹽，僅在出現肌肉無力、呼吸受損且血磷極低（< 1.0 mg/dL / < 0.32 mmol/L）時才考慮（以免過度補磷誘發低血鈣）。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000066000
  },
  {
    "id": "ch10-v2-q-068",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "在治療 DKA 與 HHS 過程中，臨床團隊應密切監測並防範下列哪些「治療相關併發症」？",
    "options": [
      "低血糖（因此血糖降至 < 250 mg/dL 需減半胰島素並加糖水，且每 1–2 小時監測）",
      "低血鉀（因胰島素驅動鉀離子進入細胞）",
      "腦水腫（Cerebral edema，較常發生於兒童／青少年或滲透壓下降過快時）",
      "肺水腫／心臟衰竭或急性呼吸窘迫症候群（ARDS，過快大量輸液所致）",
      "橫紋肌溶解症（Rhabdomyolysis）"
    ],
    "answer": "ABCDE",
    "explanation": "依據《2022 T2DM 指引》第十二章，DKA 與 HHS 治療過程中可能發生的併發症包括：低血糖、低血鉀、腦水腫、心臟衰竭、呼吸窘迫症候群及橫紋肌溶解症，全數皆須密切監測防範。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000067000
  },
  {
    "id": "ch10-v2-q-069",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "若醫療院所採用「護理師驅動之可變速率靜脈胰島素輸注方案（nurse-driven variable-rate protocol）」來治療成人 DKA，根據《2026 ADA 指引》Section 16，其胰島素最低維持輸注速率不應低於多少，以確保體內酮酸血症得以持續清除？",
    "options": [
      "1 unit/h",
      "0.01 unit/h",
      "10 units/h",
      "可隨時暫停歸零 6 小時"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 16 內文，若採用護理師驅動的可變速率胰島素輸注方案，其輸注速率「不應低於 1 unit/h」，以確保有足夠的胰島素作用來清除酮酸、達成酸中毒緩解。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000068000
  },
  {
    "id": "ch10-v2-q-070",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "「高血糖危象」治療期間，下列哪一項實驗室檢驗與生理指標的追蹤頻率配對符合《2022 T2DM 指引》與《2026 ADA 指引》建議？",
    "options": [
      "血糖至少每 1 小時測 1 次（穩定後改為每 2 小時 1 次）；電解質、腎功能、靜脈 pH 與滲透壓每 2–4 小時追蹤 1 次直到穩定",
      "血糖每 12 小時測 1 次；電解質每 3 天測 1 次",
      "血糖每 24 小時測 1 次；不需追蹤靜脈 pH 與血鉀",
      "僅需在入院與出院當天各抽一次血即可"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十二章與《2026 ADA 指引》Figure 16.1，血糖至少每小時監測 1 次（穩定後改 2 小時 1 次），電解質（Na/K）、腎功能、靜脈 pH 及滲透壓則每 2–4 小時檢查 1 次直到穩定。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000069000
  },
  {
    "id": "ch10-v2-q-071",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "對於住院 DKA 治療已達「血糖下降至 180 mg/dL」，但抽血追蹤發現「靜脈 pH 仍為 7.19、HCO3- 仍為 13 mmol/L、血酮 β-羥基丁酸仍為 3.8 mmol/L」的患者，此時胰島素處置應為何？",
    "options": [
      "不可停止胰島素輸注！應將靜脈胰島素減量（如降至 0.05 U/kg/h）並加上含 5% 或 10% 葡萄糖的靜脈輸液，繼續清除酮體直到酸中毒與酮症完全緩解",
      "立即關閉靜脈胰島素幫浦，改為只滴注生理食鹽水",
      "立即給予大量重碳酸鈉並讓病患辦理出院",
      "改用口服 Metformin 500 mg"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Figure 16.1 與《2022 T2DM 指引》，高血糖通常比酮酸血症更早被矯正，若此時貿然停掉胰島素，酮體會持續產生導致酸中毒反彈；應調降胰島素並加糖水維持血糖 150–200 mg/dL 直到緩解。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000070000
  },
  {
    "id": "ch10-v2-q-072",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於在「重症加護病房（ICU）」與「非重症／急診觀察區」收治 DKA/HHS 的臨床考量，下列哪些敘述正確？",
    "options": [
      "嚴重 DKA（pH < 7.0、意識改變或休克）、合併重大共病之 HHS 及混合型 DKA-HHS，因需密集每小時監測與連續靜脈胰島素輸注，通常需收治於加護病房或高階監護單位",
      "輕度且無併發症的 DKA 若血流動力學與意識穩定，可在急診或次加護單位（step-down unit）使用皮下速效胰島素方案配合積極補水治療",
      "依據《2022 T2DM 指引》，部分年長 HHS 患者因心肺腎功能差，必要時需監測中央靜脈壓或 Swan-Ganz 肺動脈楔壓",
      "醫院不應讓糖尿病衛教師或出院準備團隊介入住院個案，以免增加住院天數",
      "住院中若患者血糖 < 70 mg/dL，應立即重新檢視胰島素與治療處方以防更嚴重的醫源性低血糖"
    ],
    "answer": "ABCE",
    "explanation": "依據《2026 ADA 指引》Section 16 與《2022 T2DM 指引》第十二、二十一章，重症需連續靜脈輸注與密集監測，輕度無併發症可在急診或 step-down 採皮下速效方案；結構化出院計畫與衛教團隊介入有助於「縮短」住院天數與降低再住院率，故 (D) 錯誤。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000071000
  },
  {
    "id": "ch10-v2-q-073",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "當 DKA 病患接受生理食鹽水復甦與胰島素治療數小時後，若經過適當校正後的血鈉濃度（Corrected Na）已上升至正常或偏高（例如 > 140–145 mEq/L），後續靜脈輸液可考慮如何調整？",
    "options": [
      "可改用半張生理食鹽水（0.45% NaCl）維持適當速率輸注（仍須依血壓與滲透壓調整）",
      "立即改用 100% 純蒸餾水靜脈快速推注",
      "改用高張 3% 食鹽水加速提升滲透壓",
      "立即停止所有靜脈輸液"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》與標準高血糖急症輸液原則，初始復甦使用 0.9% NaCl 恢復血管內容積後，應依據校正血鈉濃度調整輸液成分（若校正血鈉正常或偏高改為 0.45% NaCl，若偏低則續用 0.9% NaCl）。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000072000
  },
  {
    "id": "ch10-v2-q-074",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "在《2026 ADA 指引》Figure 16.1 中，針對「輕度低血容積（Mild hypovolemia）」且無心臟受損的 DKA/HHS 患者，輸液速率與目標為何？",
    "options": [
      "以臨床適當速率輸注 0.9% NaCl 或其他晶體液，目標在最初 8–12 小時內補充約 50% 的估計體液缺失量",
      "一律禁止輸注任何晶體液",
      "必須在 15 分鐘內灌注 4 公升生理食鹽水",
      "僅給予口服 200 mL 白開水即可"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Figure 16.1，輕度低血容積者以臨床合適速率輸注 0.9% NaCl 或其他等張晶體液，目標於前 8–12 小時補充 50% 估計缺水量。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000073000
  },
  {
    "id": "ch10-v2-q-075",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於「胰島素於糖尿病酮酸血症治療中的藥理作用」，下列哪些正確？",
    "options": [
      "抑制脂肪組織分解（lipolysis），減少游離脂肪酸送往肝臟，從源頭阻斷酮體繼續生成",
      "抑制肝臟糖質新生與肝醣分解，減少肝糖輸出",
      "促進骨骼肌與脂肪組織經由 GLUT4 攝取並利用葡萄糖",
      "使血液中的酮酸直接轉化成碳酸氫鹽（HCO3-）並促進其代謝清除，進而改善酸中毒",
      "胰島素在 DKA 治療中會使血鉀大幅上升，因此不需擔心低血鉀"
    ],
    "answer": "ABCD",
    "explanation": "胰島素透過抑制脂肪分解與肝糖輸出、促進周邊利用與酮體清除來矯正 DKA，同時會將血鉀推入細胞內導致血鉀「下降」（而非上升），故 (E) 錯誤。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000074000
  },
  {
    "id": "ch10-v2-q-076",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Section 16，在高血糖危象治療期間，對於部分「已使用靜脈胰島素輸注」的 DKA 患者，早期同時給予「低劑量長效基礎胰島素類似物（如 Glargine）」的臨床研究顯示有何益處？",
    "options": [
      "可安全地協助預防靜脈轉皮下時的反彈性高血糖與酮症復發，且不會增加低血糖風險",
      "會導致 100% 患者發生嚴重低血糖休克",
      "會讓靜脈胰島素完全失效",
      "只適用於 HHS 患者，DKA 絕對禁用"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 16 內文（引用 Harrison et al., 2017 等研究），在靜脈胰島素輸注治療早期併用低劑量基礎胰島素類似物是安全的，能預防停用靜脈胰島素後的反彈性高血糖而不會增加低血糖風險。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000075000
  },
  {
    "id": "ch10-v2-q-077",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "若住院糖尿病患在治療 DKA 過程中，同時使用「床邊血糖機（POC BGM）」追蹤指尖微血管血糖，當病患處於嚴重脫水、血球容積比（Hct）偏高或低血壓休克時，應注意什麼？（《2022 T2DM 指引》第二十一章）",
    "options": [
      "指尖微血管血糖可能出現偽低（高 Hct 或休克灌注不良時）誤差，當數值與臨床不符或重症休克時，應抽血送中央實驗室確認靜脈／動脈血漿血糖",
      "指尖血糖在休克時永遠比中央靜脈血糖高 200 mg/dL",
      "應改用連續血糖監測儀（CGM）單獨取代所有靜脈實驗室檢驗來管理休克中的 DKA",
      "只要尿糖陰性就代表血糖正常"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第二十一章與《2026 ADA 指引》Section 16，高 Hct 與低血壓／組織灌注不良會使指尖 POC 血糖低估真實血糖；且 DKA 液體電解質劇變與使用升壓劑時不建議單靠 CGM 管理，應送驗血漿血糖確認。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000076000
  },
  {
    "id": "ch10-v2-q-078",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "下列哪一項「不是」治療糖尿病酮酸血症（DKA）的主要治療目標？（《屏東111考題》）",
    "options": [
      "給予足夠的液體補充水分，恢復循環體積與組織灌流",
      "給予足夠的胰島素以抑制酮體產生並維持正常葡萄糖代謝",
      "矯正電解質缺乏與不平衡",
      "矯正鹼血症（alkalemia）"
    ],
    "answer": "D",
    "explanation": "依據《屏東111考題》原題第 2 題，DKA 是「酸中毒（acidemia）」，而非鹼血症（alkalemia），故 (D) 錯誤。",
    "topic": "急性期住院治療流程——輸液、胰島素、電解質與酸鹼處置",
    "isSample": false,
    "createdAt": 1766000077000
  },
  {
    "id": "ch10-v2-q-079",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Figure 16.1，確立「糖尿病酮酸血症（DKA）已緩解（Resolution）」的實驗室標準包括下列哪些項目？",
    "options": [
      "靜脈血 pH 值 > 7.3",
      "血清重碳酸鹽（HCO3-）> 18 mmol/L",
      "血漿或微血管血酮（β-羥基丁酸）< 0.6 mmol/L",
      "病人必須能由口進食且飲水，才能轉換為皮下多劑量胰島素計畫",
      "血糖必須降到 < 70 mg/dL"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Figure 16.1，DKA 緩解定義為：Venous pH > 7.3 或 HCO3- > 18 mmol/L，且血中酮體 < 0.6 mmol/L；在 DKA/HHS 緩解且病患能進食飲水後，即可啟動皮下多劑量胰島素治療。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000078000
  },
  {
    "id": "ch10-v2-q-080",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Figure 16.1，確立「高血糖高滲透壓狀態（HHS）已緩解（Resolution）」的標準為何？",
    "options": [
      "計算血漿滲透壓降至 < 300 mOsm/kg，且尿量 > 0.5 mL/kg/h，且血糖 < 250 mg/dL",
      "只要血糖降至 < 400 mg/dL 即算完全緩解",
      "滲透壓降至 < 350 mOsm/kg 且無尿即算緩解",
      "只需血酮 < 3.0 mmol/L 即可"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Figure 16.1 註腳，HHS 緩解定義為：計算血漿滲透壓降至 < 300 mOsm/kg、尿量 > 0.5 mL/kg/h 且血糖 < 250 mg/dL（同時搭配臨床評估）。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000079000
  },
  {
    "id": "ch10-v2-q-081",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "當 DKA 或 HHS 病患病情已達緩解、且可恢復由口進食，準備從「連續靜脈胰島素幫浦」轉換為「皮下胰島素注射」時，必須在施打皮下基礎胰島素後「重疊繼續靜脈輸注」多久才可關閉靜脈胰島素幫浦？",
    "options": [
      "1–2 小時（《2022 T2DM 指引》第二十一章列 2–4 小時）",
      "0 分鐘，先關閉靜脈幫浦過 6 小時再打皮下針",
      "必須重疊 48 小時",
      "只能先改吃口服磺醯脲類藥物，不可打皮下胰島素"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Figure 16.1（1–2 小時）及 Section 16 內文與《2022 T2DM 指引》第二十一章（2–4 小時），在停止靜脈胰島素前 1–4 小時必須先施打皮下基礎胰島素並重疊輸注，否則靜脈短效胰島素半衰期極短（數分鐘），立即停用會造成反彈性高血糖與酮酸中毒復發。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000080000
  },
  {
    "id": "ch10-v2-q-082",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "住院期間治療高血糖急症時，若欲將原本的靜脈胰島素總量換算為出院或轉入一般病房的皮下胰島素總劑量（TDD），實務上通常先計算最後穩定數小時的靜脈胰島素每小時速率推估 24 小時總量後，再取約多少比例（如 60%–80%）作為皮下起始總劑量（一半基礎、一半三餐餐前）？",
    "options": [
      "60%–80%，其中 50% 作為基礎胰島素、50% 分三餐作為餐前速效胰島素",
      "10%，且 100% 全部給餐前速效胰島素",
      "200%，以防血糖反彈",
      "一律固定給予 100 單位睡前 NPH"
    ],
    "answer": "A",
    "explanation": "依據臨床住院胰島素轉換原則與《2022 T2DM 指引》第二十一章 Basal-bolus 分配，轉皮下時常採保守比例（約穩定靜脈推估 24 小時總量之 60%–80%，或依體重 0.3–0.6 U/kg/day 起），再以 50% 基礎＋50% 餐前分配，並密集監測調整。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000081000
  },
  {
    "id": "ch10-v2-q-083",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Recommendation 16.17 與 16.18 以及《2022 T2DM 指引》第二十一章，針對因 DKA 或 HHS 住院後的「出院準備計畫（Structured discharge plan）」應包含哪些核心項目？",
    "options": [
      "所有受高血糖危象影響或高風險的病患，出院前必須接受 DKA/HHS 徵兆辨識、預防及生病日處理衛教（並備妥酮體檢測工具）",
      "若近 3 個月內未檢測過糖化血色素（HbA1c），住院期間應檢驗 HbA1c，並據以調整出院後的長期治療處方",
      "出院前進行完整「藥物持續性照護（Medication reconciliation）」核對，確認新開立或變更的處方並充分告知病人與家屬",
      "確保病患擁有胰島素、針具、血糖試紙與酮體試紙的「可近性與可負擔性」（篩檢藥物取得障礙與社會決定因素 SDOH），以防出院後因斷藥再度 DKA",
      "出院後不需安排任何門診回診，等到明年年度健檢再說"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》16.17、16.18 與《2022 T2DM 指引》第二十一章（含 AHRQ 出院原則），所有住院高血糖患者應於出院後 1 個月內回診；若出院處方與住院前不同或出院血糖未達標，應於出院後「1–2 星期內」提早回診，故 (E) 錯誤。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000082000
  },
  {
    "id": "ch10-v2-q-084",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "承上題，根據《2022 T2DM 指引》第二十一章，住院期間曾發生高血糖（如 DKA/HHS）的病患，若出院時的治療處方與住院前不同、或出院時血糖尚未達標，建議應於出院後多久安排回診追蹤？",
    "options": [
      "出院後 1 至 2 星期內",
      "出院後 3 個月",
      "出院後 6 個月",
      "出院後 1 年"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第二十一章，所有住院曾發生高血糖者應於出院後 1 個月內回診；若出院時處方改變或血糖未達標，應安排提早於「出院後 1–2 星期內」回診，以避免高低血糖與再住院。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000083000
  },
  {
    "id": "ch10-v2-q-085",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2026 ADA 指引》Section 6 與 Section 7 引用的真實世界研究（如 RELIEF 研究），針對曾發生 DKA 的高風險糖尿病患，出院後導入下列哪些措施已被證實有助於顯著降低「復發性 DKA」與急性急診／住院事件？",
    "options": [
      "提供即時性連續血糖監測（rt-CGM 或掃描式 CGM），研究顯示可使急性糖尿病事件（包含 DKA）住院率顯著下降並維持至少 2 年",
      "提供隨時可聯繫糖尿病照護團隊的電話或遠距諮詢支持（協助生病日劑量調整）",
      "出院前給予包含藥物取得、糧食安全與社會支持的結構化轉銜照護（Transitions of care clinic）",
      "篩檢心理健康問題（如飲食障礙症／青少年蓄意漏打胰島素 diabulimia、憂鬱症）並轉介心理支持",
      "讓病人出院後自行決定停打基礎胰島素"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Section 6（引用 Farrell 2019、Riveline 2022 RELIEF 研究、Schwartz 2025）與 Section 16（Rinaldi 2023），CGM 導入、生病日電話支持、照護轉銜門診及心理／社會決定因素介入皆可顯著減少復發性 DKA。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000084000
  },
  {
    "id": "ch10-v2-q-086",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "針對高齡或住院後轉入「急性後期與長照機構（PALTC）」的糖尿病患，為預防高血糖惡化為 HHS 或 DKA，機構應建立何種標準化通報警示？（《2026 ADA 指引》Section 13）",
    "options": [
      "24 小時內出現兩次以上血糖 > 250 mg/dL 伴隨臨床狀態改變、連續兩天 > 300 mg/dL、讀值超出上限（HI）或出現嘔吐發燒嗜睡無法進食時，應儘速通知醫師",
      "只要長者沒有發燒，血糖 > 450 mg/dL 連續一週也不必通報",
      "僅在血糖 < 30 mg/dL 時才需通報",
      "長照機構住民絕對不可測量血糖"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 13，PALTC 機構應建立明確的血糖警示通報門檻（包含 < 70 mg/dL 立即通報不延誤治療，以及持續 > 250–300 mg/dL、HI 或生病無法進食時儘速通報）。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000085000
  },
  {
    "id": "ch10-v2-q-087",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "青少年第 1 型糖尿病患若發生「反覆性 DKA 住院」，根據《2026 ADA 指引》與《屏東111考題》，臨床人員除檢查幫浦或感染外，最應敏銳篩檢哪一項常見的心理行為因素？",
    "options": [
      "為了控制或減輕體重而蓄意減少或漏打胰島素（Diabulimia／飲食障礙症），以及糖尿病困擾與家庭衝突",
      "每天運動太少 5 分鐘",
      "每日喝水超過 2,000 mL",
      "過度補充維生素 B12"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 6/14 與《屏東111考題》，飲食障礙症與蓄意省略胰島素劑量（insulin omission）是青少年與年輕成人反覆發生 DKA 的重大危險因子，必須及早篩檢並提供跨專業心理支持。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000086000
  },
  {
    "id": "ch10-v2-q-088",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於「高血糖急症（DKA/HHS）與糖尿病診斷」的關聯，下列哪些敘述正確？",
    "options": [
      "部分第 1 型或第 2 型糖尿病患是以 DKA 或 HHS 作為「初診斷」時的首發表現",
      "懷疑急性發作第 1 型糖尿病（如伴隨明顯高血糖與酮症）時，不應使用 HbA1c 作為排除糖尿病的依據，應直接依血漿血糖標準與臨床表現診斷（ADA 2.4）",
      "兒童與青少年新診斷第 2 型糖尿病患，若出現明顯高血糖（≥ 250 mg/dL）或酮酸血症時，必須先給予胰島素治療（出現 DKA 者須靜脈胰島素），待酸血症控制後再銜接 Metformin",
      "初診斷時以嚴重 DKA 表現者，其治療後血糖完全不會受到胰島素影響",
      "所有新診斷糖尿病患者及家屬皆應接受高血糖急症警示症狀的衛教"
    ],
    "answer": "ABCE",
    "explanation": "依據《2026 ADA 指引》2.4 與《2022 T2DM 指引》兒童青少年章節，急性發作時 A1C 可能尚未反映真實高血糖（如猛爆性 T1DM），應以血漿血糖診斷；且病患初診斷即可能以 DKA/HHS 表現，須立即處理並銜接衛教。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000087000
  },
  {
    "id": "ch10-v2-q-089",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "一位 68 歲男性因 HHS 住院經靜脈輸液與胰島素治療後滲透壓降至 292 mOsm/kg、血糖穩定於 215 mg/dL 且已恢復清醒可正常進食，準備停用靜脈胰島素轉為皮下胰島素。下列哪一項醫囑最可能導致高血糖與酮症／高滲透壓「立即反彈」？",
    "options": [
      "在完全未先施打皮下基礎胰島素的情況下，直接關閉靜脈胰島素幫浦，等隔天早上再打第一針基礎胰島素",
      "先皮下注射基礎胰島素，並持續靜脈胰島素幫浦 2 小時後再關閉",
      "確認病人已能正常進食三餐並衛教居家血糖監測",
      "出院前核對所有口服與注射藥物的銜接並安排 1–2 週內門診追蹤"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》16.16 與《2022 T2DM 指引》第二十一章，靜脈短效胰島素在血液中半衰期極短（僅數分鐘），若未在停用前 1–4 小時先給予皮下基礎胰島素並重疊輸注，停幫浦後體內很快缺乏胰島素而發生反彈性高血糖。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000088000
  },
  {
    "id": "ch10-v2-q-090",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2022 T2DM 指引》第二十一章引用 AHRQ 的基本出院治療計畫建議，出院摘要與轉銜溝通中應包含哪些關鍵資訊交給後續門診照顧醫師？",
    "options": [
      "住院高血糖（DKA/HHS）的病因／促發因子、相關併發症或共病症、以及建議的後續治療與追蹤方式",
      "僅需寫上「已出院」三個字即可",
      "僅提供住院期間的餐點菜單",
      "禁止告知門診醫師病患住院期間曾調整過的藥物"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第二十一章，藉由出院摘要與門診醫師聯繫時，須提供住院高血糖的原因、相關併發症或共病症及建議治療方式，並確保藥物持續性照護。",
    "topic": "緩解標準、靜脈轉皮下銜接、併發症防範與住院出院規劃",
    "isSample": false,
    "createdAt": 1766000089000
  },
  {
    "id": "ch10-v2-q-091",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《屏東111考題》「高血糖急症的預防」與《2026 ADA 指引》生病日管理（Sick day advice），當糖尿病患在家中突發感冒、發燒、感染或腸胃不適時，下列哪些居家應變原則正確？",
    "options": [
      "「未與醫護人員溝通前，絕不可自行停止基礎胰島素治療」，即使吃不下飯也一樣",
      "應增加自我血糖監測頻率，且具 DKA 風險者（尤其血糖 > 200–250 mg/dL 或 > 300 mg/dL 時）必須精確測定並記錄血酮或尿酮",
      "應補充足夠的無熱量水分（預防脫水），若因噁心無法吃固體食物，可改以易消化的含醣流質或軟質食物（與適度含鹽湯品）補充",
      "應準確記錄體溫、脈搏、呼吸、體重、血糖、酮體與胰島素／口服藥使用情形，並及時聯繫醫療團隊",
      "只要吃不下飯就應該立刻停打所有胰島素並改吃高劑量利尿劑"
    ],
    "answer": "ABCD",
    "explanation": "依據《屏東111考題》與《2026 ADA 指引》Section 6，生病日絕不可擅自停用基礎胰島素；應密集測血糖與酮體、補充水分與易消化醣類／鹽分、記錄生命徵象並聯繫醫療團隊；(E) 停胰島素加利尿劑會加速致命性 DKA 與脫水。",
    "topic": "居家預防、生病日（Sick-Day）處置與衛教實務",
    "isSample": false,
    "createdAt": 1766000090000
  },
  {
    "id": "ch10-v2-q-092",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "依據《2026 ADA 指引》Section 6，在生病、發燒、嘔吐或重大壓力事件發生時，特別是無法維持經口水分／食物攝取或有急性腎損傷（AKI）疑慮時，臨床上應考慮暫時停用（Hold）哪兩類口服降血糖藥物？",
    "options": [
      "Metformin（防乳酸性酸中毒）與 SGLT2 抑制劑（防正常血糖 DKA 與脫水）",
      "僅停用維生素 C，不可停用 SGLT2 抑制劑",
      "加倍服用 Metformin 與 SGLT2 抑制劑",
      "立即停用基礎胰島素"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 6「Intercurrent Illness」，當無法維持口服進食或有急性腎損傷疑慮時，應考慮暫停 Metformin 與 SGLT2 抑制劑；若伴隨顯著腸胃道症狀，GLP-1 RA 亦可能需暫停。",
    "topic": "居家預防、生病日（Sick-Day）處置與衛教實務",
    "isSample": false,
    "createdAt": 1766000091000
  },
  {
    "id": "ch10-v2-q-093",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Section 6 引用的 6 個月隨機對照試驗（Laffel et al., 2006），針對 DKA 高風險年輕患者進行生病日居家自我管理時，使用「血酮監測（3-羥基丁酸）」相較於傳統「尿酮監測」，約可降低多少比例的急診就醫或住院風險？",
    "options": [
      "約 50%",
      "約 5%",
      "完全沒有差別",
      "反而增加 80% 住院率"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 6，臨床試驗證實生病日使用血酮（3-hydroxybutyrate）監測相較於尿酮監測，可即時發現酮血症並及早補正，減少約 50% 的住院／急診就醫風險。",
    "topic": "居家預防、生病日（Sick-Day）處置與衛教實務",
    "isSample": false,
    "createdAt": 1766000092000
  },
  {
    "id": "ch10-v2-q-094",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "某位神智清醒、血流動力學穩定且能口服補水與自行注射皮下胰島素的第 1 型糖尿病患，在家中因小感冒出現「輕度高血糖與輕微酮體上升（無嘔吐）」。依據《2026 ADA 指引》Section 6，在有醫療團隊遠距或電話支持下，居家應如何初步處置？",
    "options": [
      "頻繁監測血糖與血酮／尿酮、積極口服無熱量水分補充（noncaloric hydration）、並依醫囑追加皮下速效胰島素補正劑量",
      "立即停用所有胰島素並禁水 12 小時",
      "只吃止痛藥不測血糖",
      "立即進行 1 小時高強度馬拉松"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 6，在血流動力學與意識完整、可耐受口服補水且能注射皮下胰島素時，輕度酮症可透過密集監測、無熱量水分補充與皮下胰島素治療控制，並隨時準備在惡化時就醫。",
    "topic": "居家預防、生病日（Sick-Day）處置與衛教實務",
    "isSample": false,
    "createdAt": 1766000093000
  },
  {
    "id": "ch10-v2-q-095",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "承上題，當居家處理生病日的糖尿病患出現下列哪些警訊時，代表病情已非居家可控，必須「立即前往急診就醫」？",
    "options": [
      "無法耐受口服補水（無法喝水）或持續嘔吐",
      "經給予補正胰島素後，血糖與／或酮體數值仍持續惡化或未見改善",
      "出現意識狀態改變、嗜睡、混亂、呼吸急促（庫氏呼吸）或任何病情惡化徵象",
      "懷疑為高血糖高滲透壓狀態（HHS，因伴隨嚴重脫水與急性誘發疾病，皆須立即住院評估治療）",
      "僅在生病當天早上測到一次血糖 155 mg/dL 且無酮體無症狀"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Section 6 與《屏東111考題》，無法喝水、持續嘔吐、補正後血糖／酮體未改善、意識改變或疑似 HHS 皆須立即就醫住院治療。",
    "topic": "居家預防、生病日（Sick-Day）處置與衛教實務",
    "isSample": false,
    "createdAt": 1766000094000
  },
  {
    "id": "ch10-v2-q-096",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於「獨居或高齡失能糖尿病長者」預防高血糖高滲透壓狀態（HHS）的衛教重點，依據《屏東111考題》，下列哪一項最為關鍵？",
    "options": [
      "衛教家屬與照護者主動定時提醒與協助補充水分（因長者口渴中樞減退），並在感染、發燒、中風或使用類固醇／利尿劑期間加強血糖監測，及早識別早期脫水與精神變化",
      "告訴長者不渴就完全不要喝水",
      "讓獨居長者自行購買利尿劑消水腫",
      "只要每天測一次血壓就足以排除 HHS"
    ],
    "answer": "A",
    "explanation": "依據《屏東111考題》「高血糖急症的預防」，老年人因口渴中樞減退與反應能力減弱常無法察覺脫水，家屬與照護者的主動監測、補水提醒與感染期血糖追蹤是預防 HHS 的關鍵。",
    "topic": "居家預防、生病日（Sick-Day）處置與衛教實務",
    "isSample": false,
    "createdAt": 1766000095000
  },
  {
    "id": "ch10-v2-q-097",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "「如何預防高血糖急症發生？」下列衛教敘述何者「錯誤」？（《屏東111考題》）",
    "options": [
      "按照醫囑規律服藥及注射胰島素",
      "初診斷個案必須加強自我照護與急性併發症警示衛教",
      "感染是高血糖急症發生的主要促發因子，應指導患者生病期間加強血糖與酮體監測",
      "生病沒胃口時可以自行任意停止所有藥物包含基礎胰島素的使用"
    ],
    "answer": "D",
    "explanation": "依據《屏東111考題》原題第 4 題，絕對不可以自行任意停止藥物包含基礎胰島素的使用，否則極易誘發 DKA 或 HHS。",
    "topic": "居家預防、生病日（Sick-Day）處置與衛教實務",
    "isSample": false,
    "createdAt": 1766000096000
  },
  {
    "id": "ch10-v2-q-098",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "對於第 1 型糖尿病患在家中備妥「生病日緊急應變工具箱（Sick-day kit）」，依據《2026 ADA 指引》Section 6，每次門診回診時醫療人員皆應檢視確認哪兩項核心項目？",
    "options": [
      "確認病患了解 DKA 預防措施／生病日調藥計畫，以及手邊「備妥有效（未過期）的血酮或尿酮檢測工具」",
      "僅需確認體重計電池是否充足",
      "僅需確認是否有買降血脂健康食品",
      "僅需每年問一次有沒有去旅遊"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 6，臨床人員應在「每次就診（at each visit）」檢視病患的 DKA 預防實務知識以及酮體檢測工具（blood/urine ketone tests）是否可取得且有效。",
    "topic": "居家預防、生病日（Sick-Day）處置與衛教實務",
    "isSample": false,
    "createdAt": 1766000097000
  },
  {
    "id": "ch10-v2-q-099",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "關於高血糖危象「出院衛教與長期預防」的綜合實務原則，下列哪些敘述正確？",
    "options": [
      "每次開立 SGLT2 抑制劑前，應衛教患者「正常血糖 DKA」的症狀與生病／手術前停藥規範",
      "指導病患不可為了減重或省錢而自行減量或停打胰島素，若有經濟困難應主動反映以連結補助或替代資源",
      "教導使用胰島素幫浦者隨身攜帶備用傳統注射筆針與血酮試紙，遇不明原因高血糖時立即檢查管路與酮體",
      "提醒孕前糖尿病孕婦若出現妊娠劇吐或無法進食，不可忽略測酮體，以防孕期 DKA 危害母嬰安全",
      "只要血糖正常（< 200 mg/dL），就代表體內絕對不可能存在酮酸中毒"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Section 6/16 與《2025 GDM 指引》及《2022 T2DM 指引》，約 10% DKA 為正常血糖 DKA（血糖 < 200 mg/dL），特別見於 SGLT2i、懷孕與禁食者，故 (E) 錯誤。",
    "topic": "居家預防、生病日（Sick-Day）處置與衛教實務",
    "isSample": false,
    "createdAt": 1766000098000
  },
  {
    "id": "ch10-v2-q-100",
    "chapterId": 10,
    "type": "mcq",
    "prompt": "綜合《2022 T2DM 指引》、《2026 ADA 指引》與《屏東111考題》，關於糖尿病酮酸血症（DKA）與高血糖高滲透壓狀態（HHS）的處置比較，下列總結何者完全正確？",
    "options": [
      "兩者治療核心皆為「補水＋胰島素＋補鉀＋治療誘因」；HHS 缺水更嚴重（8–10 L）且死亡率約 DKA 的 10 倍，胰島素起始流速較低（0.05 vs 0.1 U/kg/h）；兩者緩解後皆須在停用靜脈胰島素前 1–4 小時先施打皮下基礎胰島素",
      "DKA 不需要補充水分，HHS 不需要使用胰島素",
      "兩者治療目標都是要在 1 小時內讓血糖降到 50 mg/dL 以下",
      "兩者一旦緩解都可以馬上停掉所有基礎胰島素並禁止喝水"
    ],
    "answer": "A",
    "explanation": "本題整合第九章高血糖急症全部核心重點：治療三大支柱與誘因處置、DKA vs HHS 缺水與死亡率差異、2026 ADA 起始靜脈胰島素流速（DKA 0.1 vs HHS 0.05 U/kg/h）以及靜脈轉皮下必須重疊 1–2（至 4）小時之安全銜接原則。",
    "topic": "居家預防、生病日（Sick-Day）處置與衛教實務",
    "isSample": false,
    "createdAt": 1766000099000
  }
];
