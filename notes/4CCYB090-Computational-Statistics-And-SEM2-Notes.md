# 4CCYB090 Computational Statistics & Semester 2 Modules — First-Class Bilingual Textbook & Open-Book Exam Guide (一等学位中英双语教材级讲义)

> **Primary Module**: `4CCYB090` Computational Statistics (`2026–27 SEM2`, 15 Credits — All 10 KEATS Chapters & 6 Past Papers Verified)
> **Lecturers**: Prof. Andrew King & Dr. Elsa-Marie Otoo
> **Also Covered**: Bilingual First-Class Foundations for Semester 2 Core Modules: `4CCYB020` (Electrical & Electronic Engineering) · `4CCYB062` (Mechanics for Biomedical Engineering) · `4MBI0001` (CAD & PCB Design for Biomedical Engineering)

---

## Section 0: Assessment Rules, English Statistical Exam Decoder & Copy-Ready Templates (考核机制、英文审题词典与满分英文答题模板)

### 0.1 `4CCYB090` Dual Assessment Structure (50% Open-Book MATLAB Lab + 50% Closed-Book Written)
| Assessment Component | Weight | Duration & Date | Format & Rules | Core Syllabus Tested |
| :--- | :---: | :--- | :--- | :--- |
| **`001 Coursework 1` (Practical Exam)** | **50%** | 1.5 Hours (`Mon 3 May 2027`) | **In-Person MATLAB Open-Book Lab Exam** (Notes allowed; NO AI, NO remote access) | MATLAB statistical coding, normality checks, test selection, Bland-Altman/ROC plotting & clinical interpretation |
| **Period 2 Written Exam** | **50%** | 1.5 Hours (`May 2027`) | **In-Person Closed-Book Paper Exam** | Hand calculations ($2\times 2$ Sensitivity/Specificity/PPV/NPV, ROC/AUC, 95% CI, FWER), theoretical proofs & study design critique |

### 0.2 English Statistical Exam Phrase Decoder (英文统计题干关键词 $\to$ 检验方法直译表)
| Exact English Phrase in KCL Exam Question | Statistical Meaning (中文精准判读) | Required Method & MATLAB Function |
| :--- | :--- | :--- |
| *"Measurements taken **before and after** treatment on the **same subjects**"* / *"Two segmentation algorithms applied to the **same 25 MRI scans**"* | **配对设计 (`Paired / Dependent samples`)**——先算配对差值 $d_i = x_i - y_i$ 并只对 **`d` 检正态性**！ | Normal `d`: **Paired $t$-test** `[h,p]=ttest(x,y)`<br>Non-normal symmetric `d`: **Wilcoxon signed-rank** `[p,h]=signrank(x,y)`<br>Skewed `d`: **Sign test** `[p,h]=signtest(x,y)` |
| *"Compare **two independent cohorts** (e.g., 30 healthy controls vs 28 patients)"* | **独立双样本 (`Unpaired / Independent two-sample`)**——对两组**分别**做正态性检验！ | Both normal: **Unpaired two-sample $t$-test** `[h,p]=ttest2(x,y)`<br>Either non-normal / ordinal: **Wilcoxon rank-sum (Mann-Whitney $U$)** `[p,h]=ranksum(x,y)` |
| *"Assess **linear association** vs **monotonic rank association**"* | 线性相关 vs 单调秩相关 | Normal linear: `corr(x,y,'Type','Pearson')`<br>Skewed / outliers / ordinal: `corr(x,y,'Type','Spearman')` |
| *"Assess **agreement / interchangeability** between a new wearable sensor and a gold-standard clinical monitor"* | **一致性评价 (`Agreement`)**——**严禁用相关系数 $r$ 替代！必须画 Bland-Altman 图！** | Compute **Mean Bias** $\bar{d}$ & **95% Limits of Agreement (`LoA`)** $\bar{d} \pm 1.96\,s_d$ |
| *"Evaluate **diagnostic performance** against a **ground-truth / gold-standard** binary label across all thresholds"* | 诊断试验效能与全阈值表现 | $2\times 2$ Confusion Matrix (`Sens`, `Spec`, `PPV`, `NPV`) + **ROC Curve & `AUC`** (`perfcurve`) |
| *"Test $m$ brain regions / biomarkers simultaneously while controlling the **Family-Wise Error Rate (FWER)**"* | 多重比较假阳性控制 | **Bonferroni correction**: compare each $p_i$ against $\alpha_{\text{adj}} = \alpha / m$ |
| *"Compare two groups across a **$p$-dimensional multivariate feature vector** accounting for inter-feature covariance"* | 多元协同均值向量检验 | **Hotelling's $T^2$ test** |
| *"Determine the **minimum sample size per group** to achieve **80% statistical power** at the **5% significance level**"* | 样本量与统计效能分析 | `n = sampsizepwr('t2', [mu0, sd], mu1, 0.80)` |

