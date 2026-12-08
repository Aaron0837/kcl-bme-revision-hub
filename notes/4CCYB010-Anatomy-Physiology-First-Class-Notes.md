# 4CCYB010 Introduction to Human Anatomy & Physiology — 一等学位（First-Class Honours）全系统精讲与官方题库解析

> **Module Code**: `4CCYB010` (`2026–27 SEM1`, 15 Credits)
> **Module Lead**: Prof. Kawal Rhode (School of Biomedical Engineering & Imaging Sciences, KCL)
> **Target Grade**: **First-Class Honours (70%+ / 冲刺 90%+)**
> **关键节点**：**`Coursework 3` 在线 SBA 测试（10%，12 月 10 日截止，30 题 / 30 分钟，考 Weeks 7, 8, 9）** · **期末考试（70%，2027 年 1 月 18 日，2 小时，考 Weeks 1–10）**

---

## 0. `Coursework 3`（Weeks 7–9：神经 + 心血管 + 血液血管）60 秒极速速查表

> `CW3` 共 30 道五选一最佳选择题（SBA MCQs），限时 **30 分钟（每题仅 60 秒）**！考试做题时用 `Ctrl + F` 在本节秒查定量公式、神经胶质细胞、脑神经、心电图与血流动力学参数！

### 0.1 神经电生理核心定量公式（Nernst & GHK 方程 — Week 7 核心）
1. **能斯特平衡电位（Nernst Equation，$37^\circ\text{C} = 310\text{ K}$）**：
   $$
   E_X = \frac{RT}{zF}\ln\left(\frac{[X]_o}{[X]_i}\right) \approx \frac{61.5\text{ mV}}{z}\log_{10}\left(\frac{[X]_o}{[X]_i}\right)
   $$
   - 典型哺乳动物神经元离子分布与平衡电位：
     - **$\text{K}^+$**：胞内高（$\sim 140\text{–}150\text{ mM}$）、胞外低（$\sim 4\text{–}5\text{ mM}$） $\implies \mathbf{E_K \approx -90\text{ mV}}$（决定静息膜电位的主导离子！胞外高钾血症 Hyperkalaemia 会使 $E_K$ 变没那么负，导致静息膜**去极化**！）。
     - **$\text{Na}^+$**：胞外高（$\sim 145\text{ mM}$）、胞内低（$\sim 12\text{–}15\text{ mM}$） $\implies \mathbf{E_{\text{Na}} \approx +60\text{ mV}}$（决定动作电位去极化锋电位峰值！）。
     - **$\text{Cl}^-$**（注意价态 $z = -1$，内外比值倒置！）：胞外高（$\sim 110\text{ mM}$）、胞内低（$\sim 10\text{ mM}$） $\implies \mathbf{E_{\text{Cl}} \approx -65\text{ to }-70\text{ mV}}$（打开 $\text{Cl}^-$ 通道如 $\text{GABA}_A$ 产生超极化/钳制抑制性突触后电位 IPSP）。
     - **$\text{Ca}^{2+}$**（$z = +2$）：胞外 $\sim 1\text{–}2\text{ mM}$，胞内极低 $\sim 10^{-4}\text{ mM}$ $\implies \mathbf{E_{\text{Ca}} \approx +120\text{ to }+130\text{ mV}}$。
2. **高盛-霍奇金-卡茨静息膜电位方程（Goldman-Hodgkin-Katz, GHK Equation）**：
   $$
   V_m = \frac{RT}{F}\ln\left(\frac{P_{\text{K}}[\text{K}^+]_o + P_{\text{Na}}[\text{Na}^+]_o + P_{\text{Cl}}[\text{Cl}^-]_i}{P_{\text{K}}[\text{K}^+]_i + P_{\text{Na}}[\text{Na}^+]_i + P_{\text{Cl}}[\text{Cl}^-]_o}\right)
   $$
   - **必考陷阱**：注意 $\text{Cl}^-$ 带负电，因此分子上放的是**胞内 $[\text{Cl}^-]_i$**，分母放**胞外 $[\text{Cl}^-]_o$**（与阳离子恰好相反）！静息态 $P_{\text{K}} \gg P_{\text{Na}}$（约 $40:1$），故静息电位 $V_{\text{rest}} \approx -70\text{ mV}$（略高于 $E_K = -90\text{ mV}$，因为有少量 $\text{Na}^+$ 漏入，靠 $\text{Na}^+/\text{K}^+\text{-ATPase}$ **每消耗 1 ATP 泵出 $3\text{ Na}^+$、泵入 $2\text{ K}^+$** 维持稳态梯度）。

### 0.2 中枢 vs 外周 6 种神经胶质细胞（Neuroglia）一表秒杀
| 胶质细胞英文名 | 所属系统 | 核心生理功能（SBA 题眼关键词！） |
| :--- | :---: | :--- |
| **Astrocytes（星形胶质细胞）** | CNS | 数目最多；诱导并维持**血脑屏障（Blood-Brain Barrier, BBB）**、缓冲胞外 $\text{K}^+$ 与回收谷氨酸、形成胶质瘢痕 |
| **Oligodendrocytes（少突胶质细胞）** | CNS | 在 **CNS 中包绕多根轴突形成髓鞘（Myelin sheath）**（多发性硬化症 MS 自身免疫受损靶点） |
| **Microglia（小胶质细胞）** | CNS | **CNS 驻留巨噬细胞**（单核吞噬系统起源），**抗感染、吞噬病原体与坏死细胞碎片**（官方 MCQ 7.4 原题！） |
| **Ependymal cells（室管膜细胞）** | CNS | 衬于脑室与脊髓中央管，参与**产生并驱动脑脊液（CSF）流动**（脉络丛 Choroid plexus） |
| **Schwann cells（施万细胞）** | PNS | 在 **PNS 中形成髓鞘**（1 个施万细胞只包绕 1 段轴突节间 Internode）并辅助外周神经再生 |
| **Satellite cells（卫星细胞）** | PNS | 包围 PNS 神经节（Ganglia）内神经元胞体，调节微环境化学稳态 |

