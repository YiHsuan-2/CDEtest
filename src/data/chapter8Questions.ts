import { Question } from '../types/study';

export const CHAPTER_8_BANK_VERSION = 1;

export const CHAPTER_8_QUESTIONS: Question[] = [
  {
    "id": "ch8-v1-q-001",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2022 台灣第 2 型糖尿病臨床照護指引》高血糖處理流程，當初診斷或追蹤時病患的糖化血色素（HbA1c）高於個人化目標值多少以上，即建議一開始就「併用兩種抗糖尿病藥」？",
    "options": [
      "0.5% 以上",
      "1.0% 以上",
      "1.5% 以上",
      "3.0% 以上"
    ],
    "answer": "C",
    "explanation": "依據《2022 T2DM 指引》第十一章高血糖處理流程，當糖化血色素高於個別化目標值 1.5% 以上時，建議併用二種不同機轉的抗糖尿病藥；若合併典型高血糖症狀（如多尿、多喝、體重減輕）或 HbA1c > 10%，則建議先以胰島素治療。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900000000
  },
  {
    "id": "ch8-v1-q-002",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《屏東111考題》與《2026 ADA 指引》，以「病人為中心（Person-centered approach）」選擇第 2 型糖尿病降血糖藥物時，應綜合考量下列哪些因素？",
    "options": [
      "心血管疾病（ASCVD）、心衰竭（HF）、慢性腎臟病（CKD）與 MASLD/MASH 等共病",
      "低血糖風險與藥物對體重的影響",
      "藥物的醫療成本、可近性與潛在副作用",
      "病患的個人偏好與治療負擔",
      "僅以「藥價最低」作為唯一考量，完全不需評估心腎共病"
    ],
    "answer": "ABCD",
    "explanation": "依據《屏東111考題》糖尿病口服藥物治療章節及《2026 ADA 指引》Section 9，選擇降血糖藥物應採取以病人為中心的原則，考量共病症（ASCVD、HF、CKD、MASH）、低血糖風險、體重影響、成本與取得性、副作用及病患偏好，故 (E) 錯誤。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900001000
  },
  {
    "id": "ch8-v1-q-003",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2022 台灣第 2 型糖尿病臨床照護指引》，在合併使用不同機轉的抗糖尿病藥物時，下列哪一種組合「不建議」同時併用？",
    "options": [
      "Metformin ＋ SGLT2 抑制劑",
      "Metformin ＋ DPP-4 抑制劑",
      "DPP-4 抑制劑 ＋ GLP-1 受體促效劑（或 Sulfonylurea ＋ Glinide）",
      "基礎胰島素 ＋ Metformin"
    ],
    "answer": "C",
    "explanation": "依據《2022 T2DM 指引》第十一章流程圖與健保規範，機轉重疊的藥物組合不建議併用，明確指出「SU 和 Glinide 不建議合併，DPP-4i 和 GLP-1 RA 不建議合併」。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900002000
  },
  {
    "id": "ch8-v1-q-004",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於第 2 型糖尿病第一線首選口服藥「二甲雙胍（Metformin）」的主要藥理機轉與臨床特性，下列敘述何者「錯誤」？",
    "options": [
      "主要作用為抑制肝臟糖質新生、減少肝臟葡萄糖輸出並降低空腹血糖",
      "直接刺激胰臟 β 細胞大量分泌胰島素，因此單獨使用極易引發嚴重低血糖",
      "單獨使用時不會增加體重（體重中性或微幅減輕），且較少發生低血糖",
      "約 15–20% 病患初期可能出現食慾不振、腹部不適或腹瀉等腸胃道副作用"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》與《屏東111考題》，Metformin 不會刺激胰島素分泌，單獨使用時極少發生低血糖，主要藉由減少肝臟葡萄糖輸出與改善周邊胰島素敏感度來降糖，故 (B) 敘述錯誤。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900003000
  },
  {
    "id": "ch8-v1-q-005",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「Metformin」在臨床使用上的禁忌症、劑量調整與不良反應防範，下列哪些敘述正確？",
    "options": [
      "依據我國衛福部與 ADA 規範，eGFR < 30 mL/min/1.73m² 時禁用；eGFR 介於 30–45 mL/min/1.73m² 時應減量使用（每日建議 ≤ 1,000 mg）且不宜作為新起始用藥",
      "80 歲以上第 2 型糖尿病患若以前未曾使用過 Metformin，不建議以此藥起始治療",
      "若從低劑量開始並隨餐或餐後服用（或改用緩釋劑型 ER），可降低腸胃道副作用發生率",
      "長期使用 Metformin（如 > 4 年）可能影響維生素 B12 吸收，應定期監測 B12 濃度（尤其出現貧血或周邊神經病變時）",
      "台灣健保與衛福部規定 Metformin 速效劑型與緩釋劑型的每日最大劑量皆為 5,000 mg"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》第十一章與《2026 ADA 指引》，衛福部公告 Metformin 每日最大劑量為「速效劑型 3,000 mg；緩釋劑型 2,000 mg」，故 (E) 錯誤；其餘 (A)(B)(C)(D) 皆完全正確。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900004000
  },
  {
    "id": "ch8-v1-q-006",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "對於正在服用 Metformin 且腎功能介於 eGFR 30–60 mL/min/1.73m² 的病患，若因醫療需求必須接受「含碘顯影劑檢查（iodinated contrast）」，依據《2022 T2DM 指引》與《2026 ADA 指引》應如何處置？",
    "options": [
      "檢查當天照常加倍服用 Metformin 以利顯影劑排出",
      "檢查期間建議暫時停用 Metformin（指引列示停用 48 小時），待確認腎功能穩定無惡化後再恢復使用",
      "檢查後立即永久停用 Metformin 並改用高劑量 Glyburide",
      "不需任何處置，因為顯影劑完全不會影響腎臟或引發乳酸中毒"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》第十五章與《2026 ADA 指引》Section 13，服用 Metformin 且 eGFR 30–60 或具腎損傷風險者，使用含碘顯影劑檢查建議暫停使用（台灣指引提及建議停用 48 小時），確認腎功能穩定後再續用，以防乳酸中毒。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900005000
  },
  {
    "id": "ch8-v1-q-007",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "下列哪一種降血糖藥物是透過「口服吸收促進劑」或於「mTOR 抑制劑誘發之高血糖」時被《2026 ADA 指引》列為第一線建議治療藥物？",
    "options": [
      "mTOR 抑制劑（如 everolimus）引起的高血糖：建議優先考慮使用 Metformin 作為第一線治療",
      "免疫檢查點抑制劑（anti-PD-1/PD-L1）引起的高血糖：僅需口服 Acarbose 即可，絕不需使用胰島素",
      "Pioglitazone 是 mTOR 抑制劑高血糖的唯一禁忌藥物",
      "Sulfonylurea 是所有抗癌藥物高血糖的首選"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Recommendation 9.33 與 9.34，mTOR 抑制劑引起的高血糖建議以 Metformin 作為第一線治療（9.34）；而免疫檢查點抑制劑（anti-PD-1/PD-L1）引起的高血糖因有急性發生 DKA 的風險，應立即評估是否需起始胰島素治療（9.33）。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900006000
  },
  {
    "id": "ch8-v1-q-008",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「第二代磺醯脲類（Sulfonylureas，如 Glimepiride、Glipizide、Gliclazide、Glyburide）」的臨床特性與安全考量，下列敘述何者「錯誤」？",
    "options": [
      "促胰島素分泌劑在降低血糖效果上大致相似，但皆可能引起低血糖與體重增加",
      "根據 CAROLINA 隨機對照試驗，Glimepiride 與 Linagliptin 相比，心血管事件風險無顯著差異，但 Linagliptin 低血糖風險顯著較低",
      "在慢性腎臟病（eGFR < 60 mL/min/1.73m²）患者身上，「Glyburide（Glibenclamide）」最安全且不需擔心低血糖",
      "美國 FDA 曾針對第一代磺醯脲類（tolbutamide）發出心血管死亡率增加之警語"
    ],
    "answer": "C",
    "explanation": "依據《2022 T2DM 指引》表三與《屏東111考題》表二，Glyburide 代謝物具活性且經腎臟排泄，極易引發嚴重且持久的低血糖，因此「eGFR < 60 mL/min/1.73m² 或慢性腎臟病者不建議使用 Glyburide」；Glipizide 與 Glimepiride 則應低劑量保守起始。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900007000
  },
  {
    "id": "ch8-v1-q-009",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》高齡者照護章節與《2022 T2DM 指引》，關於高齡糖尿病患使用「磺醯脲類（Sulfonylureas）」的注意事項，下列哪些正確？",
    "options": [
      "依據 AGS Beers 準則，長效型磺醯脲類因低血糖風險高，高齡者應避免或極度謹慎使用",
      "高齡病患同時併用磺醯脲類與特定「抗微生物製劑（antimicrobial drugs）」時，可能因藥物交互作用顯著增加嚴重低血糖急診風險",
      "對於低血糖風險較高的高齡或衰弱患者，應考慮降階（deintensify）或轉換為低血糖風險較低的藥物類別",
      "磺醯脲類不會引起任何體重變化，適合所有體重過輕且經常漏餐的高齡者",
      "對於磺胺製劑過敏、懷孕及手術後尚未正常進食者，不建議使用磺醯脲類"
    ],
    "answer": "ABCE",
    "explanation": "依據《2026 ADA 指引》Section 6、13 與《2022 T2DM 指引》，磺醯脲類會引起低血糖與體重增加，且不適用於經常漏餐的高齡者、孕婦或未進食者；同時併用部分抗生素會誘發交互作用導致低血糖，故 (D) 錯誤。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900008000
  },
  {
    "id": "ch8-v1-q-010",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "下列哪一種口服降血糖藥物作用迅速且藥效短，若病患「該餐次沒有進食正餐」，則該餐次「絕對不能吃藥」，以免發生低血糖？",
    "options": [
      "Metformin",
      "Repaglinide（非磺醯脲類／Glinide）",
      "Pioglitazone",
      "Sitagliptin"
    ],
    "answer": "B",
    "explanation": "依據《屏東111考題》第 10 題及《2022 T2DM 指引》，Glinides（如 Repaglinide、Nateglinide、Mitiglinide）服藥後 10–15 分鐘開始作用、1 小時達高峰，主要控制餐後血糖，必須「隨餐服用」，若未進餐則不應服藥（one meal, one dose；no meal, no dose）。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900009000
  },
  {
    "id": "ch8-v1-q-011",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於三種非磺醯脲類（Glinides）促胰島素分泌劑「Repaglinide、Nateglinide 與 Mitiglinide」在體內排泄途徑的差異，下列敘述何者正確？",
    "options": [
      "三者皆 100% 經由肺部呼氣排出",
      "Repaglinide 主要由膽汁排出；Nateglinide 與 Mitiglinide 則主要由腎臟排出",
      "Nateglinide 主要由膽汁排出；Repaglinide 93% 由腎臟排出",
      "三者皆完全不經肝腎代謝，腎衰竭時可無限加量"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》第十一章，Repaglinide 主要由膽汁排出，Nateglinide 由腎臟排出，Mitiglinide 則 93% 經由腎臟排出、6% 由糞便排出；雖然如此，eGFR < 30 時 Repaglinide 與 Nateglinide 仍建議從低起始劑量（0.5 mg / 60 mg 隨餐）小心使用。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900010000
  },
  {
    "id": "ch8-v1-q-012",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "在實務上，若一位第 2 型糖尿病患因年齡 75 歲且腎功能不全（eGFR 35 mL/min/1.73m²），使用傳統長效磺醯脲類容易發生低血糖，若仍需使用促胰島素分泌劑，應如何調整較為合適？",
    "options": [
      "改用最大劑量的 Glyburide（Glibenclamide）",
      "考慮改用較短效的促胰島素分泌劑（如 Glinides 類）並配合進餐時間服用，或直接換用低血糖風險極低的藥物（如 DPP-4i、SGLT2i）",
      "同時併用 Glimepiride 與 Repaglinide 兩者以增強療效",
      "建議睡前空腹服用 2 顆 Glipizide"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》表三與《屏東111考題》，對於低血糖風險較高（高齡、肝腎不全或進食波動大）者，若需使用促分泌劑可考慮較短效的非磺醯脲類（或改用無低血糖風險之藥物），且絕不可將 SU 與 Glinide 併用。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900011000
  },
  {
    "id": "ch8-v1-q-013",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「Metformin 併用其他治療」在特殊臨床情境下的應用原則，下列哪些正確？",
    "options": [
      "穩定的心臟衰竭病人且 eGFR > 30 mL/min/1.73m² 時，Metformin 可繼續使用，但應避免用於不穩定心衰竭或急性住院患者",
      "開始使用基礎胰島素治療後，若無禁忌症，Metformin 可以繼續併用",
      "根據 VERIFY 五年隨機對照試驗，新診斷第 2 型糖尿病患早期併用 Vildagliptin ＋ Metformin，比單用 Metformin 再循序加藥更能長期維持血糖達標",
      "接受減重代謝手術後若仍有殘餘或復發糖尿病且無禁忌症，Metformin 仍為首選藥物（惟胃繞道術後吸收與生體可用率提高，可能需調降劑量）",
      "一旦開始使用 GLP-1 受體促效劑，必須立即停用 Metformin 否則會發生酮酸中毒"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》第十一章與第十四章，GLP-1 RA 常與 Metformin 併用，並不需停用 Metformin，故 (E) 錯誤；其餘 (A)(B)(C)(D) 皆有明確實證與指引支持。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900012000
  },
  {
    "id": "ch8-v1-q-014",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "王太太 76 歲，平時血糖控制穩定（空腹約 130 mg/dL），近期因關節疼痛服用處方藥物兩週後，空腹血糖飆升至 250 mg/dL。檢視其用藥包括 Repaglinide、NSAIDs、皮質類固醇（Corticosteroids）、Acetaminophen 與制酸劑，最可能導致血糖大幅上升的藥物為何？",
    "options": [
      "Repaglinide",
      "皮質類固醇（Corticosteroids）",
      "Acetaminophen",
      "制酸劑"
    ],
    "answer": "B",
    "explanation": "依據《屏東111考題》第 11 題，皮質類固醇（類固醇）會顯著增加胰島素阻抗與肝糖輸出，常造成餐後與日間血糖明顯上升；住院或門診使用類固醇時常需搭配 NPH 或 Basal-bolus 胰島素控制。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900013000
  },
  {
    "id": "ch8-v1-q-015",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "第 2 型糖尿病患使用「多種低至中劑量的口服抗糖尿病藥物合併治療」，相較於單一藥物不斷加至最大劑量，其最主要的臨床優勢為何？",
    "options": [
      "更能有效控制血糖並延長控糖持久度，且較不會增加單一藥物高劑量的副作用",
      "合併兩種以上藥物後即可完全停用所有飲食控制與運動",
      "可以完全消除所有藥物交互作用",
      "藥費必定比單一藥物低 90%"
    ],
    "answer": "A",
    "explanation": "依據《屏東111考題》「糖尿病口服藥物治療」前言及《2022 T2DM 指引》，使用多種低至中劑量的口服抗糖尿病藥物合併治療，比使用高劑量單一藥物更能有效控糖、針對多重病生理機轉，且較不會增加藥物副作用。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900014000
  },
  {
    "id": "ch8-v1-q-016",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "對於體重過重、飲食控制與運動後仍需單藥起始治療的成人第 2 型糖尿病患（無心腎共病），下列哪兩類口服藥物在「不會造成體重增加」且「單獨使用低血糖風險低」的條件下最為常見？",
    "options": [
      "Sulfonylurea 與 Pioglitazone",
      "Metformin 與 DPP-4 抑制劑（或 SGLT2 抑制劑）",
      "Glinides 與預混型胰島素",
      "Glimepiride 與 Rosiglitazone"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》及《屏東111考題》表二，SU、Glinides、TZD 與胰島素皆會增加體重；Metformin、DPP-4i（體重中性）與 SGLT2i（減輕體重）單獨使用皆不易造成低血糖且不增重。",
    "topic": "治療流程、藥物選擇原則與口服藥（Metformin、SU、Glinides）",
    "isSample": false,
    "createdAt": 1765900015000
  },
  {
    "id": "ch8-v1-q-017",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「Thiazolidinediones（TZD，如 Pioglitazone）」的藥理與作用時間特性，下列敘述何者正確？",
    "options": [
      "服藥後 15 分鐘立即達到最大降血糖效果",
      "約需 6–12 週才會達到最大療效，主要藉由活化 PPAR-γ 改善周邊組織胰島素敏感性",
      "主要副作用為體重嚴重減輕與高血鉀",
      "經由腎臟大量原型排泄，故 eGFR < 45 時需大幅減半劑量"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》表三與《2026 ADA 指引》Table 9.2，Pioglitazone 不需依腎功能調整劑量，但約需 6–12 週才達最大療效，常見副作用為體液滯留、水腫、體重增加與骨質疏鬆風險。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900016000
  },
  {
    "id": "ch8-v1-q-018",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「Pioglitazone（TZD）」在臨床上的禁忌症與重要安全警訊，下列哪些正確？",
    "options": [
      "禁用於紐約心臟協會（NYHA）功能分類第 III 級與第 IV 級心臟衰竭患者（《2026 ADA》建議所有心衰竭患者皆應避免使用）",
      "與胰島素合併使用時，會顯著增加體液滯留、水腫與鬱血性心衰竭的風險",
      "用藥前應檢查肝功能（ALT），若超過正常值上限 2.5 倍不建議使用；使用中超過 3 倍應考慮停藥",
      "會增加骨折風險（特別是停經後女性），且不可用於活動性膀胱癌患者（有病史者亦須慎用）",
      "Pioglitazone 會顯著惡化非酒精性脂肪性肝炎（MASH）與肝纖維化"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》與《2026 ADA 指引》Recommendation 9.13a 及 Table 9.2，Pioglitazone 對 MASH（代謝功能障礙相關脂肪性肝炎）反而具有改善組織學發炎的潛在益處，故 (E) 錯誤；(A)(B)(C)(D) 皆為重要警訊。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900017000
  },
  {
    "id": "ch8-v1-q-019",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據 PROactive 研究、IRIS 研究及台灣健保資料庫分析，Pioglitazone 相較於其他傳統口服藥物，在特定大血管事件上顯示何種潛在保護傾向？",
    "options": [
      "可完全取代 Statin 降低 LDL-C 達 60%",
      "對既有動脈硬化心血管疾病（特別是缺血性腦中風或短暫性腦缺血發作）患者，顯示有降低再次中風與 MACE 的潛在益處",
      "可顯著減少第 1 型糖尿病的酮酸中毒風險",
      "可直接治癒第 4 期糖尿病腎病變"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》第十四章（引用 PROactive、IRIS 試驗及台灣健保資料庫研究），Pioglitazone 在有心血管疾病或曾發生缺血性腦中風／TIA（且具胰島素阻抗）的患者中，顯示可降低再次中風與主要心血管事件的風險。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900018000
  },
  {
    "id": "ch8-v1-q-020",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「α-葡萄糖苷酶抑制劑（AGI，如 Acarbose、Miglitol）」的臨床使用衛教與機轉，下列敘述何者「錯誤」？",
    "options": [
      "主要作用於近端小腸，抑制 α-葡萄糖苷酶與雙醣／澱粉分解，主要降低餐後血糖",
      "單獨使用時不會引起低血糖，也不會增加體重",
      "常見副作用為脹氣、排氣或腹瀉，採低起始劑量逐步加量可將腸胃道副作用降至 17% 以下",
      "病患併用胰島素或磺醯脲類發生低血糖時，最適合立刻喝「蔗糖水（方糖水）」急救"
    ],
    "answer": "D",
    "explanation": "依據《2022 T2DM 指引》第十一章與《屏東111考題》，由於 AGI 會阻斷蔗糖（雙醣）分解，因此發生低血糖時，吃方糖／蔗糖無法及時吸收，必須使用「單醣（如純葡萄糖錠或葡萄糖液）」急救。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900019000
  },
  {
    "id": "ch8-v1-q-021",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2022 台灣第 2 型糖尿病臨床照護指引》表三之一，當第 2 型糖尿病患腎絲球過濾率（eGFR）降至多少以下時，應「避免服用」α-葡萄糖苷酶抑制劑（Acarbose、Miglitol）？",
    "options": [
      "eGFR < 90 mL/min/1.73m²",
      "eGFR < 60 mL/min/1.73m²",
      "eGFR < 25 mL/min/1.73m²（部分指引建議 < 30 避免）",
      "完全不受腎功能限制，洗腎病患可任意使用最高劑量"
    ],
    "answer": "C",
    "explanation": "依據《2022 T2DM 指引》表三之一，Acarbose 與 Miglitol 在 eGFR < 25 mL/min/1.73m² 時建議避免服用（《屏東111考題》提及 < 25 禁用、ADA/加拿大建議 < 30 不建議）。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900020000
  },
  {
    "id": "ch8-v1-q-022",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「二肽基酶-4 抑制劑（DPP-4 inhibitors）」的藥理機轉與藥物代謝特性，下列敘述何者「錯誤」？",
    "options": [
      "藉由抑制 DPP-4 酵素，減少內源性 GLP-1 與 GIP 被分解，進而促進葡萄糖依賴性胰島素分泌並抑制升糖素",
      "對體重較無影響（體重中性），且單獨使用較少發生低血糖",
      "目前國內上市的五種 DPP-4 抑制劑（Sitagliptin、Saxagliptin、Vildagliptin、Linagliptin、Alogliptin）在腎功能不全時，全部都必須減半劑量",
      "住院輕至中度高血糖患者，研究顯示 DPP-4i 合併或不合併基礎胰島素是安全且低血糖風險較低的選項"
    ],
    "answer": "C",
    "explanation": "依據《2022 T2DM 指引》表三之二與《2026 ADA 指引》Table 9.2，五種 DPP-4 抑制劑中，「Linagliptin」主要經膽汁／糞便排除，於各階段腎功能不全皆「不需調整劑量」；其餘四種則需依 eGFR 減量。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900021000
  },
  {
    "id": "ch8-v1-q-023",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「DPP-4 抑制劑」的臨床試驗安全性與上市後不良反應警訊，下列哪些敘述正確？",
    "options": [
      "在 SAVOR-TIMI 53 試驗中，Saxagliptin 觀察到心臟衰竭住院風險增加；FDA 對含 Saxagliptin 與 Alogliptin 藥品加註心衰竭警語",
      "臨床試驗與上市後監測曾報告急性胰臟炎風險，若懷疑胰臟炎應立即停用",
      "上市後不良反應須留意可能引發嚴重或使人衰弱的「關節痛（joint pain）」及「類天皰瘡（bullous pemphigoid）」",
      "使用 Vildagliptin 治療時需注意肝功能變化",
      "所有 DPP-4 抑制劑已證實可顯著降低主要不良心血管事件（MACE）達 30% 以上"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》與《2026 ADA 指引》Table 9.2，DPP-4 抑制劑整體心血管影響為「中性（Neutral）」，並未減少 MACE，故 (E) 錯誤；其餘 (A)(B)(C)(D) 皆為明確的安全性重點。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900022000
  },
  {
    "id": "ch8-v1-q-024",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據 VERIFY 五年隨機對照臨床試驗（《2022 T2DM 指引》引用），針對新診斷兩年內的第 2 型糖尿病患，起始即合併使用下列哪一組藥物，比單用 Metformin 待失敗後再循序加藥，更能顯著延緩治療失敗（A1C > 7.0%）？",
    "options": [
      "Glimepiride ＋ Acarbose",
      "Vildagliptin ＋ Metformin",
      "Pioglitazone ＋ Glyburide",
      "Nateglinide ＋ Regular insulin"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》第十一章，VERIFY 試驗證實新診斷 T2DM 患者早期合併 Vildagliptin ＋ Metformin 治療，相較單用 Metformin 後序貫加藥，可顯著減少 5 年內控糖失敗率（HR 0.51）。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900023000
  },
  {
    "id": "ch8-v1-q-025",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「鈉-葡萄糖協同轉運蛋白 2 抑制劑（SGLT2 inhibitors）」的作用機轉，下列敘述何者正確？",
    "options": [
      "正常成人每日腎絲球約過濾 180 公克葡萄糖，其中約 90% 由近曲腎小管的 SGLT2 再吸收；SGLT2i 藉由抑制此再吸收使葡萄糖從尿液排出",
      "藉由直接刺激胰臟 α 細胞分泌大量升糖素來降血糖",
      "抑制胃腸道脂肪酶以阻斷三酸甘油酯吸收",
      "促進骨骼肌肝醣分解以消耗血糖"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十一章，SGLT2 負責近曲腎小管約 90% 過濾葡萄糖的重吸收，SGLT2i 抑制其再吸收產生尿糖（glycosuria），藉此不依賴胰島素而降低血糖、同時減輕體重與降低血壓。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900024000
  },
  {
    "id": "ch8-v1-q-026",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於目前國內上市之 SGLT2 抑制劑（Empagliflozin、Dapagliflozin、Canagliflozin、Ertugliflozin）在心血管與腎臟保護實證上的比較，下列哪些正確？",
    "options": [
      "四種藥物在大型 CVOTs 皆顯示可顯著降低「心臟衰竭住院（HHF）」風險",
      "Empagliflozin（EMPA-REG OUTCOME）與 Canagliflozin（CANVAS/CREDENCE）皆顯示可顯著減少主要不良心血管事件（MACE）",
      "CREDENCE 與 DAPA-CKD、EMPA-KIDNEY 試驗證實 SGLT2i 可顯著延緩慢性腎臟病惡化、降低洗腎與心腎死亡風險（甚至涵蓋非糖尿病 CKD 患者）",
      "SGLT2i 的降血糖效果會隨 eGFR 下降而減弱（eGFR < 45 時降糖效果有限），但依據《2026 ADA 指引》，只要 eGFR ≥ 20 mL/min/1.73m² 即可起始或持續使用以獲取心腎保護益處，直至透析或移植",
      "SGLT2i 是第 1 型糖尿病患預防酮酸中毒的第一線首選藥物"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》與《2026 ADA 指引》Table 9.2 及 Figure 11.1，SGLT2i 反而會增加第 1 型糖尿病患 DKA 風險，並非預防 DKA 藥物，故 (E) 錯誤；(A)(B)(C)(D) 皆符合最新臨床試驗與指引更新。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900025000
  },
  {
    "id": "ch8-v1-q-027",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "在使用 Canagliflozin 的早期 CANVAS 臨床試驗中，曾觀察到哪兩項特殊不良反應風險上升（儘管後續 CREDENCE 試驗並未出現相同上升現象）？",
    "options": [
      "視網膜出血與白內障",
      "骨折（HR 1.26）與下肢截肢（HR 1.97）風險",
      "急性胰臟炎與甲狀腺髓質癌",
      "嚴重高血鉀與耳鳴"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》第十一章，Canagliflozin 在 CANVAS 試驗曾觀察到較高骨折與下肢截肢風險（Empagliflozin 與 Dapagliflozin 未見此現象），而後續 CREDENCE 試驗亦未再觀察到骨折或截肢風險上升。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900026000
  },
  {
    "id": "ch8-v1-q-028",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "臨床使用「SGLT2 抑制劑」時，衛教師應提醒病患留意哪些潛在副作用與安全警訊？",
    "options": [
      "生殖器黴菌感染與泌尿道感染（包含罕見但嚴重的腎盂腎炎、尿敗血症）",
      "會陰部壞死性筋膜炎（Fournier's gangrene，極罕見但具致命性，出現會陰紅腫熱痛發燒須立即就醫）",
      "正常血糖糖尿病酮酸中毒（Euglycemic DKA），尤其在胰島素不足、極低醣／生酮飲食、脫水、禁食或手術前後",
      "體液容積流失（血容量不足）與低血壓風險（尤其高齡者或併用利尿劑時）",
      "顯著增加嚴重低血糖與大幅體重增加（平均增重 5–8 公斤）"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Table 9.2 與《屏東111考題》表二，SGLT2i 具有減重（而非增重）及低血糖風險極低的優點，故 (E) 錯誤；(A)(B)(C)(D) 皆為重要安全衛教重點。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900027000
  },
  {
    "id": "ch8-v1-q-029",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "一位第 2 型糖尿病患剛開始服用 SGLT2 抑制劑 2 週後抽血，發現 eGFR 由原本 62 略微下降至 56 mL/min/1.73m²，病患無任何脫水或低血壓症狀。依據藥物生理機轉與指引，下列說明何者最正確？",
    "options": [
      "代表發生不可逆的急性藥物性腎衰竭，應永久禁用所有 SGLT2i",
      "起始 SGLT2i 早期常因入球小動脈收縮、降低腎絲球內壓（高濾過壓）而出現輕微且可逆的 eGFR 初期下降（acute dip），長期反而有助保護腎功能，應持續追蹤而非貿然停藥（除非大幅惡化或急性腎損傷）",
      "應立即將 SGLT2i 劑量加倍至四倍",
      "代表病患已經進入末期腎病需要緊急洗腎"
    ],
    "answer": "B",
    "explanation": "依據《屏東111考題》及 SGLT2i 腎臟生理機轉，使用初期因管球回饋改善腎絲球高壓，可能出現暫時性、輕度的 eGFR 下降，長期反而顯著減緩 eGFR 年下降斜率並降低蛋白尿與透析風險。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900028000
  },
  {
    "id": "ch8-v1-q-030",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "某位 55 歲男性第 2 型糖尿病患合併輕度肥胖（BMI 29 kg/m²）及穩定型心衰竭（LVEF 38%），目前僅服用 Metformin，HbA1c 為 7.9%。依據《2022 T2DM 指引》與《2026 ADA 指引》，最優先建議加上哪一類口服藥物？",
    "options": [
      "Pioglitazone",
      "Saxagliptin",
      "SGLT2 抑制劑（如 Empagliflozin 或 Dapagliflozin）",
      "Glyburide"
    ],
    "answer": "C",
    "explanation": "依據《2022 T2DM 指引》第十四章及《2026 ADA 指引》10.41a，糖尿病合併心衰竭患者（無論 HFrEF 或 HFpEF）應優先使用具實證的 SGLT2 抑制劑，而 Pioglitazone 與 Saxagliptin 則應避免用於心衰竭患者。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900029000
  },
  {
    "id": "ch8-v1-q-031",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "當病患同時使用「SGLT2 抑制劑」與「基礎或餐前胰島素」時，若欲減少低血糖風險而調降胰島素劑量，依據《2022 T2DM 指引》第十一章，應特別注意哪一項原則？",
    "options": [
      "應將胰島素劑量直接完全歸零停用",
      "不可過度減少（或驟停）胰島素劑量，以免因體內胰島素絕對不足而誘發正常血糖酮酸血症（euglycemic DKA）",
      "必須同時強制採用每日醣類 < 20 公克的生酮飲食",
      "不需衛教任何生病日停藥原則"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》第十一章第 106 頁，併用 SGLT2 inhibitors 與胰島素時，雖可依血糖改善適當微調，但「勿過度減少胰島素劑量，以避免正常血糖的酮酸血症發生」。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900030000
  },
  {
    "id": "ch8-v1-q-032",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「SGLT2 抑制劑與其他心血管或利尿劑合併使用」的臨床考量，下列哪些正確？",
    "options": [
      "SGLT2 抑制劑本身具有滲透性利尿作用，併用傳統利尿劑（如 loop diuretics 或 thiazide）時應留意體液容積與血壓變化，防止脫水與姿勢性低血壓",
      "在 CKD 合併白蛋白尿患者，若已使用最大耐受劑量 RAS 抑制劑與 SGLT2i，依據 CONFIDENCE 等最新實證與 2026 ADA 指引，可考慮加上非類固醇 MRA（Finerenone）及／或 GLP-1 RA 以進一步降低心腎風險",
      "曾有嚴重生殖器反覆黴菌感染者，起始 SGLT2i 前須評估風險並加強會陰衛生衛教",
      "SGLT2i 會略微降低 LDL-C 達 40%，可完全取代 Statin",
      "台灣健保對 SGLT2i 治療非糖尿病心衰竭或慢性腎臟病已有部分適應症核准"
    ],
    "answer": "ABCE",
    "explanation": "依據《2026 ADA 指引》Figure 11.1、Table 9.2 與《屏東111考題》表二，SGLT2i 反而可能使 LDL-C 微幅上升，無法取代 Statin，故 (D) 錯誤；(A)(B)(C)(E) 皆正確。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900031000
  },
  {
    "id": "ch8-v1-q-033",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "46 歲第 2 型糖尿病患目前僅使用「Metformin ＋ Acarbose（AGI）」，清晨運動前測得血糖為 98 mg/dL。依據《屏東111考題》第 12 題，下列處置何者正確？",
    "options": [
      "必須先補充 30 公克碳水化合物才能運動",
      "不需特別補充碳水化合物（因兩種藥物單獨或併用皆不易引起低血糖）",
      "立即停止所有運動並注射升糖素",
      "立刻口服 2 顆方糖預防低血糖"
    ],
    "answer": "B",
    "explanation": "依據《屏東111考題》口服藥物考題第 12 題，Metformin 與 AGI 均不會刺激胰島素分泌、低血糖風險極低，清晨血糖 98 mg/dL 屬正常範圍，不需額外補充碳水化合物，避免影響體重控制。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900032000
  },
  {
    "id": "ch8-v1-q-034",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "下列哪一種口服降血糖藥物若需併用在胰島素治療之上，雖然血糖會改善，但最容易導致「水腫、體重明顯增加與心臟衰竭惡化」的風險？",
    "options": [
      "SGLT2 抑制劑",
      "DPP-4 抑制劑",
      "Thiazolidinedione（Pioglitazone）",
      "α-葡萄糖苷酶抑制劑"
    ],
    "answer": "C",
    "explanation": "依據《2022 T2DM 指引》第十一章，同時併用胰島素與 TZD 會顯著增加體液滯留、水腫與鬱血性心臟衰竭的風險，開始使用胰島素後通常建議減量或停用 TZD。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900033000
  },
  {
    "id": "ch8-v1-q-035",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「Acarbose（AGI）」與心血管疾病預後的臨床研究證據，下列哪些正確？",
    "options": [
      "在葡萄糖失耐（IGT）合併冠狀動脈心臟病的 ACE 大型隨機對照試驗中，Acarbose 並未顯著降低主要心血管事件風險，但也未增加心血管風險",
      "台灣健保資料庫回溯性研究曾顯示，在糖尿病合併末期腎臟病或加上 Metformin 的族群中，使用 Acarbose 與較低心血管風險相關",
      "依據《2022 T2DM 指引》表二，目前整體共識將 AGI 的心血管影響歸類為「中立（Neutral）」",
      "STOP-NIDDM 研究曾顯示 Acarbose 可減少 IGT 進展至糖尿病的風險",
      "Acarbose 已證實可使心衰竭死亡率下降 50%"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》第十一章（第 97–98 頁）與流程圖，ACE 試驗顯示 Acarbose 心血管風險呈中性（未增加亦未在 CAD 族群證明減少 MACE），STOP-NIDDM 顯示可減少進展為糖尿病；(E) 無此實證。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900034000
  },
  {
    "id": "ch8-v1-q-036",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "陳先生為第 2 型糖尿病患，HbA1c 7.4%，無心血管或腎臟共病，但因工作關係無法固定時間吃飯，且希望體重不要增加、也盡量不要有低血糖風險。下列哪一個口服單方或複方組合「最不符合」他的需求？",
    "options": [
      "Metformin",
      "Metformin ＋ DPP-4 抑制劑",
      "Metformin ＋ SGLT2 抑制劑",
      "高劑量 Glyburide ＋ Pioglitazone"
    ],
    "answer": "D",
    "explanation": "Glyburide（長效磺醯脲類）在不固定時間吃飯時極易發生嚴重低血糖，且 Glyburide 與 Pioglitazone 皆會導致體重增加，最不符合陳先生需求。",
    "topic": "TZD、AGI、DPP-4 抑制劑與 SGLT2 抑制劑",
    "isSample": false,
    "createdAt": 1765900035000
  },
  {
    "id": "ch8-v1-q-037",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「類升糖素胜肽-1 受體促效劑（GLP-1 RA）」的藥理機轉，下列敘述何者「錯誤」？",
    "options": [
      "結合 GLP-1 受體後，依「葡萄糖濃度依賴性」刺激胰島 β 細胞分泌胰島素",
      "可抑制餐後不適當的升糖素（glucagon）分泌",
      "可「加速」胃排空，使食慾大增進食量增加",
      "單獨使用時低血糖風險極低，並具有顯著減輕體重之效果"
    ],
    "answer": "C",
    "explanation": "依據《2022 T2DM 指引》及《屏東111考題》針劑考題第 5 題，GLP-1 RA 會「延緩（而非加速）」胃排空並作用於中樞抑制食慾、減少進食量，進而達成體重減輕。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900036000
  },
  {
    "id": "ch8-v1-q-038",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "目前唯一核准上市的「口服 GLP-1 受體促效劑 Rybelsus®（oral semaglutide）」，其正確服藥方法與劑量調整為何？",
    "options": [
      "每日一次空腹整顆吞服，搭配最多半杯（≤ 120 mL）白開水，服藥後至少等待 30 分鐘再進食、喝水或服其他藥；起始 3 mg／日持續 1 個月後增至 7 mg／日（需要時可增至 14 mg）",
      "可磨成粉泡在 500 mL 溫開水中睡前飲用",
      "必須隨早餐高脂食物一起吞服以增加 SNAC 吸收",
      "每週口服一次 14 mg 即可"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十一章，Rybelsus® 含吸收促進劑 SNAC 由胃部吸收，必須空腹搭配最多 120 mL 水整顆吞服並等待 ≥ 30 分鐘才進食喝水或服其他藥；劑量由 3 mg QD（1 個月）→ 7 mg QD（至少 1 個月）→ 14 mg QD。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900037000
  },
  {
    "id": "ch8-v1-q-039",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於台灣目前或臨床常用注射型「GLP-1 受體促效劑」的使用方式、劑量與腎功能調整，下列哪些敘述正確？",
    "options": [
      "Liraglutide（Victoza®）每日皮下注射一次（起始 0.6 mg → 1.2 或 1.8 mg），建議睡前投予可減輕噁心感，輕中度腎功能不全不需調整劑量",
      "Dulaglutide（Trulicity®）每週皮下注射一次（起始 0.75 mg → 1.5 mg），腎功能不全者不需調整劑量（惟 ESRD 經驗有限）",
      "Semaglutide（Ozempic®）每週皮下注射一次（0.25 mg × 4 週 → 0.5 mg → 1 mg）；若忘記注射且距離下次注射日「還有 3 天以上」可儘快補打，少於 3 天則等原注射日再打",
      "Exenatide（Byetta®）每日兩次於早晚餐前 1 小時注射（間隔 ≥ 6 小時），當肌酸酐清除率 CCr < 30 mL/min 時禁用",
      "Lixisenatide 與 Exenatide 皆可安全用於正在接受血液透析的末期腎臟病患，完全不需任何限制"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》表三之二與《屏東111考題》針劑章節，以及《2026 ADA 指引》Section 11，Exenatide 與 Lixisenatide 皆不可用於嚴重腎衰竭或透析患者（CCr < 30 或 eGFR < 15 禁用），故 (E) 錯誤。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900038000
  },
  {
    "id": "ch8-v1-q-040",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「GLP-1 受體促效劑」在大型心血管預後試驗（CVOTs）的實證結果，下列配對何者「錯誤」？",
    "options": [
      "Liraglutide（LEADER 試驗）：顯著降低 3-point MACE、心血管死亡與全因死亡率",
      "Dulaglutide（REWIND 試驗）：顯著降低 3-point MACE 與非致命性腦中風",
      "Semaglutide（SUSTAIN-6 試驗）：顯著降低 3-point MACE 與非致命性腦中風（另有 PIONEER 6／SOUL 評估口服劑型）",
      "Lixisenatide（ELIXA 試驗）：顯著降低急性冠心症後心血管死亡率達 40%"
    ],
    "answer": "D",
    "explanation": "依據《2022 T2DM 指引》第十一章表格與《2026 ADA 指引》Table 9.2，ELIXA（Lixisenatide）與 EXSCEL（Exenatide QW）的心血管結局結果均為「中性（未顯著降低 3p MACE）」，而非降低 40%；具有明確降 MACE 實證的是 Liraglutide、Dulaglutide 與 Semaglutide。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900039000
  },
  {
    "id": "ch8-v1-q-041",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "在 SUSTAIN-6 臨床試驗中，使用注射型 Semaglutide 的受試者觀察到糖尿病「視網膜病變併發症」風險略為增加，依據後續統合迴歸分析與《2026 ADA 指引》Table 9.2 的臨床處置建議，下列敘述何者正確？",
    "options": [
      "這代表所有 GLP-1 RA 皆對視網膜有直接毒性，糖尿病患一律禁止使用",
      "研究推測此現象可能與「短期內 HbA1c 快速大幅下降」有關（類似 DCCT 初期惡化現象），建議在強化治療過程中（尤其高齡與病程 ≥ 10 年之高風險者）密切監測視網膜病變狀態，並留意極罕見的 NAION 風險",
      "只要合併補充高劑量維生素 E 就完全不需做眼底檢查",
      "只有口服 Semaglutide 會影響視網膜，針劑不會"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》第十一章與《2026 ADA 指引》Table 9.2，統合迴歸顯示該現象與 HbA1c 降幅較大有關，臨床上對高風險（高齡、罹病 ≥ 10 年或既有視網膜病變）患者應密切追蹤眼底變化，並留意罕見非動脈炎性前部缺血性視神經病變（NAION）。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900040000
  },
  {
    "id": "ch8-v1-q-042",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》新增建議（9.9a / 9.12 / 9.13a / 8.18），關於「雙重 GIP/GLP-1 受體促效劑 Tirzepatide」或「GLP-1 RA」在糖尿病合併其他系統共病的應用，下列敘述何者「錯誤」？",
    "options": [
      "在成人 T2DM 合併肥胖及「有症狀的心射出分率保留型心衰竭（HFpEF）」時（SUMMIT / STEP-HFpEF DM 試驗），應納入具實證可改善心衰症狀或降低心衰事件的 Tirzepatide 或 GLP-1 RA",
      "在成人 T2DM 合併活檢證實之「代謝功能障礙相關脂肪性肝炎（MASH）」或高肝纖維化風險者，首選具 MASH 實證益處的 GLP-1 RA（Semaglutide 已獲 FDA 核准治療 MASH），亦可考慮 Pioglitazone 或 Tirzepatide",
      "在減重療效上，Tirzepatide（10–15 mg/週）與 Semaglutide（2.4 mg/週）屬於「極高減重療效」藥物，且 SURMOUNT-OSA 顯示 Tirzepatide 亦有助改善阻塞性睡眠呼吸中止症",
      "Tirzepatide 已被美國 FDA 核准作為第 1 型糖尿病兒童唯一的單一治療藥物，可完全取代胰島素"
    ],
    "answer": "D",
    "explanation": "依據《2026 ADA 指引》Section 8、9、10，Tirzepatide 不可取代第 1 型糖尿病的胰島素治療（T1D 僅在特定肥胖成人作為胰島素輔助減重研究與考量），故 (D) 錯誤；(A)(B)(C) 皆為 2026 ADA 最新核心更新。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900041000
  },
  {
    "id": "ch8-v1-q-043",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2026 ADA 指引》Section 8、9 與 15，關於育齡女性使用「Tirzepatide」或「GLP-1 RA」時的「口服避孕藥交互作用」與「孕前停藥規劃」，下列哪些正確？",
    "options": [
      "Tirzepatide 因延緩胃排空（尤其在起始與每次調升劑量時最明顯），可能降低口服荷爾蒙避孕藥的血中濃度與避孕效果",
      "服用口服避孕藥的女性在「開始使用 Tirzepatide 及每次劑量增加後的 4 週內」（或直至維持劑量達至少 4 週），應改採非口服避孕法或加用阻隔式（barrier）避孕措施",
      "若計畫懷孕，GLP-1 RA 與雙重 GIP/GLP-1 RA 應於孕前停用；依藥品仿單建議，Semaglutide 應至少在計畫懷孕前「2 個月」停藥（Tirzepatide 加拿大仿單建議至少 1 個月）",
      "所有正在使用減重或非胰島素腸泌素藥物且具生育能力的女性，皆應接受可靠避孕方法的衛教諮詢",
      "懷孕期間若血糖控制不佳，應持續施打每週一次 Tirzepatide 直至分娩當天"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Section 8、9、15，腸泌素類與減重藥物在懷孕期間皆禁用或無安全實證不建議使用，應於孕前停藥並改用胰島素控糖，故 (E) 錯誤。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900042000
  },
  {
    "id": "ch8-v1-q-044",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Table 9.2 與《屏東111考題》，關於「GLP-1 RA 或雙重 GIP/GLP-1 RA」的絕對禁忌症或應避免使用之臨床族群，下列何者「不包括」在內？",
    "options": [
      "個人或家族有「甲狀腺髓質癌（MTC）」或「第 2 型多發性內分泌腫瘤症候群（MEN 2）」病史者",
      "患有「胃輕癱（gastroparesis）」或反覆腸阻塞之病患",
      "第 1 型糖尿病酮酸中毒（DKA）急性治療期",
      "第 2 型糖尿病合併慢性腎臟病與蛋白尿且無上述禁忌症者（如 FLOW 試驗顯示 Semaglutide 具明確腎保護益處）"
    ],
    "answer": "D",
    "explanation": "依據《2026 ADA 指引》Table 9.2 及 Section 11（FLOW 試驗），T2DM 合併 CKD 者反而強烈建議使用具腎保護實證的 GLP-1 RA（如 Semaglutide）；而 MTC/MEN2 病史、胃輕癱及 DKA 治療皆為禁忌或不建議使用情境。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900043000
  },
  {
    "id": "ch8-v1-q-045",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於固定比例定例複方注射劑「iGlarLixi（Soliqua®，Insulin Glargine ＋ Lixisenatide）」的成分比例、最高劑量與注射時間衛教，下列敘述何者正確？",
    "options": [
      "台灣使用劑型混合比例為 2:1（每 1 單位 Glargine 含 0.5 μg Lixisenatide），每日最高劑量為 40 單位胰島素（含 20 μg Lixisenatide），建議在每天最大餐進食前 1 小時內皮下注射",
      "混合比例為 10:1，每日最高可打到 100 單位，建議睡前注射",
      "必須與飯後血糖無關，每天固定在凌晨 3 點注射",
      "可與 DPP-4 抑制劑或另一支 GLP-1 RA 同時併用"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十一章與《屏東111考題》針劑章節，台灣使用的 Soliqua® 為 2:1 比例（3 mL 含 Glargine 300 U + Lixisenatide 150 μg），因 Lixisenatide 每日上限 20 μg 故最大劑量為 40 單位；未使用胰島素者由 10 單位起跳，且應於最大餐前 1 小時內注射，不可與 DPP-4i 併用。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900044000
  },
  {
    "id": "ch8-v1-q-046",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2022 台灣第 2 型糖尿病臨床照護指引》，在糖尿病注射型藥物的治療流程中，當基礎胰島素加上口服藥治療仍未達目標時，轉換為「GLP-1 RA ＋ 基礎胰島素定例複方（FRC，如 iGlarLixi 或 iDegLira）」相較於「強化多針餐前胰島素（Basal-bolus）」，具有哪些臨床優勢？",
    "options": [
      "強效降糖且顯著減少低血糖發生率與體重增加（甚至減輕體重），同時減少每日注射針數",
      "完全沒有任何腸胃道副作用",
      "可直接用於治療第 1 型糖尿病酮酸中毒",
      "成本比單純 NPH 更便宜 90%"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十一章，基礎胰島素搭配 GLP-1 RA 固定比例複方結合兩者優點，與強化胰島素方案比較具有強效降糖、減少體重增加（減重效益）及降低低血糖風險之優勢。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900045000
  },
  {
    "id": "ch8-v1-q-047",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "一位使用「GLP-1 RA（如 Liraglutide 或 Semaglutide）」的第 2 型糖尿病患在門診抱怨前兩週出現輕微噁心與飽脹感，但無嚴重腹痛或嘔吐。衛教師最適當的處理與衛教建議為何？",
    "options": [
      "立即告知病患這是急性胰臟炎，應立刻永久停藥並轉急診",
      "說明腸胃道不適常發生在起始或加量前幾週且多屬輕中度、會隨時間緩解；衛教減小每餐份量、放慢進食並練習正念飲食（一感覺飽就停止進食）、減少高脂辛辣食物，必要時減緩劑量調升速度並留意水分補充",
      "建議病患改為一次吃兩倍份量的高脂油炸餐來壓制噁心感",
      "自行將劑量立刻調升到最高劑量以加速適應"
    ],
    "answer": "B",
    "explanation": "依據《2026 ADA 指引》Table 9.2 與《2022 T2DM 指引》，腸泌素類常見的輕中度 GI 副作用可透過減小餐食份量、正念飲食（飽即停）、避開高脂辛辣食物及較緩慢的劑量調升（slow titration）來改善，同時提醒高齡與腎病患補充水分防脫水。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900046000
  },
  {
    "id": "ch8-v1-q-048",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2022 T2DM 指引》第十一章附件，我國「全民健康保險針對 GLP-1 受體促效劑」之基本給付規範原則，下列哪些正確？",
    "options": [
      "限用於已接受過最大耐受劑量 Metformin 及／或 Sulfonylurea 類藥物，且併用 SGLT2i、DPP-4i、SGLT2i+DPP-4i 複方或 Insulin 之一持續 6 個月後，HbA1c 仍高於 8.5% 以上之第 2 型糖尿病患者",
      "若發生重大心血管事件（如心肌梗塞、冠脈血管再通術、缺血性腦中風）且於最大耐受劑量 Metformin 後仍未理想控制血糖，可考慮不需先使用其他口服藥而使用 Liraglutide、Dulaglutide 或 Semaglutide",
      "健保規範中本類藥品不得與 DPP-4 抑制劑、SGLT2 抑制劑同時併用申報（註：臨床實證指引雖支持 GLP-1 RA 與 SGLT2i 併用具心腎疊加效益，惟健保給付仍有規範限制）",
      "所有新診斷糖尿病前期民眾皆可直接健保給付使用 Semaglutide 減重",
      "含 Lixisenatide 與 Insulin glargine 之複方（如 Soliqua）健保規範條件為前述併用 6 個月後 HbA1c 仍 > 8.0%（若併用胰島素限每日 < 60 單位）"
    ],
    "answer": "ABCE",
    "explanation": "依據《2022 T2DM 指引》第十一章附件（第 113–114 頁），(A)(B)(C)(E) 皆為文中明列之台灣健保給付規範內容；健保並不給付 GLP-1 RA 用於單純糖尿病前期減重，故 (D) 錯誤。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900047000
  },
  {
    "id": "ch8-v1-q-049",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "在 PIONEER 6 與 SOUL 臨床試驗中，主要評估下列哪一種藥物的心血管安全性與保護結局？",
    "options": [
      "口服 Semaglutide（Rybelsus®）",
      "鼻噴式胰島素",
      "傳統短效 Regular insulin",
      "Acarbose"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十一章與《2026 ADA 指引》Section 10（文獻 255、257–259），PIONEER 6 證實口服 Semaglutide 的心血管安全性並降低心因性與全因死亡，SOUL 試驗進一步評估口服 Semaglutide 於 ASCVD 及／或 CKD 患者的 MACE 風險降低效益。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900048000
  },
  {
    "id": "ch8-v1-q-050",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2026 ADA 指引》Section 9，針對「成人第 2 型糖尿病合併慢性腎臟病（CKD）」的藥物治療考量，關於 GLP-1 RA 的最新更新（Recommendation 9.11）包含下列哪些重點？",
    "options": [
      "在第 2 型糖尿病合併 CKD 患者（包含晚期 CKD）可使用具實證益處的 GLP-1 RA（如 FLOW 試驗中 Semaglutide 證實可減緩腎病惡化與降低心血管死亡）以達控糖與心腎保護目標",
      "對於正在接受血液透析或嚴重腎功能不全的 T2DM 患者，Liraglutide、Dulaglutide 與 Semaglutide 均不需依腎功能調整劑量，但仍須密切監測嚴重腸胃道副作用導致的脫水",
      "Exenatide 與 Lixisenatide 不可用於嚴重腎功能不全或透析患者",
      "根據大型世代研究，透析患者起始使用 GLP-1 RA 與較低死亡率相關",
      "一旦 eGFR 降至 45 以下，所有 GLP-1 RA 皆立即失效且絕對禁止使用"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Section 9（9.11）、Section 11 及 Table 9.2，GLP-1 RA（特別是 Semaglutide、Liraglutide、Dulaglutide）在 eGFR < 45 甚至晚期 CKD 仍可維持降糖與器官保護效益，不需調劑量（惟 Exenatide/Lixisenatide 受限），故 (E) 錯誤。",
    "topic": "非胰島素注射劑（GLP-1 RA、Tirzepatide）與定例複方（FRC）",
    "isSample": false,
    "createdAt": 1765900049000
  },
  {
    "id": "ch8-v1-q-051",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於胰臟 β 細胞內源性胰島素與相關胜肽的生理分泌特性，下列敘述何者「錯誤」？",
    "options": [
      "胰臟先合成前胰島素（proinsulin），受刺激後分裂為胰島素與 C-胜肽（C-peptide）以 1:1 比例同時分泌進入血液",
      "臨床上測量血中 C-peptide 濃度可用於評估內源性胰島素殘餘分泌狀況，協助鑑別糖尿病類型",
      "胰臟同時會分泌澱粉素（Amylin），與胰島素具互補效果，能延緩胃排空、調節餐後升糖素並減少進食",
      "一個健康、未懷孕且非肥胖的成人，每天內源性胰島素分泌量約為 5–10 單位／公斤體重"
    ],
    "answer": "D",
    "explanation": "依據《屏東111考題》針劑藥物治療章節，健康、未懷孕且非肥胖的成人，每天胰島素分泌量約為每公斤體重 0.5–0.7 單位（基礎分泌約 0.5–1 單位／小時），而非 5–10 單位／公斤。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900050000
  },
  {
    "id": "ch8-v1-q-052",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「速效胰島素類似物（Insulin Lispro、Aspart、Glulisine）」與「短效人類胰島素（Regular Insulin, RI）」的藥物動力學比較，下列敘述何者「錯誤」？",
    "options": [
      "速效胰島素起始作用約 5–15 分鐘，高峰 30–90 分鐘，持續 3–5 小時，於餐前立即注射（或 15 分鐘內）",
      "短效人類胰島素（RI）起始作用約 30–60 分鐘，高峰 2–3 小時，持續 5–8 小時，須於餐前至少 30 分鐘注射",
      "速效胰島素與短效 RI 皆為「澄清」液體，且必要時皆可用於靜脈注射",
      "使用傳統短效胰島素（RI）相較於速效胰島素類似物，更不容易發生餐後低血糖且更能精準壓低餐後血糖高峰"
    ],
    "answer": "D",
    "explanation": "依據《2022 T2DM 指引》表一及《屏東111考題》，速效胰島素作用較 RI 快且效期較短，因此「較不會產生餐後低血糖（或延遲性餐間低血糖）」，且更適合控制餐後高血糖；故 (D) 敘述顛倒錯誤。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900051000
  },
  {
    "id": "ch8-v1-q-053",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "在臨床使用「胰島素幫浦（CSII）」輸注速效胰島素時，依據《屏東111考題》針劑章節，比較 Insulin Lispro 與 Insulin Aspart 的特性，何者正確？",
    "options": [
      "兩者皆不可用於胰島素幫浦",
      "Insulin Aspart 用於幫浦時發生「結晶阻塞」導管的機率比 Insulin Lispro 少",
      "幫浦中必須一律使用混濁型的 NPH 胰島素",
      "幫浦只能輸注長效 Glargine U300"
    ],
    "answer": "B",
    "explanation": "依據《屏東111考題》針劑藥物治療第 III(三)4 點，Lispro 與 Aspart 皆可用於胰島素幫浦，且 Aspart 使用於幫浦時發生結晶阻塞的機率比 Lispro 少。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900052000
  },
  {
    "id": "ch8-v1-q-054",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於中效胰島素「NPH（Neutral Protamine Hagedorn）」的特性，下列敘述何者正確？",
    "options": [
      "透過添加「魚精蛋白（protamine）與鋅」延長作用時間，外觀呈「混濁」懸浮液，使用前必須輕柔搖勻",
      "起始作用約 2–4 小時，有明顯作用高峰（4–10 小時），持續作用約 10–16 小時",
      "相較於長效胰島素類似物，睡前施打 NPH 較容易發生半夜或清晨低血糖",
      "以上皆正確"
    ],
    "answer": "D",
    "explanation": "依據《2022 T2DM 指引》表一與《屏東111考題》，NPH 因含魚精蛋白與鋅呈混濁狀（使用前須搖勻），有明顯作用高峰（4–10 小時）且持續僅 10–16 小時，夜間低血糖風險高於長效類似物。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900053000
  },
  {
    "id": "ch8-v1-q-055",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於第一代長效基礎胰島素「Insulin Glargine U-100（Lantus®）」與「Insulin Detemir（Levemir®）」的藥劑特性，下列哪些正確？",
    "options": [
      "Insulin Glargine 溶液呈「澄清」液體且 pH 值為 4.0（酸性），注入皮下組織（pH 7.4）後形成微晶體沉澱慢慢釋出，偶爾注射處會有輕微灼熱感",
      "Insulin Detemir 注入皮下後會自我凝聚並與「血漿白蛋白」結合，進而延長體內作用時間",
      "Glargine 與 Detemir 皆「不可」與其他胰島素混合於同一支注射器內施打",
      "Glargine 可於一天內的任何固定時間皮下注射，但每天須固定於同一時間施打",
      "Glargine U-100 與 Detemir 的作用時間皆可長達 72 小時以上，只需每週打一次"
    ],
    "answer": "ABCD",
    "explanation": "依據《屏東111考題》與《2022 T2DM 指引》表一，Glargine U-100 與 Detemir 持續作用時間約 20–24 小時（每日施打 1 次，部分病患 Detemir 或 Glargine 需 BID），並非 72 小時，故 (E) 錯誤。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900054000
  },
  {
    "id": "ch8-v1-q-056",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "比較第二代超長效基礎胰島素「Insulin Glargine U-300（Toujeo®）」與「Insulin Degludec U-100（Tresiba®）」，下列敘述何者「錯誤」？",
    "options": [
      "兩者外觀皆為澄清液體，曲線平穩無明顯高峰，研究（如 DEVOTE）顯示其夜間低血糖風險皆低於第一代 Glargine U-100",
      "Glargine U-300 持續作用約 36 小時，達到血中穩定濃度至少需要 5 天；Degludec 持續作用約 42 小時，達到穩定狀態需要 3–4 天",
      "調整第二代超長效基礎胰島素劑量時，仿單建議至少間隔「每 3–4 天以上」再調整一次，不可每天急躁加量",
      "若無原廠 Toujeo® 筆型注射器，可直接使用一般 U-100 胰島素空針抽取 Toujeo® 藥液注射，刻度完全通用不需換算"
    ],
    "answer": "D",
    "explanation": "依據《2022 T2DM 指引》第二十一章與《屏東111考題》，Toujeo® 為 U-300（每 mL 含 300 單位，濃度為 U-100 的三倍），「絕對不可」以傳統 U-100 胰島素空針抽取 Toujeo®，以免造成嚴重的 3 倍劑量錯誤！",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900055000
  },
  {
    "id": "ch8-v1-q-057",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「預混型胰島素（Premixed insulin，如 NovoMix 70/30、Humalog Mix 75/25、50/50）」與「複合劑型胰島素（Co-formulation，如 Ryzodeg® 70/30）」的比較，下列哪些正確？",
    "options": [
      "傳統預混型胰島素因含魚精蛋白結合之中效成分，外觀皆呈「混濁」，注射前必須先輕柔混勻；Ryzodeg®（70% Degludec ＋ 30% Aspart）則為「澄清」溶液，使用前不需搖勻",
      "若病患 HbA1c 相對偏高且以控制空腹血糖（FPG）為主，可考慮 70/30 或 75/25；若以降低餐後血糖（PPG）為主（或部分亞洲患者），可考慮 50/50 劑型",
      "預混型胰島素無法分別獨立調整速效與中長效劑量，對於飲食作息不固定或住院患者較不適合",
      "從每天兩次預混型胰島素切換為每天兩劑 Ryzodeg®（IDegAsp）時，初始總劑量應「減少 10–20%」",
      "Ryzodeg® 的基礎成分為 NPH，因此有效作用時間僅有 10 小時"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》第十一章與《屏東111考題》，Ryzodeg® 70/30 的基礎成分為超長效 Insulin Degludec（持續時間 > 24–42 小時），外觀澄清且低血糖風險更低，故 (E) 錯誤。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900056000
  },
  {
    "id": "ch8-v1-q-058",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "新診斷第 2 型糖尿病患若血糖極高（例如 > 300 mg/dL 或 HbA1c > 10%–11%），且合併典型高血糖與異化代謝症狀（如體重減輕、多尿、多喝、全身倦怠），依據治療流程最優先建議的起始治療為何？",
    "options": [
      "單獨使用口服 Acarbose 觀察半年",
      "優先考慮使用「胰島素」迅速矯正高血糖與高糖毒性（待血糖穩定後再視情況持續或調整降階）",
      "單獨使用口服 DPP-4 抑制劑",
      "立即安排減重代謝手術"
    ],
    "answer": "B",
    "explanation": "依據《2022 T2DM 指引》第十一章與《2026 ADA 指引》Section 9，嚴重高血糖合併異化症狀（體重減輕）或 HbA1c > 10% 時，應優先以胰島素治療迅速解除高血糖毒性。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900057000
  },
  {
    "id": "ch8-v1-q-059",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "第 2 型糖尿病患合併口服降血糖藥起始加入「基礎胰島素（Basal insulin, BI）」時，標準的起始劑量與滴定調整方式為何？",
    "options": [
      "起始劑量 10 單位／天或 0.1–0.2 單位／公斤／天；若每 3 天未達空腹目標（如 80–130 mg/dL），每次增加 10–15% 或 2–4 單位（或每天加 1 單位直到達標）",
      "起始劑量直接給予 1.0 單位／公斤／天（如 70 單位／天）",
      "每小時調高 5 單位直到空腹低於 60 mg/dL",
      "只能使用短效 RI 作為基礎胰島素"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十一章與《屏東111考題》，門診起始基礎胰島素通常為 10 U/day 或 0.1–0.2 U/kg/day，依空腹血糖值每 3 天調整 10–15% 或 2–4 U（或簡易法每日 +1 U）至達標。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900058000
  },
  {
    "id": "ch8-v1-q-060",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "第 2 型糖尿病患開始使用「胰島素」後，原本口服的抗糖尿病藥物應如何配合調整？",
    "options": [
      "Metformin 若無禁忌症應繼續併用，有助於減少胰島素劑量需求與體重增加",
      "當僅使用「基礎胰島素」時，促胰島素分泌劑（SU/Glinide）可併用；但一旦開始使用「1 次以上餐前速／短效胰島素」或「預混型胰島素」時，建議停用 SU/Glinide 以防低血糖",
      "併用 Thiazolidinedione（TZD）者建議減藥或停藥，以避免水腫、心衰竭與體重明顯上升",
      "併用 SGLT2 抑制劑時若改善血糖可適度微調，但切勿過度減少胰島素劑量以防 DKA",
      "開始打基礎胰島素時，應立即停用所有 SGLT2i 與 GLP-1 RA 改用最高劑量 SU"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》第十一章第 106 頁，Metformin 應續用；加餐前／預混胰島素時建議停用促胰島素分泌劑；TZD 建議減或停；SGLT2i 續用但防過度減低胰島素；故 (E) 錯誤。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900059000
  },
  {
    "id": "ch8-v1-q-061",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "當第 2 型糖尿病患已使用口服藥合併基礎胰島素（BI），符合下列哪些情況時，應考慮進階為「Basal-plus（加上餐前速效胰島素）」或結合 GLP-1 RA 的組合注射？",
    "options": [
      "空腹血糖已達 100–110 mg/dL 目標，但 HbA1c 仍未達 < 7.0%（顯示餐後血糖波動為主因）",
      "基礎胰島素劑量已高於 > 0.5 單位／公斤／天（overbasalization 警訊），但 HbA1c 仍高於目標",
      "增加基礎胰島素劑量時反覆發生夜間低血糖",
      "基礎胰島素剛使用第 1 天、空腹血糖仍在 260 mg/dL 時立即跳過滴定直接打 4 針",
      "挑選第一餐加打餐前胰島素（Basal-plus 1）時，應先記錄 2–3 天三餐的餐前餐後血糖，以「餐後血糖上升幅度最大」的主餐優先加打"
    ],
    "answer": "ABCE",
    "explanation": "依據《2022 T2DM 指引》第十一章與《屏東111考題》，上述 (A)(B)(C) 皆為起始 Basal-plus 或加用 GLP-1 RA 的經典指標，且選餐原則為記錄 2–3 天三餐前後血糖，挑餐後上升最多者先加針；(D) 錯誤。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900060000
  },
  {
    "id": "ch8-v1-q-062",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "啟動「Basal-plus」餐前速效胰島素時，常見的起始劑量估算方式為何？且調整劑量時建議多久調整一次？",
    "options": [
      "起始約 4 單位／餐（或 0.1–0.15 U/kg/餐，或每 1 單位控制 10–15 g 醣）；依血糖紀錄每週調整 1–2 次，每次調整約 10–15% 或 1–2 單位",
      "起始 30 單位／餐；每天加倍調高",
      "起始 0.5 單位／餐；每 6 個月調整一次",
      "固定 50 單位／餐，永不調整"
    ],
    "answer": "A",
    "explanation": "依據《屏東111考題》針劑章節，餐前胰島素起始可為 4 U、0.1–0.15 U/kg/餐或每單位涵蓋 10–15 g 醣類，後續依餐後及下一餐餐前血糖每週調整 1–2 次、每次 10–15% 或 1–2 U。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900061000
  },
  {
    "id": "ch8-v1-q-063",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "對於第 1 型糖尿病患（或 β 細胞功能嚴重衰退的第 2 型糖尿病患）採用「Basal-bolus（一日多次注射 MDI）」積極胰島素治療時，一般建議第 1 型糖尿病患每日總劑量（TDD）的起始估算基準，以及基礎與餐前胰島素的分配比例分別為何？",
    "options": [
      "TDD 約 0.5–1.0 U/kg/day（蜜月期可能減為 0.2–0.6 U/kg/day）；基礎胰島素約佔 TDD 的 30–50%（一般常以 50% 基礎：50% 餐前起始）",
      "TDD 約 5.0 U/kg/day；基礎佔 90%、餐前佔 10%",
      "TDD 約 0.05 U/kg/day；基礎佔 10%、餐前佔 90%",
      "第 1 型糖尿病患不可使用 Basal-bolus，只能用口服 Metformin"
    ],
    "answer": "A",
    "explanation": "依據《屏東111考題》針劑章節與《2026 ADA 指引》Table 9.1，T1DM 需求量約 0.5–1.0 U/kg/day（蜜月期 0.2–0.6 U/kg/day），MDI 基礎胰島素一般佔 TDD 的 30–50%（啟動時常採 50%:50% 分配）。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900062000
  },
  {
    "id": "ch8-v1-q-064",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2026 ADA 指引》Table 9.1 關於「一日四次固定劑量（早上／中午／晚餐前 RAA ＋ 睡前 NPH）」與「一日四次彈性 MDI（LAA ＋ 餐前 RAA）」之比較，下列哪些正確？",
    "options": [
      "固定劑量 NPH＋RAA 較適合無法計算醣類者且藥費較低，但較易因 NPH 造成夜間低血糖，且必須維持固定的用餐時間與醣類份量",
      "彈性 MDI（LAA＋RAA）配合 ICR 與 ISF 可彈性調整進餐時間與份量，且類似物比人類胰島素更少發生低血糖",
      "若第 1 型糖尿病患呈現嚴重黎明現象（Dawn phenomenon），使用 LAA 有時仍不如胰島素幫浦（可依時段設定基礎率）控制理想",
      "一天僅間隔 6 小時注射四次短效 RI（不給任何中長效或基礎胰島素）即可完全滿足門診第 1 型病患 24 小時基礎需求，是最理想的標準方案",
      "積極胰島素治療（如 DCCT 研究）雖可大幅降低微血管與大血管併發症，但也可能增加嚴重低血糖風險，故 12 歲以下兒童不宜過度嚴苛控糖"
    ],
    "answer": "ABCE",
    "explanation": "依據《屏東111考題》針劑考題第 10 題與《2026 ADA 指引》Table 9.1，單靠間隔 6 小時打四次短效 RI 無法提供平穩的基礎胰島素（尤其半夜），門診並不理想，故 (D) 錯誤。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900063000
  },
  {
    "id": "ch8-v1-q-065",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "已知某第 1 型糖尿病患使用「每日多次速效胰島素＋長效基礎胰島素」，每日總劑量（TDD）為 50 單位。依據 500 法則與 1800 法則計算，其「胰島素對醣類比值（ICR）」與「胰島素敏感係數（ISF）」分別約為何？",
    "options": [
      "ICR = 10 g/U；ISF = 36 mg/dL/U",
      "ICR = 9 g/U；ISF = 30 mg/dL/U",
      "ICR = 15 g/U；ISF = 50 mg/dL/U",
      "ICR = 20 g/U；ISF = 100 mg/dL/U"
    ],
    "answer": "A",
    "explanation": "速效胰島素適用 500 法則與 1800 法則：ICR = 500 ÷ 50 = 10 g/U；ISF = 1800 ÷ 50 = 36 mg/dL/U（若使用短效 RI 則改用 450 與 1500 法則）。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900064000
  },
  {
    "id": "ch8-v1-q-066",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2026 ADA 指引》Table 9.1 針對「胰島素幫浦（CSII）與自動胰島素輸送系統（AID）」的血糖達標表現比較，下列哪一種排序最正確（TIR % 最高且低血糖時間 TBR % 最低）？",
    "options": [
      "傳統 CSII ＞ 感測器增強型開環（SAP） ＞ 混合閉環 AID（Hybrid closed-loop）",
      "混合閉環 AID（Hybrid closed-loop） ＞ 低血糖暫停（LGS） ＞ 感測器增強型開環（SAP） ＞ 傳統 CSII",
      "所有幫浦系統完全無法降低 TBR，反而增加低血糖 5 倍",
      "傳統 CSII 幫浦內必須裝填長效 Glargine"
    ],
    "answer": "B",
    "explanation": "依據《2026 ADA 指引》Table 9.1，TIR 最高且 TBR 最低的排序為：混合閉環 AID ＞ 低血糖暫停（LGS）＞ 感測器增強型開環（SAP）＞ 傳統 CSII；幫浦內僅裝填超速效或速效胰島素（URAA/RAA）。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900065000
  },
  {
    "id": "ch8-v1-q-067",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "當胰島素幫浦（CSII / AID）使用者的導管發生「阻塞、脫落或輸注中斷」超過數小時時，由於體內沒有長效胰島素儲備，最緊急的風險為何？",
    "options": [
      "數小時內即可能迅速發展為酮症與糖尿病酮酸中毒（DKA）",
      "會立刻發生持久性嚴重低血糖長達 48 小時",
      "導管阻塞會自行於一週後溶解，完全不需處理",
      "幫浦會自動改由口服吸收胰島素"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Table 9.1，CSII 與 AID 幫浦僅持續輸注極短效的 RAA/URAA，一旦輸注中斷，體內缺乏長效基礎胰島素保護，極易在數小時內快速發生酮症或 DKA，故患者必須隨身備妥備用筆針與血酮監測工具。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900066000
  },
  {
    "id": "ch8-v1-q-068",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「胰島素幫浦治療（CSII）」的適用對象挑選與執行評估，下列哪些正確？",
    "options": [
      "適合多次注射仍血糖波動大、反覆嚴重低血糖或夜間低血糖發作、黎明現象明顯者",
      "適合生活作息不固定、以及懷孕或計畫懷孕的第 1 型糖尿病女性",
      "病患（或家屬）需具備基本醣類計算能力、願意頻繁監測血糖（或配戴 CGM）、並能克服裝置故障問題",
      "不受任何經濟或教育／識能限制，完全不需衛教即可直接開機使用",
      "對於從未學習血糖監測且不願配戴任何外部裝置者，幫浦未必是最合適的首選"
    ],
    "answer": "ABCE",
    "explanation": "依據《屏東111考題》針劑章節 VI(六)3 與《2026 ADA 指引》Table 9.1，幫浦治療技術複雜度較高，需評估病患與家屬意願、醣類計算與問題解決能力，故 (D) 錯誤。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900067000
  },
  {
    "id": "ch8-v1-q-069",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "在「胰島素治療與日常血糖監測頻率」的配合上，依據《屏東111考題》針劑章節 VII(一)2，關於不同胰島素療法的結構化監測建議，下列配對何者「錯誤」？",
    "options": [
      "Basal-bolus 胰島素：連續 3 天三餐餐前＋睡前（12 次／週）",
      "Basal-plus 胰島素：連續 3 天三餐餐前（6 次／週）",
      "Pre-mix 預混型胰島素：連續 3 天早、晚餐餐前（6 次／週）",
      "360 度監測：連續 3 天僅測早晨空腹共 3 次／週"
    ],
    "answer": "D",
    "explanation": "依據《屏東111考題》針劑章節，「360 度監測」是指連續監測三天早、午、晚「三餐前後及睡前（每天 7 點，共 21 次）」，用以全面了解飲食、藥物、運動與高低血糖之全貌。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900068000
  },
  {
    "id": "ch8-v1-q-070",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "綜合大型胰島素比較研究的三大核心結論（《屏東111考題》針劑章節總結），下列哪些敘述正確？",
    "options": [
      "任何一種胰島素製劑皆能有效降低血糖與糖化血色素（HbA1c）",
      "所有的胰島素治療皆具有體重上升及發生低血糖的潛在風險",
      "胰島素劑量愈大、以及調整劑量愈積極的病人，發生副作用（低血糖與體重增加）的機會就愈高",
      "超長效胰島素絕對不會引起任何低血糖或體重增加",
      "只要使用類似物，就可以完全不需監測血糖"
    ],
    "answer": "ABC",
    "explanation": "依據《屏東111考題》針劑章節「3. 總結」，上述 (A)(B)(C) 為原文三點核心結論；任何胰島素都有低血糖與增重風險，仍需規律監測，故 (D)(E) 錯誤。",
    "topic": "胰島素生理、製劑動力學與治療方案",
    "isSample": false,
    "createdAt": 1765900069000
  },
  {
    "id": "ch8-v1-q-071",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於胰島素筆型注射器針頭規格（如 32G 4mm、31G 8mm）的意義與成人注射角度建議，下列敘述何者正確？",
    "options": [
      "G 數字越大代表針頭越粗；mm 數字越大代表針頭越細",
      "G 數字越大代表針頭越細，mm 代表長度；成人使用「4 mm」針頭時，通常建議以「90 度垂直」注射，不須捏起皮膚（除非體型極瘦小、四肢皮下脂肪較薄者）",
      "使用 4 mm 針頭時必須一律以 15 度斜刺入真皮層",
      "針頭可重複使用 10 次以上以節省耗材"
    ],
    "answer": "B",
    "explanation": "依據《屏東111考題》針劑章節 VI 與 VII，G（Gauge）越大針越細，mm 為長度；4 mm 針頭恰好可達皮下脂肪層，成人建議 90 度垂直注射不需捏皮（極瘦者或兒童四肢除外），且針頭每次注射後應更換不可重複使用。",
    "topic": "胰島素注射技術、針具選擇、儲存與副作用處理",
    "isSample": false,
    "createdAt": 1765900070000
  },
  {
    "id": "ch8-v1-q-072",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「胰島素儲存、保存期限與外出旅遊攜帶」的衛教守則，下列哪些正確？",
    "options": [
      "未開封的胰島素應冷藏於 2–8°C，可保存至包裝有效期限（不可冷凍結冰）",
      "已開封使用中的胰島素可置於室溫 15–30°C 避光保存約 28–30 天（超過 30°C 時建議冷藏），應於開封當日註明效期",
      "外出旅遊時，使用中的胰島素應放在隨身皮包內避免日曬與高溫，不可放在汽車內（悶熱）或航空託運行李中（低溫結冰）",
      "絕對不可與他人共用胰島素筆型注射器（即使更換針頭也不行），以免傳染血液疾病",
      "開封後的胰島素只要放在太陽底下曬乾，可延長保存兩年"
    ],
    "answer": "ABCD",
    "explanation": "依據《屏東111考題》針劑章節 VII(三) 及《2022 T2DM 指引》，(A)(B)(C)(D) 皆為標準衛教規範；高溫與日曬會破壞胰島素蛋白結構使其失效，故 (E) 錯誤。",
    "topic": "胰島素注射技術、針具選擇、儲存與副作用處理",
    "isSample": false,
    "createdAt": 1765900071000
  },
  {
    "id": "ch8-v1-q-073",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "若病患使用傳統空針自行抽取混合「短效／速效（澄清）」與「中效（混濁 NPH）」兩種同廠牌胰島素時，正確的抽藥順序為何？",
    "options": [
      "先抽混濁的中效胰島素，再抽澄清的短效／速效胰島素",
      "先抽澄清的短效／速效胰島素，再抽混濁的中效胰島素",
      "兩種順序完全相同，且可將不同廠牌的 Glargine 與 NPH 任意混合在同一支空針",
      "抽取前絕不可將 NPH 搖勻"
    ],
    "answer": "B",
    "explanation": "依據《屏東111考題》針劑章節 VII(三)1，原則上僅同廠牌才可混合（Glargine 與 Detemir 絕不可混合），順序為「先清後濁」（先抽短／速效，再抽中效），以免中效的魚精蛋白污染整瓶短效胰島素。",
    "topic": "胰島素注射技術、針具選擇、儲存與副作用處理",
    "isSample": false,
    "createdAt": 1765900072000
  },
  {
    "id": "ch8-v1-q-074",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "比較人體四個標準皮下胰島素注射部位的吸收速度，由「最快到最慢」排列依序為何？",
    "options": [
      "臀部 ＞ 大腿 ＞ 手臂 ＞ 腹部",
      "腹部 ＞ 手臂 ＞ 大腿 ＞ 臀部",
      "大腿 ＞ 腹部 ＞ 臀部 ＞ 手臂",
      "四個部位吸收速度完全相同，運動與按摩亦不會影響吸收"
    ],
    "answer": "B",
    "explanation": "依據《屏東111考題》針劑章節 VII(三)10，胰島素皮下吸收速度依序為：腹部 ＞ 上臂外側 ＞ 大腿前外側 ＞ 臀部上緣；運動或按摩注射部位會加快血流與胰島素吸收。",
    "topic": "胰島素注射技術、針具選擇、儲存與副作用處理",
    "isSample": false,
    "createdAt": 1765900073000
  },
  {
    "id": "ch8-v1-q-075",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「胰島素注射部位正確範圍、輪替原則與減輕注射疼痛方法」，下列哪些正確？",
    "options": [
      "腹部注射應避開肚臍周圍 5 公分以內區域；大腿注射應避開膝蓋上緣",
      "同一注射區域內每次注射點應間隔至少約 1 指寬（約 2 公分），並在各區域間有系統地輪替",
      "透過視診與觸診定期檢查注射部位是否有硬塊或不規則凸起，可及早發現「脂肪增生（lipohypertrophy）」",
      "減輕疼痛方法包括：冷藏胰島素先於室溫回溫、等消毒酒精完全揮發乾燥再下針、針頭不重複使用、快速刺穿皮膚及選用細短針頭",
      "為了讓藥效最強，每次都固定打在肚臍正上方同一點並用力按摩 10 分鐘"
    ],
    "answer": "ABCD",
    "explanation": "依據《屏東111考題》針劑章節 VII(二)(三)，長期在同一點注射會造成脂肪增生（硬塊），導致胰島素吸收不穩定與血糖劇烈波動；注射後不建議用力按摩（尤其長效胰島素），故 (E) 錯誤。",
    "topic": "胰島素注射技術、針具選擇、儲存與副作用處理",
    "isSample": false,
    "createdAt": 1765900074000
  },
  {
    "id": "ch8-v1-q-076",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "長期在固定單點注射胰島素最常引發「脂肪增生（Lipohypertrophy，皮下硬塊突起）」；而另一種「脂肪萎縮（Lipoatrophy，皮下組織凹陷）」的主要成因為何？",
    "options": [
      "脂肪組織因局部免疫反應導致凹陷",
      "胰島素針頭太短導致藥物漏出",
      "喝水太少造成皮下脫水",
      "體重下降過快"
    ],
    "answer": "A",
    "explanation": "依據《屏東111考題》針劑章節 VII(二)1，脂肪代謝障礙包含脂肪增生（重複注射所致）與脂肪萎縮（局部免疫反應導致皮下脂肪凹陷，在現代高純度人類／類似物胰島素較少見）。",
    "topic": "胰島素注射技術、針具選擇、儲存與副作用處理",
    "isSample": false,
    "createdAt": 1765900075000
  },
  {
    "id": "ch8-v1-q-077",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "臨床上當病患使用「U-100」與「U-300」兩種不同濃度的胰島素筆針時，下列哪一項說明與衛教最為正確？",
    "options": [
      "使用 Toujeo®（Glargine U-300）原廠筆型注射器時，筆針轉盤設定顯示的數字即為實際注射的「單位數（U）」，系統已自動依高濃度校正體積，不需自行除以 3；但嚴禁以傳統 U-100 空針抽取",
      "轉盤顯示 10 單位時，實際注射量為 30 單位，病患必須自行心算換算",
      "U-300 注射體積比 U-100 大三倍",
      "兩者可互相直接將藥水抽入同一支空針混合使用"
    ],
    "answer": "A",
    "explanation": "U-300 筆針劑量窗顯示即為實際注射單位數（因藥液濃縮三倍、體積為 1/3，讓大劑量注射更舒適），惟若以傳統 U-100 空針抽取則會造成三倍過量，故《2022 T2DM 指引》特別警告嚴禁以空針抽取 Toujeo®。",
    "topic": "胰島素注射技術、針具選擇、儲存與副作用處理",
    "isSample": false,
    "createdAt": 1765900076000
  },
  {
    "id": "ch8-v1-q-078",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「胰島素筆針（Pen）」注射操作時的停留時間與排氣步驟，下列敘述何者正確？",
    "options": [
      "按壓注射推鍵到底後，應讓針頭在皮下停留至少 10 秒鐘再拔出，以確保劑量完全注入且不滲漏",
      "注射前完全不需排氣（priming），因為空氣打入皮下可以增加吸收",
      "推鍵按下去後應在 0.1 秒內立刻抽出針頭",
      "注射完畢應將針頭繼續留在筆針上放到下次使用"
    ],
    "answer": "A",
    "explanation": "標準胰島素筆針衛教步驟包含：使用前裝上新針頭並排氣（出現藥滴）確認暢通、推注到底後停留約 10 秒再垂直拔針、每次注射後立即卸除並安全丟棄針頭（勿留置針頭以免漏藥或氣泡進入）。",
    "topic": "胰島素注射技術、針具選擇、儲存與副作用處理",
    "isSample": false,
    "createdAt": 1765900077000
  },
  {
    "id": "ch8-v1-q-079",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "某位使用預混型胰島素 70/30 的長輩最近血糖忽高忽低，檢查腹部發現肚臍右側有一處明顯隆起且觸感偏硬的區域，長輩表示「打那一塊比較不會痛，所以每次都打那裡」。此時衛教師應如何處置？",
    "options": [
      "告知該處已產生「脂肪增生（lipohypertrophy）」，雖然痛覺較鈍，但會使胰島素吸收極度不穩定（有時失效高血糖、有時突發低血糖）",
      "請長輩立即避開該硬塊區域，改換至健康正常的皮下脂肪區域進行輪替注射",
      "提醒換到健康新部位時，胰島素吸收率會突然變好，短期內應密切監測血糖並與醫師討論是否需略減劑量以防低血糖",
      "鼓勵繼續專打該硬塊部位，因為這樣最不會痛",
      "教導使用每點間隔 2 公分（1 指寬）的輪替法與每次更換新針頭"
    ],
    "answer": "ABCE",
    "explanation": "脂肪增生處不僅痛覺鈍化且血管分布差、吸收不穩定；從脂肪增生處轉移至正常組織注射時，胰島素吸收明顯提升，常需密切監測或微調劑量預防低血糖；故 (D) 錯誤。",
    "topic": "胰島素注射技術、針具選擇、儲存與副作用處理",
    "isSample": false,
    "createdAt": 1765900078000
  },
  {
    "id": "ch8-v1-q-080",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2026 ADA 指引》Section 9 與《2022 T2DM 指引》，當病患因經濟考量必須選擇傳統人類胰島素（如 NPH + RI），或已改用生物相似性胰島素（Biosimilar insulins）時，臨床指導原則為何？",
    "options": [
      "傳統人類胰島素雖價格較低，仍可有效降糖，但須特別加強飲食定時定量與低血糖衛教（因有明顯高峰）；生物相似性胰島素在療效與安全性上與原廠參考藥品相當，可作為具成本效益的替代選項",
      "傳統人類胰島素已完全違法禁用",
      "生物相似性胰島素完全不需要冷鏈或室溫保存規範",
      "傳統人類胰島素比類似物更不會引發夜間低血糖"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十一章與《2026 ADA 指引》Table 9.1，考量藥物價格與個別需求，傳統人類胰島素依舊是可選方案（需注意其高峰與低血糖衛教），而獲核准的生物相似性胰島素亦具同等的安全性與有效性。",
    "topic": "胰島素注射技術、針具選擇、儲存與副作用處理",
    "isSample": false,
    "createdAt": 1765900079000
  },
  {
    "id": "ch8-v1-q-081",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Section 9 與 10，對於已確診「動脈硬化心血管疾病（ASCVD）」或具高 ASCVD 風險的第 2 型糖尿病患，不論其基準 HbA1c 是否已達標或是否已服用 Metformin，藥物治療應優先包含下列何者？",
    "options": [
      "具有明確心血管事件降低實證的 GLP-1 RA（如 Liraglutide、Semaglutide、Dulaglutide）及／或 SGLT2 抑制劑（如 Empagliflozin、Canagliflozin）",
      "單獨提高 Sulfonylurea 劑量至最高",
      "單獨使用 Acarbose",
      "優先使用 Saxagliptin"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 9 & 10 與《2022 T2DM 指引》流程圖，ASCVD 或高風險患者應優先選用具 MACE 保護實證的 GLP-1 RA 或 SGLT2i（獨立於基準 A1C 與 Metformin 使用）。",
    "topic": "心腎共病與器官保護之藥物實證",
    "isSample": false,
    "createdAt": 1765900080000
  },
  {
    "id": "ch8-v1-q-082",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Recommendation 10.41a 與 10.44e，針對第 2 型糖尿病合併「心臟衰竭（HF）」的藥物選擇，下列敘述何者正確？",
    "options": [
      "無論是射出分率降低型（HFrEF）或保留型（HFpEF）心衰竭，皆強烈建議優先使用具實證的 SGLT2 抑制劑以降低心衰惡化與心血管死亡",
      "若為合併肥胖的「有症狀 HFpEF」患者，治療計畫亦應納入具改善心衰症狀與事件實證的雙重 GIP/GLP-1 RA（Tirzepatide）或 GLP-1 RA（Semaglutide）",
      "兩者合併 GDMT（ACEi/ARB/ARNI、β-blocker、MRA）可大幅改善預後",
      "以上皆正確"
    ],
    "answer": "D",
    "explanation": "依據《2026 ADA 指引》10.41a、10.44e、10.44g 及 9.9a/9.9b，SGLT2i 適用於所有射出分率型別的心衰竭；而在肥胖相關 HFpEF 族群，STEP-HFpEF DM（Semaglutide）與 SUMMIT（Tirzepatide）皆證實顯著改善 KCCQ 症狀評分與降低心衰事件。",
    "topic": "心腎共病與器官保護之藥物實證",
    "isSample": false,
    "createdAt": 1765900081000
  },
  {
    "id": "ch8-v1-q-083",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Figure 11.1「第 2 型糖尿病合併慢性腎臟病（CKD）全方位藥物治療路徑」，下列哪些藥物是減少 CKD 惡化與心血管事件的四大基石支柱？",
    "options": [
      "最大耐受劑量的 RAS 抑制劑（ACEi 或 ARB，適用於合併白蛋白尿及／或高血壓者）",
      "SGLT2 抑制劑（eGFR ≥ 20 mL/min/1.73m² 即可起始，並持續使用至透析或腎臟移植）",
      "具實證腎臟保護益處的 GLP-1 RA（如 FLOW 試驗證實 Semaglutide 可減少腎臟複合終點與心血管死亡）",
      "非類固醇礦物皮質素受體拮抗劑（nsMRA，Finerenone，適用於使用最大耐受 RASi 且 eGFR ≥ 25 合併白蛋白尿者，如 FIDELIO/FIGARO/CONFIDENCE 試驗）",
      "長期高劑量口服非類固醇消炎止痛藥（NSAIDs）與 Glyburide"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Figure 11.1 與 Section 11，CKD 護腎藥物四大基石為 RASi、SGLT2i、GLP-1 RA 與 Finerenone（搭配 Statin 控制血脂）；NSAIDs 具腎毒性、Glyburide 易致低血糖，故 (E) 錯誤。",
    "topic": "心腎共病與器官保護之藥物實證",
    "isSample": false,
    "createdAt": 1765900082000
  },
  {
    "id": "ch8-v1-q-084",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "在「FLOW」大型隨機對照試驗中，每週注射一次 1.0 mg 的「Semaglutide」證實對第 2 型糖尿病合併慢性腎臟病（CKD）患者帶來何種重大突破？",
    "options": [
      "顯著降低主要腎臟疾病惡化複合終點事件與心血管死亡風險（因此被納入 2026 ADA 護腎核心藥物之一）",
      "使所有受試者腎功能立即恢復為 120 mL/min/1.73m²",
      "導致急性腎衰竭風險增加 3 倍而提前終止",
      "證實對白蛋白尿完全沒有影響"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 9 & 11（引用 Perkovic 等人 FLOW trial, NEJM 2024），每週一次 Semaglutide 1.0 mg 顯著降低了 T2DM 合併 CKD 患者的重大腎臟事件與心血管死亡風險，並與 SGLT2i 具互補潛力。",
    "topic": "心腎共病與器官保護之藥物實證",
    "isSample": false,
    "createdAt": 1765900083000
  },
  {
    "id": "ch8-v1-q-085",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「非類固醇礦物皮質素受體拮抗劑 Finerenone」在糖尿病腎臟病（DKD）的臨床使用與監測重點，下列哪些正確？",
    "options": [
      "適用於第 2 型糖尿病合併 CKD 與白蛋白尿（且已接受最大耐受劑量 ACEi 或 ARB 治療），eGFR ≥ 25 mL/min/1.73m² 者",
      "證實不僅能延緩 CKD 惡化（FIDELIO-DKD），亦能顯著降低心衰竭住院與心血管事件風險（FIGARO-DKD）",
      "與 ACEi/ARB 併用時須定期監測血中鉀離子（防高血鉀）與 eGFR",
      "懷孕期間禁止使用（MRA 具胎兒風險）",
      "可以與傳統類固醇 MRA（Spironolactone）同時加倍併用且完全不需測血鉀"
    ],
    "answer": "ABCD",
    "explanation": "依據《2026 ADA 指引》Section 10 & 11 及《2022 T2DM 指引》第十五章，Finerenone 不可與傳統 MRA 隨意疊加且必須密切監測血鉀，懷孕禁用；故 (E) 錯誤。",
    "topic": "心腎共病與器官保護之藥物實證",
    "isSample": false,
    "createdAt": 1765900084000
  },
  {
    "id": "ch8-v1-q-086",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Section 10，針對糖尿病合併心肌梗塞或有症狀 Stage C 心衰竭患者，指引推薦的「Guideline-Directed Medical Therapy（GDMT）」核心四類藥物組合為何？",
    "options": [
      "ACEi/ARB（或 ARNI）＋ β-blocker ＋ MRA ＋ SGLT2 抑制劑",
      "僅使用 Thiazolidinedione ＋ α-blocker",
      "僅使用 Nifedipine ＋ Saxagliptin",
      "僅使用 Aspirin ＋ 維生素 E"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Recommendation 10.44g 與《2022 T2DM 指引》，Stage C 心衰竭標準 GDMT 包含 ACEi/ARB（或 ARNI）、β-blocker、MRA 與 SGLT2 抑制劑。",
    "topic": "心腎共病與器官保護之藥物實證",
    "isSample": false,
    "createdAt": 1765900085000
  },
  {
    "id": "ch8-v1-q-087",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "對一位同時合併「冠狀動脈疾病（ASCVD）」與「糖尿病腎臟病變（UACR 380 mg/g, eGFR 42）」且正在服用 Metformin 1,000 mg/day（HbA1c 8.2%）的患者，下列哪一組降血糖藥物調整策略最符合《2026 ADA 指引》？",
    "options": [
      "加上 SGLT2 抑制劑（如 Empagliflozin/Dapagliflozin）及／或具心腎實證的 GLP-1 RA（如 Semaglutide/Liraglutide/Dulaglutide），並確認 ACEi/ARB 已達最大耐受劑量",
      "停用 Metformin 並單獨改用高劑量 Glyburide",
      "停用 Metformin 並加上 Saxagliptin ＋ Pioglitazone",
      "維持原狀不加藥，等到洗腎再說"
    ],
    "answer": "A",
    "explanation": "eGFR 42 時 Metformin 1,000 mg 可減量續用，且同時具備 ASCVD 與 DKD（巨量蛋白尿）時，優先加上 SGLT2i 與／或具心腎實證的 GLP-1 RA（並優化 RASi 與 Statin）可提供最大心腎保護與降糖效益。",
    "topic": "心腎共病與器官保護之藥物實證",
    "isSample": false,
    "createdAt": 1765900086000
  },
  {
    "id": "ch8-v1-q-088",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「基礎胰島素（Glargine U-100 與 Degludec）」在大型心血管安全性試驗（ORIGIN 與 DEVOTE）的實證結果，下列哪些正確？",
    "options": [
      "ORIGIN 試驗證實 Insulin Glargine U-100 不會增加心血管事件或癌症風險，呈現心血管中性",
      "DEVOTE 試驗證實 Insulin Degludec 與 Glargine U-100 的心血管安全性相當，且 Degludec 顯著降低嚴重低血糖與夜間低血糖發生率",
      "台灣健保資料庫分析亦顯示 Detemir 與 Glargine 在 ACS 或缺血性腦中風糖尿病患的心血管安全性相似",
      "Glargine U-100 已證實可使心衰竭死亡率降低 60%",
      "基礎胰島素在心血管與腎臟結局的影響上整體歸類為「中立（Neutral）」"
    ],
    "answer": "ABCE",
    "explanation": "依據《2022 T2DM 指引》第十一、十四章（第 157 頁）及《屏東111考題》，基礎胰島素在心血管與腎臟結局上呈中性安全，並未降低心衰死亡率 60%，故 (D) 錯誤。",
    "topic": "心腎共病與器官保護之藥物實證",
    "isSample": false,
    "createdAt": 1765900087000
  },
  {
    "id": "ch8-v1-q-089",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2025 台灣妊娠糖尿病照護指引（第三版）》與《2026 ADA 指引》，關於「妊娠糖尿病（GDM）」與「孕前糖尿病（PGDM）」的藥物治療首選，下列敘述何者「錯誤」？",
    "options": [
      "「胰島素」不會通過胎盤，是孕期第 1 型、第 2 型糖尿病及生活型態介入 1–2 週未達標之 GDM 的第一線首選藥物",
      "速效胰島素類似物（Insulin Lispro 與 Aspart）在控制餐後血糖與減少低血糖方面優於傳統短效 RI；基礎胰島素 Detemir 的低血糖風險少於 NPH",
      "Metformin 與 Glyburide 不會通過胎盤，因此是所有孕婦比胰島素更安全的第一線首選口服藥物",
      "針對 PGDM 孕婦或子癇前症高風險者，建議於妊娠第 12–16 週起給予低劑量 Aspirin（100–150 mg/day）預防子癇前症"
    ],
    "answer": "C",
    "explanation": "依據《2025 GDM 指引》與《2026 ADA 指引》Recommendation 15.21，Metformin 與 Glyburide 皆「會通過胎盤」，且分別有單一治療失敗率（23–28%）、早產／SGA（Metformin）與新生兒低血糖及巨嬰症（Glyburide）等疑慮，故皆「不建議」作為孕期第一線治療。",
    "topic": "特殊族群用藥（妊娠、高齡、兒童青少年、移植與代謝手術）",
    "isSample": false,
    "createdAt": 1765900088000
  },
  {
    "id": "ch8-v1-q-090",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2025 台灣妊娠糖尿病照護指引》與《屏東111考題》，關於使用胰島素的「孕前糖尿病（PGDM）」孕婦，其整個孕期至產後哺乳期的胰島素需求量變化趨勢，下列何者正確？",
    "options": [
      "懷孕初期（第一孕期晚期）因胰島素敏感性增加常需「減量」；自 16 週起隨胎盤荷爾蒙增加而逐步大幅「提高」；分娩胎盤排出後需求量會「快速減少（常減至孕期劑量的一半或更低）」",
      "整個孕期第一天到分娩後一週，胰島素劑量必須永遠固定不可改變",
      "分娩排出胎盤後，胰島素劑量必須立即增加兩倍",
      "產後哺乳者每日胰島素需求量高於未哺乳者 3 倍"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十九章、《2025 GDM 指引》及《屏東111考題》表格，孕期 16 週起胰島素需求量隨胎盤荷爾蒙上升而增加（第三孕期達 0.9–1.2 U/kg/day），胎盤娩出後阻抗驟降，劑量須立即減半（哺乳者約 0.4 U/kg/day）。",
    "topic": "特殊族群用藥（妊娠、高齡、兒童青少年、移植與代謝手術）",
    "isSample": false,
    "createdAt": 1765900089000
  },
  {
    "id": "ch8-v1-q-091",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於育齡糖尿病女性「孕前用藥轉換與妊娠期藥物安全」，下列哪些敘述正確？",
    "options": [
      "計畫懷孕前 3–6 個月應開始孕前評估，並停用具致畸胎風險之藥物（ACEi、ARB、MRA、ARNI、直接腎素抑制劑與 Statin），改用孕期安全降壓藥（如 Methyldopa、Labetalol、長效 Nifedipine）",
      "因多囊性卵巢症候群（PCOS）使用 Metformin 助孕者，於確認懷孕後（至遲第一孕期末）應停用 Metformin，因無證據顯示能預防流產或 GDM",
      "懷孕期間即使併用 SGLT2 抑制劑只要多喝水就完全安全",
      "對於懷孕的第 1 型糖尿病孕婦，2026 ADA 強烈建議使用具備「孕期專用血糖目標（或演算法）」的自動胰島素輸注系統（AID）",
      "產前若超音波發現胎兒腹圍（AC）超過第 75 百分位（75th percentile），應立即評估調整胰島素劑量以減少巨嬰症風險"
    ],
    "answer": "ABDE",
    "explanation": "依據《2025 GDM 指引》與《2026 ADA 指引》Section 15，SGLT2 抑制劑及除胰島素外多數非胰島素口服／針劑藥物皆缺乏孕期安全性資料且禁用於懷孕期間，故 (C) 錯誤。",
    "topic": "特殊族群用藥（妊娠、高齡、兒童青少年、移植與代謝手術）",
    "isSample": false,
    "createdAt": 1765900090000
  },
  {
    "id": "ch8-v1-q-092",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Section 13「高齡者照護（4S 路徑）」與藥物選擇建議，針對合併中重度認知障礙、衰弱或預期壽命有限的高齡第 2 型糖尿病患，下列哪一項用藥調整策略最合適？",
    "options": [
      "應積極進行降階治療（Deintensification）與簡化處方（例如將複雜的多針餐前胰島素簡化為單次基礎胰島素或改用 DPP-4i），優先避免低血糖與過重治療負擔",
      "強制維持四次餐前胰島素加三次補正劑量，追求 HbA1c < 6.0%",
      "針對已出現營養不良與體重急劇減輕的高齡長者，優先開立高劑量 GLP-1 RA 以進一步減重",
      "優先加上高劑量 Glyburide 確保空腹血糖低於 80 mg/dL"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Section 13（Figure 13.2）與 Section 6（6.13–6.14），高齡衰弱與認知障礙者應執行降階與簡化（減少注射次數與停用易致低血糖之 SU/餐前胰島素），且營養不良／體重減輕者應避免 GLP-1 RA。",
    "topic": "特殊族群用藥（妊娠、高齡、兒童青少年、移植與代謝手術）",
    "isSample": false,
    "createdAt": 1765900091000
  },
  {
    "id": "ch8-v1-q-093",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於「兒童與青少年第 2 型糖尿病」的藥物治療核准選項，依據《2022 T2DM 指引》第十八章與《2026 ADA 指引》Section 14，下列敘述何者正確？",
    "options": [
      "除了生活方式介入、Metformin 與胰島素外，部分 GLP-1 RA（如 Liraglutide 用於 ≥ 10 歲無 MTC/MEN2 者、Semaglutide 等）與部分 SGLT2 抑制劑（如 Empagliflozin、Dapagliflozin）近年已陸續獲准或於大型臨床試驗（如 DINAMO）證實可用於 10 歲以上青少年第 2 型糖尿病",
      "10 歲以上第 2 型糖尿病兒童一律禁止使用 Metformin",
      "兒童第 2 型糖尿病患不可使用任何胰島素",
      "台灣目前已全面核准 12 歲以下兒童常規進行胃繞道手術"
    ],
    "answer": "A",
    "explanation": "依據《2022 T2DM 指引》第十八章（指出 Liraglutide 獲准 ≥ 10 歲使用，台灣未通過 20 歲以下代謝手術）與《2026 ADA 指引》Section 14（引用 Empagliflozin DINAMO、Dapagliflozin、Canagliflozin 等兒科試驗），(A) 正確。",
    "topic": "特殊族群用藥（妊娠、高齡、兒童青少年、移植與代謝手術）",
    "isSample": false,
    "createdAt": 1765900092000
  },
  {
    "id": "ch8-v1-q-094",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Section 9 新增「器官移植後糖尿病（PTDM）或既病史受贈者」之血糖藥物治療建議（9.37–9.38c），下列敘述何者正確？",
    "options": [
      "在「術後急性期（postoperative setting）」，首選使用「胰島素」控制高血糖；若屬輕度高血糖可考慮使用 DPP-4 抑制劑",
      "在長期血糖管理上，可使用非胰島素藥物（依移植器官種類選擇），且可考慮使用 GLP-1 RA 以獲取額外心腎代謝與體重益處；若未達標則加上胰島素",
      "與 (B) 皆正確",
      "器官移植受贈者終身絕對禁止使用胰島素"
    ],
    "answer": "C",
    "explanation": "依據《2026 ADA 指引》Recommendation 9.37、9.38a–c，術後急性期首選胰島素（輕度高血糖可考慮 DPP-4i），長期則可依器官別選用非胰島素藥物（包含 GLP-1 RA 或 SGLT2i）並視需要併用胰島素。",
    "topic": "特殊族群用藥（妊娠、高齡、兒童青少年、移植與代謝手術）",
    "isSample": false,
    "createdAt": 1765900093000
  },
  {
    "id": "ch8-v1-q-095",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "依據《2022 T2DM 指引》第十一章圖二「第 2 型糖尿病患接受代謝減重手術（如胃繞道、胃袖狀切除）後殘餘或復發糖尿病」的藥物選擇考量，下列哪些正確？",
    "options": [
      "若無禁忌症，Metformin 仍為建議首選（惟胃繞道術後吸收與生體可用率提高，可能需減量）",
      "第二線藥物優先考慮對體重控制有好處的藥物（GLP-1 RA 或 SGLT2i），其次為 DPP-4i",
      "術後初期（前 3–6 個月）因水分與食物攝取可能不足，使用 SGLT2i 須極度謹慎防脫水與酮酸中毒，通常建議術後 3–6 個月再評估使用",
      "Sulfonylureas 與 Glinides 因易誘發低血糖及惡化傾倒症候群（dumping syndrome），術後建議停用或減量（若有傾倒症候群可考慮 AGI）",
      "代謝手術後所有病患都應優先使用 Pioglitazone 以促進快速復胖"
    ],
    "answer": "ABCD",
    "explanation": "依據《2022 T2DM 指引》第十一章圖二與內文，TZD 會導致體重增加不利於減重手術成果，故 (E) 錯誤；(A)(B)(C)(D) 皆為指引明確列載之術後用藥原則。",
    "topic": "特殊族群用藥（妊娠、高齡、兒童青少年、移植與代謝手術）",
    "isSample": false,
    "createdAt": 1765900094000
  },
  {
    "id": "ch8-v1-q-096",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "重症加護病房（ICU）病患使用「靜脈連續胰島素輸注幫浦」控制血糖後，依據《2022 T2DM 指引》第二十一章，當準備轉換為「皮下胰島素注射」時，下列轉換條件與步驟何者「錯誤」？",
    "options": [
      "轉換時機須滿足：血糖穩定至少 4–6 小時、DKA 酮酸矯正且陰離子間隙（anion gap）正常、生命徵象穩定且未使用升壓劑",
      "應在施打第一劑皮下基礎胰島素「後 2 小時」，再停止靜脈胰島素幫浦，以避免體內胰島素空窗期反彈",
      "可依最近 6 小時靜脈胰島素流速推算，並取靜脈幫浦一天總劑量的「60%–80%」作為皮下胰島素的起始總劑量",
      "停止靜脈胰島素幫浦 6 小時後，才可以開始施打第一劑皮下基礎胰島素"
    ],
    "answer": "D",
    "explanation": "依據《2022 T2DM 指引》第二十一章，因為靜脈胰島素半衰期僅數分鐘，必須「先」施打皮下基礎胰島素並重疊輸注「2 小時」後，才可停止靜脈胰島素幫浦，絕不可先停靜脈幫浦再等 6 小時才打皮下胰島素（極易誘發 DKA 反彈）。",
    "topic": "住院、圍術期（手術前後）與生病日藥物管理",
    "isSample": false,
    "createdAt": 1765900095000
  },
  {
    "id": "ch8-v1-q-097",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "針對「非重症住院糖尿病患」的降血糖藥物選擇，依據《2022 T2DM 指引》第二十一章與《2026 ADA 指引》Section 16，下列敘述何者「錯誤」？",
    "options": [
      "能夠由口正常進食且胃口佳者，建議採用「Basal-bolus（起始 TDD 約 0.3–0.5 U/kg/day，50% 基礎＋50% 餐前）」",
      "食慾不佳或禁食（NPO）者，建議採用「Basal-plus（起始 0.1–0.25 U/kg/day 基礎胰島素＋每 6 小時／餐前校正）」",
      "長期單獨使用「滑動比例胰島素（Sliding scale insulin, SSI）」或常規使用「預混型胰島素」在住院患者低血糖與血糖波動風險較高，兩者皆「不建議」常規使用",
      "急重症住院患者與急性腸胃不適者，應優先常規給予高劑量 SGLT2i 與 GLP-1 RA 取代胰島素"
    ],
    "answer": "D",
    "explanation": "依據《2022 T2DM 指引》第二十一章與《2026 ADA 指引》Section 16，急重症住院病患應避免 SGLT2i（防 euglycemic DKA）並暫停 GLP-1 RA（急性疾病時）；住院首選仍為結構化皮下胰島素處方（Basal-bolus / Basal-plus），輕中度高血糖穩定者部分研究支持使用 DPP-4i。",
    "topic": "住院、圍術期（手術前後）與生病日藥物管理",
    "isSample": false,
    "createdAt": 1765900096000
  },
  {
    "id": "ch8-v1-q-098",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "根據《2026 ADA 指引》Section 16 新增的「圍術期（Perioperative Care）」血糖目標建議（16.14 與 16.15），擇期手術前 3 個月內的糖化血色素（HbA1c）目標，以及手術期間（術前、術中、術後）的血糖控制範圍分別為何？",
    "options": [
      "術前 3 個月內 A1C < 8%（或 14 天 GMI < 8% / TIR > 50%）；手術期間血糖維持 100–180 mg/dL",
      "術前 A1C < 5.5%；手術期間血糖維持 50–80 mg/dL",
      "術前 A1C < 10%；手術期間血糖維持 200–350 mg/dL",
      "術前完全不需評估 A1C，術中血糖維持 > 250 mg/dL 最安全"
    ],
    "answer": "A",
    "explanation": "依據《2026 ADA 指引》Recommendation 16.14 與 16.15，為降低術後感染與併發症，建議擇期手術前 3 個月內 A1C 目標 < 8%（或 GMI < 8%、TIR > 50%），且圍術期血糖應監測並維持於 100–180 mg/dL（台灣 2022 指引列 80–180 mg/dL，均強調勿過度壓低至 < 80 mg/dL）。",
    "topic": "住院、圍術期（手術前後）與生病日藥物管理",
    "isSample": false,
    "createdAt": 1765900097000
  },
  {
    "id": "ch8-v1-q-099",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "關於病患在「預備接受全身麻醉擇期手術前」的糖尿病藥物調整原則（整合《2022 T2DM 指引》第二十一章與《2026 ADA 指引》Section 16），下列哪些正確？",
    "options": [
      "Metformin 於手術前 24 小時停用（急診或禁食住院者亦暫停）",
      "SGLT2 抑制劑應於手術前 3–4 天停用（FDA 建議停用 3 天，Ertugliflozin 停用 4 天），以預防術後正常血糖酮酸中毒",
      "其他口服降血糖藥（如 SU、DPP-4i、TZD 等）於手術當天早上停用",
      "手術前一晚若使用 NPH 通常減為原本的一半劑量（50%）；使用長效基礎胰島素則通常給予原劑量的 75%–80%",
      "對於使用 GLP-1 RA 或雙重 GIP/GLP-1 RA 者，因延緩胃排空有全麻肺部吸入風險，2026 ADA 建議採「個人化評估」（考量腸胃道症狀、手術類型與麻醉方式），高風險有胃排空延遲症狀者可考慮術前 24 小時採流質飲食或胃部超音波評估，若停藥造成血糖惡化應以胰島素替代控糖"
    ],
    "answer": "ABCDE",
    "explanation": "本題完整整合《2022 T2DM 指引》第 312 頁圍術期原則與《2026 ADA 指引》Section 16（含 SGLT2i 術前 3–4 天停藥及最新多學會對 GLP-1 RA 圍術期個人化管理共識），五個選項皆完全正確。",
    "topic": "住院、圍術期（手術前後）與生病日藥物管理",
    "isSample": false,
    "createdAt": 1765900098000
  },
  {
    "id": "ch8-v1-q-100",
    "chapterId": 8,
    "type": "mcq",
    "prompt": "糖尿病患於居家遇到「生病日（Sick-Day，如發燒、嘔吐、腹瀉或急性感染無法正常進食）」時，下列哪一項藥物調整原則「最危險且絕對錯誤」？",
    "options": [
      "即使食慾不振、進食減少，使用基礎胰島素者（特別是第 1 型）仍不可擅自停打基礎胰島素，且應每 2–4 小時監測血糖並視需要驗酮體",
      "若因腸胃道不適或急性疾病導致脫水、無法維持口服進水時，應暫時停用 Metformin 與 SGLT2 抑制劑（若有嚴重腸胃症狀亦評估暫停 GLP-1 RA）",
      "DPP-4 抑制劑通常耐受性良好，在生病期間多可持續使用（須留意腎功能變化）",
      "一旦發燒食慾不佳，應立即完全停打所有基礎胰島素，同時加倍服用 Metformin 與 SGLT2 抑制劑"
    ],
    "answer": "D",
    "explanation": "依據《2022 T2DM 指引》第二十二章表 3（生病日用藥注意事項）與《2026 ADA 指引》Section 6，生病日停打基礎胰島素與繼續／加倍使用 Metformin、SGLT2i 會急劇誘發致命性酮酸中毒（DKA）、脫水、急性腎損傷與乳酸中毒，為最危險的錯誤處置。",
    "topic": "住院、圍術期（手術前後）與生病日藥物管理",
    "isSample": false,
    "createdAt": 1765900099000
  }
];