### 0.3 Four Copy-Ready First-Class English Written Answer Templates (机考注释与笔试简答直接背写)
1. **Justifying Parametric vs Nonparametric Test Selection**:
   > *"We first tested the normality of [both independent groups / the paired differences $d = x - y$] using the **Shapiro-Wilk test** (`swtest`, null hypothesis $H_0$: data follow a normal distribution) and visual inspection of **Q-Q plots** (`qqplot`). Since $p = [\dots] < 0.05$ [or Q-Q plot shows clear skewness/outliers], we reject normality and therefore select the **nonparametric [Wilcoxon rank-sum / Wilcoxon signed-rank / Sign] test**, reporting **median and interquartile range (IQR)** rather than mean and standard deviation."*
2. **Stating Hypotheses & Interpreting a $p$-Value Without Committing the Prosecutor's Fallacy**:
   > - **$H_0$ (`Null hypothesis`)**: *"There is no difference in population [mean / median] [biomarker] between Group A and Group B ($\mu_A = \mu_B$)."*
   > - **$H_1$ (`Alternative hypothesis`, two-sided)**: *"There is a statistically significant difference in population [mean / median] [biomarker] between Group A and Group B ($\mu_A \ne \mu_B$)."*
   > - **If $p < 0.05$**: *"Since $p = [\dots] < 0.05$, we **reject $H_0$** at the $5\%$ significance level; there is statistically significant evidence of a difference in [biomarker] between the two groups."*
   > - **If $p \ge 0.05$**: *"Since $p = [\dots] \ge 0.05$, we **fail to reject $H_0$** at the $5\%$ significance level; there is **insufficient statistical evidence** to conclude a difference (note: this does NOT prove $H_0$ is true, as the study may lack statistical power due to limited sample size)."*
3. **Exact Definition of the $p$-Value (4-Mark Written Exam Question)**:
   > *"**Assuming the null hypothesis $H_0$ is true**, the $p$-value is the probability of obtaining a test statistic at least as extreme as the value actually observed in our sample data. It is **NOT** the probability that $H_0$ is true given the data $P(H_0 \mid \text{data})$."*
4. **Why Correlation ($r$) Does NOT Measure Clinical Agreement (4-Mark Classic)**:
   > *"Correlation measures the strength of **linear association**, NOT **agreement**. (1) If Monitor B systematically reads twice Monitor A ($y = 2x$) or shifts every reading by $+25\text{ mmHg}$ ($y = x + 25$), Pearson's correlation is $r = 1.00$ ($p < 0.001$), yet clinical agreement is terrible. (2) Correlation $r$ increases artificially when the inter-subject range of values is wide. Bland-Altman analysis directly quantifies systematic **mean bias ($\bar{d}$)** and random scatter via the **95% Limits of Agreement ($\bar{d} \pm 1.96\,s_d$)**."*

---

## Chapter 1: Data Classification & Descriptive Statistics (变量分类与描述统计量)

### 1.1 Four Variable Types & Summary Pairing Rules
- **Categorical (`Qualitative` 分类变量)**:
  1. **`Nominal` (名义无序变量)**: Categories have **no natural order** (e.g., ABO blood group `A, B, AB, O`, sex, implant material `Titanium / Cobalt-Chrome`). Summary: **frequencies & percentages (`mode`)**.
  2. **`Ordinal` (有序等级变量)**: Categories have a **meaningful rank order**, but intervals between ranks are not guaranteed equal (e.g., cancer TNM stage `I, II, III, IV`, Likert pain score `1–10`, NYHA heart failure class). Summary: **`median` & `IQR` (`Nonparametric tests ONLY!`)**.
- **Numerical (`Quantitative` 数值变量)**:
  3. **`Discrete` (离散计数变量)**: Integer counts (e.g., number of arrhythmia episodes per hour, parity).
  4. **`Continuous` (连续测量变量)**: Real-valued measurements limited only by instrument resolution (e.g., systolic blood pressure $\text{mmHg}$, cortical volume $\text{mL}$, ejection fraction $\%$).