### 0.3 12 对脑神经（Cranial Nerves I – XII）速查矩阵
| 编号 | 英文名称（中文） | 性质 (S/M/B) | 核心支配与临床考点 |
| :---: | :--- | :---: | :--- |
| **CN I** | Olfactory（嗅神经） | S | 嗅觉（穿过筛板 Cribriform plate） |
| **CN II** | Optic（视神经） | S | 视觉传入（经视神经管 Optic canal 至视交叉） |
| **CN III** | Oculomotor（动眼神经） | M | 4 条眼外肌、提上睑肌 + **副交感缩瞳（瞳孔括约肌）与晶状体变凸调节** |
| **CN IV** | Trochlear（滑车神经） | M | **上斜肌（Superior oblique）**（唯一从脑干背侧穿出的脑神经） |
| **CN V** | Trigeminal（三叉神经 V1/V2/V3） | B | 面部痛温触觉传入 + **咀嚼肌（Mastication，V3 下颌支）**运动 |
| **CN VI** | Abducens（展神经） | M | **外直肌（Lateral rectus）**（眼球外展） |
| **CN VII** | Facial（面神经） | B | **面部表情肌** + 舌前 2/3 味觉 + 副交感泪腺/颌下腺/舌下腺分泌 |
| **CN VIII** | Vestibulocochlear（前庭蜗神经） | S | 前庭平衡觉 + 耳蜗听觉 |
| **CN IX** | Glossopharyngeal（舌咽神经） | B | 舌后 1/3 味觉与感觉、**颈动脉窦压力/化学感受器传入**、副交感腮腺分泌 |
| **CN X** | Vagus（迷走神经） | B | **人体最长、分布最广的副交感神经（占副交感纤维 75%+）**：降心率、促胃肠蠕动、咽喉发声吞咽 |
| **CN XI** | Accessory（副神经） | M | **胸锁乳突肌（Sternocleidomastoid）与斜方肌（Trapezius）**（转头与耸肩） |
| **CN XII** | Hypoglossal（舌下神经） | M | 舌内肌与舌外肌运动（伸舌偏向患侧） |
*(助记词：1–12 名称 `Oh Oh Oh To Touch And Feel Very Green Vegetables AH`；感觉/运动/混合性质 `Some Say Marry Money But My Brother Says Big Brains Matter More`)*

### 0.4 心血管与血流动力学核心公式与心电图（Weeks 8 & 9 秒算表）
1. **心输出量与射血分数（官方 MCQ 8.3 必考计算！）**：
   $$
   \text{SV} = \text{EDV} - \text{ESV}, \qquad \text{EF} = \frac{\text{SV}}{\text{EDV}} \times 100\%, \qquad \text{CO} = \text{HR} \times \text{SV}
   $$
   - *正常成人静息参考值*：$\text{EDV} \approx 120\text{–}130\text{ mL}$，$\text{ESV} \approx 50\text{–}60\text{ mL} \implies \text{SV} \approx 70\text{ mL}$，$\text{EF} \approx 54\%\text{–}60\%$，$\text{HR} \approx 70\text{–}75\text{ bpm} \implies \text{CO} \approx 5.0\text{ L/min}$。
2. **平均动脉压（MAP）与泊肃叶流体阻力定律（Poiseuille's Law）**：
   $$
   \text{PP (脉压)} = \text{SBP} - \text{DBP}, \qquad \text{MAP} \approx \text{DBP} + \frac{1}{3}(\text{SBP} - \text{DBP}) = \text{CO} \times \text{TPR}
   $$
   $$
   R = \frac{8 \eta L}{\pi r^4}, \qquad Q = \frac{\Delta P}{R} = \frac{\Delta P \pi r^4}{8 \eta L}
   $$
   - **生医黄金考点**：阻力与血管半径的**四次方成反比**（$R \propto 1/r^4$）！**微动脉（Arterioles）**富含平滑肌，是全身**外周阻力（TPR）的主要决定部位（阻力血管）**；半径收缩一半（$r \to r/2$），流阻暴增 **$16$ 倍**！而**静脉（Veins）**顺应性最大，容纳全身约 **$60\%\text{–}65\%$ 的血容量（容量血管 Capacitance vessels，官方 MCQ 9.5 原题！）**。
3. **毛细血管 Starling 滤过/重吸收净压方程**：
   $$
   \text{NFP} = (P_c - P_{if}) - (\pi_c - \pi_{if})
   $$
   - 动脉端 $P_c \approx 35\text{ mmHg} > \pi_c \approx 25\text{–}28\text{ mmHg} \implies \text{NFP} > 0$（净滤过出血管 Filtration）；静脉端 $P_c \approx 15\text{–}17\text{ mmHg} < \pi_c \implies \text{NFP} < 0$（约 85% 液体重吸收回血管 Reabsorption，剩余约 15% 即每日 $\sim 3\text{ L}$ 由**淋巴管系统**回流至锁骨下静脉！血浆**白蛋白 Albumin** 是维持血浆胶体渗透压 $\pi_c$ 的最主要蛋白，肝硬化/肾病低白蛋白血症会导致组织水肿 Oedema！）。
4. **心电图（ECG）波形、心音与传导系统对照表**：
   - **传导序列与固有频率**：**窦房结 SA Node（右心房上腔静脉口，$60\text{–}100\text{ bpm}$ 正常起搏点）** $\to$ 心房肌 + **房室结 AV Node（延搁约 $100\text{ ms}$，保证心房先排空再心室收缩；若 SA 结受损，AV 结接管产生 $40\text{–}50\text{ bpm}$ 交界性逸搏心律且 **ECG 无 P 波**——官方 MCQ 8.4 原题！）** $\to$ 希氏束（AV Bundle / Bundle of His，房室间唯一电传导通路） $\to$ 左右束支 $\to$ **浦肯野纤维（Purkinje fibres，传导速度最快 $\sim 4\text{ m/s}$，若接管起搏仅 $20\text{–}40\text{ bpm}$）**。*（注意：腱索 Tendinous cords / Chordae tendineae 是拉住房室瓣防止反流的胶原纤维索，**不属于**电传导系统——官方 MCQ 8.1 原题！）*
   - **ECG 三大波**：**P 波** = 心房去极化（Atrial depolarization）；**QRS 波群** = 心室去极化（Ventricular depolarization，心房复极被掩盖其中）；**T 波** = 心室复极化（Ventricular repolarization）；**PR 间期**（$0.12\text{–}0.20\text{ s}$）延长提示房室传导阻滞（Heart block）；**ST 段**抬高/压低提示心肌缺血或心梗（MI）。
   - **心音与瓣膜开闭**：**第一心音 S1（"Lub"）** = 心室收缩初**房室瓣（右三尖瓣 Tricuspid + 左二尖瓣 Mitral/Bicuspid）关闭**（进入等容收缩期，此时 4 个瓣膜全关！）；**第二心音 S2（"Dub"）** = 心室舒张初**半月瓣（主动脉瓣 Aortic + 肺动脉瓣 Pulmonary）关闭**（进入等容舒张期，4 个瓣膜再次全关！）。

---

## 1. 全课程 10 周逐系统一等学位深度考点精讲（ aligned with `AP Revision Guide` ）

