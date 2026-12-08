# 4CCYB090 Computational Statistics & Semester 2 Modules — 一等学位先修与开卷机考全笔记

> **Primary Module**: `4CCYB090` Computational Statistics (`2026–27 SEM2`, 15 Credits — KEATS 全 10 章课件与 6 套历年真题已上线！)
> **Lecturers**: Prof. Andrew King & Dr. Elsa-Marie Otoo
> **Also Covered**: Semester 2 其余 3 门必修课先修核心框架：`4CCYB020` (Electrical & Electronic Engineering) · `4CCYB062` (Mechanics for BME) · `4MBI0001` (CAD & PCB Design for BME)

---

## 0. `4CCYB090` Computational Statistics 官方双轨考核机制（KEATS 2026–27 核准）

| 考核部分 | 权重 | 时长与日期 | 形式与开闭卷规则 | 核心考察内容 |
| :--- | :---: | :--- | :--- | :--- |
| **`001 Coursework 1` (Practical Exam)** | **50%** | 1.5 小时（2027 年 5 月 3 日） | **线下机房 MATLAB 开卷机考（Open-Book Lab Exam）**，严禁远程与迟交、严禁 AI | 全 10 章统计方法的 **MATLAB 代码实现、检验选择、绘图与结果解读**（无手算题） |
| **Period 2 Written Exam** | **50%** | 1.5 小时（Exam Period 2，2027 年 5 月） | **线下纸笔闭卷笔试（Written Paper Exam）** | 全 10 章统计概念原理、手算混淆矩阵/ROC/置信区间/假设检验选择与实验设计（无 MATLAB 代码题） |

---

## 1. `4CCYB090` 假设检验选法终极决策树（Chapter 7 核心 — 机考与笔试每年必考！）

遇到任何两组或单组生物医学数据比较题，严格按以下 **三步黄金流程** 选方法（写错参数/非参数类别会直接丢掉整道大题一半分数！）：

1. **第一步：检验正态性（Normality Check）**
   - 对单样本看样本本身；**对配对样本（Paired data，如同一批患者服药前后、同一批心脏 MRI 两种算法测量）必须检验“差值向量 $d = x_1 - x_2$”的正态性**；对独立双样本（Unpaired）分别检验两组各自的正态性！
   - **图形法**：画 **Q-Q 图（`qqplot(x)`）**——若散点近似落在 $45^\circ$ 红色参考直线上则服从正态分布；出现 S 形或香蕉弯则偏态/重尾非正态。
   - **统计检验法**：运行 **Shapiro-Wilk 正态性检验（KEATS 提供 `swtest(x)`）**（或 `lillietest(x)`）：
     - 原假设 $H_0$：**数据服从正态分布**！
     - 若 **$p \ge 0.05$** $\implies$ 不拒绝 $H_0$，**可视作正态分布 $\to$ 选参数检验（Parametric test，检验均值 Mean）**；
     - 若 **$p < 0.05$**（或为有序分类等级数据 Ordinal） $\implies$ 拒绝正态假设，**非正态分布 $\to$ 必须选非参数检验（Nonparametric test，检验中位数 Median）**！
2. **第二步：判断实验设计是配对（Paired）还是独立（Unpaired）** + **第三步：查 $2\times 2$ 选法表 & MATLAB 函数**：