- **Matching Central Tendency & Dispersion**:
  - **Symmetric / Normal without outliers**: **Sample Mean** $\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$ (`mean(x)`) + **Sample Standard Deviation** $s = \sqrt{\frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x})^2}$ (`std(x)` — note Bessel's correction **$n - 1$ degrees of freedom** makes $s^2$ an unbiased estimator of population variance $\sigma^2$!).
  - **Skewed (`Right/positively skewed` tail to right $\implies \bar{x} > \text{median}$; `Left/negatively skewed` tail to left $\implies \bar{x} < \text{median}$) or with Outliers**: **Sample Median** (`median(x)`, 50th percentile $Q_2$) + **Interquartile Range** $\text{IQR} = Q_3 - Q_1$ (`iqr(x)`, middle 50% spread). In a **Tukey Boxplot (`boxplot(x)`)**, whiskers extend to the most extreme data points within $[Q_1 - 1.5\,\text{IQR},\ Q_3 + 1.5\,\text{IQR}]$, and points beyond are plotted individually as `+` outliers.

---

## Chapter 2: Correlation (`Pearson` vs `Spearman`) & Bland-Altman Agreement (相关性与临床一致性分析)

### 2.1 Mathematical Formulas & Worked Bland-Altman Clinical Example
1. **Pearson's Linear Correlation Coefficient $r \in [-1, +1]$**:
   $$
   r = \frac{\sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum_{i=1}^n (x_i - \bar{x})^2 \sum_{i=1}^n (y_i - \bar{y})^2}} = \frac{s_{xy}}{s_x s_y}
   $$
   - Requires continuous variables, linear relationship, bivariate normality, and absence of extreme outliers (a single extreme outlier can fabricate $r = 0.92$ out of pure noise!).
2. **Spearman's Rank Correlation Coefficient $\rho \in [-1, +1]$**:
   - Convert $x_i$ and $y_i$ into their ranks $R(x_i), R(y_i) \in \{1,\dots,n\}$ (averaging tied ranks) and compute Pearson's formula on the ranks (`[rho, p] = corr(x, y, 'Type', 'Spearman')`). Captures any **monotonic** (even strongly curved exponential/logarithmic) relationship and resists outliers!
3. **Worked Bland-Altman Exam Calculation**:
   - *Problem*: *An automated ultrasound ejection-fraction (`EF%`) algorithm (`Method 1`) is compared against cardiac MRI (`Method 2`) on $n = 30$ patients. The paired differences $d_i = \text{EF}_{\text{US},i} - \text{EF}_{\text{MRI},i}$ satisfy Shapiro-Wilk normality ($p = 0.42$) with sample mean $\bar{d} = -2.5\%$ and sample SD of differences $s_d = 3.0\%$. Compute the Mean Bias, 95% Limits of Agreement, and interpret clinically if the maximum clinically acceptable discrepancy is $\pm 5.0\%$.*
   - **Solution**:
     - **Mean Bias**: $\bar{d} = \mathbf{-2.5\%}$ (ultrasound systematically underestimates EF by $2.5$ percentage points on average; test whether bias differs significantly from zero via paired $t$-test: $t = \frac{\bar{d}}{s_d/\sqrt{n}} = \frac{-2.5}{3.0/\sqrt{30}} = -4.56 \implies p < 0.001$, statistically significant systematic underestimation!).
     - **95% Limits of Agreement (`LoA`)**:
       $$
       \text{LoA} = \bar{d} \pm 1.96\,s_d = -2.5\% \pm 1.96(3.0\%) = -2.5\% \pm 5.88\% = \mathbf{[-8.38\%,\ +3.38\%]}
       $$
     - **Clinical Verdict**: Because $95\%$ of individual patient discrepancies lie between $-8.38\%$ and $+3.38\%$, exceeding the pre-specified clinical tolerance of $\pm 5.0\%$, **the automated ultrasound method CANNOT be used interchangeably with cardiac MRI** despite any high correlation!
   - **Proportional Bias & Heteroscedasticity Check**: On the Bland-Altman scatter plot ($y = d_i$ vs $x = \frac{x_i + y_i}{2}$), always inspect whether points slope upward/downward (**proportional bias**) or fan out like a cone at larger means (**heteroscedasticity**, curable by log-transforming measurements!).

---

## Chapter 3 & Chapter 4: Diagnostic Test Metrics, Bayes' Theorem & ROC Curves (混淆矩阵、贝叶斯筛查与 ROC 曲线手算)

### 3.1 $2\times 2$ Confusion Matrix & The Low-Prevalence `PPV` Paradox (Written Exam Guaranteed Calculation!)
| Diagnostic Test Outcome | Ground Truth: Disease Present ($D^+$) | Ground Truth: Disease Absent ($D^-$) | Row Totals (By Test Result) |
| :--- | :---: | :---: | :---: |
| **Test Positive ($T^+$)** | **True Positive (`TP`)** | **False Positive (`FP`)** | $\text{TP} + \text{FP}$ (All $T^+$) |
| **Test Negative ($T^-$)** | **False Negative (`FN`)** | **True Negative (`TN`)** | $\text{FN} + \text{TN}$ (All $T^-$) |
| **Column Totals (By Truth)** | $\text{TP} + \text{FN}$ (All Diseased) | $\text{FP} + \text{TN}$ (All Healthy) | Total Sample $N$ |