### Week 1: Anatomical Terminology, Homeostasis & Molecules of Life
1. **标准解剖学姿势（Anatomical Position — MCQ 1a.1）**：直立、双眼平视前方、双足平放地面（无需强制双脚完全并拢或刻意闭紧嘴，但**前臂必须旋后 Supinated 使掌心向前**，双臂自然垂于体侧！**Mouth closed 不是必需定义项**！）。
2. **解剖方位与切面（Planes & Directions — MCQ 1a.2–1a.8）**：
   - **切面**：**矢状面（Sagittal）** 分左右（通过胸骨、脐、耻骨联合正中线为**正中矢状面 Midsagittal**）；**冠状面/额状面（Coronal / Frontal）** 分前后；**横断面/水平面（Transverse / Horizontal / Axial）** 分上下（CT/MRI 标准轴位片）。
   - **肢体远近端**：**Proximal（近端）** 靠近肢体根部，**Distal（远端）** 远离肢体根部（例：**跗部踝区 Tarsal** 在 **腘窝膝后区 Popliteal** 的 **Distal 远端**！）。
   - **高频体表分区名词**：`Cephalic`（头）、`Nuchal`（项/颈后部 — MCQ 1a.8）、`Axillary`（腋窝）、`Brachial`（上臂）、`Cubital / Antecubital`（肘前窝静脉采血处 — MCQ 1a.7）、`Carpal`（腕）、`Palmar`（掌）、`Femoral`（大腿）、`Patellar`（膝前）/`Popliteal`（膝后）、`Crural`（小腿前）、`Sural`（小腿肚）、`Tarsal`（踝）、`Plantar`（足底）。
3. **稳态（Homeostasis）与反馈环路**：
   - **负反馈（Negative Feedback，占 99%）**：输出反向抵消刺激以维持设定点（体温调节、血糖胰岛素/胰高血糖素、血压压力感受器反射）。
   - **正反馈（Positive Feedback，仅少数爆发性生理过程）**：输出自我放大直至事件终结——**四大经典例子**：① 分娩催产素（Oxytocin）宫缩循环；② **排卵前 LH 峰**；③ **凝血级联与血小板聚集**；④ **动作电位上升支电压门控 $\text{Na}^+$ 通道再生性开放**！
4. **生命大分子（Molecules of Life — MCQ 1b.1–1b.2）**：
   - **碳水化合物**：$\text{C}:\text{H}:\text{O} \approx 1:2:1$；**人体唯一自行合成的储能多糖是糖原（Glycogen，贮存于肝与骨骼肌）**（淀粉 Starch 和纤维素 Cellulose 是植物多糖；胆固醇是固醇脂质！）。
   - **脂质（Lipids）**：疏水，**与碳水化合物最本质的元素比例区别是氧氢比极低（A much lower ratio of oxygen to hydrogen，MCQ 1b.2）**，故相同质量氧化释放能量超过糖类两倍；包括甘油三酯、**两亲性磷脂（构成细胞膜双分子层）**、类固醇（胆固醇为皮质醇/性激素前体）及前列腺素（花生四烯酸衍生物）。
   - **蛋白质四级结构**：一级（氨基酸肽键序列）$\to$ 二级（氢键维持 $\alpha$-螺旋与 $\beta$-折叠）$\to$ 三级（二硫键、疏水作用维持单条多肽三维折叠）$\to$ 四级（多条亚基组装，如**血红蛋白 Haemoglobin = $2\alpha + 2\beta$ 四亚基 + 4 个含 $\text{Fe}^{2+}$ 血红素基团**）。

---

### Week 2: Cell Biology — 细胞器、跨膜转运与遗传信息流
1. **原核 vs 真核与细胞器分工（MCQ 2.1–2.3）**：
   - **原核细胞（Prokaryotes，如细菌）没有核膜包被的细胞核（No true Nucleus，只有拟核区 Nucleoid）**，但有质膜、染色体 DNA 和核糖体。
   - **核仁（Nucleolus）**：细胞核内致密区，**合成 rRNA 并组装核糖体亚基（Ribosomes are made in the nucleolus，MCQ 2.3）**！
   - **粗面内质网（Rough ER）** 合成膜蛋白与分泌蛋白；**滑面内质网（Smooth ER）** 合成脂质/类固醇激素、肝脏解毒、**肌浆网贮存 $\text{Ca}^{2+}$**；**高尔基体（Golgi apparatus）** 糖基化修饰、分拣打包囊泡；**线粒体（Mitochondria）** 有氧呼吸氧化磷酸化产 ATP（自带环状 mtDNA）；**溶酶体（Lysosomes）** 酸性水解酶消化异物与自噬；**过氧化物酶体（Peroxisomes）** 氧化脂肪酸并用过氧化氢酶分解 $\text{H}_2\text{O}_2$。
2. **碱基互补配对铁律（MCQ 2.4–2.5 必拿分！）**：
   - **DNA 互补链**：`A <-> T`，`G <-> C`（例：`ATGCAT` 的互补 DNA 为 **`TACGTA`**）。
   - **转录生成互补 mRNA 链**：RNA 中用尿嘧啶 **`U` 替代 `T`**（`A -> U`，`T -> A`，`G <-> C`；故模板 `ATGCAT` 转录出的互补 mRNA 为 **`UACGUA`**！）。
3. **跨膜物质转运（Membrane Transport）**：
   - **被动转运（不耗 ATP，顺电化学梯度）**：简单扩散（$\text{O}_2, \text{CO}_2$, 类固醇）、通道/载体易化扩散（GLUT 葡萄糖转运体）、**渗透（Osmosis）**：红细胞置于**低渗液（Hypotonic）**吸水膨胀溶血（Haemolysis），置于**高渗液（Hypertonic）**失水皱缩（Crenation），$0.9\%\ \text{NaCl}$ 为等渗生理盐水。
   - **主动转运（逆梯度）**：初级主动转运直接水解 ATP（$\text{Na}^+/\text{K}^+$ 泵、肌浆网 SERCA $\text{Ca}^{2+}$ 泵、胃壁细胞 $\text{H}^+/\text{K}^+$ 泵）；次级主动转运利用 $\text{Na}^+$ 顺梯度回流势能同向/反向偶联（如肾小管/小肠 **SGLT** $\text{Na}^+$-葡萄糖同向转运体）。

---

### Week 3: The Skeletal System — 骨组织学、骨重塑与关节生物力学
1. **骨基质与四类骨细胞（MCQ 3.1–3.5）**：
   - **复合生物材料力学本质**：**有机相（约 1/3，主要是 I 型胶原纤维 Collagen fibres）赋予骨韧性与抗拉抗冲击能力，防止脆性碎裂（儿童骨胶原丰富故跳下不易震碎 — MCQ 3.4 原题！）**；**无机相（约 2/3，羟基磷灰石晶体 Hydroxyapatite $\text{Ca}_{10}(\text{PO}_4)_6(\text{OH})_2$）赋予骨抗压硬度**！
   - **四类骨细胞谱系**：
     - `Osteogenic (osteoprogenitor) cells`：骨膜/骨内膜间充质干细胞 $\to$ 分化为 **`Osteoblasts`（成骨细胞：分泌类骨质造骨，促进骨沉积）** $\to$ 被包埋入骨陷窝（Lacunae）成熟为 **`Osteocytes`（骨细胞：通过骨小管 Canaliculi 感知机械应力变化）**。
     - **`Osteoclasts`（破骨细胞 — MCQ 3.1 & 3.3）**：**起源于骨髓造血干细胞单核-巨噬细胞系（与血细胞 Blood cells 同源，绝非成骨细胞分化而来！）**；多核巨细胞，贴骨面形成**皱褶缘（Ruffled border）**，分泌**盐酸（$\text{HCl}$）溶解无机钙盐**并分泌蛋白酶降解胶原，执行骨吸收（Bone resorption）释放血钙！
   - **长骨结构**：骨干 `Diaphysis`、两端的**骨骺 `Epiphysis`（长骨与相邻骨构成关节相接处 — MCQ 3.5）**、干骺端 `Metaphysis`；青春期身高突增源于透明软骨构成的**骺板（Epiphyseal growth plate — MCQ 3.2）**软骨细胞增殖肥大与软骨内成骨（成年闭合后留骺线 Epiphyseal line）。
