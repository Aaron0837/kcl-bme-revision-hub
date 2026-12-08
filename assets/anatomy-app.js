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
      goal: "掌握标准解剖姿势、三大切面、方位术语、正负反馈稳态，以及糖原/脂质/蛋白质四级结构。",
      points: [
        { title: "标准解剖学姿势与三大切面", body: "直立、平视、双足平放地面、双臂垂于体侧、前臂旋后掌心向前（Mouth closed 不是必需条件！）。正中矢状面（Midsagittal）经胸骨-脐-耻骨分左右；冠状面（Coronal）分前后；横断面（Transverse）分上下。", formula: "$\\text{Proximal (近端)} \\leftrightarrow \\text{Distal (远端)}$（例：踝部 Tarsal 在膝后腘窝 Popliteal 的 Distal 远端；肘前窝为 Cubital，颈后项区为 Nuchal）" },
        { title: "稳态（Homeostasis）正负反馈", body: "99% 生理调节为负反馈（体温、血糖、血压反射）。四大必背正反馈：分娩催产素（Oxytocin）宫缩、凝血与血小板聚集、排卵前 LH 峰、动作电位上升支 $\\text{Na}^+$ 通道再生性开放。", formula: "$\\text{pH} = -\\log_{10}[\\text{H}^+] \\quad (\\text{动脉血正常 pH } 7.35\\text{–}7.45)$" },
        { title: "碳水化合物、脂质与蛋白质", body: "糖原（Glycogen）是人体唯一自主合成的多糖（贮于肝与骨骼肌）。脂质区别于糖类的核心特征是氧氢比极低（lower O:H ratio），单位质量储能更高。蛋白质分一至四级结构（血红蛋白含 $2\\alpha+2\\beta$ 四亚基）。", formula: "$\\text{Carbohydrate } \\text{C}:\\text{H}:\\text{O} \\approx 1:2:1 \\quad \\text{vs} \\quad \\text{Lipid O:H } \\ll 1:2$" }
      ]
    },
    {
      id: "w2", num: 2, cw3: false, title: "细胞生物学与跨膜转运", english: "Cell Biology & Membrane Transport",
      goal: "区分原核与真核细胞器分工、DNA/mRNA 碱基互补配对，以及渗透张力与主动/被动转运。",
      points: [
        { title: "细胞器核心考点", body: "原核细胞无细胞核（No Nucleus，仅拟核 Nucleoid）。真核细胞核仁（Nucleolus）合成 rRNA 并组装核糖体（Ribosomes）；线粒体氧化磷酸化产 ATP；粗面内质网合成膜/分泌蛋白，滑面内质网合成类固醇并贮 $\\text{Ca}^{2+}$。", formula: "$\\text{DNA 互补: A}\\leftrightarrow\\text{T},\\ \\text{G}\\leftrightarrow\\text{C} \\quad | \\quad \\text{mRNA 转录: A}\\to\\text{U},\\ \\text{T}\\to\\text{A},\\ \\text{G}\\leftrightarrow\\text{C}$" },
        { title: "跨膜转运与红细胞渗透", body: "$\\text{Na}^+/\\text{K}^+\\text{-ATPase}$ 每耗 1 ATP 泵出 $3\\text{ Na}^+$、泵入 $2\\text{ K}^+$。红细胞在低渗液（Hypotonic）吸水溶血，在高渗液（Hypertonic）失水皱缩（Crenation）。", formula: "$3\\,\\text{Na}^+_{\\text{out}} : 2\\,\\text{K}^+_{\\text{in}} \\text{ per ATP hydrolysed}$" }
      ]
    },
    {
      id: "w3", num: 3, cw3: false, title: "骨骼系统与关节分类", english: "The Skeletal System & Joints",
      goal: "掌握骨复合材料力学、四类骨细胞起源与功能、长骨骺板生长及滑膜关节运动学。",
      points: [
        { title: "骨基质力学与破骨细胞起源", body: "I 型胶原纤维（Collagen fibres）提供抗拉韧性防碎裂；羟基磷灰石晶体提供抗压硬度。破骨细胞（Osteoclasts）与血细胞同源（单核-巨噬细胞系），具皱褶缘（Ruffled border），分泌盐酸（HCl）溶骨释钙！", formula: "$\\text{Osteoblasts (造骨沉积)} \\leftrightarrow \\text{Osteoclasts (HCl 溶骨吸收)}$" },
        { title: "长骨结构与关节活动度", body: "青春期身高突增靠透明软骨骺板（Epiphyseal plate）；两长骨在骨骺（Epiphysis）处构成关节。骨性结合（Synostosis）完全不动；膝关节含前/后交叉韧带（ACL/PCL）；足踝特有背屈与内翻（Dorsiflexion & Inversion），向后仰腰为过伸（Hyperextension）。", formula: "$\\text{活动度: Synostosis (不动)} < \\text{Symphysis (微动)} < \\text{Diarthrosis / Synovial (自由活动)}$" }
      ]
    },
    {
      id: "w4", num: 4, cw3: false, title: "肌肉系统与兴奋-收缩耦联", english: "The Muscular System & EC Coupling",
      goal: "掌握三级肌膜、肌节明暗带滑行规律、NMJ 接合褶 ACh 传递以及 Ca²⁺-肌钙蛋白与 ATP 横桥循环。",
      points: [
        { title: "肌膜包裹与肌束构型", body: "单根肌纤维包肌内膜（Endomysium），肌束包肌束膜（Perimysium），整肌包肌外膜（Epimysium）。固定端为起点（Origin），活动端为止点（Insertion）；两侧斜入中央肌腱称双羽状肌（Bipennate）；吹气吐水原动肌为颊肌（Buccinator）。", formula: "$\\text{Sarcomere (肌节: Z disc } \\to \\text{ Z disc)：收缩时 A 带不变，I 带与 H 带缩短！}$" },
        { title: "兴奋-收缩耦联与 ATP 作用", body: "ACh 受体集中在终板接合褶（Junctional folds）；T 小管 DHPR 激活肌浆网 RyR1 释放 $\\text{Ca}^{2+}$ 结合肌钙蛋白（Troponin），拉开原肌球蛋白。收缩前 ATP 必须先结合肌球蛋白头（Myosin head）水解蓄能，做功后新 ATP 结合使其解离（缺 ATP 致尸僵）。", formula: "$\\text{AP} \\to \\text{ACh (Junctional folds)} \\to \\text{DHPR/RyR1} \\to \\text{Ca}^{2+} + \\text{Troponin} \\to \\text{Myosin-Actin Power Stroke}$" }
      ]
    },
    {
      id: "w5", num: 5, cw3: false, title: "呼吸系统、肺容量与血气运输", english: "The Respiratory System",
      goal: "掌握气道解剖、II 型肺泡细胞表面活性物质、波义耳/查理气体定律、肺活量及 CO₂ 碳酸氢盐运输。",
      points: [
        { title: "气道结构与通气物理定律", body: "鼻中隔分左右鼻腔窝（Fossae），会厌（Epiglottis）守卫喉口，肺内形成支气管树（Bronchial tree）。II 型大肺泡细胞分泌表面活性物质（Surfactant）降表面张力防塌陷。吸气时肺内压必须低于大气压（波义耳定律），吸入气升温膨胀助充盈（查理定律）。", formula: "$P_{\\text{alveolar}} = \\frac{2T}{r} \\ (\\text{Laplace}), \\qquad P_1 V_1 = P_2 V_2 \\ (\\text{Boyle}), \\qquad \\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\ (\\text{Charles})$" },
        { title: "肺活量与血气 Bohr 效应", body: "肺活量 $\\text{VC} = \\text{TV} + \\text{IRV} + \\text{ERV} \\approx 4700\\text{ mL}$。70% $\\text{CO}_2$ 经碳酸（$\\text{H}_2\\text{CO}_3$）解离为 $\\text{HCO}_3^-$ 运输，故肺泡呼出的 $\\text{CO}_2$ 主要源自碳酸（Carbonic acid）。高温、高酸、高 $\\text{CO}_2$、2,3-DPG 使氧解离曲线右移（Bohr 效应）释氧。", formula: "$\\text{CO}_2 + \\text{H}_2\\text{O} \\xleftrightarrow{\\text{Carbonic anhydrase}} \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}^+ + \\text{HCO}_3^-$" }
      ]
    },
    {
      id: "w6", num: 6, cw3: false, title: "内分泌系统与血糖/血钙稳态", english: "The Endocrine System",
      goal: "区分下丘脑-前叶门脉系统与后叶神经束、膜受体 vs 核受体，以及胰腺/甲状腺 C 细胞激素调控。",
      points: [
        { title: "下丘脑-垂体前后叶双通路", body: "前叶经门脉受控合成 6 大肽类激素（FSH, LH, ACTH, TSH, Prolactin, GH；CRH 升 ACTH/皮质醇/血糖，不升甲状腺素 Thyroxine！）。后叶经下丘脑-垂体神经束释放催产素（Oxytocin）和 ADH（神经束损毁阻断 Oxytocin/ADH；ADH 受体缺陷致尿崩脱水 Dehydration）。", formula: "$\\text{TBG (甲状腺素结合球蛋白) 是血浆载体蛋白而非激素；Insulin 受体位于靶细胞质膜表面！}$" },
        { title: "胰腺与钙稳态", body: "胰腺（Pancreas）98% 为外分泌消化腺，仅 1–2% 为内分泌胰岛（$\\beta$ 细胞胰岛素降糖，$\\alpha$ 细胞胰高血糖素升糖）。甲状腺滤泡旁 C 细胞（C cells）分泌降钙素刺激骨钙沉积（Bone deposition），拮抗 PTH。", formula: "$\\text{High } [\\text{Ca}^{2+}] \\to \\text{Thyroid C cells (Calcitonin)} \\to \\text{Bone deposition} \\quad \\text{vs} \\quad \\text{Low } [\\text{Ca}^{2+}] \\to \\text{PTH}$" }
      ]
    },
    {
      id: "w7", num: 7, cw3: true, title: "神经系统、GHK 膜电位与脑神经 [CW3 重点]", english: "The Nervous System",
      goal: "CW3 核心周！精通中间神经元、6 种胶质细胞、郎飞结跳跃传导、Nernst/GHK 方程及交感/副交感受体。",
      points: [
        { title: "神经元、胶质细胞与跳跃传导", body: "神经整合主要由中间神经元（Interneurons）执行；成熟神经元胞体无中心粒（Centrioles）。CNS 抗感染吞噬靠小胶质细胞（Microglia），髓鞘由少突胶质细胞形成（PNS 为施万细胞）。电压门控离子通道密度最高在郎飞结（Nodes of Ranvier），仅在有髓纤维发生跳跃式传导（Saltatory conduction）。", formula: "$E_X = \\frac{RT}{zF}\\ln\\frac{[X]_o}{[X]_i}, \\qquad V_m = \\frac{RT}{F}\\ln\\left(\\frac{P_K[\\text{K}^+]_o + P_{Na}[\\text{Na}^+]_o + P_{Cl}[\\text{Cl}^-]_i}{P_K[\\text{K}^+]_i + P_{Na}[\\text{Na}^+]_i + P_{Cl}[\\text{Cl}^-]_o}\\right)$" },
        { title: "自主神经系统与 12 对脑神经", body: "交感（胸腰 T1–L2）节后释去甲肾上腺素作用于 $\\alpha_1, \\beta_1, \\beta_2$；副交感（脑骶 CN III, VII, IX, X, S2–S4，迷走神经 CN X 占 75%）节后释 ACh 作用于毒蕈碱 $M_2/M_3$ 受体。", formula: "$E_K \\approx -90\\text{ mV},\\quad V_{\\text{rest}} \\approx -70\\text{ mV},\\quad E_{\\text{Na}} \\approx +60\\text{ mV}$" }
      ]
    },
    {
      id: "w8", num: 8, cw3: true, title: "心血管系统、ECG 与心输出量计算 [CW3 重点]", english: "The Cardiovascular System",
      goal: "CW3 核心周！精通心腔瓣膜血流、电传导系统（排除腱索！）、ECG 异常判读与 SV/EF/CO 定量计算。",
      points: [
        { title: "心腔瓣膜与电传导系统", body: "右房经三尖瓣（Tricuspid）入右室；左房接收通常 4 条肺静脉（Four pulmonary veins），经二尖瓣（Mitral/Bicuspid）入左室。传导系统：SA 结 $\\to$ AV 结 $\\to$ 希氏束 $\\to$ 束支 $\\to$ 浦肯野纤维（腱索 Tendinous cords 是机械拉绳，不属于传导系统！）。若 SA 结受损，AV 结逸搏心率约 45 bpm 且 ECG 无 P 波！", formula: "$\\text{SV} = \\text{EDV} - \\text{ESV}, \\qquad \\text{EF} = \\frac{\\text{SV}}{\\text{EDV}}\\times 100\\%, \\qquad \\text{CO} = \\text{HR} \\times \\text{SV}$" },
        { title: "心动周期、心音与 Frank-Starling 定律", body: "P 波=心房去极化，QRS=心室去极化，T 波=心室复极化。S1 心音=房室瓣关闭，S2 心音=半月瓣关闭。前负荷 EDV 增大拉伸心肌增强搏出量（Frank-Starling 定律）；交感 $\\beta_1$ 升心率与收缩力，迷走 $M_2$ 降心率。", formula: "$\\text{例(官方 Q8.3): EDV}=90\\text{ mL},\\ \\text{ESV}=60\\text{ mL},\\ \\text{CO}=2.55\\text{ L/min} \\implies \\text{SV}=30\\text{ mL},\\ \\text{EF}=33\\%,\\ \\text{HR}=85\\text{ bpm}$" }
      ]
    },
    {
      id: "w9", num: 9, cw3: true, title: "血液、血管与泊肃叶血流动力学 [CW3 重点]", english: "Blood & Blood Vessels",
      goal: "CW3 核心周！精通血浆蛋白/血清定义、造血与凝血、头颈动脉、静脉容量血管及 Poiseuille / Starling 方程。",
      points: [
        { title: "血液成分、抗体与血清", body: "全血细胞生成称造血（Haemopoiesis）。血浆白蛋白维持胶体渗透压 $\\pi_c$；抗体属于 $\\gamma$-球蛋白（Gamma globulins）；血清（Serum）= 血浆减去纤维蛋白原等凝血蛋白（Clotting proteins）！", formula: "$\\text{MAP} \\approx \\text{DBP} + \\frac{1}{3}(\\text{SBP} - \\text{DBP}) = \\text{CO} \\times \\text{TPR}$" },
        { title: "血管分工与泊肃叶四次方定律", body: "头颈部主供血动脉为颈总动脉（Common carotid artery）。微动脉（Arterioles）决定外周阻力 TPR；静脉（Veins）容纳全身 ~65% 血液（容量血管）！", formula: "$R = \\frac{8\\eta L}{\\pi r^4}, \\qquad Q = \\frac{\\Delta P \\pi r^4}{8\\eta L}, \\qquad \\text{NFP} = (P_c - P_{if}) - (\\pi_c - \\pi_{if})$" }
      ]
    },
    {
      id: "w10", num: 10, cw3: false, title: "泌尿系统、肾单位滤过与逆流倍增", english: "The Urinary System",
      goal: "掌握肾被膜层次、肾内动脉分支序列、肾小体组成、GFR 滤过压及髓袢逆流倍增与 RAAS/ADH 调控。",
      points: [
        { title: "肾脏层次、血管树与肾小体", body: "最紧贴肾皮质的是纤维囊（Fibrous capsule）。动脉序列：肾动脉 $\\to$ 段 $\\to$ 叶间 $\\to$ 弓状动脉（Arcuate，紧接进入小叶间之前！） $\\to$ 小叶间 $\\to$ 入球微动脉（Afferent arterioles，每肾约 100 万条，数量最多！） $\\to$ 肾小球毛细血管球（Glomerulus） $\\to$ 出球微动脉。肾小球 + 肾小囊 = 肾小体（Renal corpuscle）。", formula: "$\\text{NFP}_{\\text{glom}} = P_{GC}(55) - P_{BC}(15) - \\pi_{GC}(30) \\approx +10\\text{ mmHg} \\implies \\text{GFR} \\approx 125\\text{ mL/min}$" },
        { title: "分段重吸收与激素水盐调节", body: "PCT 重吸收 65% 水盐与 100% 葡萄糖；髓袢降支透水、升支粗段 NKCC2 泵盐不透水建立髓质高渗；醛固酮保钠排钾，ADH 插入 AQP2 水通道浓缩尿液，ANP 排钠利尿。", formula: "$C_x = \\frac{U_x \\cdot \\dot{V}}{P_x} \\quad (C_{\\text{inulin}} = \\text{GFR})$" }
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
          <a href="#cw3" ${active === "cw3" ? 'aria-current="page"' : ""}>🔥 CW3 限时冲刺 (Weeks 7–9)</a>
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
                  <span>${state.done[w.id] ? "✓" : (w.cw3 ? "🔥" : "")}</span>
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
                    <strong>📖 First-Class Bilingual Textbook Lecture · 本周中英双语教材级深度讲义与英文术语全解</strong>
                    <small>所有专业名词均标注 KCL 原版英文学术术语（English Term）+ 生理机制推导 + 临床定量计算</small>
                  </div>
                  <a href="#notes/anatomy">打开 A&amp;P 完整一等笔记 →</a>
                </div>
                ${decoderSec ? `
                <details class="bilingual-decoder-details">
                  <summary>🔤 Medical English Word-Root Decoder &amp; 12 Lethal Confusable Term Pairs（医学英文词根拆词表与 12 组必考易混英文词辨析）</summary>
                  <div class="bilingual-decoder-body">${decoderSec.html}</div>
                </details>` : ""}
                <div class="bilingual-lecture-sheet">
                  ${weekSec.html}
                  ${drSec ? `<hr style="border:0;border-top:1px solid #e2e8f0;margin:1.2rem 0">${drSec.html}` : ""}
                </div>
              </section>` : ""}

              <h2 style="margin:1.15rem 0 .65rem;font-size:1.22rem">⚡ 高频核心公式与速记卡片（Quick Formula Cards）</h2>
              ${week.points.map((p) => `
                <article class="point-box">
                  <h3>${esc(p.title)}</h3>
                  <p style="margin:0">${p.body}</p>
                  <div class="formula-strip">${p.formula}</div>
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
              <summary>📄 展开全套 56 道 KEATS 官方英文原题题干与干扰项逐一排雷（Verbatim English SBA Stems &amp; Distractor Elimination）</summary>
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
                  ${res.Vm > 0 ? "⚡ 当前膜电位已反极化（Overshoot > 0 mV），处于动作电位锋电位区！" : res.Vm > -60 ? "⚠️ 膜处于去极化接近阈电位（-55 mV）状态！" : "✓ 膜处于稳定负静息电位区间，主要由高钾通透性主导。"}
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