$$
\text{Sensitivity (TPR)} = P(T^+\mid D^+) = \frac{\text{TP}}{\text{TP}+\text{FN}}, \qquad \text{Specificity (TNR)} = P(T^-\mid D^-) = \frac{\text{TN}}{\text{TN}+\text{FP}}
$$
$$
\text{PPV} = P(D^+\mid T^+) = \frac{\text{TP}}{\text{TP}+\text{FP}}, \qquad \text{NPV} = P(D^-\mid T^-) = \frac{\text{TN}}{\text{TN}+\text{FN}}, \qquad \text{Accuracy} = \frac{\text{TP}+\text{TN}}{N}
$$

- **Worked Numerical Exam Proof — Why `PPV` Collapses in General Population Screening**:
  *A blood biomarker test for a rare cancer has **Sensitivity $= 95\%$** and **Specificity $= 95\%$**.*
  - **Case A (Specialist Oncology Clinic, Prevalence $= 40\%$, $N = 1000$ patients)**:
    - $400$ have cancer $\implies \text{TP} = 0.95(400) = 380$, $\text{FN} = 20$.
    - $600$ healthy $\implies \text{TN} = 0.95(600) = 570$, $\text{FP} = 0.05(600) = 30$.
    - $\text{PPV} = \frac{380}{380 + 30} = \frac{380}{410} = \mathbf{92.7\%}$ (very reliable positive test!).
  - **Case B (General Population Screening, Prevalence $= 1\%$, $N = 10,000$ people)**:
    - $100$ have cancer $\implies \text{TP} = 0.95(100) = 95$, $\text{FN} = 5$.
    - $9,900$ healthy $\implies \text{TN} = 0.95(9900) = 9405$, **$\text{FP} = 0.05(9900) = 495$**!
    - By Bayes' Theorem:
      $$
      \text{PPV} = \frac{95}{95 + 495} = \frac{95}{590} = \mathbf{16.1\%} \quad (\text{Over } 83.9\% \text{ of positive results are FALSE POSITIVES!})
      $$
      *( Meanwhile $\text{NPV} = \frac{9405}{9405 + 5} = \mathbf{99.95\%}$, making it excellent for **ruling out** disease!)*

### 3.2 Receiver Operating Characteristic (`ROC`) Curve, `AUC` & Optimal Threshold Selection
- **Axes**: Horizontal axis $x = \mathbf{1 - \text{Specificity} = \text{FPR}}$ (`False Positive Rate`); Vertical axis $y = \mathbf{\text{Sensitivity} = \text{TPR}}$ (`True Positive Rate`).
- **Extreme Threshold Anchors** (for a biomarker where *higher score = more likely diseased*):
  - Threshold $T \to +\infty$ (classify nobody positive): $\text{TP}=0,\ \text{FP}=0 \implies \text{Sens}=0,\ \text{Spec}=1 \implies$ **Bottom-left corner $(0, 0)$**;
  - Threshold $T \to -\infty$ (classify everyone positive): $\text{FN}=0,\ \text{TN}=0 \implies \text{Sens}=1,\ \text{Spec}=0 \implies$ **Top-right corner $(1, 1)$**;
  - **Perfect Classifier**: passes through **Top-left corner $(0, 1)$** ($\text{Sens}=1,\ \text{Spec}=1 \implies \mathbf{\text{AUC} = 1.0}$);
  - **Random Coin-Flip Classifier**: diagonal $y = x$ ($\mathbf{\text{AUC} = 0.5}$).
- **Choosing the Optimal Operating Threshold $T^*$**:
  - Pure geometric criteria: maximize **Youden's Index** $J(T) = \text{Sensitivity}(T) + \text{Specificity}(T) - 1$ (vertical height above $y=x$ diagonal), OR minimize Euclidean distance to $(0,1)$: $d^2 = (1 - \text{Sens})^2 + (1 - \text{Spec})^2$.
  - **Clinical Cost Asymmetry**: For **deadly but treatable disease screening** (missing a cancer `FN` is catastrophic), lower threshold $T$ to prioritize **high Sensitivity** (at the expense of lower Specificity, followed by a high-Specificity confirmatory biopsy). For **high-risk surgery/toxic chemotherapy eligibility** (`FP` harms a healthy person!), raise threshold $T$ to prioritize **near-100% Specificity**!

---

## Chapters 5 – 7: Sampling Distributions, Confidence Intervals & Complete MATLAB Hypothesis Testing Suite (抽样分布、置信区间与假设检验全套代码)