2. **中轴骨与附肢骨关键标志**：全身成人约 **206 块骨**；脊柱椎骨公式 **颈 7（C1 寰椎 Atlas 托颅无椎体、C2 枢椎 Axis 含齿突 Dens）、胸 12、腰 5、骶 5（融合为 1 块骶骨）、尾 4（融合）**。
3. **关节分类与特殊运动（MCQ 3.6–3.9）**：
   - **按活动度（由完全不动到最灵活）**：**骨性结合 `Synostosis`（骨缝彻底骨化融合，活动度最小 = 完全不动 — MCQ 3.6！）** $<$ 纤维连接 `Synarthrosis` $<$ 软骨连接/联合 `Amphiarthrosis / Symphysis`（如椎间盘、耻骨联合，微动） $<$ **滑膜关节 `Diarthrosis / Synovial joint`（自由活动，含关节软骨、滑膜腔滑液、关节囊与韧带）**。
   - **膝关节稳定性（MCQ 3.8）**：关节囊内含**前、后交叉韧带（Anterior & Posterior Cruciate Ligaments, ACL / PCL）**防止胫骨相对股骨前后移位，以及内、外侧半月板缓冲载荷。
   - **解剖学专有运动名词**：**足踝特有动作**：背屈 `Dorsiflexion`（勾脚尖）、跖屈 `Plantarflexion`（踩油门）、**内翻 `Inversion`**（足底朝内）与外翻 `Eversion`（MCQ 3.7）；腰部从直立向后仰超过解剖中立位称为脊柱**过伸 `Hyperextension`**（MCQ 3.9）；拇指对掌为 `Opposition`。

---

### Week 4: The Muscular System — 肌节滑行学说与兴奋-收缩耦联
1. **三级结缔组织鞘膜与肌束构筑（MCQ 4.1–4.4）**：
   - 单根肌纤维（肌细胞）外包疏松结缔组织 **`Endomysium`（肌内膜 — MCQ 4.1）** $\to$ 肌束（Fascicle）外包 **`Perimysium`（肌束膜）** $\to$ 整块肌肉外包 **`Epimysium`（肌外膜）**。
   - 附着于**相对固定骨端称为起点 `Origin`**（MCQ 4.3），附着于被牵拉活动骨端称为**止点 `Insertion`**；肌纤维从两侧斜向汇入中央肌腱呈羽毛状称为**双羽状肌 `Bipennate`（如股直肌 Rectus femoris — MCQ 4.2）**；颊部吹气/吐水原动肌为**颊肌 `Buccinator`**（MCQ 4.4）。
2. **肌节（Sarcomere）带纹变化规律（必考！）**：
   - **肌节（两相邻 Z 盘 Z-discs 之间的功能单位 — MCQ 4.5）**：
     - **A 带（暗带）** = 整根粗肌丝（Myosin 肌球蛋白）长度 $\implies$ **收缩时 A 带宽度永远保持不变！**
     - **I 带（明带，仅含细肌丝 Actin）** 与 **H 带（中央仅含粗肌丝无重叠区）** $\implies$ **收缩时细肌丝向 M 线滑入，I 带和 H 带均变短甚至消失，两 Z 盘靠近！**
3. **神经肌肉接头（NMJ）与兴奋-收缩耦联（EC Coupling — MCQ 4.6–4.8）8 步完整闭环**：
   1. 运动神经元动作电位传至轴突末梢 $\to$ 电压门控 $\text{Ca}^{2+}$ 通道开放，$\text{Ca}^{2+}$ 内流触发突触囊泡胞吐释放**乙酰胆碱（ACh）**；
   2. ACh 结合终板**接合褶（Junctional folds — MCQ 4.7）**上的烟碱型受体（nAChR，配体门控阳离子通道），$\text{Na}^+$ 内流产生终板电位（EPP）；
   3. 肌膜与 **T 小管（T-tubules）**暴发动作电位；
   4. T 小管上的电压感受器 **DHPR** 变构激活肌浆网终池（Terminal cisternae）上的 **RyR1 钙释放通道**，大量 $\text{Ca}^{2+}$ 涌入肌浆；
   5. **$\text{Ca}^{2+}$ 结合到细肌丝的肌钙蛋白 `Troponin`（具体为 Troponin C 亚基 — MCQ 4.8！）** $\to$ 拉开**原肌球蛋白 `Tropomyosin`**，暴露肌动蛋白（Actin）上的横桥结合位点；
   6. **横桥循环（Cross-bridge cycle）与 ATP 的双重角色（MCQ 4.6）**：
      - 收缩前**粗肌丝肌球蛋白头部（Myosin head）结合并水解 ATP** 为 $\text{ADP} + \text{P}_i$ 进入高能蓄力构象（Cocked state） $\to$ 结合 Actin 并释放 $\text{P}_i$ 触发**做功冲程（Power stroke）**拉动细肌丝 $\to$ **必须有新一分子 ATP 结合到 Myosin head 上，横桥才能与 Actin 解离**（死后 ATP 耗竭无法解离即形成**尸僵 Rigor mortis**！） $\to$ **SERCA 钙泵**耗能将 $\text{Ca}^{2+}$ 泵回肌浆网实现舒张。
4. **三类肌肉组织核心对比**：
   - **骨骼肌**：横纹、多核位于边缘、随意躯体神经支配、最快；
   - **心肌**：横纹、单核（偶双核）居中、分支状通过**闰盘（Intercalated discs：含缝隙连接 Gap junctions 电同步 + 桥粒 Desmosomes 抗拉）**连成功能合胞体、平台期长**绝不发生强直收缩（No tetanus）**；
   - **平滑肌**：无横纹、梭形单核、无肌钙蛋白（靠**钙调蛋白 Calmodulin 激活肌球蛋白轻链激酶 MLCK** 磷酸化横桥！）、自主神经与体液调节、能耗极低可持续紧张。

---