| 数据分布特征 | 单样本（ vs 已知常数 $\mu_0 / m_0$） | 配对双样本（Paired：同一受试者前后 / 两种仪器测同一人） | 独立双样本（Unpaired：健康对照组 $n_1$ vs 患者组 $n_2$） | 多元向量均值（$p$ 维特征） |
| :--- | :--- | :--- | :--- | :--- |
| **正态分布**（Parametric，报 `mean ± SD`） | **One-sample $t$-test**<br>`[h,p] = ttest(x, mu0)` | **Paired $t$-test**<br>`[h,p] = ttest(x, y)` | **Two-sample unpaired $t$-test**<br>`[h,p] = ttest2(x, y)` | **Hotelling's $T^2$ test**<br>（KEATS 提供函数） |
| **非正态 / 等级数据**（Nonparametric，报 `median & IQR`） | **Sign test**（任意偏态）`p = signtest(x, m0)` 或 **Wilcoxon signed-rank**（对称非正态）`p = signrank(x, m0)` | **Wilcoxon signed-rank test**（差值对称）`p = signrank(x, y)`；若差值严重偏态不对称则退回 **Sign test** `p = signtest(x, y)`！ | **Wilcoxon rank-sum test**（等价于 **Mann-Whitney $U$ test**）<br>`p = ranksum(x, y)` | 多重单变量检验 + **Bonferroni 校正** $\alpha_{\text{adj}} = \alpha / m$ |

> [!CAUTION]
> **MATLAB 返回值巨坑提醒**：
> - `ttest` 和 `ttest2` 的第一个返回值是假设判定 `h`（`0` 或 `1`），**第二个返回值才是 `p` 值**：**`[h, p] = ttest2(x, y)`**！
> - 而 `signtest`、`signrank`、`ranksum` 的**第一个返回值直接就是 `p` 值**：**`[p, h] = ranksum(x, y)`**！机考时千万别把 `[h, p]` 的顺序抄反，否则把 `p = 0.002` 当成 `h`、把 `h = 1` 当成 `p` 值会全盘皆输！

---

## 2. `4CCYB090` 全书十章核心公式与开卷即用 MATLAB 代码精粹（Chapters 1 – 10）

### Chapter 1: Data Types & Descriptive Statistics（数据类型与描述统计）
- **四类变量**：分类变量（**Nominal 名义无序** 如血型 A/B/AB/O；**Ordinal 有序等级** 如肿瘤分期 I/II/III/IV、疼痛评分 1–10） vs 数值变量（**Discrete 离散计数** 如心搏次数；**Continuous 连续测量** 如血压、脑体积）。
- **中心趋势与离散度配对原则**：
  - 正态无离群值：报 **样本均值 $\bar{x} = \frac{1}{n}\sum x_i$** 与 **样本标准差 $s = \sqrt{\frac{1}{n-1}\sum (x_i - \bar{x})^2}$**（注意分母自由度是 **$n - 1$** 无偏估计，MATLAB `std(x)` 默认就是除 $n-1$！）。
  - 偏态（Skewed）或含显著离群值（Outliers）：均值易被极值拉偏，必须报稳健统计量 **中位数 `median(x)`** 与 **四分位距 $\text{IQR} = Q_3 - Q_1$（`iqr(x)`）**，配合箱线图 `boxplot(x)`（须线外超过 $Q_3 + 1.5\,\text{IQR}$ 或低于 $Q_1 - 1.5\,\text{IQR}$ 的点标为离群点）。

---

### Chapter 2: Correlation & Bland-Altman Agreement Analysis（相关性 vs 一致性 — 必考大题！）
1. **Pearson 线性相关 $r$ vs Spearman 秩相关 $\rho$**：
   - 双变量连续且近似双正态线性关系：用 **Pearson $r \in [-1, 1]$**（`[r, p] = corr(x, y, 'Type', 'Pearson')`）；
   - 非正态、含离群点、非线性**单调（Monotonic）**关系或等级数据：用 **Spearman's rank $\rho$**（先将数值换成秩次 Rank 再算相关：`[rho, p] = corr(x, y, 'Type', 'Spearman')`）。
   - **相关性 $\neq$ 因果性（Correlation $\neq$ Causation）**（混杂变量 Confounding variable 可能导致伪相关）。