### 5.1 Central Limit Theorem (`CLT`), `SD` vs `SEM`, and 95% Confidence Intervals
- **Central Limit Theorem (`CLT`)**: Regardless of the shape of the underlying population distribution (with mean $\mu$ and finite variance $\sigma^2$), as sample size $n$ becomes sufficiently large ($n \gtrsim 30$), the **sampling distribution of the sample mean $\bar{X}$** approaches a Normal distribution $\bar{X} \sim \mathcal{N}\left(\mu,\, \frac{\sigma^2}{n}\right)$.
- **`SD` ($s$) vs `SEM` ($s/\sqrt{n}$)**:
  - **Standard Deviation `SD` ($s$)**: Quantifies **biological/measurement variability among individual subjects**. Does NOT shrink to $0$ as $n \to \infty$ ($s \to \sigma$). Use `mean ± SD` when describing your cohort!
  - **Standard Error of the Mean `SEM` ($s/\sqrt{n}$)**: Quantifies **uncertainty in how precisely the sample mean $\bar{x}$ estimates the true population mean $\mu$**. Shrinks as $1/\sqrt{n} \to 0$ as $n \to \infty$!
- **95% Confidence Interval (`CI`) for Population Mean $\mu$**:
  $$
  \text{95\% CI} = \bar{x} \pm t_{0.025,\, n-1}\frac{s}{\sqrt{n}} \quad \xrightarrow{\text{large } n} \quad \bar{x} \pm 1.96\frac{s}{\sqrt{n}}
  $$
  - **Exact Frequentist Interpretation of a 95% CI**: *"If we repeated the sampling procedure many times and computed a 95% CI from each sample, **95% of those constructed intervals would contain the fixed, unknown true population mean $\mu$**."* (Do NOT say *"$\mu$ jumps around randomly inside this interval 95% of the time"* — $\mu$ is a fixed constant!). Note: A two-sided one-sample $t$-test against $\mu_0$ rejects $H_0$ at $\alpha = 0.05$ **if and only if $\mu_0$ lies OUTSIDE the 95% CI**!

### 5.2 Complete `4CCYB090` Open-Book Exam MATLAB Decision & Execution Script (考场直接粘贴自动选检验！)
> [!CAUTION]
> **Return Argument Order Trap**:
> - Parametric `ttest` / `ttest2`: **`[h, p, ci, stats] = ttest2(x, y)`** (`h` FIRST, `p` SECOND!)
> - Nonparametric `ranksum` / `signrank` / `signtest`: **`[p, h, stats] = ranksum(x, y)`** (`p` FIRST, `h` SECOND!)

```matlab
%%A. UNPAIRED TWO-SAMPLE WORKFLOW (Group X vs Group Y, independent cohorts)
x = x(isfinite(x));
y = y(isfinite(y));

figure;
subplot(1, 2, 1); qqplot(x); title('Q-Q Plot: Group X');
subplot(1, 2, 2); qqplot(y); title('Q-Q Plot: Group Y');

% Shapiro-Wilk normality check (KEATS swtest.m: [H, pValue, W] = swtest(x))
[hNormX, pNormX] = swtest(x);
[hNormY, pNormY] = swtest(y);
fprintf('Shapiro-Wilk p-values: Group X = %.4f, Group Y = %.4f\n', pNormX, pNormY);

if (pNormX >= 0.05) && (pNormY >= 0.05)
    % BOTH NORMAL -> Parametric Unpaired Two-Sample t-test
    [h, p, ci, stats] = ttest2(x, y);               % Watch order: [h, p]!
    fprintf('Parametric ttest2: Group X = %.2f +- %.2f, Group Y = %.2f +- %.2f, t(%.0f)=%.3f, p = %.4g\n', ...
        mean(x), std(x), mean(y), std(y), stats.df, stats.tstat, p);
else
    % AT LEAST ONE NON-NORMAL -> Nonparametric Wilcoxon Rank-Sum (Mann-Whitney U)
    [p, h] = ranksum(x, y);                         % Watch order: [p, h]!
    fprintf('Nonparametric ranksum: Group X median=%.2f (IQR=%.2f), Group Y median=%.2f (IQR=%.2f), p = %.4g\n', ...
        median(x), iqr(x), median(y), iqr(y), p);
end

%% B. PAIRED TWO-SAMPLE WORKFLOW (Same subjects before vs after, or Method 1 vs Method 2)
d = x - y;                                          % Test normality ONLY on paired differences d!
figure; qqplot(d); title('Q-Q Plot of Paired Differences d = x - y');
[~, pNormD] = swtest(d);
fprintf('Shapiro-Wilk on paired differences d: p = %.4f\n', pNormD);

if pNormD >= 0.05
    [h, p] = ttest(x, y);                           % Paired t-test ([h, p])
    fprintf('Paired t-test: mean diff = %.3f +- %.3f, p = %.4g\n', mean(d), std(d), p);
else
    % Check histogram(d) symmetry: symmetric -> signrank; strongly skewed -> signtest!
    [p, h] = signrank(x, y);                        % Wilcoxon signed-rank ([p, h])
    fprintf('Wilcoxon signed-rank: median diff = %.3f (IQR = %.3f), p = %.4g\n', median(d), iqr(d), p);
end
```