### Week 5: The Respiratory System — 通气力学、肺容量与血气运输
1. **呼吸道解剖与肺泡细胞（MCQ 5.1, 5.5–5.7）**：
   - 鼻中隔将鼻腔分为左右**鼻腔窝 `Nasal fossae`**（MCQ 5.1）；吞咽时软骨瓣**会厌 `Epiglottis`** 盖住喉口防止食物误入气管（MCQ 5.5）；肺内各级支气管分支构成**支气管树 `Bronchial tree`**（MCQ 5.6；传导区至终末细支气管，无气体交换，构成解剖无效腔 $\sim 150\text{ mL}$；呼吸区从呼吸性细支气管至肺泡管、肺泡囊）。
   - **两类肺泡上皮细胞**：**I 型肺泡细胞（Squamous alveolar cells）** 占表面积 95%，极薄构成气血屏障；**II 型肺泡细胞（Great alveolar cells — MCQ 5.7）** 分泌磷脂-蛋白混合物**肺表面活性物质（Surfactant）**，降低肺泡液面表面张力 $T$（由拉普拉斯定律 $P = \frac{2T}{r}$ 防止小肺泡塌陷；早产儿缺乏导致新生儿呼吸窘迫综合征 NRDS！）。
2. **呼吸气体定律与压力梯度（MCQ 5.3, 5.8）**：
   - **波义耳定律（Boyle's Law，$P_1 V_1 = P_2 V_2$）**：膈肌与肋间外肌收缩 $\to$ 胸廓容积增大 $\to$ 胸膜腔负压更负 $\to$ **肺内压（Intrapulmonary / Intra-alveolar pressure）降至低于外界大气压（Atmospheric pressure — MCQ 5.8）**，空气流入肺部！（平静呼气为弹性回缩被动过程）。
   - **查理定律（Charles's Law，$V \propto T$）**：吸入冷空气在呼吸道被加温至 $37^\circ\text{C}$ 发生热膨胀，辅助充盈肺泡（MCQ 5.3 原题！）。
   - **道尔顿分压定律（Dalton's Law）** 与 **亨利溶解定律（Henry's Law）**：气体扩散速率正比于分压差与溶解度（$\text{CO}_2$ 水溶性约为 $\text{O}_2$ 的 $20$ 倍！）。
3. **肺容量与肺活量公式（Spirometry — MCQ 5.2 必背数值顺序！）**：
   - 四大基础容积：潮气量 $\text{TV} \approx 500\text{ mL}$；补吸气量 $\text{IRV} \approx 3000\text{ mL}$；补呼气量 $\text{ERV} \approx 1200\text{ mL}$；残气量 $\text{RV} \approx 1300\text{ mL}$（肺量计无法直接测出 RV！）。
   - 四大组合容量：
     - **肺活量 $\text{VC} = \text{TV} + \text{IRV} + \text{ERV} \approx 4700\text{ mL}$**（高于任何单一基础容积 — MCQ 5.2！）；
     - 功能残气量 $\text{FRC} = \text{ERV} + \text{RV} \approx 2500\text{ mL}$；吸气容量 $\text{IC} = \text{TV} + \text{IRV}$；**肺总量 $\text{TLC} = \text{VC} + \text{RV} \approx 6000\text{ mL}$**。
4. **$\text{O}_2$ 与 $\text{CO}_2$ 血液运输及 Bohr 效应（MCQ 5.4）**：
   - **$\text{O}_2$ 运输**：$98.5\%$ 结合于 Hb（氧合血红蛋白 $\text{HbO}_2$，S 形协同结合曲线），$1.5\%$ 物理溶解。**曲线右移释放更多 $\text{O}_2$ 给运动组织（Bohr Effect 助记词 `CADET, face Right!`）**：**C**$\text{O}_2 \uparrow$、**A**cid ($\text{H}^+ \uparrow / \text{pH} \downarrow$)、**2,3-D**PG $\uparrow$、**E**xercise、**T**emperature $\uparrow$！
   - **$\text{CO}_2$ 运输三种形式与肺泡呼出来源（MCQ 5.4 原题！）**：
     - **$70\%$ 以碳酸氢根 $\text{HCO}_3^-$ 形式运输**（红细胞内碳酸酐酶 Carbonic anhydrase 催化 $\text{CO}_2 + \text{H}_2\text{O} \rightleftharpoons \mathbf{\text{H}_2\text{CO}_3\ (\text{Carbonic acid})} \rightleftharpoons \text{H}^+ + \text{HCO}_3^-$，伴随 $\text{Cl}^-$ 转移 Chloride shift；到肺部反应逆转，**扩散入肺泡呼出的绝大多数 $\text{CO}_2$ 来自碳酸 Carbonic acid 解离**！）；$23\%$ 结合珠蛋白氨基成氨甲酰血红蛋白（Carbaminohaemoglobin，注意别和一氧化碳中毒的碳氧血红蛋白 Carboxyhaemoglobin 混淆！）；$7\%$ 物理溶解。

---

### Week 6: The Endocrine System — 下丘脑-垂体轴、激素受体与血糖/血钙稳态
1. **激素化学分类与受体定位（MCQ 6.4–6.5）**：
   - **水溶性肽类/蛋白质激素与儿茶酚胺（如胰岛素 Insulin、胰高血糖素、垂体激素、肾上腺素）**：无法直接穿过脂双层，**受体位于靶细胞质膜表面（on the target cell membrane — MCQ 6.5！）**，通过 G 蛋白 / 酪氨酸激酶激活 `cAMP`、$\text{IP}_3/\text{Ca}^{2+}$ 第二信使快速起效。
   - **脂溶性类固醇激素（皮质醇、醛固酮、性激素）与甲状腺激素（$T_3/T_4$）**：血液中需结合转运球蛋白（如**甲状腺素结合球蛋白 TBG — 注意 TBG 是肝脏合成的血浆载体蛋白，不是激素！MCQ 6.4 原题！**），自由穿膜结合**胞质或细胞核内受体**，直接调控基因转录。
2. **下丘脑-垂体两大解剖通路（MCQ 6.1–6.3 极高频考点！）**：
   - **腺垂体（前叶 Adenohypophysis）— 下丘脑-垂体门脉系统（Hypophyseal portal blood vessels）**：
     - 下丘脑分泌释放/抑制激素经血液门脉刺激前叶自行合成并分泌 **6 大激素（`FLAT PiG`）**：`FSH`、`LH`、`ACTH`（促肾上腺皮质激素）、`TSH / Thyrotropin`（促甲状腺激素）、`Prolactin`（催乳素，受下丘脑多巴胺 PIH 抑制）、`GH`（生长激素）。*（注意 MCQ 6.2：ACTH、FSH、TSH、Prolactin 全是前叶肽类激素，唯独 **Thyroxine $T_4$** 是甲状腺滤泡细胞分泌的含碘氨基酸衍生物！注意 MCQ 6.1：CRH $\to$ ACTH $\to$ 肾上腺束状带分泌皮质醇 Cortisol / 皮质酮 Corticosterone $\to$ 升血糖 Glucose，**唯独不会升高甲状腺素 Thyroxine**！）*
   - **神经垂体（后叶 Neurohypophysis）— 下丘脑-垂体神经束（Hypothalamo-hypophyseal nerve tract）**：
     - 后叶**自身不合成任何激素**！只储存并由轴突末梢释放下丘脑视上核/室旁核神经元合成的 **2 种神经肽**：**催产素（Oxytocin）** 和 **抗利尿激素（ADH / Vasopressin）**。因此**切断下丘脑-垂体神经束会导致 Oxytocin 与 ADH 无法释放（MCQ 6.3 原题！）**，而前叶激素不受神经束切断的直接阻断；若肾集合管 **ADH 受体缺陷**（肾性尿崩症 Nephrogenic diabetes insipidus），水重吸收丧失，排出大量低渗尿导致严重**脱水（Dehydration — MCQ 6.6 原题！注意不是糖尿病 Diabetes mellitus！）**。