2. **Bland-Altman 一致性分析（临床新旧两种测量仪器对比黄金标准！）**：
   - **为什么不能用相关系数 $r$ 证明两种血压计测量一致（Agreement）？**（笔试必考简答 4 分题！）
     1. 若仪器 B 恒为仪器 A 的两倍（$y = 2x$）或恒偏高 $+20\text{ mmHg}$（$y = x + 20$），相关系数 **$r = 1.00$（完美线性相关）**，但临床读数存在巨大系统偏差，**完全不一致（Zero agreement）**！
     2. $r$ 高度依赖样本本身的个体跨度范围（Range）：受试者范围越宽，$r$ 越虚高。
   - **Bland-Altman 公式与开卷即拷 MATLAB 函数**：
     对第 $i$ 名受试者算均值 $m_i = \frac{x_i + y_i}{2}$（横轴）与差值 $d_i = x_i - y_i$（纵轴）：
     $$
     \text{Mean Bias (系统偏差)} = \bar{d} = \frac{1}{n}\sum_{i=1}^n d_i, \qquad \text{95\% Limits of Agreement (LoA)} = \bar{d} \pm 1.96\,s_d
     $$
     *(前提：差值 $d_i$ 需近似服从正态分布且方差不随测量均值大小变化)*
     ```matlab
     function [bias, loaLower, loaUpper] = plotBlandAltman(m1, m2)
         m1 = m1(:); m2 = m2(:);
         means = (m1 + m2) / 2;
         diffs = m1 - m2;
         bias  = mean(diffs);
         sd    = std(diffs);
         loaLower = bias - 1.96 * sd;
         loaUpper = bias + 1.96 * sd;

         figure;
         scatter(means, diffs, 36, 'filled'); hold on;
         yline(bias, '-k', sprintf('Bias = %.2f', bias), 'LineWidth', 1.5);
         yline(loaUpper, '--r', sprintf('+1.96 SD = %.2f', loaUpper), 'LineWidth', 1.2);
         yline(loaLower, '--r', sprintf('-1.96 SD = %.2f', loaLower), 'LineWidth', 1.2);
         hold off; grid on;
         xlabel('Mean of Two Measurements');
         ylabel('Difference (Method 1 - Method 2)');
         title('Bland-Altman Agreement Plot');
     end
     ```

---

### Chapter 3: Diagnostic Test Performance & ROC Analysis（医学诊断效能与 ROC 曲线）
1. **$2\times 2$ 混淆矩阵与五大核心指标（笔试手算必考！）**：
   - 真阳性 $\text{TP}$（有病且检出 $+$）、假阴性 $\text{FN}$（有病却漏诊 $-$ $\implies$ 有病总数 $= \text{TP} + \text{FN}$）；
   - 真阴性 $\text{TN}$（无病且阴性 $-$）、假阳性 $\text{FP}$（无病却误报 $+$ $\implies$ 无病总数 $= \text{TN} + \text{FP}$）。
   $$
   \text{Sensitivity (灵敏度 / 真阳性率 TPR)} = \frac{\text{TP}}{\text{TP} + \text{FN}}, \qquad \text{Specificity (特异度 / 真阴性率)} = \frac{\text{TN}}{\text{TN} + \text{FP}}
   $$
   $$
   \text{PPV (阳性预测值)} = \frac{\text{TP}}{\text{TP} + \text{FP}}, \qquad \text{NPV (阴性预测值)} = \frac{\text{TN}}{\text{TN} + \text{FN}}, \qquad \text{Prevalence (患病率)} = \frac{\text{TP}+\text{FN}}{N}
   $$
   - **必考性质**：Sensitivity 与 Specificity 是检测手段固有属性，**不随人群患病率（Prevalence）改变**；而 **PPV 极度依赖患病率**——在罕见病低患病率普通人群普查中，即使灵敏度和特异度都高达 99%，假阳性人数 $\text{FP}$ 仍可能超过真阳性 $\text{TP}$，导致 **PPV 很低**！