---

## Chapters 8 – 10: Multiple Comparisons, Multivariate Tests, Study Design Bias & Power Analysis (多重检验、实验偏倚与样本量设计)

### 8.1 Family-Wise Error Rate (`FWER`), Bonferroni Correction & Hotelling's $T^2$
1. **Why Multiple Testing Inflates False Positives (`Data Dredging / p-Hacking`)**:
   - Performing $m$ independent hypothesis tests each at $\alpha = 0.05$ when ALL $m$ null hypotheses are actually true gives probability $(1 - \alpha)^m$ of making zero Type I errors, so the **Family-Wise Error Rate** (probability of $\ge 1$ false positive) is:
     $$
     \text{FWER} = 1 - (1 - \alpha)^m
     $$
     *(At $m = 10$: $\text{FWER} = 1 - 0.95^{10} = \mathbf{40.1\%}$; at $m = 20$: $\mathbf{64.2\%}$; at $m = 100$: $\mathbf{99.4\%}$!)*
2. **Bonferroni Correction**: Reject individual hypothesis $H_{0,i}$ only if **$p_i < \alpha_{\text{Bonf}} = \frac{\alpha}{m}$** (equivalently $p_{i,\text{adj}} = \min(1,\, m p_i) < \alpha$). By Boole's inequality, this guarantees $\text{FWER} \le m(\alpha/m) = \alpha$ even if tests are correlated, **at the cost of being overly conservative** when $m$ is huge and variables are strongly correlated (inflating Type II error $\beta$ / reducing Power).
3. **Univariate Tests vs Multivariate Hotelling's $T^2$ Test**:
   - Suppose healthy vs diseased subjects have two correlated features $(X_1, X_2)$ forming two diagonal parallel elliptical clouds that overlap heavily on the $X_1$-axis alone AND on the $X_2$-axis alone, yet are completely separated along the diagonal $X_1 - X_2$! Separate univariate $t$-tests on $X_1$ and $X_2$ both fail ($p > 0.20$), whereas **Hotelling's $T^2$** uses the inverse pooled covariance matrix $\mathbf{S}_p^{-1}$ ($T^2 \propto (\bar{\mathbf{x}} - \bar{\mathbf{y}})^T \mathbf{S}_p^{-1} (\bar{\mathbf{x}} - \bar{\mathbf{y}})$) to detect the joint multivariate separation immediately!

### 8.2 Experimental Bias, Confounding, Blinding & Statistical Power (`sampsizepwr`)
- **`Random Error` (`Noise` $\leftrightarrow$ `Precision`)** vs **`Systematic Error / Bias` ($\leftrightarrow$ `Accuracy`)**:
  - Increasing sample size $n \to \infty$ reduces random sampling error ($\text{SEM} \propto 1/\sqrt{n}$), **but does ZERO to reduce systematic bias**!
  - **Key Clinical Biases & Countermeasures**:
    1. **`Selection / Sampling bias` (选择偏倚)**: Sample is unrepresentative of target clinical population $\to$ fix via **random sampling & strict inclusion/exclusion criteria**.
    2. **`Allocation / Confounding bias` (混杂偏倚，如年轻患者全分到新药组、老年全在对照组)**: Fix via **Randomization (`Randomized Controlled Trial, RCT`)** and stratified/matched design!
    3. **`Placebo & Observer/Assessment bias` (安慰剂效应与评估者主观偏倚)**: Fix via **Double-Blinding (`双盲`: neither patient nor clinician/image-rater knows group assignment)**.
- **Type I Error ($\alpha$), Type II Error ($\beta$) & Statistical Power ($1 - \beta$)**:
  - $\alpha = P(\text{Reject } H_0 \mid H_0 \text{ true})$ (False positive, typically $0.05$);
  - $\beta = P(\text{Fail to reject } H_0 \mid H_1 \text{ true})$ (False negative);
  - **$\text{Power} = 1 - \beta = P(\text{Reject } H_0 \mid H_1 \text{ true})$** (target $\ge 0.80$ or $0.90$). Power **increases** with: (1) larger sample size $n \uparrow$, (2) larger true effect size $|\mu_1 - \mu_0| \uparrow$, (3) smaller measurement/biological standard deviation $\sigma \downarrow$ (e.g. using a **paired** design removes inter-subject variance and dramatically boosts power!), or (4) larger $\alpha$.
  ```matlab
  % Open-Book MATLAB Sample Size & Power Calculator (sampsizepwr)
  n_paired   = sampsizepwr('t',  [120, 15], 110, 0.80);   % 1-sample / paired t-test for 80% power
  n_per_grp  = sampsizepwr('t2', [120, 15], 110, 0.80);   % Unpaired 2-sample (returns n PER GROUP -> total = 2*n_per_grp!)
  achievedPw = sampsizepwr('t2', [120, 15], 110, [], 25); % Power achieved with n = 25 per group
  ```