3. **混杂外分泌/内分泌腺体与血钙、血糖双向拮抗（MCQ 6.7–6.8）**：
   - **胰腺（Pancreas — MCQ 6.7）**：**98%–99% 为外分泌腺泡（分泌消化酶入十二指肠），仅 1%–2% 为内分泌胰岛（Islets of Langerhans）**！胰岛 $\alpha$ 细胞分泌**胰高血糖素（Glucagon，促糖原分解与糖异生升血糖）**，$\beta$ 细胞分泌**胰岛素（Insulin，促 GLUT4 上膜摄取葡萄糖、促糖原/脂肪合成降血糖；1 型糖尿病为自身免疫破坏 $\beta$ 细胞缺乏胰岛素，2 型为靶组织胰岛素抵抗）**，$\delta$ 细胞分泌生长抑素。
   - **血钙双向调节**：甲状腺滤泡旁细胞（**Parafollicular C cells — MCQ 6.8 原题！**）在高血钙时分泌**降钙素（Calcitonin）**，抑制破骨细胞并刺激成骨细胞**促进骨钙沉积（Bone deposition）**；甲状旁腺主细胞在低血钙时分泌 **PTH**（激活破骨细胞溶骨 + 促肾重吸收钙排磷 + 促肾活化骨化三醇 Vitamin $\text{D}_3$ 促肠道吸钙）。

---

### Weeks 7, 8 & 9: 神经、心血管与血液系统深度补充（配合第 0 节速查表）
1. **神经元结构与跳跃式传导（Week 7 — MCQ 7.1–7.5）**：
   - 中枢神经整合功能主要由占神经元总数 ~90% 的**中间神经元（Interneurons — MCQ 7.1）**完成（传入 `Afferent/Sensory`，传出 `Efferent/Motor`）。
   - 成熟神经元丧失有丝分裂能力，**胞体（Soma）缺乏中心体/中心粒（Centrioles — MCQ 7.3）**，但富含粗面内质网尼氏体（Nissl bodies）、核糖体及老年脂褐素（Lipofuscin）。
   - **有髓神经纤维（Myelinated fibres）**的髓鞘节间绝缘降电容，**电压门控 $\text{Na}^+/\text{K}^+$ 通道密度最高处集中在裸露的郎飞结（Nodes of Ranvier — MCQ 7.2，以及轴丘触发区 Trigger zone）**，局部电流从一个郎飞结跳到下一个郎飞结再生动作电位，即**跳跃式传导（Saltatory conduction — MCQ 7.5，仅发生于有髓神经纤维，速度高达 $100\text{–}120\text{ m/s}$！）**。
2. **心脏腔室瓣膜血流路径与自主神经调控（Week 8 — MCQ 8.1–8.5）**：
   - **完整血液循环闭环**：上下腔静脉 + 冠状窦 $\to$ **右心房** $\xrightarrow{\text{三尖瓣 Tricuspid valve (MCQ 8.2)}}$ **右心室** $\xrightarrow{\text{肺动脉瓣 Pulmonary valve}}$ 肺动脉干（携带静脉血！） $\to$ 肺毛细血管氧合 $\to$ **左、右共 4 条肺静脉（Four pulmonary veins，携带动脉血！— MCQ 8.5）** $\to$ **左心房** $\xrightarrow{\text{二尖瓣 Mitral / Bicuspid valve}}$ **左心室**（心肌壁最厚，约右室 3 倍，因为体循环阻力远高于肺循环！） $\xrightarrow{\text{主动脉瓣 Aortic valve}}$ 升主动脉（根部主动脉窦发出左、右冠状动脉，在**心室舒张期**灌注心肌最充分！）。
   - **Frank-Starling 心定律**：在生理范围内，舒张末期容积（EDV，前负荷 Preload）越大，心肌初长度越接近最适重叠长度，下一次收缩搏出量（SV）越强，自动使左右心室输出量严格匹配。
   - **自主神经调节**：交感去甲肾上腺素激活心肌 **$\beta_1$ 受体**（正性变时 Chronotropic $\text{HR}\uparrow$ + 正性变力 Inotropic 收缩力 $\uparrow$）；副交感迷走神经 ACh 激活窦房结 **$M_2$ 受体**（开 $\text{K}^+$ 通道超极化，负性变时 $\text{HR}\downarrow$）。
3. **血液成分、止血凝血与血型系统（Week 9 — MCQ 9.1–9.5）**：
   - **血浆（Plasma，55%） vs 血清（Serum — MCQ 9.3）**：血浆含白蛋白（60%，维持胶体渗透压）、球蛋白（36%，其中 **$\gamma$-球蛋白 Gamma globulins 即免疫球蛋白抗体 Antibodies — MCQ 9.1！**）及纤维蛋白原（Fibrinogen，4%）；**血清 = 血液凝固后析出的血浆减去纤维蛋白原等凝血蛋白（Plasma minus clotting proteins — MCQ 9.3）**！
   - **造血（Haemopoiesis / Haematopoiesis — MCQ 9.2）**：所有有形成分（红细胞、白细胞、血小板）均由红骨髓多能造血干细胞生成（别与血红蛋白 Haemoglobin、溶血 Haemolysis、止血 Haemostasis、咯血 Haemoptysis 拼写混淆！）。
   - **白细胞丰度口诀**（`Never Let Monkeys Eat Bananas`）：中性粒细胞 `Neutrophils` (60–70%，急性细菌吞噬) $>$ 淋巴细胞 `Lymphocytes` (25–33%，T/B/NK 特异性免疫) $>$ 单核细胞 `Monocytes` (3–8%，出血管变巨噬细胞) $>$ 嗜酸性粒细胞 `Eosinophils` (2–4%，抗寄生虫与过敏) $>$ 嗜碱性粒细胞 `Basophils` (<1%，释放组胺与肝素)。
   - **头颈部主供血动脉**：**颈总动脉（Common carotid artery — MCQ 9.4）**（以及锁骨下动脉发出的椎动脉供应后脑；肱动脉 Brachial 为上肢测血压动脉，腘动脉 Popliteal 在膝后）。
   - **ABO 与 Rh 输血相容原则**：红细胞膜表面带 **抗原（Agglutinogens A/B/D）**，血浆含天然相对 **抗体（Agglutinins anti-A/anti-B）**。输血核心看**供血者红细胞抗原不能被受血者血浆抗体凝集**：**$\text{O Rh}^-$（无 A/B/D 抗原）为万能供红细胞者**；**$\text{AB Rh}^+$（血浆无 anti-A/anti-B/anti-D）为万能受血者**。$\text{Rh}^-$ 母亲怀第二胎 $\text{Rh}^+$ 胎儿若未注射抗 D 免疫球蛋白（RhoGAM）会发生新生儿溶血病（HDN）。