2. **ROC 曲线（Receiver Operating Characteristic）与 AUC**：
   - 连续生物标志物改变分类阈值 $T$ 时，以 **横轴 $x = 1 - \text{Specificity} = \text{FPR}$（假阳性率）** 对 **纵轴 $y = \text{Sensitivity} = \text{TPR}$（真阳性率）** 作图。
   - **曲线下面积 $\text{AUC} \in [0.5, 1.0]$**：$\text{AUC} = 1.0$ 为完美无重叠分类器（左上角 $(0,1)$ 点）；**$\text{AUC} = 0.5$（主对角线）等价于随机抛硬币瞎猜**！（若 $\text{AUC} < 0.5$ 说明判别方向反了）。
   - 最优截断阈值常用 **约登指数最大化（Youden's Index $J = \max[\text{Sensitivity} + \text{Specificity} - 1]$）** 或距左上角 $(0,1)$ 欧氏距离最小点；MATLAB 可用 `[X, Y, T, AUC] = perfcurve(labels, scores, posClass);`。

---

### Chapters 4 – 6: 概率贝叶斯、中心极限定理、置信区间与假设检验核心诠释
1. **贝叶斯定理医学筛查公式**：
   $$
   P(D^+ \mid T^+) = \frac{P(T^+ \mid D^+) P(D^+)}{P(T^+ \mid D^+) P(D^+) + P(T^+ \mid D^-) P(D^-)} = \frac{\text{Sens} \times \text{Prev}}{\text{Sens} \times \text{Prev} + (1 - \text{Spec})(1 - \text{Prev})} = \text{PPV}
   $$
2. **标准差 SD vs 均值标准误 SEM（笔试高频辨析！）**：
   - **标准差 $s$（SD）**：衡量**单个样本个体观测值本身的离散波动范围**，样本量 $n\to\infty$ 时 $s$ 收敛于总体真实标准差 $\sigma$（不会趋于零！）。
   - **标准误 $\text{SEM} = \frac{s}{\sqrt{n}}$**：衡量**样本均值 $\bar{x}$ 估计总体真均值 $\mu$ 的抽样不确定度**，随 $n$ 增大按 $1/\sqrt{n}$ 缩小趋于零！
   - 总体均值 $95\%$ 置信区间：$\bar{x} \pm t_{0.025,\,n-1} \frac{s}{\sqrt{n}}$（大样本正态近似为 $\bar{x} \pm 1.96\frac{s}{\sqrt{n}}$）。
3. **$p$ 值的精确定义与两大经典误区（一等学位必背英文表述！）**：
   - **正确定义**：**Assuming the null hypothesis $H_0$ is true**, the $p$-value is the probability of observing a test statistic at least as extreme as the one obtained from the sample data.
   - **绝对错误的说法（考官最爱设的坑！）**：❌ “$p$ 是原假设 $H_0$ 为真的概率 $P(H_0 \mid \text{data})$”；❌ “$p > 0.05$ 证明了两组真的一模一样（$H_0$ 一定为真）”——正确表述只能是 *“There is insufficient statistical evidence to reject $H_0$ at the 5% significance level”*（可能只是样本量太小、检验效能 Power 不足！）。
   - **两类错误**：**Type I Error（假阳性，概率 $\alpha$，通常设 $0.05$）** = $H_0$ 本为真却错误拒绝了 $H_0$；**Type II Error（假阴性，概率 $\beta$）** = $H_0$ 本为假（真实存在疗效）却未能检出拒绝 $H_0$。

---

