/* ==========================================================================
   4CCYB010 Human Anatomy & Physiology Interactive Module (#anatomy/...)
   Weeks 1-10 + 3 Biomedical Physiology Simulators + CW3 Sprint + 56 Official MCQs
   ========================================================================== */
(function () {
  "use strict";

  const ANATOMY_CSS = `
:host {
  display: block;
  color: #1c2434;
  background: #f6f4f8;
  --accent: #9f1239;
  --accent-soft: #ffe4ea;
  --teal: #0f766e;
  --line: #e2dce8;
  --card: #ffffff;
  --muted: #5b6478;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  line-height: 1.65;
}
:host([data-dark="1"]) {
  color: #eef2ff;
  background: #0b1320;
  --accent: #fb7185;
  --accent-soft: rgba(251, 113, 133, 0.16);
  --teal: #2dd4bf;
  --line: #283959;
  --card: #131f33;
  --muted: #9eb0cc;
}
*, *::before, *::after { box-sizing: border-box; }
.shell { max-width: 1460px; margin: 0 auto; padding: 20px clamp(14px, 3vw, 42px) 52px; }
.subbar {
  display: flex; flex-wrap: wrap; gap: .45rem; align-items: center;
  padding-bottom: .75rem; margin-bottom: 1.1rem; border-bottom: 1px solid var(--line);
}
.subbar a {
  padding: .42rem .78rem; border-radius: 9px; text-decoration: none;
  color: inherit; font-weight: 750; font-size: .9rem;
}
.subbar a:hover, .subbar a[aria-current="page"] {
  background: var(--accent-soft); color: var(--accent);
}
.hero {
  background: linear-gradient(135deg, #4c0519 0%, #881337 58%, #1e3a5f 100%);
  color: #fff; border-radius: 20px; padding: clamp(22px, 3.5vw, 40px);
  display: grid; grid-template-columns: 1.25fr .85fr; gap: 1.6rem; align-items: center;
  margin-bottom: 1.3rem;
}
.hero h1 { margin: .3rem 0 .6rem; font-size: clamp(1.85rem, 3.5vw, 2.85rem); letter-spacing: -.035em; }
.hero p { margin: 0 0 1rem; color: #ffe4e6; max-width: 54ch; }
.tag { font-size: .8rem; font-weight: 800; color: var(--accent); letter-spacing: .03em; margin: 0 0 .35rem; }
.hero .tag { color: #fda4af; }
.hero-box {
  background: rgba(15, 10, 25, 0.42); border: 1px solid rgba(255,255,255,0.2);
  border-radius: 14px; padding: 1rem 1.15rem; font-size: .88rem;
}
.hero-box h3 { margin: 0 0 .45rem; color: #fda4af; font-size: 1rem; }
.hero-box ul { margin: 0; padding-left: 1.2rem; }
.hero-box li { margin: .28rem 0; }
.btns { display: flex; flex-wrap: wrap; gap: .55rem; align-items: center; }
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: .35rem;
  padding: .5rem .88rem; border-radius: 9px; border: 1px solid var(--line);
  background: var(--card); color: inherit; font: inherit; font-size: .88rem;
  font-weight: 750; text-decoration: none; cursor: pointer;
}
.btn:hover { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }
.btn.primary { background: #be123c; border-color: #be123c; color: #fff; }
.btn.primary:hover { background: #9f1239; color: #fff; }
.hero .btn.light { background: #ffe4e6; border-color: #ffe4e6; color: #881337; }
.grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .85rem; }
.grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .9rem; }
.card {
  background: var(--card); border: 1px solid var(--line); border-radius: 14px;
  padding: 1.05rem 1.15rem; min-width: 0;
}
a.card { text-decoration: none; color: inherit; display: block; transition: transform .14s ease, border-color .14s ease; }
a.card:hover { transform: translateY(-2px); border-color: var(--accent); }
.card h2, .card h3 { margin: 0 0 .45rem; line-height: 1.3; }
.muted { color: var(--muted); font-size: .87rem; }
.done-pill {
  display: inline-block; padding: .14rem .5rem; border-radius: 999px;
  background: rgba(15, 118, 110, 0.14); color: var(--teal); font-size: .76rem; font-weight: 800;
}
.urgent-badge {
  display: inline-block; padding: .14rem .5rem; border-radius: 999px;
  background: var(--accent-soft); color: var(--accent); font-size: .75rem; font-weight: 800;
}
.week-layout { display: grid; grid-template-columns: 235px minmax(0, 1fr); gap: 1.15rem; align-items: start; }
.week-nav {
  background: var(--card); border: 1px solid var(--line); border-radius: 14px;
  padding: .65rem; position: sticky; top: 76px;
}
.week-nav a {
  display: flex; justify-content: space-between; align-items: center;
  padding: .44rem .62rem; border-radius: 8px; text-decoration: none;
  color: inherit; font-size: .85rem; margin: 2px 0;
}
.week-nav a:hover, .week-nav a[aria-current="page"] {
  background: var(--accent-soft); color: var(--accent); font-weight: 800;
}
.point-box {
  background: var(--card); border: 1px solid var(--line); border-radius: 13px;
  padding: 1rem 1.15rem; margin-bottom: .8rem;
}
.formula-strip {
  margin-top: .55rem; padding: .55rem .8rem; border-radius: 9px;
  background: rgba(159, 18, 57, 0.06); border-left: 3px solid var(--accent);
  font-size: .93rem; overflow-x: auto;
}
.lab-card {
  background: var(--card); border: 1px solid var(--line); border-radius: 16px;
  padding: 1.2rem 1.3rem; margin-bottom: 1.15rem;
}
.lab-split { display: grid; grid-template-columns: minmax(250px, .95fr) minmax(0, 1.25fr); gap: 1.2rem; align-items: center; }
.slider-row { display: grid; gap: .2rem; margin-bottom: .65rem; font-size: .87rem; font-weight: 700; }
.slider-row label { display: flex; justify-content: space-between; }
.slider-row input[type=range] { width: 100%; accent-color: #be123c; }
.metric-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: .6rem; margin-top: .75rem; }
.metric {
  padding: .65rem .8rem; border-radius: 10px; border: 1px solid var(--line);
  background: rgba(15, 118, 110, 0.05);
}
.metric small { display: block; color: var(--muted); font-size: .76rem; }
.metric strong { font-size: 1.14rem; color: var(--accent); }
.mcq-card {
  background: var(--card); border: 1px solid var(--line); border-radius: 13px;
  padding: 1rem 1.15rem; margin-bottom: .8rem;
}
.mcq-opts { display: grid; gap: .42rem; margin: .65rem 0; }
.mcq-opt {
  text-align: left; padding: .52rem .8rem; border-radius: 9px;
  border: 1px solid var(--line); background: transparent; color: inherit;
  font: inherit; font-size: .9rem; cursor: pointer;
}
.mcq-opt:hover { border-color: var(--accent); }
.mcq-opt.correct { background: rgba(16, 185, 129, 0.16); border-color: #059669; font-weight: 750; }
.mcq-opt.wrong { background: rgba(244, 63, 94, 0.16); border-color: #e11d48; }
.mcq-exp {
  margin-top: .5rem; padding: .55rem .78rem; border-radius: 8px;
  background: rgba(15, 118, 110, 0.09); font-size: .87rem;
}
.timer-bar {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: .7rem; padding: .8rem 1rem; border-radius: 12px;
  background: var(--card); border: 1px solid var(--line); margin-bottom: 1rem;
  position: sticky; top: 66px; z-index: 10;
}
.clock { font: 800 1.3rem ui-monospace, Consolas, monospace; color: var(--accent); }
@media (max-width: 920px) {
  .hero, .week-layout, .lab-split, .grid-3 { grid-template-columns: 1fr; }
  .week-nav { position: static; display: flex; overflow-x: auto; gap: .3rem; }
  .week-nav a { white-space: nowrap; }
}
`;

  const WEEKS = [
    {
      id: "w1", num: 1, cw3: false, title: "解剖术语、稳态与生命大分子", english: "Intro, A&P Terminology & Molecules of Life",
      goal: "掌握标准解剖姿势、三大切面、成对方位/体表分区英文词，以及稳态正负反馈与四大生物大分子。",
      points: [
        {
          title: "标准解剖学姿势、三大切面与方位/体表分区词",
          english: "Anatomical position, planes (sagittal/coronal/transverse) & directional/regional terms",
          md: `
- **英文核心术语**：\`Anatomical position\`（标准解剖姿势）· \`Midsagittal / Median plane\`（正中矢状面：经胸骨 \`Sternum\` - 脐 \`Umbilicus\` - 耻骨阜 \`Mons pubis\` 等分左右）· \`Coronal / Frontal plane\`（冠状面：分前后）· \`Transverse / Axial plane\`（横断面 CT/MRI 轴位：分上下）。
- **原理彻底讲透**：
  1. **解剖姿势必背定义（KEATS Q1a.1 真题！）**：身体直立、双眼平视前方、双足并拢平放地面（\`Feet together & flat\`）、双臂自然下垂于体侧、**前臂旋后掌心向前（\`Forearms supinated, palms facing anteriorly\`）**！注意：**闭嘴（\`Mouth closed\`）不是解剖姿势的必需条件**！而且无论病人躺着还是侧卧，所有“上下前后左右”一律以病人自己处于标准解剖姿势为准！
  2. **四肢 vs 躯干方位词死穴**：在四肢上比较远近必须用 **\`Proximal\`（近端：靠近躯干根部）vs \`Distal\`（远端：远离躯干根部）**，绝不用 \`Superior/Inferior\`！例如踝部（\`Tarsal\`）在膝后腘窝（\`Popliteal\`）的 **\`Distal\`（远端）**（Q1a.2）！高频体表分区：肘前抽血窝 = **\`Cubital / Antecubital\`**，颈后项部 = **\`Nuchal\`**，腋窝 = \`Axillary\`，腹股沟 = \`Inguinal\`。
`
        },
        {
          title: "内环境稳态（Homeostasis）：负反馈三环路 vs 四大必背正反馈",
          english: "Negative feedback (Receptor -> Integrating centre -> Effector) vs Positive feedback loops",
          md: `
- **英文核心术语**：\`Dynamic equilibrium\`（动态平衡，非死水静止！）· \`Set point\`（调定点）· \`Receptor / Sensor\`（感受器，走传入 \`Afferent\` 通路）$\\to$ \`Control / Integrating centre\`（整合中枢，如下丘脑）$\\to$ \`Effector\`（效应器，走传出 \`Efferent\` 通路）。
- **原理彻底讲透**：
  - **负反馈（\`Negative feedback\`，占人体调节 99%）**：输出效应与原始偏离方向**相反**以纠偏归位（体温出汗/寒战、胰岛素/胰高血糖素调血糖、颈动脉窦压力感受器反射 \`Baroreceptor reflex\` 调血压）。
  - **正反馈（\`Positive feedback\`，考试最爱考“以下哪个属于正反馈”！）**：输出效应不断**自我放大**原始刺激直至爆发性终点事件完成——**闭眼背熟四大特例**：① **分娩宫缩**（胎头压宫颈 $\\to$ 垂体后叶释催产素 \`Oxytocin\` $\\to$ 宫缩更强）；② **凝血级联与血小板栓形成**（\`Blood clotting / Haemostasis\`）；③ **排卵前雌激素触发 LH 峰**；④ **动作电位上升支 $\\text{Na}^+$ 通道再生性爆发开放**。
  - **酸碱缓冲**：$\\text{pH} = -\\log_{10}[\\text{H}^+]$（动脉血正常 **$\\text{pH } 7.35\\text{–}7.45$**，$<7.35$ 酸中毒 \`Acidosis\`，$>7.45$ 碱中毒 \`Alkalaemia\`；$\\text{pH}$ 每降 $1$ 个单位，$[\\text{H}^+]$ 浓度暴增 **$10$ 倍**！）。
`
        },
        {
          title: "四大生命大分子：糖原、脂质低氧氢比与蛋白质四级结构",
          english: "Glycogen, lipid O:H ratio, protein primary-quaternary structure & ATP",
          md: `
- **英文核心术语**：\`Dehydration synthesis / Condensation\`（脱水缩合建聚合物）vs \`Hydrolysis\`（水解拆单体）· \`Glycogen\`（糖原）· \`Triglyceride\` & \`Amphipathic phospholipid\`（双亲性磷脂）· \`Denaturation\`（蛋白质变性）。
- **原理彻底讲透（Q1b.1 & Q1b.2 原题排雷！）**：
  1. **碳水化合物（Carbohydrates，$\\text{C}:\\text{H}:\\text{O} \\approx 1:2:1$）**：**糖原（\`Glycogen\`）是人体唯一自主合成的多糖**（贮存于肝脏维持血糖 + 骨骼肌供自身收缩；淀粉 \`Starch\` 与纤维素 \`Cellulose\` 是植物多糖！）。
  2. **为什么脂质（Lipids）与糖类最本质的化学组成区别是“氧氢比极低”？** 糖类里 $\\text{O}:\\text{H} = 1:2$，而脂肪酸长烃链几乎全是 $\\text{C}$ 和 $\\text{H}$、只含极少两个氧原子（**\`much lower ratio of oxygen to hydrogen\`**），还原度高，故每克脂肪氧化释放 $9\\text{ kcal}$ 能量（糖/蛋白仅 $4\\text{ kcal/g}$）！
  3. **蛋白质四级结构**：一级 = 氨基酸肽键序列；二级 = 氢键维系的 $\\alpha$-螺旋与 $\\beta$-折叠；三级 = 二硫键/疏水作用折叠成的单条多肽 3D 构象；**四级（\`Quaternary\`）** = **两条及以上独立多肽亚基**组装（如血红蛋白 \`Haemoglobin\` 含 $2\\alpha + 2\\beta$ 共 4 条链，肌红蛋白只有 1 条链故无四级结构！）。
`
        }
      ]
    },
    {
      id: "w2", num: 2, cw3: false, title: "细胞生物学与跨膜转运", english: "Cell Biology & Membrane Transport",
      goal: "区分原核与真核细胞器分工、DNA/mRNA 转录互补配对，以及渗透张力与主动/被动跨膜转运。",
      points: [
        {
          title: "原核 vs 真核细胞器精准分工（核仁造核糖体！）",
          english: "Prokaryotes vs Eukaryotes, Nucleolus -> Ribosomes, RER vs SER & Mitochondria",
          md: `
- **英文核心术语**：\`Prokaryote\`（原核生物：无核膜细胞核 \`No Nucleus\`，DNA 裸露在拟核区 \`Nucleoid\`，但**有核糖体 \`Ribosomes\` 和质膜**！Q2.1）· \`Nucleolus\`（核仁）· \`Rough / Smooth ER\`（粗面/滑面内质网）· \`Golgi apparatus\` · \`Lysosome\` vs \`Peroxisome\`。
- **原理彻底讲透**：
  - **Q2.3 高频坑：“核糖体（Ribosomes）在哪里制造组装？”** 答案是细胞核里面的**核仁（\`Nucleolus\`）**！（核仁转录 rRNA 并组装大小亚基运出核孔；千万别误选内质网 ER——粗面内质网只是核糖体附着上去合成**分泌蛋白与跨膜蛋白**的工位！游离核糖体则合成胞质自用蛋白）。
  - **滑面内质网（SER）三大功能**：合成类固醇激素/磷脂、肝细胞解毒、**骨骼肌/心肌肌浆网贮存 $\\text{Ca}^{2+}$**！
  - **溶酶体（Lysosome）vs 过氧化物酶体（Peroxisome）**：溶酶体含酸性水解酶（自噬消化衰老细胞器与吞噬细菌）；过氧化物酶体氧化脂肪酸并用过氧化氢酶（\`Catalase\`）分解有毒 $\\text{H}_2\\text{O}_2$。
`
        },
        {
          title: "DNA 复制 vs mRNA 转录碱基配对与细胞周期",
          english: "Complementary DNA replication vs mRNA transcription (U replaces T!) & Mitosis",
          md: `
- **英文核心术语**：\`Transcription\`（核内 DNA $\\to$ mRNA）· \`Translation\`（核糖体 mRNA 密码子 \`Codon\` $\\leftrightarrow$ tRNA 反密码子 $\\to$ 多肽）· \`Uracil (U)\` vs \`Thymine (T)\` · \`Interphase (G1, S, G2)\` & \`Mitosis (PMAT)\`。
- **原理彻底讲透（Q2.4 vs Q2.5 连环套！）**：
  做碱基互补题**第一眼先圈出题干问的是 \`DNA strand\` 还是 \`mRNA strand\`**！
  - **RNA 中绝对没有胸腺嘧啶 \`T\`，一律用尿嘧啶 \`U\` 代替 \`T\` 去配对模板上的 \`A\`**！而模板上的 \`T\` 依然配对出 \`A\`！
  - 实例对照：给定模板链 \`ATGCAT\` $\\implies$ **互补 DNA 链**为 \`TACGTA\`；**互补 mRNA 链**为 **\`UACGUA\`**！
  - **细胞周期**：间期 **S 期（Synthesis）** 完成 DNA 半保留复制；有丝分裂四期口诀 **PMAT**：前期 \`Prophase\`（染色质凝集、核膜崩解）$\\to$ 中期 \`Metaphase\`（着丝粒排赤道板）$\\to$ 后期 \`Anaphase\`（姐妹染色单体分离拉向两极）$\\to$ 末期 \`Telophase\` + 胞质分裂 \`Cytokinesis\`。
`
        },
        {
          title: "跨膜转运家族、Na⁺/K⁺-ATPase 化学计量与红细胞渗透张力",
          english: "Passive vs Active transport, Na+/K+ pump (3 out : 2 in) & Osmolarity vs Tonicity",
          md: `
- **英文核心术语**：\`Simple diffusion\`（脂溶性 $\\text{O}_2, \\text{CO}_2$, 类固醇直接穿脂双层）· \`Facilitated diffusion\`（经通道或载体顺梯度，不耗 ATP，有饱和极限 $V_{\\max}$！）· \`Primary vs Secondary active transport\`（原发耗 ATP vs 继发借 $\\text{Na}^+$ 梯度如小肠/肾小管 \`SGLT\` 同向转运葡萄糖）· \`Hypotonic / Isotonic / Hypertonic\`。
- **原理彻底讲透**：
  1. **钠钾泵（$\\text{Na}^+/\\text{K}^+\\text{-ATPase}$）**：每水解 **1 分子 ATP**，逆浓度梯度**泵出 $3$ 个 $\\text{Na}^+$、泵入 $2$ 个 $\\text{K}^+$**（净移出 $+1$ 正电荷，属**生电泵 \`Electrogenic pump\`**，维持胞内高钾胞外高钠并防止细胞渗透肿胀！）。
  2. **理化渗透压浓度（\`Osmolarity\`）vs 生理有效张力（\`Tonicity\`）**：
     水永远从**低溶质浓度（高水势）流向高不可穿透溶质浓度**！正常血浆约 $290\\text{–}300\\text{ mOsm/L}$（$0.9\\%\\text{ NaCl}$ 生理盐水等张 \`Isotonic\`）：
     - 红细胞放入**低张液（\`Hypotonic\`，如纯水或 $0.2\\%\\text{ NaCl}$）**：水涌入胞内 $\\implies$ 膨胀破裂**溶血（\`Haemolysis\`）**；
     - 放入**高张液（\`Hypertonic\`，如 $3\\%\\text{ NaCl}$）**：水被抽干流出 $\\implies$ **皱缩呈棘刺状（\`Crenation\`）**！（注意：$300\\text{ mOsm/L}$ 尿素溶液虽是 \`Iso-osmotic\` 等渗，但尿素能自由穿入红细胞带水进去，生理上却是 \`Hypotonic\` 低张照样溶血！）。
`
        }
      ]
    },
    {
      id: "w3", num: 3, cw3: false, title: "骨骼系统与关节分类", english: "The Skeletal System & Joints",
      goal: "掌握骨复合材料抗拉/抗压分工、破骨细胞血细胞起源与盐酸溶骨、长骨骺板生长及关节分类运动学。",
      points: [
        {
          title: "骨基质复合材料力学与四类骨细胞谱系（破骨细胞源自血细胞！）",
          english: "Collagen (tensile toughness) + Hydroxyapatite (compressive stiffness) & Osteoclast lineage",
          md: `
- **英文核心术语**：\`Type I Collagen fibres\`（I 型胶原纤维）· \`Hydroxyapatite\` $\\text{Ca}_{10}(\\text{PO}_4)_6(\\text{OH})_2$（羟基磷灰石矿盐）· \`Osteogenic cells\` $\\to$ \`Osteoblasts\`（成骨细胞：造骨）$\\to$ \`Osteocytes\`（骨细胞：陷窝 \`Lacunae\` 内力学感受器，经骨小管 \`Canaliculi\` 缝隙连接通讯）· \`Osteoclasts\`（破骨细胞）。
- **原理彻底讲透（Q3.1, Q3.3, Q3.4 连考三题！）**：
  1. **钢筋混凝土生物复合材料**：约 1/3 有机**胶原纤维相当于“钢筋”**，提供**抗拉强度与抗冲击韧性**（儿童骨骼胶原比例高，跳下不会像粉笔一样脆碎 Q3.4；缺胶原得成骨不全脆骨病！）；约 2/3 无机**羟基磷灰石相当于“混凝土”**，提供**抗压刚度**（缺钙/维 D 矿化不足致儿童佝偻病 \`Rickets\` / 成人骨软化症 \`Osteomalacia\`）。
  2. **破骨细胞（Osteoclasts）三大独门标志**：① **起源完全不同**——它不是由骨祖细胞变来的，而是由**骨髓造血干细胞（单核-巨噬细胞系，即与血细胞 \`Blood cells\` 同源 Q3.3！）**多核融合而成；② 贴近骨面有巨大折叠的**皱褶缘（\`Ruffled border\`）**；③ 质子泵分泌**盐酸（\`Hydrochloric acid, HCl\`）**溶解无机钙盐，再释蛋白酶消化胶原（Q3.1）！
`
        },
        {
          title: "密质骨哈弗斯系统（Osteon）与长骨骺板（Epiphyseal plate）纵向生长",
          english: "Osteon / Haversian system, Volkmann's canals, Diaphysis/Epiphysis & Endochondral ossification",
          md: `
- **英文核心术语**：\`Osteon\`（骨单位：中央管 \`Haversian canal\` + 同心骨板 \`Concentric lamellae\`；横向穿通管叫 \`Volkmann's / Perforating canals\`）· \`Diaphysis\`（骨干，内含黄骨髓髓腔）· \`Epiphysis\`（骨端骨骺，外覆透明关节软骨，两骨在 \`Epiphysis\` 处构成关节 Q3.5；内部松质骨小梁 \`Trabeculae\` 顺主应力方向排列并含造血**红骨髓 Red bone marrow**）· \`Epiphyseal plate\` $\\to$ \`Epiphyseal line\`。
- **原理彻底讲透（Q3.2）**：
  儿童与青春期身高突增（长骨变长 \`Interstitial longitudinal growth\`）靠的是骨干与骨骺之间那层**透明软骨构成的骺板（\`Epiphyseal plate\`）**——软骨细胞在朝骨骺侧不断增殖肥大，朝骨干侧不断钙化成骨；成年后软骨全部骨化闭合留下骨性残迹**骺线（\`Epiphyseal line\`）**，此后骨只能靠骨外膜（\`Periosteum\`）下增粗（\`Appositional growth\`）而不能再长长！
`
        },
        {
          title: "关节活动度三级分类、膝交叉韧带与滑膜关节解剖动作词",
          english: "Synostosis / Synarthrosis / Amphiarthrosis / Diarthrosis, Knee ACL/PCL & Joint movements",
          md: `
- **英文核心术语**：\`Synostosis\`（骨性结合：两骨彻底骨化焊死，**活动度最低 LEAST movable** Q3.6！）· \`Synarthrosis\`（不动关节，如颅缝 \`Suture\`）· \`Amphiarthrosis\`（微动关节，如耻骨联合/椎间盘纤维软骨 \`Symphysis\`）· \`Diarthrosis / Synovial joint\`（自由活动的滑膜关节）。
- **原理彻底讲透**：
  - **膝关节（Knee joint）四大稳定结构**：**前交叉韧带 \`ACL\`**（防胫骨向前抽屉滑脱）、**后交叉韧带 \`PCL\`**（防胫骨向后滑脱 Q3.8）、内外侧副韧带及C形纤维软骨**半月板（\`Menisci\`）**缓冲减震。
  - **必考关节动作英文成对词**：① \`Flexion\`（屈：减小关节角）vs \`Extension\`（伸）/ **\`Hyperextension\`**（超过 $180^\\circ$ 解剖位继续向后仰头或后仰弯腰 Q3.9！）；② \`Abduction\`（外展：远离身体中线抬臂）vs \`Adduction\`（内收：**Add** 拉回身体中线）；③ \`Supination\`（旋后：端汤碗 \`Soup\` 掌心朝前/上，尺桡骨平行）vs \`Pronation\`（旋前：掌心翻向后/下，桡骨斜跨尺骨）；④ 足踝专有：**\`Dorsiflexion\`（背屈勾脚尖）vs \`Plantarflexion\`（跖屈踩油门踮脚尖）**，**\`Inversion\`（足底朝内翻，最易崴脚！）vs \`Eversion\`（足底朝外翻）**（Q3.10）。
`
        }
      ]
    },
    {
      id: "w4", num: 4, cw3: false, title: "肌肉系统与兴奋-收缩耦联", english: "The Muscular System & EC Coupling",
      goal: "掌握三级肌结缔组织鞘膜、肌节明暗带滑行规律、NMJ 接合褶传递与 Ca²⁺-肌钙蛋白及 ATP 横桥循环。",
      points: [
        {
          title: "三级肌膜包裹、肌束构型与起止点/协同拮抗分工",
          english: "Endomysium / Perimysium / Epimysium, Bipennate fascicles & Prime mover / Antagonist",
          md: `
- **英文核心术语**：\`Endomysium\`（肌内膜：包**单根肌纤维细胞** Q4.1！）$\\subset$ \`Perimysium\`（肌束膜：包一束肌纤维 \`Fascicle\`）$\\subset$ \`Epimysium\`（肌外膜：包整块肌肉，外接深筋膜 \`Fascia\` 与肌腱 \`Tendon\`）· \`Origin\`（起点/定点）vs \`Insertion\`（止点/动点：跨过关节附着在被拉动的骨上 Q4.2）。
- **原理彻底讲透**：
  - **肌束排列构型与力量对比**：肌纤维从两侧像羽毛一样斜向汇入中央肌腱称**双羽状肌（\`Bipennate\`，如股直肌 Q4.3；多羽状 \`Multipennate\` 如三角肌）**——羽状肌在有限体积内塞进了最多数量的短肌纤维（生理横截面积最大），故**爆发收缩力最大**（而平行肌 \`Parallel\` 收缩幅度行程最大）。
  - **动作角色**：主要发力肌叫**原动肌（\`Prime mover / Agonist\`**，如屈肘时的肱二头肌；吹喇叭/吐水压扁脸颊的原动肌是**颊肌 \`Buccinator\`** Q4.4！）；反向放松配速的是**拮抗肌（\`Antagonist\`，肱三头肌）**；固定肩胛骨底座防晃动的是**固定肌（\`Fixator\`）**。
`
        },
        {
          title: "肌节（Sarcomere）超微结构与肌丝滑行明暗带变化铁律",
          english: "Sarcomere (Z disc to Z disc), Thick (Myosin) & Thin (Actin) filaments — A band stays CONSTANT!",
          md: `
- **英文核心术语**：\`Sarcomere\`（肌节：**相邻两个 Z 盘 \`Z discs\` 之间的最小收缩功能单位** Q4.5！）· \`A band\`（暗带：整根粗肌丝 \`Thick myosin filament\` 长度）· \`I band\`（明带：仅含细肌丝 \`Thin actin\`，中央被 Z 盘平分）· \`H zone\`（A 带中央仅含粗肌丝无重叠区）· \`M line\`（中央固定线）。
- **原理彻底讲透（肌丝滑行理论 \`Sliding Filament Theory\` 头号必考陷阱！）**：
  **肌肉收缩变短时，粗肌丝和细肌丝本身的物理长度一根微米都没有变短**！只是细肌丝在横桥拉动下向中央 M 线滑入重叠：
  - **绝对不变（CONSTANT）**：**暗带 \`A band\` 的宽度严格不变**（因为 A 带宽度定义就是粗肌丝自身的长度）！
  - **显著变窄/消失（SHORTEN）**：① 相邻两 **Z 盘间距（肌节总长）变短**；② **明带 \`I band\` 变窄**；③ **中央 \`H zone\` 变窄乃至完全重叠消失**！
`
        },
        {
          title: "神经肌肉接头（NMJ）、兴奋-收缩耦联与 ATP 双重生死作用",
          english: "NMJ junctional folds (ACh), T-tubule DHPR -> SR RyR1 -> Ca2+-Troponin & Myosin ATPase cycle",
          md: `
- **英文核心术语**：\`Neuromuscular Junction (NMJ)\` · \`Motor end-plate junctional folds\`（终板接合褶）· \`Nicotinic ACh receptor\` · \`T-tubules\`（横小管）· \`Sarcoplasmic Reticulum (SR) terminal cisternae\`（肌浆网终池）· \`Troponin & Tropomyosin\`（肌钙蛋白与原肌球蛋白）。
- **原理彻底讲透（串联 Q4.6, Q4.7, Q4.8 三道必考真题！）**：
  1. **电-化-电兴奋传递**：运动神经元末梢 $\\text{Ca}^{2+}$ 内流触发囊泡释 **乙酰胆碱（\`ACh\`）** $\\to$ 结合肌膜**接合褶（\`Junctional folds\`，受体最集中处 Q4.7！）**上的烟碱型阳离子通道 $\\to$ $\\text{Na}^+$ 内流产生终板电位触发肌膜动作电位（随后 \`AChE\` 酶迅速降解 ACh 防痉挛）。
  2. **兴奋-收缩耦联（EC Coupling）**：动作电位沿 **T 小管**深入肌芯 $\\to$ 激活电压感受器 \`DHPR\` 机械拉开肌浆网终池 \`RyR1\` 通道释放海量 **$\\text{Ca}^{2+}$** $\\to$ **$\\text{Ca}^{2+}$ 必须结合在细肌丝的【肌钙蛋白 \`Troponin\`】上**（Q4.8，绝不是直接绑原肌球蛋白或肌球蛋白！），使肌钙蛋白变形拉走挡路的原肌球蛋白（\`Tropomyosin\`），暴露出肌动蛋白（\`Actin\`）上的结合位点！
  3. **ATP 在横桥循环中的两步关键角色**：① 收缩开始前，**ATP 必须先结合到【肌球蛋白头部 \`Myosin head\`】上**（Q4.6）并水解为 $\\text{ADP}+\\text{P}_i$ 把头扳回高能待发状态（Cocking）；② 释放 $\\text{P}_i$ 完成做功拉动（Power stroke）后，**必须有新一分子 ATP 再次结合到肌球蛋白头上，横桥才能与肌动蛋白松开解离**！（人死后缺 ATP 横桥锁死解不开，即为**尸僵 \`Rigor mortis\`**！）。
`
        }
      ]
    },
    {
      id: "w5", num: 5, cw3: false, title: "呼吸系统、肺容量与血气运输", english: "The Respiratory System",
      goal: "掌握上下呼吸道解剖、II 型肺泡细胞表面活性物质、波义耳/查理通气定律、肺活量计算及 CO₂ 碳酸氢盐运输与 Bohr 效应。",
      points: [
        {
          title: "呼吸道解剖层级、呼吸膜与 II 型肺泡表面活性物质",
          english: "Nasal fossae, epiglottis, bronchial tree & Type II pneumocyte Surfactant (Laplace's Law)",
          md: `
- **英文核心术语**：\`Nasal septum & left/right nasal fossae\`（鼻中隔分左右鼻腔窝 Q5.6）· \`Epiglottis\`（弹性软骨**会厌**：吞咽时盖住喉口防食物误入气管 Q5.1！）· \`Conducting zone\`（解剖无效腔 $\\approx 150\\text{ mL}$）vs \`Respiratory zone\`（呼吸性细支气管 $\\to$ 肺泡管 $\\to$ 肺泡 \`Alveoli\`）· \`Type I vs Type II alveolar cells\`。
- **原理彻底讲透**：
  - **右主支气管比左主支气管更宽、更短、走向更陡直** $\\implies$ 误吸异物 80% 掉进**右肺**！（右肺 3 叶，左肺因给心脏让出心切迹仅 2 叶）。
  - **肺泡两类细胞分工（Q5.7）**：**I 型扁平细胞**占表面积 95%，与毛细血管内皮及融合基膜构成仅 $0.5\\ \\mu\\text{m}$ 厚的血气交换屏障；**II 型大肺泡细胞（Great alveolar cells）**分泌磷脂蛋白混合物**肺表面活性物质（\`Surfactant\`）**！由拉普拉斯定律 $P = \\frac{2T}{r}$，若无表面活性物质降低水层表面张力 $T$，半径 $r$ 越小的小肺泡内压越高，会把气全挤进大肺泡而自身塌陷（早产儿肺透明膜病 \`NRDS\` 死因！）。
`
        },
        {
          title: "呼吸力学气压梯度与四大气体物理定律（Boyle / Charles / Dalton / Henry）",
          english: "Intrapulmonary vs Intrapleural pressure & Boyle's / Charles's / Dalton's / Henry's laws",
          md: `
- **英文核心术语**：\`Atmospheric pressure\` $P_{\\text{atm}} = 760\\text{ mmHg}$ · \`Intrapulmonary / Intra-alveolar pressure\` $P_{\\text{alv}}$（肺内压）· \`Intrapleural pressure\` $P_{\\text{ip}} \\approx -4\\text{ mmHg}$（胸膜腔负压；刺破胸壁空气涌入负压消失肺回缩塌陷称**气胸 \`Pneumothorax\`**！）。
- **原理彻底讲透（Q5.3 & Q5.8 必辨！）**：
  1. **波义耳定律（\`Boyle's Law\`，恒温 $P_1 V_1 = P_2 V_2$）——安静吸气动力链**：膈肌（\`Diaphragm\`）与肋间外肌收缩 $\\to$ 胸廓容积 $V \\uparrow$ $\\to$ **肺内压 $P_{\\text{alv}}$ 降至低于大气压 $P_{\\text{atm}}$**（约 $-1\\text{ mmHg}$，Q5.8！）$\\to$ 空气顺压力差流入肺泡！（平静呼气则是弹性回缩纯被动过程）。
  2. **查理定律（\`Charles's Law\`，恒压 $V_1/T_1 = V_2/T_2$）**：冷空气吸入呼吸道后被体温加热升温（$T \\uparrow$），体积膨胀协助充盈肺部（Q5.3 原题！）。
  3. **道尔顿分压定律**（$P_{\\text{O}_2} = 0.209 \\times 760 \\approx 159\\text{ mmHg}$，肺泡内水汽饱和稀释后 $P_{A\\text{O}_2} \\approx 104\\text{ mmHg}$）与**亨利溶解定律**（$\\text{CO}_2$ 在血浆中的溶解度是 $\\text{O}_2$ 的 20 倍！）。
`
        },
        {
          title: "肺容量计算公式、血红蛋白氧解离曲线（Bohr 效应）与 CO₂ 碳酸氢盐运输",
          english: "Spirometry (VC = TV + IRV + ERV), Oxyhaemoglobin Bohr shift & Carbonic anhydrase CO2 transport",
          md: `
- **英文核心术语**：\`Tidal Volume (TV)\` ($500\\text{ mL}$) · \`Inspiratory / Expiratory Reserve Volume (IRV 3000 / ERV 1200 mL)\` · \`Residual Volume (RV 1200 mL)\`（残气量：用力呼到底也吐不出的气体，普通肺量计测不出！）· \`Vital Capacity (VC)\`（肺活量）。
- **原理彻底讲透（Q5.2 & Q5.4 原题！）**：
  1. **四个基础容积加和成四大肺容量**：
     $$
     \\mathbf{\\text{VC (肺活量)} = \\text{TV} + \\text{IRV} + \\text{ERV} \\approx 4700\\text{ mL}}, \\qquad \\text{TLC (肺总量)} = \\text{VC} + \\text{RV} \\approx 5900\\text{ mL}
     $$
     （在常见单测指标中 **\`Vital Capacity\` 数值最高** Q5.2！**肺泡有效通气量** $= (\\text{TV} - 150\\text{ mL 无效腔}) \\times \\text{呼吸频率}$——浅快呼吸大半在无效腔来回倒腾，有效通气反而极低！）。
  2. **$\\text{O}_2$ 运输与 Bohr 效应右移口诀（“运动组织又热又酸又多碳，急需血红蛋白松手放氧！”）**：98.5% $\\text{O}_2$ 绑在血红蛋白 $\\text{Fe}^{2+}$ 上；**$\\uparrow P_{\\text{CO}_2}$、$\\uparrow [\\text{H}^+]$（低 $\\text{pH}$）、$\\uparrow$ 温度、$\\uparrow\\text{ 2,3-BPG}$** 均使 S 形氧解离曲线**向右移（\`Rightward Bohr shift\`，$P_{50}$ 升高，亲和力下降，促进向缺氧组织释放 $\\text{O}_2$）**！
  3. **$\\text{CO}_2$ 三种运输比例与 Q5.4 陷阱**：**70% 以碳酸氢根 $\\text{HCO}_3^-$ 形式**（红细胞内碳酸酐酶催化 $\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\mathbf{\\text{H}_2\\text{CO}_3\\text{ (碳酸)}} \\rightleftharpoons \\text{H}^+ + \\text{HCO}_3^-$，与 $\\text{Cl}^-$ 氯转移交换）+ 23% 氨基甲酰血红蛋白（绑在珠蛋白氨基上，不抢 $\\text{Fe}^{2+}$；一氧化碳 $\\text{CO}$ 才以 210 倍亲和力死抢 $\\text{Fe}^{2+}$ 成樱桃红碳氧血红蛋白！）+ 7% 物理溶解。到达肺泡时逆反应由**碳酸（\`Carbonic acid\`）**裂解变回 $\\text{CO}_2$ 呼出（Q5.4）！
`
        }
      ]
    },
    {
      id: "w6", num: 6, cw3: false, title: "内分泌系统与血糖/血钙稳态", english: "The Endocrine System",
      goal: "掌握下丘脑-垂体前叶门脉轴与后叶神经束、脂溶性核受体 vs 水溶性膜受体，以及血糖/血钙拮抗稳态。",
      points: [
        {
          title: "下丘脑-垂体前叶（门脉血管 6 激素）vs 垂体后叶（神经束 2 激素）",
          english: "Hypothalamo-hypophyseal portal system (Anterior FLAT PiG) vs Neural tract (Posterior Oxytocin & ADH)",
          md: `
- **英文核心术语**：\`Adenohypophysis / Anterior pituitary\`（腺垂体/前叶）· \`Hypophyseal portal system\`（垂体门脉系统：两级毛细血管网直达前叶）· \`Neurohypophysis / Posterior pituitary\`（神经垂体/后叶）· \`Hypothalamo-hypophyseal tract\`（下丘脑-垂体神经轴突束）。
- **原理彻底讲透（Q6.1 & Q6.3 精准打击！）**：
  1. **垂体后叶自己根本不合成任何激素！** 下丘脑室旁核与视上核神经元胞体造好 **催产素（\`Oxytocin\`）** 和 **抗利尿激素（\`ADH / Vasopressin\`）**，顺着**下丘脑-垂体神经束（\`Hypothalamo-hypophyseal tract\`）**轴突运到后叶末梢储存释放——因此**一旦切断这条神经束，\`Oxytocin\` 和 \`ADH\` 立刻断供**（Q6.3），而走血管门脉的前叶 6 大激素照常分泌！
  2. **垂体前叶 6 大激素轴向严格独立（口诀 \`FLAT PiG\`）**：
     - \`TRH\` $\\to$ \`TSH\` $\\to$ 甲状腺分泌 **甲状腺素 \`Thyroxine (T4/T3)\`**；
     - \`CRH\` $\\to$ \`ACTH\` $\\to$ 肾上腺皮质束状带分泌 **皮质醇 \`Cortisol / Corticosterone\`** $\\to$ 促进肝糖异生**升高血糖 \`Glucose\`**！（所以 \`CRH\` 会升高 ACTH、皮质醇和血糖，**唯独不会升高甲状腺素 \`Thyroxine\`** Q6.1！）；
     - 另有 \`GnRH \\to FSH/LH\`、\`GHRH \\to GH\`，以及多巴胺（\`PIH\`）持续抑制催乳素 \`Prolactin\`。
`
        },
        {
          title: "水溶性肽类膜受体（第二信使）vs 脂溶性类固醇/甲状腺素胞内受体 & TBG 陷阱",
          english: "Peptide cell-surface receptors (Insulin, ADH) vs Steroid/Thyroid intracellular receptors & carrier proteins",
          md: `
- **英文核心术语**：\`Water-soluble peptide/catecholamine hormones\`（胰岛素、胰高血糖素、ADH、肾上腺素）· \`Second messenger (cAMP / IP3-Ca2+)\` · \`Lipid-soluble steroid & thyroid hormones\`（皮质醇、醛固酮、性激素及甲状腺素 $\\text{T}_3/\\text{T}_4$）· \`Thyroxine-Binding Globulin (TBG)\`。
- **原理彻底讲透（Q6.4, Q6.5, Q6.6 三连击！）**：
  1. **受体位置铁律**：**胰岛素（\`Insulin\`）是水溶性大分子蛋白质激素**，穿不过细胞膜磷脂双分子层，其受体（酪氨酸激酶受体）**100% 位于靶细胞质膜外表面（\`on the target cell membrane\` Q6.5！）**；只有脂溶性类固醇（胆固醇衍生）和例外疏水的甲状腺素 $\\text{T}_3/\\text{T}_4$ 才能自由进胞绑定**胞质/细胞核受体**直接调控基因转录，且在血液中必须挂在肝脏造的运输卡车——**甲状腺素结合球蛋白（\`TBG\`，注意 TBG 是载体球蛋白，绝对不是激素 Q6.4！）**上运输。
  2. **“糖尿病 Diabetes mellitus” vs “尿崩症 Diabetes insipidus”（Q6.6 英文易混词坑！）**：
     胰岛素缺乏或胰岛素受体抵抗 $\\implies$ 高血糖糖尿（\`Diabetes mellitus\`）；而 **ADH 缺乏或肾集合管 ADH 受体缺陷** $\\implies$ 肾脏无法插入 AQP2 水通道重吸收水，每天狂排十余升清水尿（尿崩症），直接后果是严重**脱水（\`Dehydration\`）**而非高血糖！
`
        },
        {
          title: "胰腺双腺体比例、胰岛血糖拮抗与甲状腺 C 细胞-甲状旁腺血钙拮抗",
          english: "Pancreas (98% exocrine / 2% endocrine islets), Insulin vs Glucagon & Calcitonin (C cells) vs PTH",
          md: `
- **英文核心术语**：\`Exocrine acini\`（外分泌腺泡，经导管排胰液入十二指肠，占胰腺体积 **98%–99%**！）vs \`Endocrine Islets of Langerhans\`（无导管入血的内分泌胰岛，仅占 **1%–2%** Q6.7！）· \`Alpha cells (Glucagon)\` vs \`Beta cells (Insulin)\` · \`Parafollicular C cells (Calcitonin)\` vs \`Parathyroid Hormone (PTH)\`。
- **原理彻底讲透**：
  1. **血糖双激素负反馈**：餐后高血糖 $\\to$ 胰岛 **$\\beta$ 细胞**释**胰岛素（\`Insulin\`）** $\\to$ 促肌肉/脂肪膜上 \`GLUT4\` 上膜摄取葡萄糖、促肝/肌糖原合成降血糖（注意脑神经元摄糖不依赖胰岛素！）；饥饿低血糖 $\\to$ 胰岛 **$\\alpha$ 细胞**释**胰高血糖素（\`Glucagon\`）** $\\to$ 促肝糖原分解（\`Glycogenolysis\`）与糖异生（\`Gluconeogenesis\`）升血糖。
  2. **血钙双激素负反馈（Q6.8）**：血 $\\text{Ca}^{2+}$ 偏高 $\\to$ 甲状腺**滤泡旁 C 细胞（\`C cells\`）**分泌**降钙素（\`Calcitonin\`）**，抑制破骨细胞并**刺激成骨细胞骨钙沉积（\`stimulate bone deposition\`）**；血 $\\text{Ca}^{2+}$ 偏低 $\\to$ 甲状旁腺主细胞分泌 **PTH**（激活破骨溶骨释钙 + 肾重吸收钙并活化骨化三醇促肠吸钙）。
`
        }
      ]
    },
    {
      id: "w7", num: 7, cw3: true, title: "神经系统、GHK 膜电位与脑神经 [CW3 重点]", english: "The Nervous System",
      goal: "CW3 必拿满分核心周！彻底吃透神经元与 6 类胶质细胞、郎飞结跳跃传导、Nernst & GHK 定量计算及交感/副交感与 12 对脑神经。",
      points: [
        {
          title: "神经元无中心粒特征、中间神经元整合与 CNS/PNS 六大胶质细胞分工",
          english: "Afferent / Interneuron (90%!) / Efferent, lack of Centrioles & the 6 Neuroglia types",
          md: `
- **英文核心术语**：\`Sensory / Afferent\`（感觉传入）$\\to$ \`Interneurons\`（中间神经元：占 CNS 神经元 **90%**，执行**信息整合决策 \`Integrative functions\`** Q7.1！）$\\to$ \`Motor / Efferent\`（运动传出）· \`Nissl bodies\`（粗面内质网）· \`Axon hillock / Initial segment\`（轴丘触发区）。
- **原理彻底讲透（覆盖 Q7.1, Q7.3, Q7.4！）**：
  1. **为什么脑卒中死掉的成熟神经元不能自己分裂长出新的？（Q7.3）** 因为成熟神经元处于 $G_0$ 终末分化态，胞体（\`Soma\`）**缺乏有丝分裂拉纺锤丝必需的中心粒（\`lacks Centrioles\`）**！（但胞体内有巨大细胞核、核仁、发达粗面内质网尼氏体以及随年龄堆积的脂褐素 \`Lipofuscin\`）。
  2. **六大神经胶质细胞（Neuroglia）一表封神（必考配对！）**：
     - **CNS 四剑客**：① **小胶质细胞 \`Microglia\`** = CNS 驻留巨噬细胞，**吞噬病原体抗感染（\`fight infections\` Q7.4！）**；② **少突胶质细胞 \`Oligodendrocytes\`** = 一胞伸多臂包裹多根 **CNS 轴突髓鞘**（多发性硬化症 MS 自身免疫攻击靶点！）；③ **星形胶质细胞 \`Astrocytes\`** = 诱导**血脑屏障 \`BBB\`**、缓冲胞外 $\\text{K}^+$ 与回收谷氨酸；④ **室管膜细胞 \`Ependymal cells\`** = 脉络丛分泌脑脊液 \`CSF\`。
     - **PNS 双卫士**：⑤ **施万细胞 \`Schwann cells\`** = 一对一卷绕 **PNS 外周神经髓鞘**（吉兰-巴雷综合征靶点，可引导外周轴突再生）；⑥ **卫星细胞 \`Satellite cells\`** = 包裹外周神经节胞体。
`
        },
        {
          title: "Nernst 与 GHK 膜电位定量计算、动作电位全期通道与郎飞结跳跃传导",
          english: "Nernst & Goldman-Hodgkin-Katz (GHK) equations, Action Potential phases & Saltatory conduction",
          md: `
- **英文核心术语**：\`Resting membrane potential\` ($V_{\\text{rest}} \\approx -70\\text{ mV}$) · \`Threshold\` ($-55\\text{ mV}$) · \`Depolarisation / Overshoot\` ($+30\\text{ mV}$) · \`Repolarisation & Hyperpolarisation\` · \`Absolute vs Relative refractory period\`（绝对不应期：$\\text{Na}^+$ 失活门锁死，决定了动作电位单向传播与最高发放频率！）· \`Nodes of Ranvier & Saltatory conduction\`。
- **原理彻底讲透（覆盖 Q7.2, Q7.5 及 KEATS GHK 仿真！）**：
  1. **能斯特单离子平衡电位 vs GHK 多离子稳态膜电位**（$37^\\circ\\text{C}$ 下 $\\frac{RT}{F}\\ln 10 \\approx 61.5\\text{ mV}$）：
     $$
     E_X = \\frac{61.5\\text{ mV}}{z}\\log_{10}\\!\\left(\\frac{[X]_o}{[X]_i}\\right), \\qquad V_m = 61.5\\log_{10}\\!\\left(\\frac{P_K[\\text{K}^+]_o + P_{\\text{Na}}[\\text{Na}^+]_o + P_{\\text{Cl}}[\\text{Cl}^-]_i}{P_K[\\text{K}^+]_i + P_{\\text{Na}}[\\text{Na}^+]_i + P_{\\text{Cl}}[\\text{Cl}^-]_o}\\right)
     $$
     - **看清阴离子 $\\text{Cl}^-$ ($z = -1$) 在 GHK 里的倒置**：分子放的是**胞内 $[\\text{Cl}^-]_i$**，分母放胞外 $[\\text{Cl}^-]_o$！
     - 静息时 $P_K : P_{\\text{Na}} \\approx 40 : 1$，故 $V_{\\text{rest}} (-70\\text{ mV})$ 贴近 $E_K (-90\\text{ mV})$；**高钾血症（$[\\text{K}^+]_o \\uparrow$）**使内外钾浓度比缩水，$E_K$ 和 $V_{\\text{rest}}$ **变得没那么负（异常持续去极化！）**，引发致死性心律失常！动作电位上升支 $P_{\\text{Na}}$ 暴增数百倍，$V_m$ 冲向 $E_{\\text{Na}} (+60\\text{ mV})$。
  2. **郎飞结跳跃式传导（Q7.2 & Q7.5）**：有髓神经纤维被绝缘脂质髓鞘包裹的节间区几乎无通道，**电压门控 $\\text{Na}^+/\\text{K}^+$ 通道密度最高集中在裸露的郎飞结（\`Nodes of Ranvier\` Q7.2）**，局部电流在相邻郎飞结间高速跳跃再生（**\`Saltatory conduction\`，仅发生在有髓神经纤维 \`Myelinated nerve fibres\` Q7.5！**），速度飙至 $120\\text{ m/s}$ 且大幅节省钠钾泵 ATP 耗能！
`
        },
        {
          title: "中枢脑区定位、脊髓背入腹出铁律、自主神经受体与 12 对脑神经",
          english: "Brain regions, Spinal dorsal-sensory / ventral-motor law, ANS receptors & 12 Cranial Nerves",
          md: `
- **英文核心术语**：\`Cerebral lobes\`（额叶中央前回躯体运动 + Broca 运动语言中枢；顶叶中央后回躯体感觉；枕叶视觉；颞叶听觉 + Wernicke 理解语言）· \`Cerebellum\`（小脑：协调平衡）· \`Medulla oblongata\`（延髓：呼吸与心血管生命中枢！）· \`Dorsal root (afferent) vs Ventral root (efferent)\`。
- **原理彻底讲透**：
  - **脊髓神经根铁律（Bell-Magendie Law）**：**背根（后根 \`Dorsal root\`）只进感觉传入纤维**（胞体在背根神经节 DRG）；**腹根（前根 \`Ventral root\`）只出运动传出纤维**！
  - **交感（Sympathetic，胸腰 T1–L2，战或逃）vs 副交感（Parasympathetic，脑干 CN III, VII, IX, X + 骶 S2–S4，休养生息）**：
    - 所有自主神经**节前**神经元一律释 \`ACh\` 激活节后烟碱 \`Nicotinic\` 受体；
    - **交感节后**（除汗腺外）释 **去甲肾上腺素 \`Norepinephrine (NE)\`**：作用于血管平滑肌 $\\alpha_1$（缩血管升压）、心脏 **$\\beta_1$**（升心率与心肌收缩力）、支气管平滑肌 **$\\beta_2$**（扩张支气管——哮喘吸入沙丁胺醇就是 $\\beta_2$ 激动剂！）；
    - **副交感节后**（**迷走神经 \`CN X Vagus\` 占全身副交感纤维 75%**！）释 **\`ACh\`** 作用于靶器官毒蕈碱型受体（窦房结 **$M_2$** 降心率，支气管/胃肠腺体 $M_3$ 缩支气管促消化）。
`
        }
      ]
    },
    {
      id: "w8", num: 8, cw3: true, title: "心血管系统、ECG 与心输出量计算 [CW3 重点]", english: "The Cardiovascular System",
      goal: "CW3 必拿满分核心周！掌握左右心瓣膜血流路径、心脏传导系统（排除腱索！）、快慢反应心肌动作电位、ECG 判读及 SV/EF/CO 定量计算。",
      points: [
        {
          title: "双循环心腔瓣膜路径、冠脉舒张期灌注与电传导系统（腱索不是导电组织！）",
          english: "Heart chambers, 4 valves, 4 pulmonary veins & Cardiac conduction system vs Tendinous cords",
          md: `
- **英文核心术语**：\`Tricuspid valve\`（右房室三尖瓣 Q8.2）· \`Pulmonary semilunar valve\` · \`Four pulmonary veins\`（**通常共 4 条肺静脉**把富氧血注入左心房 Q8.5！肺静脉是全身唯一流淌动脉血的静脉！）· \`Mitral / Bicuspid valve\`（左房室二尖瓣）· \`Aortic semilunar valve\` · \`Chordae tendineae / Tendinous cords\`（腱索）。
- **原理彻底讲透（覆盖 Q8.1, Q8.2, Q8.4, Q8.5！）**：
  1. **左心室壁厚度是右心室的 $3$ 倍**：左右心室每搏射出的血量 SV **严格相等**（约 $70\\text{ mL}$），但左心室要顶开高压体循环（峰值 $120\\text{ mmHg}$），右心室只需推低压肺循环（$25\\text{ mmHg}$）！且左心室收缩期挤压肌壁内血管，故**左冠状动脉主要在心室舒张期（\`Diastole\`）获得血液灌注**！
  2. **心脏兴奋传导系统 5 站顺序（Q8.1 必排干扰项！）**：
     **窦房结 \`SA node\`**（右房壁主起搏点，$60\\text{–}100\\text{ bpm}$）$\\to$ **房室结 \`AV node\`**（故意延搁 $\\sim 100\\text{ ms}$，保证心房先把血挤进心室再触发心室收缩！）$\\to$ **房室束/希氏束 \`AV bundle (Bundle of His)\`**（穿纤维骨骼唯一电通道）$\\to$ **左右束支 \`Bundle branches\`** $\\to$ **浦肯野纤维 \`Purkinje fibres\`**（极速传遍心室肌）。**注意：腱索（\`Tendinous cords\`）+ 乳头肌只是拉住二/三尖瓣叶防止收缩期翻入心房的胶原拉绳，绝不传导生物电（Q8.1）！**
  3. **Q8.4 经典临床心电判读**：若病人心率跌至 **$45\\text{ bpm}$ 且 ECG 上完全没有 P 波** $\\implies$ 说明**窦房结受损（\`Damage to the SA node\`）**，由次级起搏点房室结（固有频率 $40\\text{–}50\\text{ bpm}$）接管发出交界性逸搏心律（\`Nodal rhythm\`）！
`
        },
        {
          title: "起搏细胞（Ca²⁺ 上升支）vs 心室肌细胞（250 ms Ca²⁺ 平台期防强直！）与 ECG 波段",
          english: "SA nodal pacemaker potential (If, Ca2+) vs Ventricular plateau AP (Phase 2 L-type Ca2+) & ECG",
          md: `
- **英文核心术语**：\`Funny current\` $I_f$ ($\\text{Na}^+$ 缓慢内流自动去极化) · \`Phase 2 Plateau\`（2 期平台期：L 型 $\\text{Ca}^{2+}$ 内流与 $\\text{K}^+$ 外流持平）· \`Long absolute refractory period\`（超长绝对不应期 $\\approx 250\\text{ ms}$）· \`P wave / PR interval / QRS complex / ST segment / T wave\`。
- **原理彻底讲透**：
  1. **两种心肌细胞动作电位千万别张冠李戴**：
     - **窦房结慢反应起搏细胞**：无稳定静息电位！$-60\\text{ mV}$ 起靠 $I_f$ 通道缓慢爬坡至 $-40\\text{ mV}$ 阈值，**0 期去极化上升支靠的是慢钙通道 $\\text{Ca}^{2+}$ 内流**（而非快钠通道！）；
     - **心室工作肌快反应细胞**：静息 $-90\\text{ mV}$；0 期快 $\\text{Na}^+$ 通道暴冲至 $+20\\text{ mV}$；**最独特的是长达 $200\\text{–}250\\text{ ms}$ 的 2 期平台期（L 型 $\\text{Ca}^{2+}$ 内流触发钙诱导钙释放收缩）**！这造就了几乎与整个收缩期等长的**超长绝对不应期**，确保心肌在舒张充盈前**绝对不可能像骨骼肌那样发生持续强直痉挛（\`Prevents tetanus\`——心脏一旦强直不舒张就停止泵血致死！）**。
  2. **标准 Lead II 心电图（ECG）五坐标**：**P 波** = 心房去极化；**PR 间期**（$0.12\\text{–}0.20\\text{ s}$，延长 = 房室传导阻滞 \`Heart block\`）；**QRS 波群** = 心室去极化（心房复极化被淹没在 QRS 里）；**ST 段** = 心室平台期全去极化（抬高/压低 = 急性心肌梗死/缺血！）；**T 波** = 心室复极化。
`
        },
        {
          title: "心动周期四期瓣膜开闭、心音 S1/S2 与心输出量（SV / EF / CO）必考计算",
          english: "Cardiac cycle (Isovolumetric phases = ALL 4 valves closed!), Heart sounds & CO = HR x SV",
          md: `
- **英文核心术语**：\`End-Diastolic Volume (EDV)\`（舒张末期最大充盈容积，前负荷 \`Preload\`）· \`End-Systolic Volume (ESV)\`（射血后残余容积）· \`Stroke Volume (SV)\` · \`Ejection Fraction (EF%)\` · \`Cardiac Output (CO)\` · \`Isovolumetric contraction & relaxation\`（等容收缩期与等容舒张期）。
- **原理彻底讲透（Q8.3 定量必考题！）**：
  1. **瓣膜只认两边压力差的单向门铁律**：
     - 心室充盈期：$P_{\\text{房}} > P_{\\text{室}}$ $\\implies$ 房室瓣开、半月瓣关；
     - **等容收缩期（\`Isovolumetric contraction\`）**：心室刚开始收缩，$P_{\\text{室}}$ 刚超过 $P_{\\text{房}}$ **啪地撞关房室瓣（产生第一心音 \`S1 "Lub"\`！）**，但 $P_{\\text{室}}$ 还没达到主动脉压（$80\\text{ mmHg}$），半月瓣也没开——**全心 4 个瓣膜全部紧闭**，血液进出不得故容积恒为 EDV 不变而压力火箭般飙升！
     - 射血期：$P_{\\text{室}} > P_{\\text{主动脉}}$ $\\implies$ 半月瓣冲开射血，容积从 EDV 降到 ESV；
     - **等容舒张期（\`Isovolumetric relaxation\`）**：心室舒张 $P_{\\text{室}}$ 跌破主动脉压，动脉血回冲**撞关半月瓣（产生第二心音 \`S2 "Dub"\` 及主动脉重搏切迹 \`Dicrotic notch\`！）**，但仍高于心房压——**4 个瓣膜再次全部紧闭**！
  2. **三大黄金公式与单位换算（KEATS Q8.3 原题手算）**：
     $$
     \\mathbf{\\text{SV} = \\text{EDV} - \\text{ESV}}, \\qquad \\mathbf{\\text{EF} = \\frac{\\text{SV}}{\\text{EDV}}\\times 100\\%}, \\qquad \\mathbf{\\text{CO} = \\text{HR} \\times \\text{SV}}
     $$
     *Q8.3 原题演练*：儿童心室 $\\text{EDV} = 90\\text{ mL},\\ \\text{ESV} = 60\\text{ mL},\\ \\text{CO} = 2.55\\text{ L/min}$ $\\implies$ $\\text{SV} = 90 - 60 = \\mathbf{30\\text{ mL}}$；$\\text{EF} = \\frac{30}{90}\\times 100\\% = \\mathbf{33\\%}$；把 $\\text{CO}$ 化成 **$2550\\text{ mL/min}$** 除以 $30\\text{ mL/beat}$ 得 $\\text{HR} = \\mathbf{85\\text{ bpm}}$！
`
        }
      ]
    },
    {
      id: "w9", num: 9, cw3: true, title: "血液、血管与泊肃叶血流动力学 [CW3 重点]", english: "Blood & Blood Vessels",
      goal: "CW3 必拿满分核心周！精通血浆 vs 血清、抗体 γ-球蛋白、止血三步曲、动静脉组织学分工，以及 MAP、Poiseuille r⁴ 流阻与 Starling 滤过压计算。",
      points: [
        {
          title: "血液组分、血浆蛋白三巨头（抗体=γ球蛋白）、血清定义与 ABO/Rh 血型止血",
          english: "Haemopoiesis, Plasma proteins (Albumin / Gamma globulins / Fibrinogen), Serum & Haemostasis",
          md: `
- **英文核心术语**：\`Haematocrit / Packed Cell Volume\`（红细胞比容 $\\approx 42\\%\\text{–}47\\%$）· \`Haemopoiesis\`（全血细胞造血生成 Q9.2！）vs \`Erythropoiesis\`（肾缺氧释 \`EPO\` 促红细胞生成）vs \`Haemostasis\`（止血）vs \`Haemolysis\`（溶血）。
- **原理彻底讲透（覆盖 Q9.1, Q9.2, Q9.3！）**：
  1. **血浆三大蛋白与“血清（Serum）”一字千金定义**：
     - **白蛋白（\`Albumin\`，占 60%，肝脏合成）**：维持**血浆胶体渗透压 $\\pi_c \\approx 26\\text{ mmHg}$**（肝硬化低白蛋白必致全身水肿！）；
     - **球蛋白（\`Globulins\`）**：$\\alpha/\\beta$ 运输脂质铁铜，而 B 淋巴浆细胞分泌的**抗体（免疫球蛋白 \`Antibodies\`）属于【$\\gamma$-球蛋白 \`Gamma globulins\`】**（Q9.1！）；
     - **纤维蛋白原（\`Fibrinogen\`，占 4%）**：凝血级联终点被凝血酶（\`Thrombin\`，需 $\\text{Ca}^{2+}$ 因子 IV 参与）切割聚合成不溶性纤维蛋白网（\`Fibrin\`）。**把血液静置凝固后抽走纤维蛋白原等凝血蛋白（\`Clotting proteins\`）剩下的清液就叫【血清 \`Serum = Plasma - Clotting proteins\`】**（Q9.3！）！
  2. **ABO 输血凝集原则**：看供血者红细胞表面**抗原（Antigen）**会不会撞上受血者血浆里的预存**抗体（Antibody）**——**O 型 $\\text{Rh}^-$** 红细胞无 A/B/D 抗原，为万能供红细胞者；**AB 型 $\\text{Rh}^+$** 血浆无抗 A/抗 B/抗 D 抗体，为万能受血者。
`
        },
        {
          title: "全身血管组织学三膜对比、主要动脉干（颈总动脉）与静脉 65% 容量库",
          english: "Tunica intima/media/externa, Elastic vs Resistance vs Capacitance (Veins 65%!) vessels",
          md: `
- **英文核心术语**：\`Tunica intima\`（内膜内皮）· \`Tunica media\`（中膜平滑肌+弹力纤维——**动静脉最显著厚度差异层**！）· \`Tunica externa / adventitia\`（外膜，大血管外膜含滋养血管 \`Vasa vasorum\`）· \`Common carotid artery\`（颈总动脉 Q9.4）。
- **原理彻底讲透（覆盖 Q9.4 & Q9.5！）**：
  1. **五级血管功能标签必背配对**：
     - **大弹性动脉（主动脉、颈总动脉——供应头颈部的主干动脉 Q9.4！）**：富含弹力板，收缩期膨胀储蓄势能、舒张期回弹维持连续血流（**Windkessel 风箱阻尼血管**）；
     - **小动脉与微动脉（\`Arterioles\`）**：中膜平滑肌环最发达，受交感 $\\alpha_1$ 与局部代谢物调控改变管径，贡献全身最大压降，称**阻力血管（\`Resistance vessels\`，决定总外周阻力 TPR）**；
     - **毛细血管（\`Capillaries\`）**：仅单层内皮+基膜，流速最慢、总横截面积最大，称**交换血管**（分连续型、肾/肠有孔型 \`Fenestrated\`、肝/脾窦状隙 \`Sinusoid\`）；
     - **静脉与小静脉（\`Veins & Venules\`）**：管壁薄、腔大、顺应性极高、带单向静脉瓣（配合骨骼肌泵与呼吸泵促回心），**静息时容纳全身 $60\\%\\text{–}65\\%$ 的总血量**（Q9.5！千万别误选大动脉或毛细血管！），称**容量血管（\`Capacitance / Reservoir vessels\`）**！
`
        },
        {
          title: "平均动脉压 MAP、泊肃叶 r⁴ 四次方流阻定律与毛细血管 Starling 净滤过压",
          english: "MAP = DBP + (SBP-DBP)/3, Hagen-Poiseuille R ~ 1/r^4 & Starling Net Filtration Pressure (NFP)",
          md: `
- **英文核心术语**：\`Systolic / Diastolic / Pulse Pressure\` ($\text{PP} = \\text{SBP} - \\text{DBP}$) · \`Mean Arterial Pressure (MAP)\` · \`Total Peripheral Resistance (TPR)\` · \`Laminar viscosity\` $\\eta$ · \`Hydrostatic pressure\` $P_c$ vs \`Colloid osmotic (oncotic) pressure\` $\\pi_c$。
- **原理彻底讲透（CW3 三大必算定量公式！）**：
  1. **平均动脉压 MAP（为什么不是收缩压和舒张压除以 2？）**：安静心率下心室舒张期占心动周期约 $2/3$、收缩期仅占 $1/3$，故时间加权平均偏向舒张压：
     $$
     \\mathbf{\\text{MAP} \\approx \\text{DBP} + \\frac{1}{3}(\\text{SBP} - \\text{DBP}) = \\frac{2\\,\\text{DBP} + \\text{SBP}}{3}}, \\qquad \\Delta P = \\text{MAP} - \\text{CVP} \\approx \\text{CO} \\times \\text{TPR}
     $$
     *（例：血压 $120/80\\text{ mmHg} \\implies \\text{PP} = 40,\\ \\text{MAP} = 80 + 40/3 = \\mathbf{93.3\\text{ mmHg}}$！）*
  2. **泊肃叶定律（Hagen-Poiseuille Law）的四次方威力**：
     $$
     \\mathbf{R = \\frac{8\\eta L}{\\pi r^4}}, \\qquad \\mathbf{Q = \\frac{\\Delta P}{R} = \\frac{\\Delta P\\,\\pi r^4}{8\\eta L}}
     $$
     微动脉半径仅收缩减半（$r \\to r/2$），流阻暴增 **$2^4 = 16$ 倍**，同压差下血流量骤降至 **$1/16$**！红细胞增多症脱水使血液黏度 $\\eta$ 升高也会正比增加流阻。
  3. **毛细血管 Starling 流体交换方程**：
     $$
     \\mathbf{\\text{NFP} = (P_c - P_{if}) - (\\pi_c - \\pi_{if})}
     $$
     动脉端 $P_c (35) > \\pi_c (25) \\implies \\text{NFP} \\approx +10\\text{ mmHg}$（**净滤过 \`Filtration\` 出血管**）；静脉端 $P_c$ 跌至 $16 < \\pi_c (25) \\implies \\text{NFP} \\approx -9\\text{ mmHg}$（**85% 液体重吸收 \`Reabsorption\` 回血管**，剩余 15% 约 $3\\text{ L/day}$ 由淋巴管回收防淋巴水肿！）。
`
        }
      ]
    },
    {
      id: "w10", num: 10, cw3: false, title: "泌尿系统、肾单位滤过与逆流倍增", english: "The Urinary System",
      goal: "掌握肾被膜层次、肾内动脉逐级分支、肾小体与足细胞滤过屏障、GFR 调节及肾小管逆流倍增与激素水盐稳态。",
      points: [
        {
          title: "肾脏被膜三层次、肾内血管树完整路径与 100 万条入球微动脉",
          english: "Fibrous capsule -> Perirenal fat -> Renal fascia & Renal -> Interlobar -> Arcuate -> Interlobular -> Afferent",
          md: `
- **英文核心术语**：\`Retroperitoneal\`（腹膜后器官 T12–L3，右肾受肝脏挤压略低于左肾）· \`Fibrous capsule\`（纤维囊）· \`Arcuate arteries\`（弓状动脉）· \`Interlobular / Cortical radiate arteries\`（小叶间动脉）· \`Afferent -> Glomerulus -> Efferent -> Peritubular capillaries / Vasa recta\`（人体罕见的**动脉门脉双毛细血管串联床**！）。
- **原理彻底讲透（一举包揽 Q10.2, Q10.3, Q10.5 三道官方原题！）**：
  1. **肾外保护层由内向外贴肾排序（Q10.2）**：最紧贴肾皮质表面的是坚韧胶原**纤维囊（\`Fibrous capsule\`）** $\\to$ 中层减震**肾周脂肪囊（\`Perirenal fat capsule\`）** $\\to$ 外层固定锚定**肾筋膜（\`Renal fascia\`）**。
  2. **必背肾内动脉分支链（一字不可跳步 Q10.5！）**：
     腹主动脉 $\\to$ **肾动脉 \`Renal\`** $\\to$ 段动脉 \`Segmental\` $\\to$ **叶间动脉 \`Interlobar\`**（穿肾柱上行）$\\to$ **弓状动脉 \`Arcuate\`**（在皮髓质交界处拐 $90^\\circ$ 弯——**恰好位于进入小叶间动脉的前一站** Q10.5！）$\\to$ **小叶间动脉 \`Interlobular\`** $\\to$ **入球微动脉 \`Afferent arterioles\`**（每侧肾有约 $100$ 万个肾单位，就配 **$100$ 万条入球微动脉，数量远超肾盏、锥体与共用集合管** Q10.3！）$\\to$ **肾小球毛细血管球 \`Glomerulus\`** $\\to$ 出球微动脉 \`Efferent\`。
`
        },
        {
          title: "肾小体（肾小球+肾小囊）三层滤过屏障、GFR 净滤过压与自身调节",
          english: "Renal corpuscle = Glomerulus + Bowman's capsule, Podocytes & GFR = Kf x NFP (125 mL/min)",
          md: `
- **英文核心术语**：\`Glomerulus\`（紧凑毛细血管球 Q10.1）+ \`Glomerular / Bowman's capsule\`（鲍曼氏囊）= **\`Renal corpuscle\`（肾小体 Q10.4！切勿误选 \`Renal capsule\` 或 \`Nephron\`！）** · \`Fenestrated endothelium + Basement membrane + Podocyte filtration slits\`（三层电荷/孔径滤过屏障）。
- **原理彻底讲透**：
  1. **为什么血浆蛋白和血细胞进不了原尿？** 有孔内皮挡住血细胞，富含负电荷糖蛋白的基膜与脏层**足细胞（\`Podocytes\`）**足突裂孔膜靠孔径 + 同种负电荷静电排斥，把带负电的白蛋白死死拦在血液里！（肾炎屏障受损即出现蛋白尿 \`Proteinuria\`）。
  2. **肾小球滤过率 GFR 定量计算与肌源性/管球反馈自身调节**：
     因出球微动脉管径比入球更细提供高下游阻力，肾小球静水压高达 $P_{GC} = 55\\text{ mmHg}$：
     $$
     \\text{NFP} = P_{GC}(55) - P_{BC}(15) - \\pi_{GC}(30) = \\mathbf{+10\\text{ mmHg}} \\implies \\text{GFR} \\approx \\mathbf{125\\text{ mL/min} = 180\\text{ L/day}}
     $$
     （每天滤过 $180\\text{ L}$ 原尿，99% 被肾小管重吸收，最终仅排尿 $1\\text{–}2\\text{ L/day}$！全身动脉血压在 $80\\text{–}180\\text{ mmHg}$ 波动时，靠**肌源性舒缩**与致密斑 \`Macula densa\` **管球反馈**调节入球微动脉口径维持 GFR 恒定；若缩入球微动脉则 $P_{GC}\\downarrow, \\text{GFR}\\downarrow$；轻度缩出球微动脉则憋高 $P_{GC}\\uparrow$ 托住 GFR！）。
`
        },
        {
          title: "肾小管分段转运、髓袢逆流倍增机制、激素调控（RAAS/ADH/ANP）与肾清除率",
          english: "PCT (100% glucose Tm), Loop of Henle countercurrent multiplier, RAAS/ADH & Renal Clearance",
          md: `
- **英文核心术语**：\`Proximal Convoluted Tubule (PCT)\` · \`Nephron loop / Loop of Henle\`（降支细段 vs 升支粗段）· \`Juxtaglomerular apparatus (Renin -> Ang II -> Aldosterone)\` · \`Collecting duct Aquaporin-2 (ADH)\` · \`Renal clearance\` $C_x = \\frac{U_x \\dot{V}}{P_x}$。
- **原理彻底讲透**：
  1. **四段流水线精准分工**：
     - **近曲小管（\`PCT\`，重吸收主力军！）**：等渗重吸收 **65% 水和 $\\text{NaCl}$**，以及 **100% 葡萄糖与氨基酸**（靠 \`SGLT\` 载体，但载体有最大转运极限 \`Transport maximum\` $T_m \\approx 375\\text{ mg/min}$——糖尿病血糖 $> 180\\text{ mg/dL}$ 超过肾糖阈把载体占满，多余葡萄糖漏进终尿引发渗透性多尿！），并主动**分泌（\`Tubular secretion\`）** $\\text{H}^+$、肌酐与青霉素类药物入小管腔；
     - **亨利氏髓袢逆流倍增（\`Countercurrent multiplier\`）**：**降支细段只透水不泵盐**（一路浓缩至髓质深部 $1200\\text{ mOsm/L}$），**升支粗段绝对不透水、拼命用 \`NKCC2\` 主动往髓质间质泵盐**（建立皮质 $300 \\to$ 髓质 $1200\\text{ mOsm/L}$ 的渗透压梯度，直小血管 \`Vasa recta\` 逆流交换保住梯度不被冲走！）；
     - **远曲小管后段与集合管（受三大激素按需精调！）**：① **RAAS 系统**：低血压/低钠 $\\to$ 球旁细胞释**肾素 \`Renin\`** $\\to$ **血管紧张素 II \`Ang II\`**（强缩血管并缩出球微动脉）$\\to$ 肾上腺皮质球状带释**醛固酮 \`Aldosterone\`**（上调主细胞 $\\text{ENaC}$ **保 $\\text{Na}^+$ 排 $\\text{K}^+$**）；② **抗利尿激素 \`ADH\`**：高血浆渗透压触发，在集合管顶膜插入 **\`AQP2\` 水通道**借髓质高渗把水抽回血，排出高渗浓缩尿；③ 心房过度牵张释 **\`ANP\` 心房钠尿肽**排钠利尿降压。
  2. **肾清除率金标准公式**：$C_x = \\frac{U_x \\cdot \\dot{V}}{P_x}$（单位 $\\text{mL/min}$）：**菊粉 \`Inulin\`**（既不重吸收也不分泌）的清除率严格等于 **$\\text{GFR}$**（临床用内源性肌酐 \`Creatinine\` 近似估算）；若 $C_x < \\text{GFR}$（如葡萄糖 $C_{\\text{glucose}} = 0$、尿素）说明发生了**净重吸收**；若 $C_x > \\text{GFR}$（如对氨基马尿酸 \`PAH\`）说明发生了**肾小管净分泌**！
`
        }
      ]
    }
  ];

  // All 56 Official KEATS Lecture MCQs from Prof. Kawal Rhode (Weeks 1a - 10) + high-yield CW3 quantitative drills
  const OFFICIAL_MCQS = [
    // CW3 Priority: Weeks 7, 8, 9 first so CW3 practice & bank have 100% authentic coverage
    { id: "7.1", week: 7, cw3: true, q: "Q7.1 The integrative functions of the nervous system are performed mainly by:", opts: ["afferent neurons", "efferent neurons", "neuroglia", "sensory neurons", "interneurons"], ans: 4, exp: "中枢神经系统 ~90% 的神经元为中间神经元（Interneurons），负责接收传入信息、整合决策并传递给运动神经元。" },
    { id: "7.2", week: 7, cw3: true, q: "Q7.2 The highest density of voltage-regulated ion gates is found on the ____ of a myelinated neuron:", opts: ["dendrites", "soma", "nodes of Ranvier", "internodes", "synaptic knobs"], ans: 2, exp: "有髓神经纤维髓鞘节间（Internodes）通道极少，电压门控 Na⁺/K⁺ 通道高度集中在裸露的郎飞结（Nodes of Ranvier）以实现跳跃传导。" },
    { id: "7.3", week: 7, cw3: true, q: "Q7.3 The soma of a mature neuron lacks:", opts: ["a nucleus", "endoplasmic reticulum", "lipofuscin", "centrioles", "ribosomes"], ans: 3, exp: "成熟神经元终末分化不再进行有丝分裂，因此缺乏纺锤体所需的中心体/中心粒（Centrioles）。" },
    { id: "7.4", week: 7, cw3: true, q: "Q7.4 The glial cells that fight infections in the CNS are:", opts: ["microglia", "satellite cells", "ependymal cells", "oligodendrocytes", "astrocytes"], ans: 0, exp: "小胶质细胞（Microglia）是中枢神经系统的驻留免疫巨噬细胞，负责吞噬微生物与坏死碎片。" },
    { id: "7.5", week: 7, cw3: true, q: "Q7.5 Saltatory conduction occurs only:", opts: ["at chemical synapses", "in the initial segment of an axon", "in both the initial segment and axon hillock", "in myelinated nerve fibres", "in unmyelinated nerve fibres"], ans: 3, exp: "跳跃式传导（Saltatory conduction）专指动作电位在有髓神经纤维（Myelinated nerve fibres）相邻郎飞结之间的高速再生传导。" },
    { id: "8.1", week: 8, cw3: true, q: "Q8.1 The cardiac conduction system includes all of the following EXCEPT:", opts: ["the SA node", "the AV node", "the bundle branches", "the tendinous cords", "the Purkinje fibers"], ans: 3, exp: "腱索（Tendinous cords / Chordae tendineae）是连接乳头肌与房室瓣叶的胶原机械索，防止收缩期瓣膜翻入心房，不传导生物电！" },
    { id: "8.2", week: 8, cw3: true, q: "Q8.2 To get from the right atrium to the right ventricle, blood flows through:", opts: ["the pulmonary valve", "the tricuspid valve", "the bicuspid valve", "the aortic valve", "the mitral valve"], ans: 1, exp: "右房室瓣为三尖瓣（Tricuspid valve）；左房室瓣为二尖瓣（Mitral / Bicuspid valve）。" },
    { id: "8.3", week: 8, cw3: true, q: "Q8.3 Assume one ventricle of a child's heart has EDV = 90 mL, ESV = 60 mL, and cardiac output CO = 2.55 L/min. What are SV, EF, and HR?", opts: ["SV 60 mL; EF 33%; HR 85 bpm", "SV 30 mL; EF 60%; HR 75 bpm", "SV 150 mL; EF 67%; HR 42 bpm", "SV 30 mL; EF 33%; HR 85 bpm", "Not enough information is given"], ans: 3, exp: "SV = EDV − ESV = 90 − 60 = 30 mL；EF = 30/90 = 33.3% ≈ 33%；HR = CO / SV = 2550 mL/min ÷ 30 mL = 85 bpm！" },
    { id: "8.4", week: 8, cw3: true, q: "Q8.4 A heart rate of 45 bpm and an absence of P waves on the ECG suggest:", opts: ["damage to the SA node", "ventricular fibrillation", "cor pulmonale", "extrasystole", "heart block"], ans: 0, exp: "窦房结（SA node）受损停搏后，次级起搏点房室结（AV node）以固有频率 40–50 bpm 产生交界性逸搏心律（Nodal rhythm），缺乏正常心房主导去极化故无 P 波。" },
    { id: "8.5", week: 8, cw3: true, q: "Q8.5 There is/are usually ____ pulmonary vein(s) emptying into the left atrium of the heart:", opts: ["no", "one", "two", "four", "more than four"], ans: 3, exp: "左肺上、下肺静脉与右肺上、下肺静脉共 4 条（Four）肺静脉将富氧动脉血注入左心房。" },
    { id: "9.1", week: 9, cw3: true, q: "Q9.1 Antibodies belong to a class of plasma proteins called:", opts: ["albumins", "gamma globulins", "alpha globulins", "procoagulants", "agglutinins"], ans: 1, exp: "免疫球蛋白（IgG/IgA/IgM 等抗体）在血浆蛋白电泳中位于 γ-球蛋白（Gamma globulins）区带。" },
    { id: "9.2", week: 9, cw3: true, q: "Q9.2 Production of all the formed elements of blood is called:", opts: ["haemoglobin", "haemolysis", "haemopoiesis", "haemostasis", "haemoptysis"], ans: 2, exp: "Haemopoiesis（或 Haematopoiesis）指造血；Haemostasis 指止血；Haemolysis 指溶血。" },
    { id: "9.3", week: 9, cw3: true, q: "Q9.3 Serum is blood plasma minus its:", opts: ["Sodium ions", "Calcium ions", "Clotting proteins", "Globulins", "Albumins"], ans: 2, exp: "血液凝固消耗纤维蛋白原等凝血蛋白（Clotting proteins）后析出的淡黄色清液即为血清（Serum）。" },
    { id: "9.4", week: 9, cw3: true, q: "Q9.4 The main artery supplying blood to the head and neck is the:", opts: ["Common carotid artery", "Internal iliac artery", "Brachial artery", "Popliteal artery", "Vertebral artery"], ans: 0, exp: "左右颈总动脉（Common carotid arteries）是供应头颈部的最主要动脉干。" },
    { id: "9.5", week: 9, cw3: true, q: "Q9.5 The majority of the blood volume is contained in the:", opts: ["Capillaries", "Large arteries", "Veins", "Arterioles", "Vasa vasorum"], ans: 2, exp: "体循环静脉与小静脉（Veins & venules）顺应性高，静息时储存全身约 60%–65% 的血液，称容量血管。" },
    // Additional High-Yield CW3 Quantitative & Clinical SBA Questions (Weeks 7-9)
    { id: "CW3-A", week: 7, cw3: true, q: "[CW3 定量预测] In the Goldman-Hodgkin-Katz (GHK) equation, if extracellular K⁺ rises from 4.5 mM to 9.0 mM (hyperkalaemia), the resting membrane potential becomes:", opts: ["More negative (hyperpolarised)", "Less negative (depolarised)", "Unchanged because Na⁺ dominates at rest", "Equal to +60 mV", "Zero immediately"], ans: 1, exp: "静息膜电位主要由 K⁺ 主导；胞外 [K⁺]ₒ 升高使浓度梯度减小，E_K = 61.5 log₁₀([K⁺]ₒ/[K⁺]ᵢ) 变得没那么负（从 -90 mV 升至约 -72 mV），导致静息膜去极化！" },
    { id: "CW3-B", week: 7, cw3: true, q: "[CW3 脑神经预测] Which cranial nerve provides the major parasympathetic innervation reducing heart rate via M₂ receptors at the SA node?", opts: ["CN III (Oculomotor)", "CN V (Trigeminal)", "CN VII (Facial)", "CN IX (Glossopharyngeal)", "CN X (Vagus)"], ans: 4, exp: "迷走神经（CN X, Vagus nerve）释放乙酰胆碱（ACh）作用于窦房结毒蕈碱型 M₂ 受体，打开 K⁺ 通道使起搏电位斜率变缓、心率下降。" },
    { id: "CW3-C", week: 8, cw3: true, q: "[CW3 心动周期预测] During the isovolumetric contraction phase of the cardiac cycle, which valves are open?", opts: ["AV valves open, semilunar valves closed", "Semilunar valves open, AV valves closed", "All four heart valves are closed", "All four heart valves are open", "Only the mitral and aortic valves are open"], ans: 2, exp: "等容收缩期（Isovolumetric contraction）心室压刚超过心房压使房室瓣关闭（S1），但尚未超过主动脉/肺动脉压，故 4 个瓣膜全部关闭，心室容积不变而压力急剧上升！" },
    { id: "CW3-D", week: 9, cw3: true, q: "[CW3 泊肃叶定律预测] According to Poiseuille's law, if vasoconstriction reduces an arteriole's radius to half (r → r/2) while ΔP, L, and viscosity remain constant, flow Q changes to:", opts: ["Q / 2", "Q / 4", "Q / 8", "Q / 16", "16 Q"], ans: 3, exp: "Q = ΔP π r⁴ / (8ηL) ∝ r⁴！半径减半（1/2），四次方后流量降至原来的 (1/2)⁴ = 1/16，流阻增大 16 倍！" },
    { id: "CW3-E", week: 9, cw3: true, q: "[CW3 血压计算预测] A patient has a blood pressure of 125/65 mmHg. What is their estimated Mean Arterial Pressure (MAP)?", opts: ["95 mmHg", "85 mmHg", "60 mmHg", "105 mmHg", "75 mmHg"], ans: 1, exp: "心舒期占心动周期约 2/3，故 MAP ≈ DBP + (SBP − DBP)/3 = 65 + (125 − 65)/3 = 65 + 20 = 85 mmHg（注意绝不是算术平均 95 mmHg！）。" },
    // Weeks 1 - 6 & Week 10 Official KEATS MCQs
    { id: "1a.1", week: 1, cw3: false, q: "Q1a.1 Which of the following is NOT an essential part of anatomical position?", opts: ["Feet together", "Feet flat on the floor", "Forearms supinated", "Mouth closed", "Arms down to the sides"], ans: 3, exp: "标准解剖学姿势关键在于直立、足平放、双臂垂于体侧且前臂旋后掌心向前；闭嘴（Mouth closed）并非必需定义条件。" },
    { id: "1a.2", week: 1, cw3: false, q: "Q1a.2 The tarsal region is ______ to the popliteal region:", opts: ["Medial", "Dorsal", "Superficial", "Distal", "Superior"], ans: 3, exp: "Tarsal（跗/踝区）比 Popliteal（膝后腘窝）更远离下肢根部，故为远端（Distal）。" },
    { id: "1a.3", week: 1, cw3: false, q: "Q1a.3 A _____ line passes through the sternum, umbilicus, and mons pubis:", opts: ["Medial", "Central", "Proximal", "Midclavicular", "Midsagittal", "Intertubercular"], ans: 4, exp: "通过胸骨、脐与耻骨阜人体正中对称轴的平面/线为正中矢状线（Midsagittal）。" },
    { id: "1a.7", week: 1, cw3: false, q: "Q1a.7 The anterior crease of the elbow (common venipuncture site) is the ____ region:", opts: ["Axillary", "Cephalic", "Palmar", "Umbilical", "Cubital"], ans: 4, exp: "肘前区为 Cubital（或 Antecubital）region；颈后项部为 Nuchal region（Q1a.8）。" },
    { id: "1b.1", week: 1, cw3: false, q: "Q1b.1 The only polysaccharide synthesized in the human body is:", opts: ["Cellulose", "Glycogen", "Cholesterol", "Starch", "Prostaglandin"], ans: 1, exp: "糖原（Glycogen）是人体唯一自主合成的葡萄糖多聚体多糖。" },
    { id: "1b.2", week: 1, cw3: false, q: "Q1b.2 The feature that most distinguishes a lipid from a carbohydrate is that a lipid has:", opts: ["More phosphate", "More sulphur", "A lower ratio of carbon to oxygen", "A lower ratio of oxygen to hydrogen", "A greater molecular weight"], ans: 3, exp: "糖类 O:H 约为 1:2，而脂质烃链含氧极少，氧氢比远低于糖类（lower ratio of oxygen to hydrogen）。" },
    { id: "2.1", week: 2, cw3: false, q: "Q2.1 Prokaryotic cells do NOT have:", opts: ["Nucleus", "Nucleoid", "Ribosomes", "Chromosomes", "Plasma membrane"], ans: 0, exp: "原核细胞无核膜包被的真正细胞核（Nucleus）。" },
    { id: "2.3", week: 2, cw3: false, q: "Q2.3 Ribosomes are made in the:", opts: ["Nucleolus", "Nucleus", "Cytosol", "Endoplasmic reticulum", "Lysosomes"], ans: 0, exp: "核仁（Nucleolus）负责转录 rRNA 并组装核糖体大小亚基。" },
    { id: "2.5", week: 2, cw3: false, q: "Q2.5 The complementary mRNA strand of ATGCAT is:", opts: ["TACGTA", "TATTAG", "UACGUA", "ATGCAT", "GCATTA"], ans: 2, exp: "mRNA 用 U 代替 T 配对 A：A→U, T→A, G→C, C→G, A→U, T→A ⇒ UACGUA（DNA 互补链则是 Q2.4 的 TACGTA）。" },
    { id: "3.1", week: 3, cw3: false, q: "Q3.1 Which cells have a ruffled border and secrete hydrochloric acid?", opts: ["C cells", "osteocytes", "osteogenic cells", "osteoblasts", "osteoclasts"], ans: 4, exp: "破骨细胞（Osteoclasts）贴骨侧具皱褶缘，分泌 HCl 溶解羟基磷灰石矿物质。" },
    { id: "3.2", week: 3, cw3: false, q: "Q3.2 The spurt of growth in puberty results from cell proliferation and hypertrophy in:", opts: ["the epiphysis", "the epiphyseal line", "compact bone", "the epiphyseal plate", "spongy bone"], ans: 3, exp: "长骨纵向生长发生在透明软骨构成的骺板（Epiphyseal plate）。" },
    { id: "3.3", week: 3, cw3: false, q: "Q3.3 Osteoclasts are most closely related, by common descent, to:", opts: ["osteoprogenitor cells", "osteogenic cells", "blood cells", "fibroblasts", "osteoblasts"], ans: 2, exp: "破骨细胞由骨髓造血干细胞单核-巨噬细胞系融合而成，与血细胞（Blood cells）同源！" },
    { id: "3.4", week: 3, cw3: false, q: "Q3.4 A child's leg bones do not shatter when jumping down mainly because they contain an abundance of:", opts: ["glycosaminoglycans", "young osteocytes", "calcium phosphate", "collagen fibres", "hydroxyapatite crystals"], ans: 3, exp: "胶原纤维（Collagen fibres）赋予骨骼抗拉弹性与抗冲击韧性，防止脆性断裂。" },
    { id: "3.6", week: 3, cw3: false, q: "Q3.6 Which of the following joints is the LEAST movable?", opts: ["a diarthrosis", "a synostosis", "a symphysis", "a synovial joint", "a condylar joint"], ans: 1, exp: "骨性结合（Synostosis）两骨间完全骨化融合，活动度为零。" },
    { id: "3.8", week: 3, cw3: false, q: "Q3.8 Which joint has anterior and posterior cruciate ligaments (ACL & PCL)?", opts: ["the shoulder", "the elbow", "the hip", "the knee", "the ankle"], ans: 3, exp: "前、后交叉韧带是膝关节（Knee）防止胫骨前后移位的核心韧带。" },
    { id: "4.1", week: 4, cw3: false, q: "Q4.1 Each individual muscle fiber has a sleeve of areolar connective tissue around it called:", opts: ["the fascia", "the endomysium", "the perimysium", "the epimysium", "the intermuscular septum"], ans: 1, exp: "单根肌纤维外包肌内膜（Endomysium）；肌束外包肌束膜（Perimysium）；整块肌外包肌外膜（Epimysium）。" },
    { id: "4.5", week: 4, cw3: false, q: "Q4.5 The functional unit of a muscle fiber from one Z disc to the next is the:", opts: ["myofibril", "I band", "sarcomere", "neuromuscular junction", "striation"], ans: 2, exp: "相邻两 Z 盘之间的肌小节/肌节（Sarcomere）是横纹肌收缩的最小功能单位。" },
    { id: "4.6", week: 4, cw3: false, q: "Q4.6 Before a muscle fiber can contract, ATP must bind to:", opts: ["a Z disc", "the myosin head", "tropomyosin", "troponin", "actin"], ans: 1, exp: "肌球蛋白头部（Myosin head）具有 ATP 酶活性，必须结合并水解 ATP 进入高能构象并用于后续横桥解离。" },
    { id: "4.7", week: 4, cw3: false, q: "Q4.7 ACh receptors at the neuromuscular junction are found mainly in:", opts: ["synaptic vesicles", "terminal cisternae", "thick filaments", "thin filaments", "junctional folds"], ans: 4, exp: "运动终板肌膜向内凹陷形成接合褶（Junctional folds），极大增加烟碱型 ACh 受体表面积。" },
    { id: "4.8", week: 4, cw3: false, q: "Q4.8 Before a skeletal muscle fiber can contract, Ca²⁺ must bind to:", opts: ["calsequestrin", "the myosin head", "tropomyosin", "troponin", "actin"], ans: 3, exp: "Ca²⁺ 结合细肌丝上的肌钙蛋白（Troponin），牵动原肌球蛋白移位暴露肌动蛋白结合位点。" },
    { id: "5.2", week: 5, cw3: false, q: "Q5.2 Which of these respiratory values would normally be the highest?", opts: ["tidal volume", "inspiratory reserve volume", "expiratory reserve volume", "residual volume", "vital capacity"], ans: 4, exp: "肺活量 Vital Capacity = TV + IRV + ERV（约 4700 mL），大于其中任何单项容积。" },
    { id: "5.3", week: 5, cw3: false, q: "Q5.3 According to ____, the warming of air as it is inhaled helps to inflate the lungs:", opts: ["Boyle's law", "Charles's law", "Dalton's law", "the Bohr effect", "the Haldane effect"], ans: 1, exp: "查理定律（Charles's law）：定压下气体体积与绝对温度成正比（V ∝ T），吸入气被体温加热膨胀。" },
    { id: "5.4", week: 5, cw3: false, q: "Q5.4 Most of the CO₂ that diffuses from the blood into an alveolus comes from:", opts: ["dissolved gas", "carbaminohemoglobin", "carboxyhemoglobin", "carbonic acid", "expired air"], ans: 3, exp: "约 70% 的 CO₂ 以 HCO₃⁻ 运输，在肺毛细血管内与 H⁺ 结合生成碳酸（Carbonic acid, H₂CO₃），再经碳酸酐酶催化分解为水与 CO₂ 呼出。" },
    { id: "5.7", week: 5, cw3: false, q: "Q5.7 The great (Type II) alveolar cells secrete a phospholipid–protein mixture called:", opts: ["serous fluid", "pleural fluid", "pericardial fluid", "synovial fluid", "surfactant fluid"], ans: 4, exp: "II 型大肺泡细胞分泌肺表面活性物质（Surfactant），降低肺泡表面张力。" },
    { id: "5.8", week: 5, cw3: false, q: "Q5.8 Intrapulmonary pressure must be lower than _____ pressure for inspiration to occur:", opts: ["pleural pressure", "atmospheric pressure", "thoracic pressure", "abdominal pressure", "systolic blood pressure"], ans: 1, exp: "肺内压（Intrapulmonary pressure）必须低于外界大气压（Atmospheric pressure）才能形成向肺内的气流压力梯度。" },
    { id: "6.1", week: 6, cw3: false, q: "Q6.1 CRH secretion would NOT raise the blood concentration of:", opts: ["ACTH", "thyroxine", "cortisol", "corticosterone", "glucose"], ans: 1, exp: "CRH → ACTH → 肾上腺皮质糖皮质激素（Cortisol / Corticosterone）→ 糖异生升血糖；甲状腺素（Thyroxine）由 TRH → TSH 轴控制。" },
    { id: "6.3", week: 6, cw3: false, q: "Q6.3 Which hormone would no longer be secreted if the hypothalamo–hypophyseal tract were destroyed?", opts: ["oxytocin", "follicle-stimulating hormone", "growth hormone", "adrenocorticotropic hormone", "corticosterone"], ans: 0, exp: "下丘脑-垂体神经束直通垂体后叶，输送催产素（Oxytocin）和 ADH；前叶激素走门脉血管而非神经束。" },
    { id: "6.4", week: 6, cw3: false, q: "Q6.4 Which of the following is NOT a hormone?", opts: ["prolactin", "prolactin-inhibiting hormone", "thyroxine-binding globulin", "atrial natriuretic peptide", "cortisol"], ans: 2, exp: "甲状腺素结合球蛋白（TBG）是肝脏合成用于在血液中运输 T₃/T₄ 的血浆载体蛋白，不是激素！" },
    { id: "6.5", week: 6, cw3: false, q: "Q6.5 Where are the receptors for insulin located?", opts: ["in the pancreatic beta cells", "in the blood plasma", "on the target cell membrane", "in the target cell cytoplasm", "in the target cell nucleus"], ans: 2, exp: "胰岛素是水溶性蛋白质激素，无法自由穿过脂双层，结合靶细胞膜表面的酪氨酸激酶受体。" },
    { id: "6.6", week: 6, cw3: false, q: "Q6.6 What would be the consequence of defective ADH receptors?", opts: ["diabetes mellitus", "adrenogenital syndrome", "dehydration", "seasonal affective disorder", "none of these"], ans: 2, exp: "ADH 受体缺陷引起肾性尿崩症（非糖尿病 Diabetes mellitus！），集合管无法重吸收水，大量排稀尿导致脱水（Dehydration）。" },
    { id: "6.7", week: 6, cw3: false, q: "Q6.7 Which of these glands has much more exocrine than endocrine tissue?", opts: ["the pineal gland", "the adenohypophysis", "the thyroid gland", "the pancreas", "the adrenal gland"], ans: 3, exp: "胰腺（Pancreas）约 98–99% 为分泌消化液的外分泌腺泡，仅 1–2% 为内分泌胰岛。" },
    { id: "6.8", week: 6, cw3: false, q: "Q6.8 Which of these cells stimulate bone deposition?", opts: ["alpha cells", "beta cells", "C cells", "G cells", "T cells"], ans: 2, exp: "甲状腺滤泡旁 C 细胞（Parafollicular C cells）分泌降钙素（Calcitonin），抑制破骨并促进骨钙沉积。" },
    { id: "10.1", week: 10, cw3: false, q: "Q10.1 The compact ball of capillaries in a nephron is called:", opts: ["the nephron loop", "the peritubular plexus", "the renal corpuscle", "the glomerulus", "the vasa recta"], ans: 3, exp: "肾单位内入球与出球微动脉之间的毛细血管球称为肾小球（Glomerulus）。" },
    { id: "10.2", week: 10, cw3: false, q: "Q10.2 Which of these protective layers lies closest to the renal cortex?", opts: ["the parietal peritoneum", "the renal fascia", "the fibrous capsule", "the perirenal fat capsule", "the renal pelvis"], ans: 2, exp: "由内向外紧贴肾皮质表面的依次是：纤维囊（Fibrous capsule）→ 肾周脂肪囊 → 肾筋膜。" },
    { id: "10.3", week: 10, cw3: false, q: "Q10.3 The kidney has more ______ than any of the other structures listed:", opts: ["arcuate arteries", "minor calyces", "medullary pyramids", "afferent arterioles", "collecting ducts"], ans: 3, exp: "每侧肾有约 100 万个肾单位，每个肾单位配一条入球微动脉（Afferent arteriole），而多个肾单位共用一条集合管。" },
    { id: "10.4", week: 10, cw3: false, q: "Q10.4 A glomerulus and glomerular (Bowman's) capsule together make up one:", opts: ["renal capsule", "renal corpuscle", "kidney lobule", "kidney lobe", "nephron"], ans: 1, exp: "肾小球 + 肾小囊 = 肾小体（Renal corpuscle）；肾小体 + 肾小管才构成完整肾单位（Nephron）。" },
    { id: "10.5", week: 10, cw3: false, q: "Q10.5 Blood flows through the _____ arteries just before entering the interlobular (cortical radiate) arteries:", opts: ["renal", "arcuate", "interlobar", "glomerular", "cortical"], ans: 1, exp: "肾动脉 → 段动脉 → 叶间动脉（Interlobar） → 弓状动脉（Arcuate） → 小叶间动脉（Interlobular） → 入球微动脉。" }
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.KCLAnatomyApp = {
    css: ANATOMY_CSS,
    markup: `<div class="shell" id="main" tabindex="-1"></div>`,
    dataId: "anatomy-data",
    data: { weeks: WEEKS.map((w) => w.id) },
    start(dom, runtime, locationView, localStorage, setInterval) {
      const STORAGE_KEY = "kcl-4ccyb010-v1";
      const main = dom.getElementById("main");
      let state = loadState();
      let bankWeekFilter = "all";
      let labParams = {
        ko: 4.5, ki: 140, nao: 145, nai: 12, clo: 110, cli: 10, pnaRatio: 0.025, pclRatio: 0.45,
        edv: 120, esv: 50, hr: 72, radiusRatio: 1.0, sbp: 120, dbp: 80,
        pc: 35, pif: 0, pic: 26, piif: 1
      };

      function loadState() {
        try {
          return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { done: {}, answers: {}, cw3End: 0 };
        } catch {
          return { done: {}, answers: {}, cw3End: 0 };
        }
      }
      function saveState() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
      }

      function subnav(active) {
        return `<nav class="subbar" aria-label="解剖与生理学导航">
          <a href="#home" ${active === "home" ? 'aria-current="page"' : ""}>10 周课程地图</a>
          <a href="#cw3" ${active === "cw3" ? 'aria-current="page"' : ""}> CW3 限时冲刺 (Weeks 7–9)</a>
          <a href="#labs" ${active === "labs" ? 'aria-current="page"' : ""}>3 大生理定量仿真器</a>
          <a href="#bank" ${active === "bank" ? 'aria-current="page"' : ""}>KEATS 官方 MCQ 题库 (${OFFICIAL_MCQS.length} 题)</a>
          <a href="#notes/anatomy">打开一等学位全笔记</a>
        </nav>`;
      }

      function renderHome() {
        const doneCount = WEEKS.filter((w) => state.done[w.id]).length;
        return subnav("home") + `
          <section class="hero">
            <div>
              <p class="tag">KCL · 4CCYB010 · Prof. Kawal Rhode (2026–27 SEM1)</p>
              <h1>人体解剖与生理学复习中心</h1>
              <p>完整整合 KEATS Weeks 1–10 核心讲义、AP Revision Guide 高优先级考点与全部官方课后 SBA 真题，特别针对 12 月 10 日 CW3（Weeks 7–9）与 1 月 18 日 70% 期末统考强化。</p>
              <div class="btns">
                <a class="btn light" href="#cw3">立即进入 CW3 (Weeks 7–9) 限时模考</a>
                <a class="btn primary" href="#labs">打开 GHK 膜电位 & 血流仿真</a>
                <a class="btn" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.35)" href="#notes/anatomy">速查一等学位笔记</a>
              </div>
            </div>
            <div class="hero-box">
              <h3>官方考核权重与冲刺提醒</h3>
              <ul>
                <li><strong>CW3 (10%)</strong>：12 月 10 日截止 · 30 题 / 30 分钟（每题 60 秒！仅考 Weeks 7, 8, 9）</li>
                <li><strong>期末大考 (70%)</strong>：2027 年 1 月 18 日 · 2 小时线下监考 MCQ（覆盖 Weeks 1–10）</li>
                <li><strong>当前首轮进度</strong>：已掌握 <strong>${doneCount} / ${WEEKS.length}</strong> 周</li>
              </ul>
            </div>
          </section>
          <div class="grid-3">
            ${WEEKS.map((w) => `
              <a class="card" href="#week/${w.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.35rem">
                  <span class="tag" style="margin:0">Week ${w.num}</span>
                  ${w.cw3 ? '<span class="urgent-badge">CW3 必考</span>' : ""}
                  ${state.done[w.id] ? '<span class="done-pill">已掌握 ✓</span>' : ""}
                </div>
                <h3>${esc(w.title.replace(" [CW3 重点]", ""))}</h3>
                <p class="muted" style="margin:0 0 .45rem">${esc(w.english)}</p>
                <p style="font-size:.86rem;margin:0">${esc(w.goal)}</p>
              </a>
            `).join("")}
          </div>
        `;
      }

      function getAnatomyNoteSection(prefix) {
        const secs = window.KCLGetNoteSections ? window.KCLGetNoteSections("anatomy") : [];
        return secs.find((s) => s.title.startsWith(prefix)) || null;
      }

      function renderWeek(week) {
        const weekMcqs = OFFICIAL_MCQS.filter((m) => m.week === week.num);
        const idx = WEEKS.indexOf(week);
        const prev = WEEKS[idx - 1];
        const next = WEEKS[idx + 1];
        const decoderSec = getAnatomyNoteSection("0.");
        const weekSec = getAnatomyNoteSection(`Week ${week.num}:`);
        const drSec = week.num === 10 ? getAnatomyNoteSection("Dissection Room") : null;
        return subnav("week") + `
          <div class="week-layout">
            <aside class="week-nav">
              ${WEEKS.map((w) => `
                <a href="#week/${w.id}" ${w.id === week.id ? 'aria-current="page"' : ""}>
                  <span>W${w.num} · ${esc(w.title.slice(0, 7))}</span>
                  <span>${state.done[w.id] ? "✓" : (w.cw3 ? "" : "")}</span>
                </a>
              `).join("")}
            </aside>
            <div>
              <div class="card" style="margin-bottom:.9rem">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.6rem;align-items:center">
                  <div>
                    <p class="tag">Week ${week.num} · ${esc(week.english)}</p>
                    <h1 style="margin:0 0 .35rem;font-size:1.65rem">${esc(week.title)}</h1>
                    <p class="muted" style="margin:0">${esc(week.goal)}</p>
                  </div>
                  <label style="display:inline-flex;align-items:center;gap:.45rem;font-weight:800;cursor:pointer">
                    <input type="checkbox" data-week-done="${week.id}" ${state.done[week.id] ? "checked" : ""} style="width:1.1rem;height:1.1rem;accent-color:#be123c">
                    标记本周已掌握
                  </label>
                </div>
              </div>

              ${weekSec ? `
              <section class="bilingual-deep-wrap">
                <div class="bilingual-deep-head">
                  <div>
                    <strong> First-Class Bilingual Textbook Lecture · 本周中英双语教材级深度讲义与英文术语全解</strong>
                    <small>所有专业名词均标注 KCL 原版英文学术术语（English Term）+ 生理机制推导 + 临床定量计算</small>
                  </div>
                  <a href="#notes/anatomy">打开 A&amp;P 完整一等笔记 →</a>
                </div>
                ${decoderSec ? `
                <details class="bilingual-decoder-details">
                  <summary> Medical English Word-Root Decoder &amp; 12 Lethal Confusable Term Pairs（医学英文词根拆词表与 12 组必考易混英文词辨析）</summary>
                  <div class="bilingual-decoder-body">${decoderSec.html}</div>
                </details>` : ""}
                <div class="bilingual-lecture-sheet">
                  ${weekSec.html}
                  ${drSec ? `<hr style="border:0;border-top:1px solid #e2e8f0;margin:1.2rem 0">${drSec.html}` : ""}
                </div>
              </section>` : ""}

              <h2 style="margin:1.15rem 0 .65rem;font-size:1.22rem"> 本周核心知识点逐卡精讲（Point-by-Point Deep Bilingual Breakdown）</h2>
              ${week.points.map((p,index) => `
                <article class="point-box">
                  <h3>${esc(p.title)}</h3>
                  ${p.english ? `<p class="deep-point-subtitle" lang="en">${esc(p.english)}</p>` : ""}
                  <div class="deep-point-body">${window.KCLFigures?.html("anatomy/"+week.id+"/"+index) || ""}${window.KCLRenderMarkdownFragment ? window.KCLRenderMarkdownFragment(p.md) : esc(p.md || "")}</div>
                </article>
              `).join("")}

              <h2 style="margin:1.3rem 0 .65rem">本周 KEATS 官方配套 SBA 自测（${weekMcqs.length} 题）</h2>
              ${weekMcqs.map(renderMcqCard).join("")}

              <div class="btns" style="margin-top:1rem">
                ${prev ? `<a class="btn" href="#week/${prev.id}">← 上一周 (Week ${prev.num})</a>` : ""}
                ${next ? `<a class="btn primary" href="#week/${next.id}">下一周 (Week ${next.num}) →</a>` : `<a class="btn primary" href="#cw3">前往 CW3 限时冲刺 →</a>`}
                <a class="btn" href="#notes/anatomy">在全笔记中深读本周细则</a>
              </div>
            </div>
          </div>
        `;
      }

      function renderMcqCard(item) {
        const chosen = state.answers[item.id];
        const answered = chosen !== undefined;
        return `
          <article class="mcq-card" data-mcq="${esc(item.id)}">
            <div style="display:flex;justify-content:space-between;gap:.5rem;align-items:center;margin-bottom:.3rem">
              <span class="tag" style="margin:0">Week ${item.week} · ${esc(item.id)}</span>
              ${item.cw3 ? '<span class="urgent-badge">CW3 核心</span>' : ""}
            </div>
            <h3 style="font-size:1.02rem">${esc(item.q)}</h3>
            <div class="mcq-opts">
              ${item.opts.map((opt, idx) => {
                let cls = "mcq-opt";
                if (answered) {
                  if (idx === item.ans) cls += " correct";
                  else if (idx === chosen) cls += " wrong";
                }
                return `<button type="button" class="${cls}" data-mcq-pick="${idx}">${idx + 1}. ${esc(opt)}</button>`;
              }).join("")}
            </div>
            ${answered ? `<div class="mcq-exp"><strong>${chosen === item.ans ? "回答正确 ✓" : "回答有误 — 正确选项为 " + (item.ans + 1)}：</strong>${esc(item.exp)}</div>` : ""}
          </article>
        `;
      }

      function renderCw3() {
        const cw3Items = OFFICIAL_MCQS.filter((m) => m.cw3);
        const correctCount = cw3Items.filter((m) => state.answers[m.id] === m.ans).length;
        const doneCount = cw3Items.filter((m) => state.answers[m.id] !== undefined).length;
        return subnav("cw3") + `
          <div class="timer-bar">
            <div>
              <strong>CW3 模拟限时训练（Weeks 7, 8, 9：神经 + 心血管 + 血液血管）</strong>
              <span class="muted" style="margin-left:.6rem">已答 ${doneCount} / ${cw3Items.length} 题 · 正确 ${correctCount} 题</span>
            </div>
            <div class="btns">
              <span class="clock" id="cw3-clock">30:00</span>
              <button type="button" class="btn primary" id="cw3-start">开始 30 分钟倒计时</button>
              <button type="button" class="btn" id="cw3-reset">重置本组作答</button>
            </div>
          </div>
          ${cw3Items.map(renderMcqCard).join("")}
        `;
      }

      function renderBank() {
        const filtered = bankWeekFilter === "all"
          ? OFFICIAL_MCQS
          : bankWeekFilter === "wrong"
            ? OFFICIAL_MCQS.filter((m) => state.answers[m.id] !== undefined && state.answers[m.id] !== m.ans)
            : OFFICIAL_MCQS.filter((m) => String(m.week) === bankWeekFilter);

        const totalAns = OFFICIAL_MCQS.filter((m) => state.answers[m.id] !== undefined).length;
        const totalRight = OFFICIAL_MCQS.filter((m) => state.answers[m.id] === m.ans).length;
        const sbaBankSec = getAnatomyNoteSection("Official KEATS Lecture SBA");

        return subnav("bank") + `
          <div class="card" style="margin-bottom:1rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.8rem">
            <div>
              <h1 style="margin:0 0 .25rem;font-size:1.5rem">KEATS 官方课后 SBA 题库全集（Weeks 1–10）</h1>
              <p class="muted" style="margin:0">累计已练 ${totalAns} / ${OFFICIAL_MCQS.length} 题 · 正确率 ${totalAns ? Math.round(100 * totalRight / totalAns) : 0}%</p>
            </div>
            <div class="btns">
              <select id="bank-filter" class="btn" style="padding:.48rem .7rem">
                <option value="all" ${bankWeekFilter === "all" ? "selected" : ""}>全部周次 (${OFFICIAL_MCQS.length} 题)</option>
                <option value="wrong" ${bankWeekFilter === "wrong" ? "selected" : ""}>只看错题</option>
                ${WEEKS.map((w) => `<option value="${w.num}" ${bankWeekFilter === String(w.num) ? "selected" : ""}>Week ${w.num} · ${esc(w.title.slice(0, 8))}</option>`).join("")}
              </select>
              <button type="button" class="btn" id="bank-clear">清空答题记录</button>
            </div>
          </div>
          ${sbaBankSec ? `
          <section class="bilingual-deep-wrap" style="margin-top:0">
            <details class="bilingual-decoder-details">
              <summary> 展开全套 56 道 KEATS 官方英文原题题干与干扰项逐一排雷（Verbatim English SBA Stems &amp; Distractor Elimination）</summary>
              <div class="bilingual-lecture-sheet">${sbaBankSec.html}</div>
            </details>
          </section>` : ""}
          ${filtered.length ? filtered.map(renderMcqCard).join("") : '<div class="card"><p style="margin:0">当前筛选下暂无题目（错题已全部清空！）。</p></div>'}
        `;
      }

      function computeLabs() {
        const RT_F = 26.71; // mV at 37 C (310 K)
        const EK = RT_F * Math.log(labParams.ko / labParams.ki);
        const ENa = RT_F * Math.log(labParams.nao / labParams.nai);
        const ECl = -RT_F * Math.log(labParams.clo / labParams.cli);
        const num = labParams.ko + labParams.pnaRatio * labParams.nao + labParams.pclRatio * labParams.cli;
        const den = labParams.ki + labParams.pnaRatio * labParams.nai + labParams.pclRatio * labParams.clo;
        const Vm = RT_F * Math.log(num / den);

        const sv = Math.max(0, labParams.edv - labParams.esv);
        const ef = labParams.edv > 0 ? (100 * sv / labParams.edv) : 0;
        const co = (sv * labParams.hr) / 1000; // L/min
        const relR = 1 / Math.pow(labParams.radiusRatio, 4);
        const relFlow = Math.pow(labParams.radiusRatio, 4);
        const map = labParams.dbp + (labParams.sbp - labParams.dbp) / 3;

        const nfp = (labParams.pc - labParams.pif) - (labParams.pic - labParams.piif);
        return { EK, ENa, ECl, Vm, sv, ef, co, relR, relFlow, map, nfp };
      }

      function renderLabs() {
        const res = computeLabs();
        return subnav("labs") + `
          <h1 style="margin:0 0 .35rem;font-size:1.7rem">生物医学工程生理定量交互仿真实验室</h1>
          <p class="muted" style="margin:0 0 1.1rem">把 Week 7 GHK 膜电位方程、Week 8–9 心输出量与泊肃叶 $r^4$ 流阻定律、Week 9–10 Starling 滤过压变成可调参数模型，直观理解病理变化方向。</p>

          <section class="lab-card">
            <p class="tag">Lab 1 · Week 7 Nervous System (KEATS Hodgkin-Huxley / GHK Simulator)</p>
            <h2>Nernst 平衡电位与 Goldman-Hodgkin-Katz (GHK) 膜电位仿真器</h2>
            <div class="btns" style="margin:.55rem 0 .9rem">
              <button type="button" class="btn" data-ghk-preset="rest">正常静息态 (-70 mV)</button>
              <button type="button" class="btn" data-ghk-preset="ap">动作电位去极化峰值 (P_Na 暴增 20 倍)</button>
              <button type="button" class="btn" data-ghk-preset="hyperk">高钾血症 ([K⁺]ₒ = 9.5 mM)</button>
            </div>
            <div class="lab-split">
              <div>
                <div class="slider-row"><label><span>胞外钾 $[\\text{K}^+]_o$ (mM)</span><output id="out-ko">${labParams.ko}</output></label>
                  <input type="range" min="2" max="15" step="0.5" value="${labParams.ko}" data-lab="ko"></div>
                <div class="slider-row"><label><span>胞外钠 $[\\text{Na}^+]_o$ (mM)</span><output id="out-nao">${labParams.nao}</output></label>
                  <input type="range" min="80" max="180" step="5" value="${labParams.nao}" data-lab="nao"></div>
                <div class="slider-row"><label><span>相对钠通透率 $P_{\\text{Na}} / P_{\\text{K}}$</span><output id="out-pna">${labParams.pnaRatio}</output></label>
                  <input type="range" min="0.005" max="15" step="0.025" value="${labParams.pnaRatio}" data-lab="pnaRatio"></div>
              </div>
              <div>
                <div class="metric-grid">
                  <div class="metric"><small>GHK 膜电位 $V_m$</small><strong id="val-vm">${res.Vm.toFixed(1)} mV</strong></div>
                  <div class="metric"><small>钾平衡电位 $E_K$</small><strong id="val-ek">${res.EK.toFixed(1)} mV</strong></div>
                  <div class="metric"><small>钠平衡电位 $E_{\\text{Na}}$</small><strong id="val-ena">+${res.ENa.toFixed(1)} mV</strong></div>
                  <div class="metric"><small>氯平衡电位 $E_{\\text{Cl}}$</small><strong id="val-ecl">${res.ECl.toFixed(1)} mV</strong></div>
                </div>
                <p class="muted" style="margin:.7rem 0 0" id="ghk-state-note">
                  ${res.Vm > 0 ? " 当前膜电位已反极化（Overshoot > 0 mV），处于动作电位锋电位区！" : res.Vm > -60 ? " 膜处于去极化接近阈电位（-55 mV）状态！" : "✓ 膜处于稳定负静息电位区间，主要由高钾通透性主导。"}
                </p>
              </div>
            </div>
          </section>

          <section class="lab-card">
            <p class="tag">Lab 2 · Weeks 8 & 9 Cardiovascular Haemodynamics</p>
            <h2>心输出量（SV / EF / CO）、平均动脉压 MAP 与泊肃叶 $r^4$ 阻力仿真</h2>
            <div class="lab-split">
              <div>
                <div class="slider-row"><label><span>舒张末期容积 EDV (mL)</span><output id="out-edv">${labParams.edv}</output></label>
                  <input type="range" min="60" max="180" step="5" value="${labParams.edv}" data-lab="edv"></div>
                <div class="slider-row"><label><span>收缩末期容积 ESV (mL)</span><output id="out-esv">${labParams.esv}</output></label>
                  <input type="range" min="20" max="120" step="5" value="${labParams.esv}" data-lab="esv"></div>
                <div class="slider-row"><label><span>心率 HR (bpm)</span><output id="out-hr">${labParams.hr}</output></label>
                  <input type="range" min="40" max="180" step="2" value="${labParams.hr}" data-lab="hr"></div>
                <div class="slider-row"><label><span>微动脉相对半径 $r / r_0$</span><output id="out-rad">${labParams.radiusRatio.toFixed(2)}×</output></label>
                  <input type="range" min="0.5" max="1.5" step="0.05" value="${labParams.radiusRatio}" data-lab="radiusRatio"></div>
              </div>
              <div>
                <div class="metric-grid">
                  <div class="metric"><small>每搏输出量 SV</small><strong id="val-sv">${res.sv} mL</strong></div>
                  <div class="metric"><small>射血分数 EF</small><strong id="val-ef">${res.ef.toFixed(1)}%</strong></div>
                  <div class="metric"><small>心输出量 CO</small><strong id="val-co">${res.co.toFixed(2)} L/min</strong></div>
                  <div class="metric"><small>相对流阻 $R/R_0 \\propto 1/r^4$</small><strong id="val-relr">${res.relR.toFixed(2)}×</strong></div>
                  <div class="metric"><small>定压相对流量 $Q/Q_0 \\propto r^4$</small><strong id="val-relq">${res.relFlow.toFixed(2)}×</strong></div>
                  <div class="metric"><small>120/80 下 MAP</small><strong id="val-map">${res.map.toFixed(1)} mmHg</strong></div>
                </div>
              </div>
            </div>
          </section>

          <section class="lab-card">
            <p class="tag">Lab 3 · Weeks 9 & 10 Starling Forces & Glomerular Filtration</p>
            <h2>毛细血管与肾小球净滤过压 $\\text{NFP} = (P_c - P_{if}) - (\\pi_c - \\pi_{if})$ 计算器</h2>
            <div class="btns" style="margin:.5rem 0 .85rem">
              <button type="button" class="btn" data-nfp-preset="art">体循环毛细血管动脉端 (+10 mmHg 滤过)</button>
              <button type="button" class="btn" data-nfp-preset="ven">体循环毛细血管静脉端 (-9 mmHg 重吸收)</button>
              <button type="button" class="btn" data-nfp-preset="glom">肾小球滤过屏障 (P_GC=55, NFP=+10)</button>
              <button type="button" class="btn" data-nfp-preset="oedema">低白蛋白血症水肿 (π_c=14 mmHg)</button>
            </div>
            <div class="lab-split">
              <div>
                <div class="slider-row"><label><span>毛细血管静水压 $P_c$ (mmHg)</span><output id="out-pc">${labParams.pc}</output></label>
                  <input type="range" min="10" max="70" step="1" value="${labParams.pc}" data-lab="pc"></div>
                <div class="slider-row"><label><span>组织液/囊内静水压 $P_{if}$ (mmHg)</span><output id="out-pif">${labParams.pif}</output></label>
                  <input type="range" min="-3" max="25" step="1" value="${labParams.pif}" data-lab="pif"></div>
                <div class="slider-row"><label><span>血浆胶体渗透压 $\\pi_c$ (mmHg，白蛋白主导)</span><output id="out-pic">${labParams.pic}</output></label>
                  <input type="range" min="10" max="38" step="1" value="${labParams.pic}" data-lab="pic"></div>
              </div>
              <div>
                <div class="metric-grid">
                  <div class="metric"><small>净滤过压 NFP</small><strong id="val-nfp">${res.nfp >= 0 ? "+" : ""}${res.nfp.toFixed(1)} mmHg</strong></div>
                  <div class="metric"><small>流体移动方向</small><strong id="val-dir">${res.nfp > 0 ? "净滤过 Filtration →" : res.nfp < 0 ? "← 净重吸收 Reabsorption" : "动态平衡 0"}</strong></div>
                </div>
              </div>
            </div>
          </section>
        `;
      }

      function updateClock() {
        const el = dom.getElementById("cw3-clock");
        if (!el) return;
        if (!state.cw3End) { el.textContent = "30:00"; return; }
        const rem = Math.max(0, state.cw3End - Date.now());
        const m = String(Math.floor(rem / 60000)).padStart(2, "0");
        const s = String(Math.floor((rem % 60000) / 1000)).padStart(2, "0");
        el.textContent = `${m}:${s}`;
      }

      function route() {
        const [page, id] = locationView.hash.replace(/^#/, "").split("/");
        if (page === "week") {
          const wk = WEEKS.find((w) => w.id === id) || WEEKS[0];
          main.innerHTML = renderWeek(wk);
        } else if (page === "cw3") {
          main.innerHTML = renderCw3();
          updateClock();
        } else if (page === "labs") {
          main.innerHTML = renderLabs();
        } else if (page === "bank") {
          main.innerHTML = renderBank();
        } else {
          main.innerHTML = renderHome();
        }
        if (window.KCLTypesetElement) window.KCLTypesetElement(main);
      }

      dom.addEventListener("change", (e) => {
        const doneId = e.target.getAttribute?.("data-week-done");
        if (doneId) {
          state.done[doneId] = e.target.checked;
          saveState();
          route();
        }
        if (e.target.id === "bank-filter") {
          bankWeekFilter = e.target.value;
          route();
        }
      });

      dom.addEventListener("input", (e) => {
        const key = e.target.getAttribute?.("data-lab");
        if (!key) return;
        labParams[key] = Number(e.target.value);
        const res = computeLabs();
        const setTxt = (id, v) => { const n = dom.getElementById(id); if (n) n.textContent = v; };
        setTxt("out-ko", labParams.ko); setTxt("out-nao", labParams.nao); setTxt("out-pna", labParams.pnaRatio);
        setTxt("val-vm", res.Vm.toFixed(1) + " mV"); setTxt("val-ek", res.EK.toFixed(1) + " mV");
        setTxt("val-ena", "+" + res.ENa.toFixed(1) + " mV"); setTxt("val-ecl", res.ECl.toFixed(1) + " mV");
        setTxt("out-edv", labParams.edv); setTxt("out-esv", labParams.esv); setTxt("out-hr", labParams.hr);
        setTxt("out-rad", labParams.radiusRatio.toFixed(2) + "×");
        setTxt("val-sv", res.sv + " mL"); setTxt("val-ef", res.ef.toFixed(1) + "%"); setTxt("val-co", res.co.toFixed(2) + " L/min");
        setTxt("val-relr", res.relR.toFixed(2) + "×"); setTxt("val-relq", res.relFlow.toFixed(2) + "×");
        setTxt("out-pc", labParams.pc); setTxt("out-pif", labParams.pif); setTxt("out-pic", labParams.pic);
        setTxt("val-nfp", (res.nfp >= 0 ? "+" : "") + res.nfp.toFixed(1) + " mmHg");
        setTxt("val-dir", res.nfp > 0 ? "净滤过 Filtration →" : res.nfp < 0 ? "← 净重吸收 Reabsorption" : "动态平衡 0");
      });

      dom.addEventListener("click", (e) => {
        const pick = e.target.closest("[data-mcq-pick]");
        if (pick) {
          const card = pick.closest("[data-mcq]");
          const id = card.getAttribute("data-mcq");
          state.answers[id] = Number(pick.getAttribute("data-mcq-pick"));
          saveState();
          route();
          return;
        }
        const ghkP = e.target.closest("[data-ghk-preset]");
        if (ghkP) {
          const p = ghkP.getAttribute("data-ghk-preset");
          if (p === "rest") Object.assign(labParams, { ko: 4.5, nao: 145, pnaRatio: 0.025 });
          if (p === "ap") Object.assign(labParams, { ko: 4.5, nao: 145, pnaRatio: 12.0 });
          if (p === "hyperk") Object.assign(labParams, { ko: 9.5, nao: 145, pnaRatio: 0.025 });
          route(); return;
        }
        const nfpP = e.target.closest("[data-nfp-preset]");
        if (nfpP) {
          const p = nfpP.getAttribute("data-nfp-preset");
          if (p === "art") Object.assign(labParams, { pc: 35, pif: 0, pic: 26, piif: 1 });
          if (p === "ven") Object.assign(labParams, { pc: 16, pif: 0, pic: 26, piif: 1 });
          if (p === "glom") Object.assign(labParams, { pc: 55, pif: 15, pic: 30, piif: 0 });
          if (p === "oedema") Object.assign(labParams, { pc: 35, pif: 0, pic: 14, piif: 1 });
          route(); return;
        }
        if (e.target.id === "cw3-start") {
          state.cw3End = Date.now() + 30 * 60 * 1000;
          saveState(); updateClock();
        }
        if (e.target.id === "cw3-reset") {
          for (const m of OFFICIAL_MCQS.filter((x) => x.cw3)) delete state.answers[m.id];
          state.cw3End = 0;
          saveState(); route();
        }
        if (e.target.id === "bank-clear") {
          state.answers = {};
          saveState(); route();
        }
      });

      setInterval(updateClock, 500);
      runtime.addEventListener("hashchange", route);
      route();
    }
  };
})();