---

### Week 10: The Urinary System — 肾单位解剖、肾小球滤过与逆流倍增机制
1. **肾脏包膜层次、血管树与肾单位构成（MCQ 10.1–10.5 必考解剖序列！）**：
   - **肾被膜由内向外（紧贴肾皮质到最外层 — MCQ 10.2）**：**纤维囊 `Fibrous capsule`（直接紧贴肾皮质表面！）** $\to$ 肾周脂肪囊 `Perirenal fat capsule` $\to$ 肾筋膜 `Renal fascia` $\to$ 肾旁脂肪（腹膜后器官 Retroperitoneal，仅前面覆壁腹膜 Parietal peritoneum）。
   - **肾动脉入肾分级路径（一字不差背熟 — MCQ 10.3 & 10.5！）**：
     `Renal artery`（肾动脉） $\to$ `Segmental`（段动脉） $\to$ `Interlobar`（叶间动脉，穿肾柱） $\to$ **`Arcuate arteries`（弓状动脉，行于皮髓质交界，紧接在进入小叶间动脉之前 — MCQ 10.5！）** $\to$ `Cortical radiate / Interlobular arteries`（小叶间动脉） $\to$ **`Afferent arterioles`（入球微动脉，每侧肾约 100–120 万条，与肾单位一一对应，数量远多于弓状动脉、肾锥体、肾小盏乃至汇合多个肾单位的集合管 — MCQ 10.3！）** $\to$ **`Glomerulus`（肾小球毛细血管球 — MCQ 10.1）** $\to$ **`Efferent arteriole`（出球微动脉——人体罕见的动脉端门脉毛细血管床，两端都是微动脉！）** $\to$ 管周毛细血管 `Peritubular capillaries`（皮质肾单位）或 **直小血管 `Vasa recta`**（近髓肾单位 Juxtamedullary nephrons，占 15%，维持髓质高渗梯度！）。
   - **肾小体（Renal corpuscle — MCQ 10.4）** $=$ **肾小球（Glomerulus） $+$ 鲍曼氏囊/肾小囊（Glomerular / Bowman's capsule）**；**肾单位（Nephron）** $=$ 肾小体 $+$ 肾小管（近端小管 PCT $\to$ 髓袢/肾单位袢 Nephron loop / Loop of Henle $\to$ 远端小管 DCT；多个 DCT 汇入一条集合管 Collecting duct）。
2. **肾小球滤过率（GFR）与自身调节**：
   - 三层滤过屏障：有孔内皮细胞 $+$ 负电荷基底膜（阻挡带负电的血浆白蛋白！） $+$ **足细胞（Podocytes）裂孔隔膜**。
   - $\text{NFP} = P_{GC}(55) - P_{BC}(15) - \pi_{GC}(30) \approx +10\text{ mmHg}$；正常双肾 **$\text{GFR} \approx 125\text{ mL/min} = 180\text{ L/day}$**（其中 99% 被肾小管重吸收，每日终尿仅 $1\text{–}2\text{ L}$！）。
   - 在 $\text{MAP} \in [80, 180]\text{ mmHg}$ 内靠 **肌源性机制（Myogenic）** 与 **管球反馈（Tubuloglomerular feedback：致密斑 Macula densa 感受 NaCl 流量调节入球微动脉舒缩）** 维持 GFR 恒定。
3. **分段重吸收、髓袢逆流倍增与 RAAS / ADH / ANP 激素调控**：
   - **近端曲小管（PCT，微绒毛刷状缘）**：重吸收的绝对主力——重吸收 **~65% 水与 $\text{Na}^+$，以及 100% 的葡萄糖与氨基酸**（当血糖超过肾糖阈 $\sim 180\text{ mg/dL} = 10\text{ mM}$ 时 SGLT 转运体饱和，出现糖尿 Glycosuria！）。
   - **亨利氏袢（Loop of Henle）逆流倍增器（Countercurrent Multiplier）**：
     - **降支细段**：**对水高度通透**（AQP1），对溶质几乎不通透 $\implies$ 管液一路浓缩至髓质深部 $1200\text{ mOsm/L}$；
     - **升支粗段**：**对水完全不通透**，通过 **NKCC2（$\text{Na}^+\text{-K}^+\text{-2Cl}^-$ 同向转运体，袢利尿剂呋塞米 Furosemide 靶点！）** 主动将盐泵入髓质间质，流出液变为低渗（$\sim 100\text{ mOsm/L}$）。
   - **三大肾脏调控激素矩阵**：
     - **RAAS 系统**：血压/肾灌注下降 $\to$ 近球细胞分泌**肾素（Renin）** $\to$ 血管紧张素原变为 Ang I $\xrightarrow{\text{肺血管内皮 ACE 酶}}$ **Ang II**（强烈缩血管、缩出球微动脉保 GFR、促口渴） $\to$ 刺激肾上腺球状带分泌**醛固酮（Aldosterone）** $\to$ 作用于远曲小管后段与集合管主细胞 **“保钠保水排钾”（重吸收 $\text{Na}^+$ 与水，分泌 $\text{K}^+$ 和 $\text{H}^+$）**。
     - **抗利尿激素（ADH / Vasopressin）**：血浆渗透压升高 $\to$ 下丘脑后叶释放 ADH $\to$ 促使集合管主细胞顶膜插入**水通道蛋白-2（Aquaporin-2, AQP2）**，利用髓质高渗梯度大量重吸收纯水，排出浓缩高渗尿。
     - **心房钠尿肽（ANP）**：血容量过多牵拉心房肌分泌 $\to$ 舒张入球微动脉升 GFR、抑制肾素/醛固酮/ADH $\to$ **排钠利尿降血压**。
   - **肾清除率公式（Renal Clearance）**：$C_x = \frac{U_x \cdot \dot{V}}{P_x}$（菊粉 Inulin 既不重吸收也不分泌，$C_{\text{inulin}} = \text{GFR}$；临床用肌酐 Creatinine 近似估算 eGFR；对氨基马尿酸 PAH 完全分泌，$C_{\text{PAH}} \approx \text{有效肾血浆流量 ERPF}$）。

---

## 2. KEATS 官方课后全部 56 道 SBA 真题答案与命题点速核索引（Lectures 1a – 10）

> 以下完整汇总 Prof. Kawal Rhode 在 KEATS 发布的全部 11 套官方课后 MCQ PDF（共 56 题）标准答案与秒杀题眼，可直接用于考前突击自测：