### Chapters 8 – 10: 多重检验校正、实验设计偏倚与样本量效能（Power）计算
1. **多重假设检验膨胀与 Bonferroni 校正（Chapter 8）**：
   - 若对同一数据集做 $m$ 次独立检验（每次显著性水平 $\alpha = 0.05$），当所有 $H_0$ 全为真时，**至少出现一次假阳性（Family-Wise Error Rate, FWER）的概率**暴涨为：
     $$
     \text{FWER} = 1 - (1 - \alpha)^m \quad \text{（例：}m = 20 \text{ 次检验时，假阳性率高达 } 1 - 0.95^{20} \approx \mathbf{64.2\%}\text{！）}
     $$
   - **Bonferroni 校正**：将单次显著性阈值收紧为 **$\alpha_{\text{Bonf}} = \frac{\alpha}{m}$**（或将每个原始 $p_i$ 乘 $m$ 与 $\alpha$ 比较）。优点：简单严格控制 FWER $\le \alpha$；缺点：当 $m$ 很大且特征间高度相关（如脑成像数万体素）时**过于保守（Conservative）**，导致 Type II 假阴性率 $\beta$ 上升、统计效能降低。
   - **多元协同变化**：若两组在单变量维度投影高度重叠、但在二维/多维联合空间明显分离，单变量 $t$ 检验全不显著，应使用考虑协方差矩阵 $\Sigma$ 的 **Hotelling's $T^2$ 检验**！
2. **随机误差 vs 系统误差 & 样本量计算（Chapter 10）**：
   - **Random error（随机误差）** 降低**精密度（Precision / Repeatability）**，可通过**增大样本量 $n$ 或多次重复取均值**减小；**Systematic error / Bias（系统误差，如仪器未归零、选择偏倚 Selection bias）** 降低**准确度（Accuracy）**，**增大样本量 $n$ 完全无法消除系统误差**，只能靠随机化（Randomization）、双盲（Double-blinding）和校准仪器消除！
   - **统计效能 $\text{Power} = 1 - \beta$**（通常要求 $\ge 0.80$ 即 80%）：$H_1$ 为真时成功检出显著差异的概率。效应量 $|\mu_1 - \mu_2|/\sigma$ 越大、样本量 $n$ 越大、$\alpha$ 越宽松，Power 越高。
   - **开卷机考 MATLAB `sampsizepwr` 秒用模板**：
     ```matlab
     % 1. Calculate required sample size n for 80% power (0.80) at alpha = 0.05
     % Example: Baseline mean mu0 = 120, SD sigma = 15, want to detect mu1 = 110
     n_required = sampsizepwr('t', [120, 15], 110, 0.80);       % One-sample / paired
     n_per_grp  = sampsizepwr('t2', [120, 15], 110, 0.80);      % Two-sample unpaired (equal group sizes)

     % 2. Calculate achieved statistical power given fixed sample size N = 25
     pwr = sampsizepwr('t2', [120, 15], 110, [], 25);
     ```

---

## 3. Semester 2 其余三门必修专业课一等学位先修核心导图

### 3.1 `4CCYB020` Introduction to Electrical & Electronic Engineering（70% 期末笔试 + 30% 实验）
- **前半程（Topics 1–5，Prof. Kawal Rhode — 直流电路 DC Circuits）**：
  - 欧姆定律、KCL（节点电流代数和 $\sum I = 0$）与 KVL（闭合回路压降和 $\sum V = 0$）、分压器 $V_{\text{out}} = V_{\text{in}}\frac{R_2}{R_1+R_2}$ 与分流器；
  - **节点电压法（Nodal Analysis）** 与 **网孔电流法（Mesh Analysis）**（直接衔接 `4CCYB061` 线性矩阵方程 $G\mathbf{v} = \mathbf{i}$！）；
  - **叠加定理（Superposition）**（独立电压源置零=**短路**，独立电流源置零=**开路**！）与 **戴维南/诺顿等效电路（Thévenin & Norton Equivalents：$V_{\text{th}} = V_{\text{oc}},\ R_{\text{th}} = V_{\text{oc}}/I_{\text{sc}}$）**；
  - **运算放大器（Op-Amp，生物电 ECG/EEG 前置放大核心）**：“虚短 $V_+ = V_-$”与“虚断 $I_+ = I_- = 0$”推导反相放大器 $A_v = -\frac{R_f}{R_{\text{in}}}$、同相放大器 $A_v = 1 + \frac{R_f}{R_1}$ 与差分/仪表放大器（高共模抑制比 CMRR 滤除 $50\text{ Hz}$ 工频干扰！）。