---

## Semester 2 Core Engineering Modules — Bilingual First-Class Preview (`4CCYB020` · `4CCYB062` · `4MBI0001`)

### S2.1 `4CCYB020` Introduction to Electrical & Electronic Engineering (DC/AC Circuits & Bio-Amplifiers)
1. **DC Circuit Analysis (`Topics 1–5`, Prof. Kawal Rhode)**:
   - **`Kirchhoff's Current Law (KCL)`**: $\sum I_{\text{in}} = \sum I_{\text{out}}$ at any node; **`Kirchhoff's Voltage Law (KVL)`**: $\sum \Delta V = 0$ around any closed mesh.
   - **`Voltage Divider`**: $V_{\text{out}} = V_{\text{in}}\frac{R_2}{R_1 + R_2}$ *(unloaded!)*; **`Current Divider`**: $I_1 = I_{\text{tot}}\frac{R_2}{R_1 + R_2}$.
   - **`Thévenin & Norton Equivalents`**: Deactivate independent voltage sources $\to$ **Short circuit (`wire`)**; deactivate independent current sources $\to$ **Open circuit (`break`)** to find $R_{\text{th}}$; $V_{\text{th}} = V_{\text{open-circuit}}$, $I_N = I_{\text{short-circuit}} = V_{\text{th}}/R_{\text{th}}$; **Maximum Power Transfer** occurs when load $R_L = R_{\text{th}}$, delivering $P_{\max} = \frac{V_{\text{th}}^2}{4 R_{\text{th}}}$.
   - **Ideal `Operational Amplifier (Op-Amp)` Golden Rules (Negative Feedback)** for ECG/EEG Biopotential Front-Ends:
     - **(1) Infinite input impedance**: $I_+ = I_- = 0$; **(2) Virtual short (`虚短`)**: $V_+ = V_-$.
     - **Inverting Amplifier**: $V_{\text{out}} = -\frac{R_f}{R_{\text{in}}}V_{\text{in}}$; **Non-Inverting Amplifier**: $V_{\text{out}} = \left(1 + \frac{R_f}{R_1}\right)V_{\text{in}}$ (Voltage follower buffer: $R_f=0, R_1=\infty \implies V_{\text{out}} = V_{\text{in}}$).
     - **Differential / Instrumentation Amplifier & `CMRR` (`Common-Mode Rejection Ratio`)**: Amplifies tiny differential ECG signal ($V_d = V_1 - V_2 \sim 1\text{ mV}$) while rejecting huge $50\text{ Hz}$ mains common-mode noise ($V_{\text{cm}} \sim 1\text{ V}$): $\text{CMRR}_{\text{dB}} = 20\log_{10}\left|\frac{A_d}{A_{\text{cm}}}\right|$ (clinical ECG requires $\ge 80\text{–}100\text{ dB}$!).
2. **AC Sinusoidal Steady-State Phasors & Filters (`Topics 6–9`, Dr. James Housden)**:
   - Complex impedance ($j = \sqrt{-1}$, $\omega = 2\pi f$): $Z_R = R$, $Z_L = j\omega L$ (`ELI`: voltage leads current by $+90^\circ$), $Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C}$ (`ICE`: current leads voltage by $+90^\circ$).
   - **First-Order `RC` Low-Pass Filter**: $H(j\omega) = \frac{Z_C}{R + Z_C} = \frac{1}{1 + j\omega RC}$, magnitude $|H(j\omega)| = \frac{1}{\sqrt{1 + (\omega RC)^2}}$, phase $\phi(\omega) = -\arctan(\omega RC)$. At **cutoff (`corner / -3 dB`) frequency** $f_c = \frac{1}{2\pi RC}$, $|H| = \frac{1}{\sqrt{2}} \approx 0.707$ ($20\log_{10}(1/\sqrt{2}) = -3.01\text{ dB}$) and $\phi = -45^\circ$.