- **Week 1a (Terminology, 8 Qs)**：`1a.1 -> 4` (Mouth closed 非解剖姿势必需)；`1a.2 -> 4` (Tarsal 位于 Popliteal 的 Distal)；`1a.3 -> 5` (胸骨-脐-耻骨正中线为 Midsagittal)；`1a.4 -> 3` (颅脑水平切面 Transverse)；`1a.5 -> 1` (头颈正中侧剖 Sagittal)；`1a.6 -> 2` (胸腔双肺正剖 Coronal)；`1a.7 -> 5` (肘前窝 Cubital)；`1a.8 -> 5` (颈后项区 Nuchal)。
- **Week 1b (Molecules of Life, 2 Qs)**：`1b.1 -> 2` (人体唯一合成多糖 Glycogen)；`1b.2 -> 4` (脂质区别于糖类：Lower ratio of oxygen to hydrogen)。
- **Week 2 (Cell Biology, 5 Qs)**：`2.1 -> 1` (原核细胞无 Nucleus)；`2.2 -> 4` (线粒体 Produce energy)；`2.3 -> 1` (核糖体在 Nucleolus 合成)；`2.4 -> 1` (`ATGCAT` 互补 DNA 为 `TACGTA`)；`2.5 -> 3` (`ATGCAT` 互补 mRNA 为 `UACGUA`)。
- **Week 3 (Skeletal System, 9 Qs)**：`3.1 -> 5` (破骨细胞 Osteoclasts 具皱褶缘分泌 HCl)；`3.2 -> 4` (青春期长高在 Epiphyseal plate)；`3.3 -> 3` (破骨细胞与血细胞 Blood cells 同源)；`3.4 -> 4` (抗震防碎靠胶原纤维 Collagen fibres)；`3.5 -> 5` (长骨关节相接在骨骺 Epiphysis)；`3.6 -> 2` (活动度最小/不动为骨性结合 Synostosis)；`3.7 -> 1` (足特有动作 Dorsiflexion & inversion)；`3.8 -> 4` (交叉韧带 ACL/PCL 在膝关节 Knee)；`3.9 -> 2` (腰向后仰为过伸 Hyperextension)。
- **Week 4 (Muscular System, 8 Qs)**：`4.1 -> 2` (单根肌纤维外包肌内膜 Endomysium)；`4.2 -> 2` (双侧斜入肌腱为双羽状肌 Bipennate)；`4.3 -> 1` (固定附着端为起点 Origin)；`4.4 -> 2` (吐水吹气靠颊肌 Buccinator)；`4.5 -> 3` (Z 盘到 Z 盘功能单位为肌节 Sarcomere)；`4.6 -> 2` (收缩前 ATP 结合到肌球蛋白头 Myosin head)；`4.7 -> 5` (ACh 受体集中在终板接合褶 Junctional folds)；`4.8 -> 4` ($\text{Ca}^{2+}$ 结合到肌钙蛋白 Troponin)。
- **Week 5 (Respiratory System, 8 Qs)**：`5.1 -> 3` (鼻中隔分左右鼻腔窝 Fossae)；`5.2 -> 5` (列项中数值最大为肺活量 Vital capacity)；`5.3 -> 2` (吸气升温膨胀依查理定律 Charles's law)；`5.4 -> 4` (扩散入肺泡的大部分 $\text{CO}_2$ 直接源自碳酸 Carbonic acid)；`5.5 -> 3` (守卫喉上口为会厌 Epiglottis)；`5.6 -> 2` (肺内气道分支称支气管树 Bronchial tree)；`5.7 -> 5` (II 型大肺泡细胞分泌表面活性物质 Surfactant fluid)；`5.8 -> 2` (吸气需肺内压低于大气压 Atmospheric pressure)。
- **Week 6 (Endocrine System, 8 Qs)**：`6.1 -> 2` (CRH 不会升高甲状腺素 Thyroxine)；`6.2 -> 4` (Thyroxine 非垂体前叶肽类激素)；`6.3 -> 1` (下丘脑-垂体神经束损毁阻断后叶释放 Oxytocin)；`6.4 -> 3` (Thyroxine-binding globulin 是血浆转运蛋白而非激素)；`6.5 -> 3` (胰岛素受体位于靶细胞膜上 on target cell membrane)；`6.6 -> 3` (ADH 受体缺陷导致尿崩脱水 Dehydration)；`6.7 -> 4` (胰腺 Pancreas 外分泌组织远多于内分泌胰岛)；`6.8 -> 3` (甲状腺滤泡旁 C cells 分泌降钙素促骨沉积)。
- **Week 7 (Nervous System — CW3 重点, 5 Qs)**：`7.1 -> 5` (神经整合主要靠中间神经元 Interneurons)；`7.2 -> 3` (电压门控通道密度最高在郎飞结 Nodes of Ranvier)；`7.3 -> 4` (成熟神经元胞体无中心粒 Centrioles)；`7.4 -> 1` (CNS 抗感染免疫胶质细胞为小胶质细胞 Microglia)；`7.5 -> 4` (跳跃传导仅发生于有髓神经纤维 in myelinated nerve fibres)。
- **Week 8 (Cardiovascular System — CW3 重点, 5 Qs)**：`8.1 -> 4` (腱索 Tendinous cords 不属于心脏电传导系统)；`8.2 -> 2` (右心房到右心室经三尖瓣 Tricuspid valve)；`8.3 -> 4` ($\text{EDV}=90,\ \text{ESV}=60,\ \text{CO}=2550\text{ mL/min} \implies \text{SV}=30\text{ mL},\ \text{EF}=30/90=33\%,\ \text{HR}=2550/30=85\text{ bpm}$)；`8.4 -> 1` ($\text{HR}=45\text{ bpm}$ 且无 P 波提示窦房结受损 Damage to SA node，由房室结逸搏接管)；`8.5 -> 4` (通常有 **4 条**肺静脉汇入左心房)。
- **Week 9 (Blood & Vessels — CW3 重点, 5 Qs)**：`9.1 -> 2` (抗体属于 $\gamma$-球蛋白 Gamma globulins)；`9.2 -> 3` (全血细胞生成称造血 Haemopoiesis)；`9.3 -> 3` (血清 = 血浆减去凝血蛋白 Clotting proteins)；`9.4 -> 1` (头颈主供血为颈总动脉 Common carotid artery)；`9.5 -> 3` (绝大部分血容量储存于静脉 Veins)。
- **Week 10 (Urinary System, 5 Qs)**：`10.1 -> 4` (肾单位内致密毛细血管球为肾小球 Glomerulus)；`10.2 -> 3` (最紧贴肾皮质的是纤维囊 Fibrous capsule)；`10.3 -> 4` (肾内数量最多的是入球微动脉 Afferent arterioles，~100 万条/肾)；`10.4 -> 2` (肾小球+肾小囊构成肾小体 Renal corpuscle)；`10.5 -> 2` (进入小叶间动脉前刚流经弓状动脉 Arcuate arteries)。