- **后半程（Topics 6–9，Dr. James Housden — 交流电路 AC Circuits）**：
  - 直接衔接 `4CCYB061` 复数相量（Phasors，$\tilde{V} = V_m e^{j\phi}$，$j = \sqrt{-1}$）：
    $$
    Z_R = R, \qquad Z_L = j\omega L \ (\text{电压超前电流 } 90^\circ), \qquad Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C} \ (\text{电流超前电压 } 90^\circ)
    $$
  - RC 一阶低通滤波器传递函数 $H(j\omega) = \frac{1}{1 + j\omega RC}$，截止角频率 $\omega_c = \frac{1}{RC}$（$f_c = \frac{1}{2\pi RC}$，幅度降至 $-3\text{ dB} = 1/\sqrt{2}$，相位滞后 $-45^\circ$）。

### 3.2 `4CCYB062` Mechanics for Biomedical Engineering（生物医学工程力学先修）
- **静力学平衡（Statics — 关节与假肢受力分析）**：刚体平衡六方程（平面三方程：$\sum F_x = 0,\ \sum F_y = 0,\ \sum M_O = 0$，其中力矩 $\mathbf{M}_O = \mathbf{r}\times\mathbf{F}$ 直接复用 `4CCYB061` 向量叉积！人体肘关节肱二头肌止点靠近支点，属费力但省距离速度的**第三类杠杆 Class III Lever**，故肌肉内部拉力往往是手提重物的 $6\text{–}10$ 倍！）。
- **材料力学（Solid Mechanics — 骨骼与植入物钛合金选材）**：
  - 正应力 $\sigma = \frac{F}{A}$（$\text{Pa} = \text{N/m}^2$），正应变 $\varepsilon = \frac{\Delta L}{L_0}$（无量纲），线弹性胡克定律 **杨氏模量 $E = \frac{\sigma}{\varepsilon}$**（假体杨氏模量若远大于皮质骨 $\sim 18\text{ GPa}$ 会引发**应力遮挡效应 Stress shielding** 导致假体周围骨吸收松动！）；
  - 截面惯性矩 $I = \int y^2\,dA$ 与梁弯曲正应力 $\sigma = \frac{My}{I}$。

### 3.3 `4MBI0001` Computer-Aided Design for Biomedical Engineering（60% 小组展示 + 40% 报告与实物演示，无笔试）
- **Weeks 1–5（Dr. Antonia Pontiki）**：**Autodesk Fusion 360** 参数化草图约束、三维拉伸/旋转/扫掠建模、装配体运动副（Joints）、公差配合与 3D 打印辅助康复器械结构设计（注意 60% 展示中 **90% 为个人评分**，务必保存自己的个人子部件设计迭代截图与应力校核计算！）。
- **Weeks 9–11（Prof. Kawal Rhode — 555 定时器芯片与 PCB 设计蚀刻）**：
  - **555 IC 无稳态多谐振荡器（Astable Multivibrator）脉冲发生器必用公式**：
    $$
    t_{\text{high}} = \ln(2)(R_1 + R_2)C \approx 0.693(R_1 + R_2)C, \qquad t_{\text{low}} = \ln(2) R_2 C \approx 0.693 R_2 C
    $$
    $$
    f = \frac{1}{t_{\text{high}} + t_{\text{low}}} = \frac{1}{\ln(2)(R_1 + 2R_2)C} \approx \frac{1.44}{(R_1 + 2R_2)C}, \qquad \text{Duty Cycle} = \frac{R_1 + R_2}{R_1 + 2R_2}
    $$
  - Fusion 360 Electronics 原理图（Schematic）转 PCB 铜箔布线（避免 $90^\circ$ 直角走线，改用 $45^\circ$ 折角，加粗电源与地线 `GND`）及热转印铜板蚀刻工艺。