### S2.2 `4CCYB062` Mechanics for Biomedical Engineering (Biomechanics Statics & Orthopaedic Stress/Strain)
- **2D Musculoskeletal Static Equilibrium (`Free-Body Diagram`)**: $\sum F_x = 0,\ \sum F_y = 0,\ \sum M_O = 0$.
  - *Classic Elbow Biceps Exam Calculation*: Forearm mass $m_f = 2.0\text{ kg}$ (COM at $15\text{ cm}$ from elbow pivot $O$) holds a $M = 5.0\text{ kg}$ dumbbell at $35\text{ cm}$ horizontally ($90^\circ$ elbow flexion), while the biceps tendon inserts vertically at only $d_b = 4.0\text{ cm}$ from $O$ (**Class III Lever**). Taking moments about $O$:
    $$
    \sum M_O = F_{\text{biceps}}(0.04) - (2.0\times 9.81)(0.15) - (5.0\times 9.81)(0.35) = 0 \implies F_{\text{biceps}} = \frac{2.943 + 17.168}{0.04} = \mathbf{502.8\text{ N}}
    $$
    *(Over $10\times$ the dumbbell's weight! And $\sum F_y = 0 \implies$ humero-ulnar joint reaction force $R_y = 502.8 - 19.62 - 49.05 = \mathbf{434.1\text{ N}}$ downward on the forearm!)*
- **Solid Mechanics & Orthopaedic `Stress Shielding` (`应力遮挡`)**:
  - **Normal Stress** $\sigma = \frac{F}{A}$ ($\text{Pa}$), **Normal Strain** $\varepsilon = \frac{\Delta L}{L_0}$, **Young's Modulus (`Stiffness`)** $E = \frac{\sigma}{\varepsilon}$, **Poisson's Ratio** $\nu = -\frac{\varepsilon_{\text{lateral}}}{\varepsilon_{\text{axial}}}$, **Euler-Bernoulli Beam Bending Stress** $\sigma_x = -\frac{M y}{I}$ ($I_{\text{rect}} = \frac{bh^3}{12}$, $I_{\text{tube}} = \frac{\pi(r_o^4 - r_i^4)}{4}$ — why hollow cortical diaphyses maximize bending resistance per gram of bone!).
  - By **Wolff's Law**, bone remodels in response to mechanical load: if a hip stem made of stiff Cobalt-Chrome ($E \approx 210\text{ GPa}$) or stainless steel ($200\text{ GPa}$) is implanted into cortical bone ($E \approx 18\text{ GPa}$), the stiff metal carries most of the axial/bending load, **shielding** the surrounding femur from physiological stress $\implies$ osteoclast bone resorption (`osteopenia`) and aseptic implant loosening! Titanium alloys ($\text{Ti-6Al-4V}$, $E \approx 110\text{ GPa}$ or porous 3D-printed Ti lattices) reduce this modulus mismatch.

### S2.3 `4MBI0001` Computer-Aided Design & 555 Timer PCB Engineering
- **Weeks 1–5 (`Autodesk Fusion 360` Parametric Prosthetic/Assistive Device CAD)**: Fully constrain 2D sketches (black lines, 0 remaining degrees of freedom) using geometric (`coincident`, `tangent`, `concentric`, `symmetric`) + dimensional parameters (`User Parameters` table) before `Extrude / Revolve / Loft / Fillet`; validate clearances ($\ge 0.3\text{–}0.5\text{ mm}$ for FDM 3D-printed moving joints) and static FEA von Mises safety factor $\text{SF} = \sigma_{\text{yield}} / \sigma_{\max}$.
- **Weeks 9–11 (`NE555` Astable Multivibrator & Custom Etched PCB)**:
  - External capacitor $C$ charges from $\frac{1}{3}V_{CC}$ to $\frac{2}{3}V_{CC}$ through **$(R_1 + R_2)$** ($\Delta t_{\text{high}} = \ln(2)(R_1 + R_2)C$) and discharges from $\frac{2}{3}V_{CC}$ back to $\frac{1}{3}V_{CC}$ through **$R_2$ alone** via Pin 7 (`DISCH`) ($\Delta t_{\text{low}} = \ln(2)R_2 C$):
    $$
    f = \frac{1}{\ln(2)(R_1 + 2R_2)C} \approx \frac{1.44}{(R_1 + 2R_2)C}, \qquad \text{Duty Cycle } D = \frac{t_{\text{high}}}{t_{\text{high}} + t_{\text{low}}} = \frac{R_1 + R_2}{R_1 + 2R_2} > 50\%
    $$
  - **PCB Layout Checklist**: Decoupling capacitor ($0.1\ \mu\text{F}$ ceramic) placed right next to 555 `VCC` (Pin 8) & `GND` (Pin 1), $10\text{ nF}$ bypass cap on `CTRL` (Pin 5), $45^\circ$ trace bends (no $90^\circ$ acid traps), wide power/ground copper pours, and Design Rule Check (`DRC`) clearance verification before etching.
