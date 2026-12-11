# 4CCYB061 Mathematics for Biomedical Engineering — First-Class Bilingual Textbook, Proofs & Official Paper Decoder

> **Module Code & Title**: `4CCYB061` *Mathematics for Biomedical Engineering* (`2026–27 SEM1`, 15 Credits)
> **Lecturers**: Dr. Antonios Pouliopoulos (Topics 1, 2, 3, 9, 10) · Dr. Michele Orini (Topics 4, 5, 6, 7, 8) · Dr. Elsa-Marie Otoo (Tutorials)
> **Assessment Structure**:
> - **Period 1 Written Examination (`70%`)**: 2-Hour **Closed-Book Pen-and-Paper** Invigilated Exam (**Part A**: 20 Compulsory `MCQs` [40 marks, ~60 mins]; **Part B/C**: `SAQs` — Structured Multi-Part Derivations [~60 mins]).
> - **Calculator Rule**: **ONLY `Casio fx-83` or `Casio fx-85` series calculators** are permitted in the exam hall.

---

## 0. English Mathematical Exam Decoder & First-Class Writing Templates (英文数学审题词典与大题英文满分作答句式)

> [!IMPORTANT]
> **为什么很多中国同学明明会算微积分，遇到 KCL 全英文数学卷却无从下笔或大题被扣步骤分？**
> 1. 看不懂英文专有指令（例如把 **`Minor`** 看成 **`Cofactor`**、漏看 **`Normalised`**、分不清 **`General solution`** 和 **`Particular solution`**、看不懂 **`Hence, or otherwise`**）；
> 2. 笔试 `SAQ` 大题只写一串孤立算式而没有英文逻辑连接词，导致考官不给 `Reasoning / Explanation marks`（如样卷 Q22a 明确要求 *"derive the characteristic equation, **explaining the important steps**"* [3 marks]！）。
> 熟记下方两张表，彻底打通英文读题与英文书写！

### 0.1 High-Frequency English Exam Command Phrases (考卷高频英文题干指令词破译表)

| Exact English Phrase on Exam Paper | 中文精确审题含义 | Mandatory Mathematical Action (看到这句话立刻做什么) |
| :--- | :--- | :--- |
| **`Differentiate from first principles`** | **从第一性原理（导数极限定义）求导** | **严禁直接套求导公式（0 分）**！必须写 $f'(x) = \lim_{h\to 0}\frac{f(x+h) - f(x)}{h}$ 并化简消去分母 $h$ |
| **`Find dy/dx by implicit differentiation`** | **用隐函数求导法求 $\frac{dy}{dx}$** | 方程两边对 $x$ 逐项求导，凡对 $y$ 的函数求导必乘链式因子 $\frac{dy}{dx}$，最后移项解出 $\frac{dy}{dx}$ |
| **`Show that ...` / `Prove that ...`** | **证明 / 推导得出给定的目标式** | 目标结果已印在卷面上：**绝对不能跳步**！每一步代数变形都要写清依据；即使做不出本问，下一问**可直接引用这个现成结论拿满分**！ |
| **`Hence, find ...` vs `Hence, or otherwise`** | **由此（必须用上一问结论！） vs 由此或用其他方法** | 单独 **`Hence`** 强制要求直接代入上一问刚证出的公式（往往只需 2 行就能秒出！若重头硬算费时且可能扣方法分） |
| **`Find the stationary points and determine their nature`** | **求驻点坐标并判定其极值性质** | ① 令一阶导/梯度为零解出点坐标；② 用二阶导 $f''$ 或二元 Hessian $D = f_{xx}f_{yy} - f_{xy}^2$ 明确写出英文结论 **`local minimum` / `local maximum` / `saddle point`** |
| **`Anticlockwise` (`Counterclockwise`) vs `Clockwise`** | **逆时针旋转（正角 $+\theta$） vs 顺时针旋转（负角 $-\theta$）** | 先执行变换 $A$ 后执行 `followed by` 变换 $B$ $\implies$ 矩阵必须**从右向左左乘** $\mathbf{v}' = B(A\mathbf{v})$！ |
| **`Minor` vs `Cofactor` vs `Adjugate` (`Adjoint`)** | **子式（无正负号！） vs 代数余子式（带 $(-1)^{i+j}$） vs 伴随矩阵** | 问 **`Minor at row i, column j`** 只算删去第 $i$ 行第 $j$ 列后的 $2\times 2$ 行列式 $M_{ij}$；问 **`Cofactor`** 才算 $C_{ij} = (-1)^{i+j}M_{ij}$；伴随阵 $\text{adj}(A) = C^T$ |
| **`Find the normalised eigenvector associated with the smallest/largest eigenvalue`** | **求对应最小/最大特征值的归一化（单位）特征向量** | 解出 $(A - \lambda I)\mathbf{v} = \mathbf{0}$ 的非零向量后，**最后一步必须除以模长 $\|\mathbf{v}\| = \sqrt{v_1^2+v_2^2+v_3^2}$**！ |
| **`Express in partial fractions`** | **做部分分式分解** | 先查分子次数 $<$ 分母次数；不可约二次因式 $(t^2+pt+q)$ 分子必须设成一次式 **$Bt + C$** |
| **`Mean value` vs `Root-mean-square (RMS) value`** | **函数区间平均值 vs 均方根值** | Mean $= \frac{1}{b-a}\int_a^b f(t)\,dt$；RMS $= \sqrt{\frac{1}{b-a}\int_a^b [f(t)]^2\,dt}$ |
| **`Modulus` & `Principal argument` (`in radians`)** | **复数的模 $r = |z|$ 与主幅角 $\theta = \arg(z) \in (-\pi, \pi]$（弧度制）** | 必画 `Argand diagram` 标象限！第二象限（$x<0, y>0$）主幅角是 $\pi - \arctan(|y|/|x|)$ |
| **`Maclaurin series` vs `Taylor series about x = a`** | **麦克劳林级数（在 $x=0$ 展开） vs 在 $x=a$ 处的泰勒级数** | `up to and including the term in x⁴` 意为“展开到含 $x^4$ 项为止（包含 $x^4$ 项）” |
| **`General solution` vs `Particular solution` (`IVP`)** | **通解（保留任意积分常数 $C$） vs 特解（代入初值定出 $C$ 的具体数值）** | `Dependent variable` = 因变量（分子被求导的量）；`Independent variable` = 自变量（分母求导对谁） |
| **`Asymptotic value` / `Steady-state value`** | **当 $t \to \infty$ 时的渐近值 / 稳态值** | 令指数衰减项 $e^{-kt} \to 0$（需注明 $k > 0$）或令稳态导数 $\frac{dy}{dt} = 0$ |

### 0.2 Six Copy-Ready English Proof Sentences for Written `SAQ` Full Marks (大题英文标准得分句模板)
在答卷纸上直接套用以下 6 句地道英文数学表述，考官一眼判定为 **First-Class 严谨推导**：
1. *特征方程推导（Q22a 模板）*：
   > `"For a non-zero eigenvector"` $\mathbf{x} \neq \mathbf{0}$, $A\mathbf{x} = \lambda\mathbf{x} \implies (A - \lambda I)\mathbf{x} = \mathbf{0}$. `"For non-trivial solutions to exist, the matrix"` $(A - \lambda I)$ `"must be singular, hence"` $\det(A - \lambda I) = 0$.
2. *二元驻点与 Hessian 分类（Q21b 模板）*：
   > `"At stationary points,"` $\frac{\partial\phi}{\partial x} = 0$ `"and"` $\frac{\partial\phi}{\partial y} = 0$. `"Evaluating the Hessian discriminant"` $D = \phi_{xx}\phi_{yy} - (\phi_{xy})^2$: `"since"` $D < 0$, `"the stationary point"` $(x_0, y_0)$ `"is a saddle point."` *(若 $D > 0, \phi_{xx} > 0$: `"is a local minimum"`; 若 $D > 0, \phi_{xx} < 0$: `"is a local maximum"`)*
3. *一阶线性 ODE 积分因子（Q23a 模板）*：
   > `"Writing the first-order linear ODE in standard form"` $\frac{dy}{dt} + P(t)y = Q(t)$, `"the integrating factor is"` $\mu(t) = \exp\left(\int P(t)\,dt\right)$. `"Multiplying both sides by"` $\mu(t)$ `"yields"` $\frac{d}{dt}[\mu(t)y] = \mu(t)Q(t)$.
4. *周期函数积分消去导数项（Q23b 模板）*：
   > `"Since"` $P(t)$ `"is periodic with period"` $T$, $P(T) = P(0)$, `"so"` $\int_0^T \frac{dP}{dt}\,dt = P(T) - P(0) = 0$.
5. *渐近指数衰减说明（Q23c 模板）*：
   > `"Since"` $R > 0$ `"and"` $C > 0$, `"as"` $t \to \infty$, $e^{-t/(RC)} \to 0$; `"therefore"` $P(t)$ `"decays exponentially towards the asymptotic value"` $P_{\text{out}}$.
6. *Casio fx-83 / fx-85 闭卷极速核验三招*：
   - **复数象限防错**：按 `SHIFT` + `+` (`Pol(`) 输入 `Pol(-1, √3)` 直接读出 $r = 2,\ \theta = 120^\circ = \frac{2\pi}{3}$；
   - **极限数值逼近**：切 `RAD` 弧度制，代 $x = 0.0005$ 秒验 $0/0$ 极限，代 $x = 50$ 秒验 $x \to +\infty$ 极限；
   - **部分分式系数防错**：求出 $A, B, C$ 后随便代 $t = 1$ 算原分式与拆分式数值是否相等，花 8 秒钟保住后面 8 分积分不白算！

---

## Topic 1: Introduction — Algebra, Functions, Exponentials, Logarithms & Trigonometry

### 1.1 Essential Bilingual Vocabulary (第一章核心中英术语对照)
- **`Domain` (定义域)** vs **`Range` / `Codomain` (值域)** · **`Injective` / `One-to-one` (单射)** · **`Monotonic increasing / decreasing` (单调递增/递减)** · **`Inverse function` $f^{-1}(x)$ (反函数，注意 $f^{-1}(x) \neq \frac{1}{f(x)}$ [`Reciprocal` 倒数]！)**
- **`Polynomial` (多项式)** · **`Rational function` (有理分式函数)** · **`Asymptote` (`Horizontal / Vertical asymptote` 水平/垂直渐近线)**
- **`Natural logarithm` $\ln x = \log_e x$ (自然对数)** · **`Common logarithm` $\log_{10} x$ (常用对数)** · **`Exponential growth / decay` (指数增长/衰减)** · **`Half-life` $T_{1/2} = \frac{\ln 2}{k}$ (半衰期)** · **`Time constant` $\tau = \frac{1}{k}$ (时间常数，衰减至初值的 $e^{-1} \approx 36.8\%$)**

### 1.2 Algebraic Manipulation, Completing the Square & Domain Restrictions
1. **Quadratic Formula & Discriminant (`判别式`)**：
   对 $ax^2 + bx + c = 0\ (a \neq 0)$，配方（**`Completing the square`**，Topic 5 积分与圆锥曲线核心基本功！）：
   $$
   ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a^2}\right], \qquad x = \frac{-b \pm \sqrt{\Delta}}{2a}\quad (\Delta = b^2 - 4ac)
   $$
   - $\Delta > 0$: **Two distinct real roots** (两个不相等实根)；$\Delta = 0$: **One repeated real root** (重实根)；$\Delta < 0$: **Two complex conjugate roots** (一对共轭复根，在实数域内为**不可约二次式 `Irreducible quadratic`**！)。
2. **Domain & Inverse Calibration Curves in Biomedical Sensors**：
   - 三大实数定义域铁律：① 分母 `Denominator` $\neq 0$；② 偶次根号内 `Even root radicand` $\ge 0$；③ 对数真数 `Logarithm argument` **严格 $> 0$**（$\ln 0$ 无定义，$\lim_{x\to 0^+}\ln x = -\infty$！）。
   - **求反函数 $f^{-1}(x)$ 三步法**：写出 $y = f(x)$（注明 $x$ 的单调定义域与 $y$ 的值域） $\to$ 代数反解出 $x = g(y)$（若开平方出现 $\pm\sqrt{\cdot}$，**必须根据原函数定义域在对称轴左侧还是右侧选定唯一正号或负号**！） $\to$ 互换符号写 $f^{-1}(x) = g(x)$，此时**原函数的值域自动成为反函数的定义域**！

### 1.3 Laws of Exponentials, Logarithms & Limits at Infinity (指对数铁律与无穷极限)
1. **Index & Logarithm Laws ($a, b, x, y > 0$)**：
   $$
   a^m a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \qquad a^{-n} = \frac{1}{a^n}, \qquad a^{p/q} = \sqrt[q]{a^p}
   $$
   $$
   \ln(xy) = \ln x + \ln y, \qquad \ln\left(\frac{x}{y}\right) = \ln x - \ln y, \qquad \ln(x^r) = r\ln x, \qquad \log_a x = \frac{\ln x}{\ln a}
   $$
   - **高频代数死穴警示**：$\ln(x + y)$ **绝不能拆开**（$\ln(x+y) \neq \ln x + \ln y$）！$(\ln x)^2 \neq 2\ln x$（只有 $\ln(x^2) = 2\ln|x|$）！
2. **Hierarchy of Growth Rates as $x \to +\infty$ (无穷大增长阶梯速判法)**：
   $$
   \ln x \ll x^p\ (p>0) \ll e^{kx}\ (k>0) \ll e^{x^2}
   $$
   - 求分式极限 $\lim_{x\to +\infty}\frac{P(x)}{Q(x)}$：**分子分母同时除以分母中增长最快的项**！
   - **Worked English Example 1.1**：*Evaluate (i) $\lim_{x\to +\infty}\frac{3e^{2x} + 5e^x - 1}{6e^{2x} - 9}$ and (ii) $\lim_{x\to -\infty}\frac{3e^{2x} + 5e^x - 1}{6e^{2x} - 9}$.*
     - *Solution*: (i) As $x \to +\infty$, $e^{2x}$ dominates. Dividing numerator and denominator by $e^{2x}$ gives $\lim_{x\to +\infty}\frac{3 + 5e^{-x} - e^{-2x}}{6 - 9e^{-2x}} = \frac{3 + 0 - 0}{6 - 0} = \frac{1}{2}$.
     - (ii) **Watch the negative infinity trap!** As $x \to -\infty$, $e^{2x} \to 0$ and $e^x \to 0$ directly! Substituting the limit gives $\frac{0 + 0 - 1}{0 - 9} = +\frac{1}{9}$!

### 1.4 Trigonometry, Radian Measure & Triangle Laws (弧度制、三角恒等式与正余弦定理)
- **弧度换算与扇形公式**：$180^\circ = \pi\text{ rad} \implies \theta_{\text{rad}} = \theta_{\text{deg}}\times\frac{\pi}{180}$；圆弧长 $s = r\theta$，扇形面积 $A = \frac{1}{2}r^2\theta$（**$\theta$ 必须用弧度！微积分中 $(\sin x)' = \cos x$ 成立的唯一前提也是 $x$ 为弧度！**）。
- **特殊角精确值速查表**：
  - $\theta = 0,\ \frac{\pi}{6}(30^\circ),\ \frac{\pi}{4}(45^\circ),\ \frac{\pi}{3}(60^\circ),\ \frac{\pi}{2}(90^\circ)$ 对应的 $\sin\theta$ 依次为 $\frac{\sqrt{0}}{2},\ \frac{\sqrt{1}}{2},\ \frac{\sqrt{2}}{2},\ \frac{\sqrt{3}}{2},\ \frac{\sqrt{4}}{2}$；$\cos\theta$ 倒序；$\tan\theta = \frac{\sin\theta}{\cos\theta}$。
- **三角核心公式库（Week 1 讲义含证明，后续微积分/复数/傅里叶全程复用）**：
  - $\sin^2\theta + \cos^2\theta = 1$；$1 + \tan^2\theta = \sec^2\theta$；$1 + \cot^2\theta = \csc^2\theta$
  - 和差角：$\sin(A\pm B) = \sin A\cos B \pm \cos A\sin B$；$\cos(A\pm B) = \cos A\cos B \mp \sin A\sin B$
  - 二倍角与**积分必用降幂公式（Power-reduction formulas）**：
    $$
    \sin(2\theta) = 2\sin\theta\cos\theta, \qquad \cos^2\theta = \frac{1 + \cos(2\theta)}{2}, \qquad \sin^2\theta = \frac{1 - \cos(2\theta)}{2}
    $$
  - 辅助角合成公式（生物信号幅相合成）：$a\cos(\omega t) + b\sin(\omega t) = R\cos(\omega t - \phi)$，其中振幅 $R = \sqrt{a^2 + b^2}$，相位 $\phi = \text{atan2}(b, a)$。
  - 任意斜三角形：**`Law of Sines`** $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$；**`Law of Cosines`** $c^2 = a^2 + b^2 - 2ab\cos C$。

---

## Topic 2: Differentiation — First Principles, Rules, Implicit/Parametric & Optimization

### 2.1 Essential Bilingual Vocabulary (第二章核心中英术语对照)
- **`Derivative` / `Rate of change` (导数/变化率)** · **`Slope / Gradient of the tangent line` (切线斜率)** · **`Normal line` (法线，斜率 $m_{\text{normal}} = -\frac{1}{m_{\text{tangent}}}$！)**
- **`Differentiable` (可导，可导必连续 `Continuous`，但连续不一定可导如 $|x|$ 在 $x=0$ 尖点)**
- **`Product rule` (乘积法则)** · **`Quotient rule` (商法则)** · **`Chain rule` (链式复合求导法则)** · **`Implicit differentiation` (隐函数求导)** · **`Logarithmic differentiation` (对数求导法)** · **`Parametric equations` (参数方程)**
- **`Indeterminate form` (不定式 $0/0, \infty/\infty$)** · **`Stationary point` / `Critical point` / `Turning point` (驻点/临界点/极值转折点)** · **`Point of inflection` (拐点：凹凸性 `Concavity` 改变点)**

### 2.2 Differentiation from First Principles & Proofs of Rules (第一性原理导数推导 — Week 2 讲义重点)
定义：函数 $f(x)$ 在 $x$ 处的导数为差商极限：
$$
f'(x) = \frac{dy}{dx} = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}
$$
- **Worked First-Principles Proof 1 ($f(x) = \sin x$)**：
  $$
  \frac{d}{dx}(\sin x) = \lim_{h\to 0}\frac{\sin(x+h) - \sin x}{h} = \lim_{h\to 0}\frac{\sin x\cos h + \cos x\sin h - \sin x}{h} = \sin x\lim_{h\to 0}\frac{\cos h - 1}{h} + \cos x\lim_{h\to 0}\frac{\sin h}{h}
  $$
  利用基本小角极限 **$\lim_{h\to 0}\frac{\sin h}{h} = 1$** 与 **$\lim_{h\to 0}\frac{\cos h - 1}{h} = 0$**，立得 $\frac{d}{dx}(\sin x) = \cos x$。
- **Worked First-Principles Proof 2 ($f(x) = \frac{1}{\sqrt{x}}$)**：
  $$
  f'(x) = \lim_{h\to 0}\frac{\frac{1}{\sqrt{x+h}} - \frac{1}{\sqrt{x}}}{h} = \lim_{h\to 0}\frac{\sqrt{x} - \sqrt{x+h}}{h\sqrt{x}\sqrt{x+h}}\cdot\frac{\sqrt{x}+\sqrt{x+h}}{\sqrt{x}+\sqrt{x+h}} = \lim_{h\to 0}\frac{-h}{h\sqrt{x}\sqrt{x+h}(\sqrt{x}+\sqrt{x+h})} = -\frac{1}{2x^{3/2}}
  $$
  *(根式第一性原理万能技巧：**分子有理化乘共轭根式** $\sqrt{A}+\sqrt{B}$ 消去 $h$！)*

### 2.3 Complete Derivative Reference & Advanced Techniques (隐函数、对数、参数求导深度示范)
1. **Standard Derivatives Table (闭卷必熟表)**：
   - $\frac{d}{dx}(x^n) = nx^{n-1}$ · $\frac{d}{dx}(e^{g(x)}) = g'(x)e^{g(x)}$ · $\frac{d}{dx}(a^x) = a^x\ln a$ · $\frac{d}{dx}(\ln|g(x)|) = \frac{g'(x)}{g(x)}$
   - $\frac{d}{dx}(\sin x) = \cos x$ · $\frac{d}{dx}(\cos x) = -\sin x$ · $\frac{d}{dx}(\tan x) = \sec^2 x$ · $\frac{d}{dx}(\sec x) = \sec x\tan x$ · $\frac{d}{dx}(\cot x) = -\csc^2 x$
   - $\frac{d}{dx}(\arcsin x) = \frac{1}{\sqrt{1-x^2}}$ · $\frac{d}{dx}(\arccos x) = -\frac{1}{\sqrt{1-x^2}}$ · $\frac{d}{dx}(\arctan x) = \frac{1}{1+x^2}$
   - 双曲函数：$\frac{d}{dx}(\sinh x) = \cosh x$ · $\frac{d}{dx}(\cosh x) = \sinh x$ · $\frac{d}{dx}(\tanh x) = \text{sech}^2 x$。
2. **Tangent & Normal Line Equations at $(x_0, y_0)$**：
   - **Tangent line (切线)**：$y - y_0 = m(x - x_0)$，其中 $m = \left.\frac{dy}{dx}\right|_{(x_0, y_0)}$；
   - **Normal line (法线 — 垂直于切线)**：$y - y_0 = -\frac{1}{m}(x - x_0)$（当 $m \neq 0$；若 $m = 0$ 则法线为垂直线 $x = x_0$）。
3. **Worked English Example 2.1 (Implicit Differentiation with Product Term)**：
   *Find the equation of the tangent and normal lines to the curve $x^2 y + e^{y-1} = 2x$ at the point $(1, 1)$.*
   - *Step 1 (Differentiate both sides w.r.t. $x$, applying Product Rule to $x^2 y$ and Chain Rule to $e^{y-1}$)*:
     $$
     \frac{d}{dx}(x^2)\cdot y + x^2\cdot\frac{d}{dx}(y) + \frac{d}{dy}(e^{y-1})\frac{dy}{dx} = 2 \implies 2xy + x^2\frac{dy}{dx} + e^{y-1}\frac{dy}{dx} = 2
     $$
   - *Step 2 (Collect $\frac{dy}{dx}$ terms — 考场提速技巧：如果只求某定点处的斜率，甚至可以先直接代入 $x=1, y=1$ 再解 $\frac{dy}{dx}$，几乎零代数失误！)*:
     Substituting $(1, 1)$: $2(1)(1) + (1)^2\frac{dy}{dx} + e^0\frac{dy}{dx} = 2 \implies 2 + 2\frac{dy}{dx} = 2 \implies \frac{dy}{dx} = 0$.
   - *Step 3*: Tangent line is horizontal $y = 1$; Normal line is vertical $x = 1$.
4. **Worked English Example 2.2 (Logarithmic Differentiation for $f(x)^{g(x)}$)**：
   *Find $\frac{dy}{dx}$ for $y = x^{\sin x}$ ($x > 0$).*
   - *Trap*: $x^{\sin x}$ 既不是常数次幂（不能套 $nx^{n-1}$），也不是常数底指数（不能套 $a^x\ln a$）！
   - *Solution*: Take natural logarithms of both sides: $\ln y = \sin x \cdot \ln x$. Differentiate implicitly w.r.t. $x$:
     $$
     \frac{1}{y}\frac{dy}{dx} = \cos x\ln x + \frac{\sin x}{x} \implies \frac{dy}{dx} = x^{\sin x}\left(\cos x\ln x + \frac{\sin x}{x}\right)
     $$

### 2.4 Optimization, Curve Sketching & L'Hôpital's Rule
- **Complete Curve Sketching & Extremum Procedure**：
  1. 求一阶导令 $f'(x) = 0$（以及 $f'(x)$ 不存在的不可导点）得**临界点 `Critical points`**；若求闭区间 $[a,b]$ 上的**全局最大/最小值（`Global / Absolute maximum & minimum`）**，**必须同时计算比较区间两个端点 $f(a), f(b)$ 与内部驻点函数值**！
  2. 二阶导判据：$f'(x_0) = 0$ 且 $f''(x_0) < 0 \implies$ `Local maximum`（上凸/凹向下 `Concave down`）；$f'(x_0) = 0$ 且 $f''(x_0) > 0 \implies$ `Local minimum`（下凸/凹向上 `Concave up`）。
  3. 生物医学药代动力学典型模型（Bateman / Gamma 脉冲响应）：$C(t) = A t^n e^{-kt}\ (t \ge 0,\ A,k,n > 0)$：
     $$
     C'(t) = A t^{n-1} e^{-kt}(n - kt) = 0 \implies \text{达峰时刻 } t_{\text{peak}} = \frac{n}{k}, \qquad C_{\max} = A\left(\frac{n}{ke}\right)^n
     $$
     *(记住这个通用公式，遇到 $n=1$ 的 $Ate^{-kt}$ 一秒看出峰时 $1/k$、峰高 $A/(ke)$！)*
- **L'Hôpital's Rule All Indeterminate Cases**：
  - 标准型 $\frac{0}{0}$ 或 $\frac{\pm\infty}{\pm\infty}$：直接分子分母分别求导 $\lim \frac{f'(x)}{g'(x)}$（**切记不是对整个分式用商法则求导！是分子单求导除以分母单求导！**）。
  - 乘积型 $0 \cdot \infty$（如 $\lim_{x\to 0^+} x\ln x$）：把简单幂函数翻到分母上变 $\lim_{x\to 0^+}\frac{\ln x}{1/x}\ (\frac{-\infty}{+\infty}\text{ 型}) = \lim_{x\to 0^+}\frac{1/x}{-1/x^2} = \lim_{x\to 0^+}(-x) = 0$！
  - 幂指型 $1^\infty, 0^0, \infty^0$（如 $\lim_{x\to 0}(1 + 3x)^{2/x}$）：令 $L = \lim y \implies \ln L = \lim \frac{2\ln(1+3x)}{x} = \lim \frac{6/(1+3x)}{1} = 6 \implies L = e^6$！

---

## Topic 3: Vectors in 2D and 3D — Products, Projections, Lines & Planes

### 3.1 Essential Bilingual Vocabulary (第三章核心中英术语对照)
- **`Scalar` (标量：仅有大小)** vs **`Vector` (向量/矢量：兼具大小 `Magnitude / Norm` $\|\mathbf{v}\|$ 与方向 `Direction`)** · **`Unit vector` $\hat{\mathbf{v}} = \frac{\mathbf{v}}{\|\mathbf{v}\|}$ (单位向量，模长恒为 $1$)**
- **`Position vector` $\overrightarrow{OP}$ (位置向量)** · **`Displacement vector` $\overrightarrow{AB} = \mathbf{b} - \mathbf{a}$ (“终减始”！)**
- **`Scalar (Dot) product` $\mathbf{a}\cdot\mathbf{b}$ (标量积/点积，结果是标量)** · **`Orthogonal / Perpendicular` (正交/垂直：$\mathbf{a}\cdot\mathbf{b} = 0$)**
- **`Vector (Cross) product` $\mathbf{a}\times\mathbf{b}$ (向量积/叉积，结果是同时垂直于两者的三维向量)** · **`Collinear / Parallel` (共线/平行：$\mathbf{a}\times\mathbf{b} = \mathbf{0}$ 或 $\mathbf{a} = \lambda\mathbf{b}$)** · **`Coplanar` (共面：混合积 $\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = 0$)**
- **`Direction vector` (直线方向向量)** · **`Normal vector` $\mathbf{n}$ (平面法向量，垂直于平面内一切向量)** · **`Skew lines` (异面直线：既不平行也不相交)**

### 3.2 Complete 3D Line & Plane Toolkit (空间几何全部题型万能公式与完整英文例题)
1. **Three Forms of the Equation of a Line in 3D**（过点 $P_0(x_0, y_0, z_0)$，方向向量 $\mathbf{d} = (a, b, c)$）：
   - **`Vector equation`**：$\mathbf{r}(t) = \mathbf{r}_0 + t\mathbf{d} = (x_0\mathbf{i} + y_0\mathbf{j} + z_0\mathbf{k}) + t(a\mathbf{i} + b\mathbf{j} + c\mathbf{k}),\quad t \in \mathbb{R}$
   - **`Parametric equations`**：$x = x_0 + at,\quad y = y_0 + bt,\quad z = z_0 + ct$
   - **`Cartesian (Symmetric) equation`**：$\frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c}\ (= t)$（若某分量如 $b=0$，单独写出 $y = y_0,\ \frac{x-x_0}{a} = \frac{z-z_0}{c}$）。
   - *过两点 $A$ 和 $B$ 的直线*：取方向向量 $\mathbf{d} = \overrightarrow{AB} = \mathbf{b} - \mathbf{a}$，定点取 $\mathbf{a}$。
2. **Three Standard Ways to Find the Equation of a Plane (求平面方程三大考法)**：
   - **考法 1（已知一点 $\mathbf{r}_0$ 与法向量 $\mathbf{n} = (A, B, C)$）**：$(\mathbf{r} - \mathbf{r}_0)\cdot\mathbf{n} = 0 \iff Ax + By + Cz = Ax_0 + By_0 + Cz_0 = D$。
   - **考法 2（已知平面上不共线三点 $P, Q, R$）**：构造平面内两条相交向量 $\mathbf{u} = \overrightarrow{PQ},\ \mathbf{v} = \overrightarrow{PR}$，**叉积一键造法向量 $\mathbf{n} = \mathbf{u}\times\mathbf{v}$**，再代点 $P$ 得 $\mathbf{r}\cdot\mathbf{n} = \mathbf{p}\cdot\mathbf{n}$！（做完把 $Q, R$ 两点坐标代进所得平面方程，3 秒即可 100% 验证叉积有没有算错！）。
   - **考法 3（包含一条已知直线 $\mathbf{r}_1 + t\mathbf{d}$ 和线外一点 $P$）**：取 $\mathbf{u} = \mathbf{d}$，$\mathbf{v} = \overrightarrow{R_1 P}$，法向量 $\mathbf{n} = \mathbf{d}\times\overrightarrow{R_1 P}$。
3. **Angles & Shortest Distances in 3D Space (夹角与最短距离公式汇总)**：
   - **两平面夹角（二面角锐角 $\theta$）**：等于两法向量 $\mathbf{n}_1, \mathbf{n}_2$ 的锐夹角：$\cos\theta = \frac{|\mathbf{n}_1\cdot\mathbf{n}_2|}{\|\mathbf{n}_1\|\|\mathbf{n}_2\|}$。
   - **直线（方向 $\mathbf{d}$）与平面（法向量 $\mathbf{n}$）的锐夹角 $\alpha$**：注意线面角 $\alpha$ 与线法角 $\theta$ 互余（$\alpha = 90^\circ - \theta$），故**用正弦 `sin`**！
     $$
     \sin\alpha = \frac{|\mathbf{d}\cdot\mathbf{n}|}{\|\mathbf{d}\|\|\mathbf{n}\|}
     $$
   - **点 $P_1(x_1, y_1, z_1)$ 到平面 $Ax + By + Cz = D$ 的最短距离**：$d = \frac{|Ax_1 + By_1 + Cz_1 - D|}{\sqrt{A^2 + B^2 + C^2}}$。
   - **点 $P_1$ 到三维直线 $\mathbf{r}_0 + t\mathbf{d}$ 的最短距离**：以 $\|\mathbf{d}\|$ 为底边除平行四边形面积：$d = \frac{\|\overrightarrow{P_0 P_1} \times \mathbf{d}\|}{\|\mathbf{d}\|}$！

- **Worked English Example 3.1 (Surgical Needle Trajectory & Plane Intersection)**：
  *A biopsy needle moves along the line $\mathbf{r}(t) = (1, 2, -1) + t(2, -1, 2)$ (coordinates in cm, $t \ge 0$). Find: (a) the point of intersection with the tissue plane $2x + y - 2z = 13$; (b) the distance travelled by the needle tip to reach the plane; (c) the acute angle between the needle and the plane.*
  - *Solution*:
    - (a) Substitute parametric coordinates $(1+2t,\ 2-t,\ -1+2t)$ into the plane equation:
      $2(1+2t) + (2-t) - 2(-1+2t) = 13 \implies 2 + 4t + 2 - t + 2 - 4t = 13 \implies 6 - t = 13 \implies t = -7$.
      *(Wait! Since the question specifies $t \ge 0$ forward motion, $t = -7 < 0$ means the needle is moving **away** from the plane! If $t \in \mathbb{R}$ unrestricted line, the geometric intersection point is at $t=-7 \implies (-13, 9, -15)$. Always check the parameter domain $t \ge 0$ in BME probe problems!)*
      If the target plane is instead $2x - y + 2z = 4$: $2(1+2t) - (2-t) + 2(-1+2t) = 4 \implies -2 + 9t = 4 \implies t = \frac{2}{3} > 0$, hitting $\left(\frac{7}{3}, \frac{4}{3}, \frac{1}{3}\right)$.
    - (b) Distance travelled along trajectory $= |t|\|\mathbf{d}\| = \frac{2}{3}\sqrt{2^2 + (-1)^2 + 2^2} = \frac{2}{3}\times 3 = 2\text{ cm}$.
    - (c) Normal $\mathbf{n} = (2, -1, 2)$ happens to be parallel to $\mathbf{d} = (2, -1, 2)$, so $\sin\alpha = \frac{|\mathbf{d}\cdot\mathbf{n}|}{\|\mathbf{d}\|\|\mathbf{n}\|} = \frac{9}{3\times 3} = 1 \implies \alpha = 90^\circ$ (perpendicular entry!).

---

## Topic 4: Matrices & Linear Algebra — Transformations, Inverse & Eigenproblems

### 4.1 Essential Bilingual Vocabulary (第四章核心中英术语对照)
- **`Dimension / Order of a matrix` $m \times n$ ($m$ rows 行 $\times$ $n$ columns 列)** · **`Square matrix` (方阵 $n\times n$)** · **`Identity matrix` $I$ (单位矩阵)** · **`Diagonal / Upper-triangular / Symmetric matrix` (对角/上三角/对称矩阵 $A^T = A$)**
- **`Transpose` $A^T$ (转置：行列互换，且 $(AB)^T = B^T A^T$ 倒序！)** · **`Determinant` $\det(A)$ or $|A|$ (行列式)**
- **`Singular` ($\det A = 0$, 奇异/不可逆) vs `Non-singular / Invertible` ($\det A \neq 0$, 非奇异/可逆，且 $(AB)^{-1} = B^{-1}A^{-1}$ 倒序！)**
- **`Minor` $M_{ij}$ (子式) vs `Cofactor` $C_{ij} = (-1)^{i+j}M_{ij}$ (代数余子式) vs `Adjugate` $\text{adj}(A) = C^T$ (伴随矩阵)**
- **`Consistent` (方程组相容有解) vs `Inconsistent` (矛盾无解)** · **`Homogeneous system` $A\mathbf{x} = \mathbf{0}$ (齐次方程组) vs `Trivial solution` $\mathbf{x}=\mathbf{0}$ (平凡零解) / `Non-trivial solution` $\mathbf{x}\neq\mathbf{0}$ (非零解)**
- **`Characteristic polynomial / equation` $\det(A - \lambda I) = 0$ (特征多项式/特征方程)** · **`Eigenvalue` $\lambda$ (特征值)** · **`Normalised eigenvector` $\hat{\mathbf{x}}$ (归一化单位特征向量)**

### 4.2 2D Linear Geometric Transformations & Complete Worked $3\times 3$ Matrix Inverse
1. **Complete 2D Transformation Matrix Atlas**（作用于列向量 $\begin{pmatrix}x\\y\end{pmatrix}$）：
   - **Anticlockwise rotation by angle $\theta$ about origin**: $R(\theta) = \begin{pmatrix}\cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{pmatrix}$ *(Clockwise by $\theta$: swap minus sign to $\begin{pmatrix}\cos\theta & \sin\theta \\ -\sin\theta & \cos\theta\end{pmatrix}$)*
   - **Reflection in the $x$-axis** ($y \to -y$): $\begin{pmatrix}1 & 0 \\ 0 & -1\end{pmatrix}$ · **Reflection in the $y$-axis** ($x \to -x$): $\begin{pmatrix}-1 & 0 \\ 0 & 1\end{pmatrix}$
   - **Reflection in the line $y = x$** ($x \leftrightarrow y$): $\begin{pmatrix}0 & 1 \\ 1 & 0\end{pmatrix}$ · **Scaling by $(s_x, s_y)$**: $\begin{pmatrix}s_x & 0 \\ 0 & s_y\end{pmatrix}$
   - **Composition Rule**: *"Transformation $A$ followed by Transformation $B$"* $\implies$ **$M_{\text{total}} = B A$** (apply $A$ closest to vector $\mathbf{v}$, then left-multiply by $B$: $\mathbf{v}' = B(A\mathbf{v})$!).
2. **Worked Full $3\times 3$ Matrix Inverse via Minors, Cofactors & Adjugate (必练标准全流程)**：
   *Find the inverse $A^{-1}$ of $A = \begin{pmatrix} 1 & 2 & -1 \\ 0 & 3 & 1 \\ 2 & -1 & 2 \end{pmatrix}$.*
   - *Step 1 (Determinant — expand along Row 2 because it has a zero!)*:
     $C_{21} = -M_{21} = -\begin{vmatrix}2 & -1 \\ -1 & 2\end{vmatrix} = -(4 - 1) = -3$;
     $C_{22} = +M_{22} = +\begin{vmatrix}1 & -1 \\ 2 & 2\end{vmatrix} = 2 - (-2) = 4$;
     $C_{23} = -M_{23} = -\begin{vmatrix}1 & 2 \\ 2 & -1\end{vmatrix} = -(-1 - 4) = +5$.
     $\det(A) = 0\cdot C_{21} + 3\cdot C_{22} + 1\cdot C_{23} = 0 + 12 + 5 = \mathbf{17 \neq 0}$ (Non-singular $\implies$ invertible!).
   - *Step 2 (Remaining Cofactors with checkerboard signs $\begin{smallmatrix}+&-&+\\-&+&-\\+&-&+\end{smallmatrix}$)*:
     $C_{11} = +\begin{vmatrix}3 & 1 \\ -1 & 2\end{vmatrix} = 7$, $\quad C_{12} = -\begin{vmatrix}0 & 1 \\ 2 & 2\end{vmatrix} = 2$, $\quad C_{13} = +\begin{vmatrix}0 & 3 \\ 2 & -1\end{vmatrix} = -6$;
     $C_{31} = +\begin{vmatrix}2 & -1 \\ 3 & 1\end{vmatrix} = 5$, $\quad C_{32} = -\begin{vmatrix}1 & -1 \\ 0 & 1\end{vmatrix} = -1$, $\quad C_{33} = +\begin{vmatrix}1 & 2 \\ 0 & 3\end{vmatrix} = 3$.
   - *Step 3 (Form Cofactor matrix $C$, **TRANSPOSE** to get $\text{adj}(A) = C^T$, and divide by $\det A = 17$)*:
     $$
     C = \begin{pmatrix} 7 & 2 & -6 \\ -3 & 4 & 5 \\ 5 & -1 & 3 \end{pmatrix} \implies \text{adj}(A) = C^T = \begin{pmatrix} 7 & -3 & 5 \\ 2 & 4 & -1 \\ -6 & 5 & 3 \end{pmatrix} \implies A^{-1} = \frac{1}{17}\begin{pmatrix} 7 & -3 & 5 \\ 2 & 4 & -1 \\ -6 & 5 & 3 \end{pmatrix}
     $$
   - *Step 4 (5-Second Sanity Check)*: Multiply Row 1 of $A$ $(1, 2, -1)$ by Col 1 of $\text{adj}(A)$ $(7, 2, -6)^T$: $7 + 4 + 6 = 17 \div 17 = 1$ ✓! Multiply Row 1 of $A$ by Col 2 $(-3, 4, 5)^T$: $-3 + 8 - 5 = 0$ ✓! **100% guaranteed correct!**

---

### 矩阵的余子式与代数余子式

余子式（minor）衡量删去指定行和列后，剩余方阵的行列式。代数余子式（cofactor）要再乘一个由行列位置决定的符号。英文题干中的这两个词决定了最后一步。

<!-- kcl-unit
{
  "slug": "matrix-minor",
  "title": "矩阵的余子式与代数余子式",
  "summary": "先删去指定行列，再判断是否需要交错符号。",
  "objectives": [
    "能保留原次序构造子矩阵",
    "能把余子式换算为代数余子式",
    "能独立完成另一个位置的计算"
  ],
  "prerequisites": [
    "矩阵行列下标",
    "二阶行列式"
  ],
  "theory": "余子式（minor）衡量删去指定行和列后，剩余方阵的行列式。代数余子式（cofactor）要再乘一个由行列位置决定的符号。英文题干中的这两个词决定了最后一步。",
  "derivation": [
    {
      "step": "1",
      "text": "定位第 i 行、第 j 列，删去二者。三阶矩阵留下一个二阶矩阵 B。",
      "latex": "B=A_{\\hat i,\\hat j}"
    },
    {
      "step": "2",
      "text": "按原有次序读出 B 的四个元素，计算主对角乘积减副对角乘积。",
      "latex": "M_{ij}=\\det B=ad-bc"
    },
    {
      "step": "3",
      "text": "若题目求 cofactor，才加上交错符号。",
      "latex": "C_{ij}=(-1)^{i+j}M_{ij}"
    }
  ],
  "formulas": [
    {
      "latex": "B=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix},\\quad C_{ij}=(-1)^{i+j}(ad-bc)",
      "symbols": [
        {
          "s": "A, B",
          "m": "原矩阵与删去行列后的矩阵",
          "u": "本题无量纲"
        },
        {
          "s": "i, j",
          "m": "从 1 起算的行、列号",
          "u": "1"
        },
        {
          "s": "a, b, c, d",
          "m": "B 中按行排列的元素",
          "u": "1"
        },
        {
          "s": "Mᵢⱼ, Cᵢⱼ",
          "m": "余子式、代数余子式",
          "u": "1"
        }
      ],
      "conditions": "此二阶计算适用于从三阶矩阵删去一行一列。"
    }
  ],
  "worked": [
    {
      "level": "worked",
      "prompt": "A 的三行为 (1,3,−2)、(6,2,3)、(−2,−1,0)。求 M₃₂。",
      "steps": [
        "删第 3 行和第 2 列。",
        "保留 (1,−2)、(6,3)。",
        "计算 1×3 − (−2)×6。"
      ],
      "answer": "M₃₂ = 15。"
    },
    {
      "level": "faded",
      "prompt": "沿用上题，求 C₃₂。",
      "givenSteps": [
        "3+2 为奇数，位置符号为负。"
      ],
      "answer": "−15。"
    },
    {
      "level": "solo",
      "prompt": "同一矩阵，求 C₁₁。",
      "hint": "取右下角 2×2 方块。",
      "answer": "2×0 − 3×(−1) = 3。"
    }
  ],
  "pitfalls": [
    {
      "trap": "读到 minor 也乘位置符号",
      "why": "混淆了两种英文术语",
      "fix": "先写 M，再按题意决定是否求 C。"
    }
  ],
  "examMap": [
    {
      "paper": "4CCYB061 Exam_paper_example.pdf",
      "questionId": "Part A Q8",
      "note": "题干在源笔记样卷部分。",
      "source": "official"
    }
  ],
  "selfCheck": [
    {
      "q": "第 2 行第 2 列的余子式等于 −4，代数余子式为多少？",
      "answer": "−4。2+2 为偶数。",
      "difficulty": 1
    }
  ],
  "related": [
    "4CCYB061.c-4-p-4-2"
  ],
  "badge": "核心考点",
  "source": "inferred",
  "lastVerified": "2026-12-12"
}
-->

## Topic 5: Integration — Antiderivatives, Substitution, Parts & Partial Fractions

### 5.1 Essential Bilingual Vocabulary (第五章核心中英术语对照)
- **`Indefinite integral` / `Antiderivative` (不定积分/原函数，必带 `+ C` `Constant of integration`)** vs **`Definite integral` $\int_a^b f(x)\,dx$ (定积分，结果是数值，表示带符号净面积 `Signed net area`)**
- **`Riemann sum` (黎曼和 $\lim_{\delta x \to 0}\sum f(x)\,\delta x$)** · **`Fundamental Theorem of Calculus` (微积分基本定理)** · **`Integrand` (被积函数)** · **`Limits / Bounds of integration` (积分上下限)**
- **`Integration by substitution` (换元积分法)** · **`Integration by parts` (分部积分法)** · **`Partial fraction decomposition` (部分分式分解)** · **`Improper rational function` (假分式：分子次数 $\ge$ 分母次数，必先做 `Polynomial long division` 多项式长除)** · **`Irreducible quadratic factor` (不可约二次因式)**

### 5.2 Complete Integration Strategy Decision Flowchart (考场看到积分题 5 秒选法指南)
1. **第一眼看是不是“分子恰为分母（或内层函数）的导数倍数”**：
   - $\int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C$（例：$\int \tan x\,dx = \int \frac{\sin x}{\cos x}\,dx = -\ln|\cos x| + C = \ln|\sec x| + C$；$\int \frac{x}{x^2+5}\,dx = \frac{1}{2}\ln(x^2+5) + C$）。
   - $\int g'(x)[g(x)]^n\,dx = \frac{[g(x)]^{n+1}}{n+1} + C\ (n \neq -1)$；$\int g'(x)e^{g(x)}\,dx = e^{g(x)} + C$。
2. **第二眼看是不是两个不同族函数的乘积（如 $x^n e^{ax}, x^n\sin ax, x^n\ln x, \arctan x$） $\implies$ `Integration by Parts` ($\int u\,dv = uv - \int v\,du$)**：
   - 按 **`LIATE`** 顺序选 $u$（Log $>$ Inverse trig $>$ Algebraic $>$ Trig $>$ Exp）：
   - **Worked English Example 5.1**：*Evaluate $\int_1^e x^2 \ln x\,dx$.*
     - Choose $u = \ln x$ (**L** comes before **A**!), $dv = x^2\,dx \implies du = \frac{1}{x}dx,\ v = \frac{x^3}{3}$:
       $$
       \int_1^e x^2\ln x\,dx = \left[\frac{x^3}{3}\ln x\right]_1^e - \int_1^e \frac{x^3}{3}\cdot\frac{1}{x}\,dx = \left(\frac{e^3}{3}\cdot 1 - 0\right) - \frac{1}{3}\left[\frac{x^3}{3}\right]_1^e = \frac{e^3}{3} - \frac{e^3 - 1}{9} = \frac{2e^3 + 1}{9}
       $$
3. **第三眼看是不是有理分式 $\frac{P(x)}{Q(x)}$**：
   - 若分母是单一二次式 $x^2 + bx + c$（无实根）：**配方 `Complete the square`** 化为 $(x + \alpha)^2 + \beta^2$，分子拆成一次导数项（出 $\ln$）+ 常数项（出 $\frac{1}{\beta}\arctan\frac{x+\alpha}{\beta}$）！
   - 若分母可因式分解为多个因子：**`Partial Fractions`**（互异一次 $\frac{A}{x-a}$；重根 $\frac{A}{x-a} + \frac{B}{(x-a)^2}$；不可约二次 $\frac{Bx+C}{x^2+px+q}$）。
4. **第四眼看是不是根号下二次式或三角偶次幂**：
   - $\int \sin^2(kx)\,dx$ 或 $\int \cos^2(kx)\,dx$：**绝不能用分部积分硬绕**，直接用降幂公式 $\sin^2(kx) = \frac{1-\cos(2kx)}{2}$ 一行积出 $\frac{x}{2} - \frac{\sin(2kx)}{4k} + C$！
   - $\sqrt{a^2 - x^2} \implies$ 三角换元 $x = a\sin\theta$；$\sqrt{x^2 + a^2} \implies x = a\tan\theta$ 或 $x = a\sinh u$（双曲换元最快：$\int \frac{dx}{\sqrt{x^2+a^2}} = \text{arsinh}\frac{x}{a} + C = \ln\left(x + \sqrt{x^2+a^2}\right) + C$）。

---

## Topic 6: Applications of Integration — Volumes, Arc Length, Centroids, Inertia & Signal RMS

### 6.1 Essential Bilingual Vocabulary (第六章核心中英术语对照)
- **`Area bounded by / enclosed between two curves` (两曲线围成区域的面积：$\int_a^b [y_{\text{upper}}(x) - y_{\text{lower}}(x)]\,dx$)**
- **`Solid / Volume of revolution` (`about the x-axis / y-axis` 绕 $x$ 轴或 $y$ 轴旋转生成的旋转体体积)** · **`Disc method` vs `Washer (Annulus) method` (圆盘法 vs 空心垫圈环法)**
- **`Arc length` / `Length of a plane curve` (平面曲线弧长)** · **`Area of a surface of revolution` (旋转曲面侧面积)**
- **`Uniform planar lamina` (均匀平面薄板，面质量密度 `Mass per unit area` $\rho$ or $m$)** · **`First moment of mass` ($M_y, M_x$ 一阶质量矩)** · **`Centre of mass` / `Centroid` $(\bar{x}, \bar{y})$ (质心/形心)**
- **`Second moment of mass` / `Moment of inertia` $I$ (`about an axis` 绕某轴的转动惯量)** · **`Mean value` (函数平均值)** · **`Root-Mean-Square (RMS / r.m.s.) value` (均方根有效值)**

### 6.2 First-Principles Element Derivations & Complete Worked KEATS Examples (Dr. Orini 讲义全推导)
1. **Volumes of Revolution (`Disc` & `Washer` Methods)**：
   - 绕 $x$ 轴旋转实心区域 $0 \le y \le f(x),\ x \in [a,b]$：垂直于 $x$ 轴切薄圆盘，半径 $R = f(x)$，厚 $dx$，微元体积 $dV = \pi [f(x)]^2\,dx \implies V_x = \pi\int_a^b [f(x)]^2\,dx$。
   - **空心旋转体（`Washer method` — 外半径 $R_{\text{out}}(x)$，内孔半径 $R_{\text{in}}(x)$）**：
     $$
     V_x = \pi \int_a^b \left([R_{\text{out}}(x)]^2 - [R_{\text{in}}(x)]^2\right)dx \quad \text{（**切记是平方之差 $R_{\text{out}}^2 - R_{\text{in}}^2$，绝不是差的平方 $(R_{\text{out}} - R_{\text{in}})^2$！**）}
     $$
   - 绕 $y$ 轴旋转：反解 $x = g(y)$ 对 $dy$ 积分 $V_y = \pi\int_c^d [g(y)]^2\,dy$，或柱壳法 `Cylindrical shells` $V_y = 2\pi\int_a^b x f(x)\,dx$。
2. **Arc Length & Surface Area of Revolution (微元勾股定理 $ds = \sqrt{dx^2 + dy^2}$)**：
   $$
   ds = \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx \implies L = \int_a^b \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx, \qquad A_{\text{surface (about }x\text{-axis)}} = \int_a^b 2\pi y(x)\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx
   $$
   - **Worked KEATS Lecture Example (`Worked_examples_final.pdf` Ex 4)**：*Calculate the area of the surface generated by revolving $y = x^3$ for $0 \le x \le 4$ about the $x$-axis.*
     - $\frac{dy}{dx} = 3x^2 \implies 1 + \left(\frac{dy}{dx}\right)^2 = 1 + 9x^4$.
     - $A = \int_0^4 2\pi x^3 \sqrt{1 + 9x^4}\,dx$. Let $u = 1 + 9x^4 \implies du = 36x^3\,dx \implies x^3\,dx = \frac{du}{36}$; limits $x=0 \to u=1$, $x=4 \to u = 1 + 9(256) = 2305$:
       $$
       A = \frac{2\pi}{36}\int_1^{2305} u^{1/2}\,du = \frac{\pi}{18}\left[\frac{2}{3}u^{3/2}\right]_1^{2305} = \frac{\pi}{27}\left(2305^{3/2} - 1\right)
       $$
3. **Centre of Mass $(\bar{x}, \bar{y})$ & Moment of Inertia $I_y$ of a Uniform Lamina (`Ex 1 & Ex 2`)**：
   - 对夹在上下边界 $y_2(x) \ge y_1(x)$（条带高度 $h(x) = y_2(x) - y_1(x)$）、面密度为常数 $\rho$ 的均匀薄板（$a \le x \le b$）：
     - 总质量 $M = \rho \int_a^b h(x)\,dx = \rho A$；
     - 绕 $y$ 轴一阶质量矩（力臂是水平坐标 **$x$**！）：$M_y = \rho\int_a^b x\,h(x)\,dx \implies \bar{x} = \frac{M_y}{M} = \frac{\int_a^b x[y_2(x)-y_1(x)]\,dx}{\int_a^b [y_2(x)-y_1(x)]\,dx}$；
     - 绕 $x$ 轴一阶质量矩（竖直条带自身质心在高度中点 $\frac{y_1+y_2}{2}$！）：$M_x = \rho\int_a^b \left(\frac{y_1+y_2}{2}\right)(y_2 - y_1)\,dx = \frac{\rho}{2}\int_a^b \left([y_2(x)]^2 - [y_1(x)]^2\right)dx \implies \bar{y} = \frac{M_x}{M}$。
     - 绕 $y$ 轴**转动惯量 `Moment of Inertia`**：每个竖直条带 $dm = \rho h(x)\,dx$ 到 $y$ 轴的距离均为 $x$，故：
       $$
       I_y = \int x^2\,dm = \rho \int_a^b x^2 h(x)\,dx
       $$
       *(讲义 Ex 2 结论：边长 $b$、总质量 $M = \rho b^2$ 的正方形薄板绕中心对称轴 $y$ 轴转动惯量：$I_y = \rho\int_{-b/2}^{b/2} x^2 b\,dx = \frac{\rho b^4}{12} = \frac{1}{12}Mb^2$！)*
4. **Mean Value & Root-Mean-Square (`RMS`) Value of Biomedical Signals (`Ex 5`)**：
   $$
   f_{\text{mean}} = \frac{1}{b - a}\int_a^b f(t)\,dt, \qquad f_{\text{rms}} = \sqrt{\frac{1}{b - a}\int_a^b [f(t)]^2\,dt}
   $$
   - **Worked English Example 6.1**：*Find the mean value and RMS value of the pulsed voltage $v(t) = V_0 \sin(\omega t)$ over one half-cycle $0 \le t \le \frac{\pi}{\omega}$.*
     - Interval length $T_{1/2} = \frac{\pi}{\omega}$.
     - $v_{\text{mean}} = \frac{\omega}{\pi}\int_0^{\pi/\omega} V_0\sin(\omega t)\,dt = \frac{\omega V_0}{\pi}\left[-\frac{\cos(\omega t)}{\omega}\right]_0^{\pi/\omega} = \frac{V_0}{\pi}(1 - (-1)) = \frac{2V_0}{\pi} \approx 0.637 V_0$.
     - $v_{\text{rms}}^2 = \frac{\omega}{\pi}\int_0^{\pi/\omega} V_0^2\sin^2(\omega t)\,dt = \frac{\omega V_0^2}{\pi}\int_0^{\pi/\omega}\frac{1 - \cos(2\omega t)}{2}\,dt = \frac{\omega V_0^2}{2\pi}\left[t - \frac{\sin(2\omega t)}{2\omega}\right]_0^{\pi/\omega} = \frac{V_0^2}{2} \implies v_{\text{rms}} = \frac{V_0}{\sqrt{2}} \approx 0.707 V_0$.

---

## Topic 7: Complex Numbers — Rectangular/Polar/Euler Forms, De Moivre & Roots

### 7.1 Essential Bilingual Vocabulary (第七章核心中英术语对照)
- **`Real part` $\text{Re}(z) = x$ (实部)** · **`Imaginary part` $\text{Im}(z) = y$ (虚部 — 注意虚部 $y$ 本身是实数，不含字母 $i$！)**
- **`Complex conjugate` $z^* = \bar{z} = x - iy$ (共轭复数，$z z^* = x^2 + y^2 = |z|^2$)** · **`Argand diagram / Complex plane` (阿冈图/复平面)**
- **`Cartesian / Rectangular form` $x + iy$ (直角坐标式)** · **`Polar / Trigonometric form` $r(\cos\theta + i\sin\theta)$ (极坐标三角式)** · **`Exponential / Euler form` $r e^{i\theta}$ (欧拉指数式)**
- **`Modulus` $r = |z| = \sqrt{x^2 + y^2}$ (模)** · **`Argument` $\arg(z)$ vs `Principal argument` $\text{Arg}(z) \in (-\pi, \pi]$ (幅角 vs 主幅角)**
- **`De Moivre's Theorem` (棣莫弗定理)** · **`n-th roots of unity` ($z^n = 1$ 的 $n$ 次单位根)** · **`Complex impedance / Phasor` (复阻抗/相量)**

### 7.2 Complete Roots & De Moivre Worked Walkthrough (Week 8 `complexNumbers_WorkedSolutions.pdf` 核心题型)
- **Worked English Example 7.1 (Finding All Cube Roots in Polar & Cartesian Form)**：
  *Find all complex solutions to $z^3 = -8i$, expressing each root in exponential form $re^{i\theta}$ and Cartesian form $x + iy$.*
  - *Step 1 (Write RHS in exponential form with general $+2\pi k$ period)*:
    $-8i$ lies on the negative imaginary axis: modulus $r = 8$, principal argument $\theta = -\frac{\pi}{2}$. Thus $-8i = 8 e^{i(-\pi/2 + 2\pi k)}$.
  - *Step 2 (Take cube root for $k = 0, 1, 2$)*:
    $z_k = 8^{1/3} \exp\left(i\,\frac{-\pi/2 + 2\pi k}{3}\right) = 2 \exp\left(i\left(-\frac{\pi}{6} + \frac{2\pi k}{3}\right)\right)$:
    - $k = 0$: $z_0 = 2 e^{-i\pi/6} = 2\left(\cos\frac{\pi}{6} - i\sin\frac{\pi}{6}\right) = \sqrt{3} - i$;
    - $k = 1$: $z_1 = 2 e^{i\pi/2} = 2(0 + i\cdot 1) = 2i$ *(Check: $(2i)^3 = 8i^3 = -8i$ ✓!)*;
    - $k = 2$: $z_2 = 2 e^{i 7\pi/6} = 2 e^{-i 5\pi/6} = -\sqrt{3} - i$.
- **De Moivre Multiple-Angle Trig Expansion Pattern**：
  *Express $\cos(3\theta)$ in terms of powers of $\cos\theta$*:
  By De Moivre, $\cos(3\theta) + i\sin(3\theta) = (\cos\theta + i\sin\theta)^3 = \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta$. Equating real parts and using $\sin^2\theta = 1 - \cos^2\theta$:
  $\cos(3\theta) = \cos^3\theta - 3\cos\theta(1 - \cos^2\theta) = 4\cos^3\theta - 3\cos\theta$.

---

## Topic 8: Sequences and Series — Progressions, Binomial, Maclaurin/Taylor & Convergence

### 8.1 Essential Bilingual Vocabulary (第八章核心中英术语对照)
- **`Sequence` $\{a_n\}$ (数列：有序列表)** vs **`Series` $\sum a_n$ (级数：各项累加和)** · **`Partial sum` $S_N$ (前 $N$ 项部分和)**
- **`Arithmetic progression (AP)` (`Common difference` $d$ 公差)** · **`Geometric progression (GP)` (`Common ratio` $r$ 公比)**
- **`Convergent` (收敛：部分和趋于有限极限) vs `Divergent` (发散)** · **`Radius of convergence` $R$ & `Interval of convergence` (收敛半径与收敛区间)**
- **`Binomial expansion` (二项式展开)** · **`Maclaurin series` (在 $x=0$ 展开) vs `Taylor polynomial of degree n about x = a` ($n$ 阶泰勒多项式)** · **`Truncation error / Remainder term` (截断误差/余项)**

### 8.2 Worked Taylor / Binomial / Ratio Test Exam Problems (Week 9 `L8` 核心题型)
- **Worked English Example 8.1 (Fractional Binomial Expansion & Validity Domain)**：
  *Find the first three non-zero terms in the binomial expansion of $f(x) = \frac{1}{\sqrt{4 - 3x}}$, and state the range of values of $x$ for which the expansion is valid.*
  - *Step 1 (Factor out the constant $4$ so the bracket begins with **$1 + u$**!)*:
    $$
    (4 - 3x)^{-1/2} = 4^{-1/2}\left(1 - \frac{3}{4}x\right)^{-1/2} = \frac{1}{2}\left(1 + u\right)^{\alpha}, \quad \text{where } \alpha = -\frac{1}{2},\ u = -\frac{3}{4}x
    $$
  - *Step 2 (Apply $(1+u)^\alpha = 1 + \alpha u + \frac{\alpha(\alpha-1)}{2!}u^2 + \dots$)*:
    $$
    \frac{1}{2}\left[1 + \left(-\frac{1}{2}\right)\left(-\frac{3}{4}x\right) + \frac{(-\frac{1}{2})(-\frac{3}{2})}{2}\left(-\frac{3}{4}x\right)^2 + \cdots\right] = \frac{1}{2}\left[1 + \frac{3}{8}x + \frac{27}{128}x^2 + \cdots\right] = \frac{1}{2} + \frac{3}{16}x + \frac{27}{256}x^2 + \cdots
    $$
  - *Step 3 (Convergence condition $|u| < 1$)*: $\left|-\frac{3}{4}x\right| < 1 \iff |x| < \frac{4}{3}$ (i.e. $-\frac{4}{3} < x < \frac{4}{3}$).
- **Worked English Example 8.2 (Ratio Test for Radius of Convergence)**：
  *Determine the radius of convergence of $\sum_{n=1}^\infty \frac{(-1)^n (x - 2)^n}{n \cdot 3^n}$.*
  - $L = \lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right| = \lim_{n\to\infty}\left|\frac{(x-2)^{n+1}}{(n+1)3^{n+1}} \cdot \frac{n\cdot 3^n}{(x-2)^n}\right| = \frac{|x - 2|}{3}\lim_{n\to\infty}\frac{n}{n+1} = \frac{|x - 2|}{3}$.
  - Series converges absolutely when $L < 1 \iff \frac{|x - 2|}{3} < 1 \iff |x - 2| < 3 \implies$ **Radius of convergence $R = 3$** (centred at $x = 2$).

---

## Topic 9: Differential Equations — First/Second-Order ODEs, Euler's Method & BME Models

### 9.1 Essential Bilingual Vocabulary (第九章核心中英术语对照)
- **`Ordinary Differential Equation (ODE)` (常微分方程：仅含单一自变量导数) vs `Partial Differential Equation (PDE)` (偏微分方程)**
- **`Order` (阶：最高阶导数的阶数)** · **`Linear` vs `Non-linear` (线性：因变量 $y$ 及其各阶导数均为一次幂且互不相乘；如含 $y^2$ 或 $y y'$ 则为非线性)** · **`Homogeneous` ($Q(x)=0$ 齐次) vs `Non-homogeneous / Inhomogeneous` (非齐次)**
- **`Separable equation` (可分离变量方程)** · **`Integrating factor` $\mu(x)$ (积分因子)** · **`Bernoulli equation` (伯努利方程)**
- **`Initial Value Problem (IVP)` / `Boundary condition` (初值问题/边界条件)** · **`Step size` $h$ (`Euler's numerical method` 欧拉法步长)** · **`Compartmental pharmacokinetic model` / `Windkessel haemodynamic model` (房室药代动力学模型/弹性腔血流模型)**

### 9.2 Worked KEATS `Tutorial 9` Solutions (RL Circuit, Bernoulli & Euler Table)
1. **Worked KEATS Tutorial 9 Q3 (RL Electrical Circuit Initial Value Problem)**：
   *Solve $iR + L\frac{di}{dt} = E$ ($R, L, E$ constants) subject to $i(0) = 0$.*
   - Divide by $L$ to get standard linear form: $\frac{di}{dt} + \frac{R}{L}i = \frac{E}{L}$.
   - Integrating factor: $\mu(t) = e^{\int (R/L)dt} = e^{(R/L)t}$.
   - Multiply through: $\frac{d}{dt}\left[i(t)e^{(R/L)t}\right] = \frac{E}{L}e^{(R/L)t} \implies i(t)e^{(R/L)t} = \frac{E}{L}\cdot\frac{L}{R}e^{(R/L)t} + C = \frac{E}{R}e^{(R/L)t} + C$.
   - Apply $i(0) = 0$: $0 = \frac{E}{R}(1) + C \implies C = -\frac{E}{R}$. Divide by $e^{(R/L)t}$:
     $$
     i(t) = \frac{E}{R}\left(1 - e^{-(R/L)t}\right) \quad \left(\text{steady-state current } i_\infty = \frac{E}{R},\ \text{time constant } \tau = \frac{L}{R}\right)
     $$
2. **Worked KEATS Tutorial 9 Q4a (Bernoulli ODE)**：
   *Find the general solution of $y' - y = x y^2$.*
   - Bernoulli with $n = 2$: substitute $z = y^{1-2} = y^{-1} \implies \frac{dz}{dx} = -y^{-2}\frac{dy}{dx}$.
   - Multiply original ODE by $-y^{-2}$: $-y^{-2}y' + y^{-1} = -x \implies \frac{dz}{dx} + z = -x$.
   - Integrating factor $\mu(x) = e^{\int 1\,dx} = e^x \implies \frac{d}{dx}(z e^x) = -x e^x$.
   - Integrate by parts ($\int (-x)e^x\,dx = -xe^x + e^x + C$): $z e^x = (1 - x)e^x + C \implies z = 1 - x + Ce^{-x} \implies y(x) = \frac{1}{1 - x + Ce^{-x}}$ (plus trivial solution $y \equiv 0$).
3. **Worked KEATS Lecture Handout (`Eulers_Method.pdf` Exact Table)**：
   *Use Euler's method with step size $h = 0.1$ to approximate $y(1.3)$ for $\frac{dy}{dx} = \frac{x}{y},\ y(1) = 2$, and compare with the analytical solution.*
   - Analytical separable solution: $\int y\,dy = \int x\,dx \implies \frac{y^2}{2} = \frac{x^2}{2} + C$; $y(1)=2 \implies 2 = 0.5 + C \implies y(x) = \sqrt{x^2 + 3}$, so $y_{\text{exact}}(1.3) = \sqrt{1.69 + 3} = \sqrt{4.69} \approx \mathbf{2.165641}$.
   - Euler iteration $y_{n+1} = y_n + 0.1\left(\frac{x_n}{y_n}\right)$:
     - $n=0$: $x_0 = 1.0,\ y_0 = 2.000000,\ f(x_0, y_0) = 1.0/2.0 = 0.500000$;
     - $n=1$: $x_1 = 1.1,\ y_1 = 2.0 + 0.1(0.5) = \mathbf{2.050000},\ f(x_1, y_1) = 1.1/2.05 \approx 0.536585$;
     - $n=2$: $x_2 = 1.2,\ y_2 = 2.05 + 0.1(0.536585) = \mathbf{2.103659},\ f(x_2, y_2) = 1.2/2.103659 \approx 0.570435$;
     - $n=3$: $x_3 = 1.3,\ y_3 = 2.103659 + 0.1(0.570435) = \mathbf{2.160702}$ (underestimates convex curve slightly, absolute error $\approx 0.0049$).

---

## Topic 10: Functions of Multiple Variables — Partials, Gradient, Hessian & Double Integrals

### 10.1 Essential Bilingual Vocabulary (第十章核心中英术语对照)
- **`Scalar field` $\phi(x, y)$ (标量场)** · **`Level curves / Contours` $\phi(x, y) = c$ (等值线/等势线：梯度向量 $\nabla\phi$ 处处垂直于等值线！)**
- **`First-order partial derivatives` $\phi_x = \frac{\partial\phi}{\partial x},\ \phi_y = \frac{\partial\phi}{\partial y}$ (一阶偏导数)** · **`Mixed second-order partial derivative` $\phi_{xy} = \frac{\partial^2\phi}{\partial x\partial y}$ (混合二阶偏导数)**
- **`Total differential` $df = \frac{\partial f}{\partial x}dx + \frac{\partial f}{\partial y}dy$ (全微分)** · **`Gradient vector` $\nabla f = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}\right)^T$ (梯度向量)** · **`Directional derivative` $D_{\hat{\mathbf{u}}}f = \nabla f \cdot \hat{\mathbf{u}}$ (沿**单位**向量 $\hat{\mathbf{u}}$ 的方向导数！)**
- **`Tangent plane` (切平面：$z - z_0 = f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)$)**
- **`Hessian matrix / Discriminant` $D = f_{xx}f_{yy} - (f_{xy})^2$** · **`Local maximum / Local minimum / Saddle point` (极大值点/极小值点/鞍点)**
- **`Iterated double integral` (累次二重积分)** · **`Polar coordinates Jacobian` $dx\,dy = r\,dr\,d\theta$ (极坐标面积微元)**

### 10.2 Directional Derivative, Tangent Plane & Changing to Polar Double Integrals
1. **Directional Derivative Trap**: If a question asks *"Find the directional derivative of $f(x,y)$ at $(1,2)$ in the direction of $\mathbf{v} = 3\mathbf{i} - 4\mathbf{j}$"*, you **MUST normalise $\mathbf{v}$ to a unit vector $\hat{\mathbf{u}} = \frac{\mathbf{v}}{\|\mathbf{v}\|} = \left(\frac{3}{5}, -\frac{4}{5}\right)$ FIRST**, then compute $\nabla f(1,2)\cdot\hat{\mathbf{u}}$! The maximum rate of increase at $(1,2)$ is $\|\nabla f(1,2)\|$, occurring in the direction of $\nabla f(1,2)$.
2. **Converting Cartesian Double Integrals to Polar Coordinates ($x^2 + y^2 = r^2$)**：
   - 凡看到积分域是**圆盘、圆环、半圆或扇形**，或者被积函数含 **$x^2 + y^2$**（如 $e^{-(x^2+y^2)}$）：
     - 第一象限四分之一圆：$0 \le \theta \le \frac{\pi}{2}$；上半平面半圆（$y \ge 0$）：**$0 \le \theta \le \pi$**；整圆：**$0 \le \theta \le 2\pi$**；
     - 替换 $x = r\cos\theta,\ y = r\sin\theta$，面积元替换为 **$dx\,dy = r\,dr\,d\theta$**！

---

## Official KEATS Sample Exam Paper (`Exam_paper_example.pdf`) — Verbatim English Stems & Full First-Class Model Solutions

### Part A: All 20 Compulsory MCQs (40 Marks)
- **Q1.** *What value does $\frac{e^x + 3}{10e^x + 5}$ approach as $x$ becomes large and positive?*
  Divide by $e^x$: $\frac{1 + 3e^{-x}}{10 + 5e^{-x}} \to \mathbf{\frac{1}{10}}$ (**Option b**).
- **Q2.** *Simplify $\frac{2}{3}\ln\frac{a^2 b}{c^2} + \frac{3}{2}\ln\frac{c}{ab} - \frac{1}{2}\ln(ab)$ to a single log term.*
  Powers: $a^{4/3 - 3/2 - 1/2} = a^{-2/3}$, $b^{2/3 - 3/2 - 1/2} = b^{-4/3}$, $c^{-4/3 + 3/2} = c^{1/6} \implies \mathbf{\ln\frac{c^{1/6}}{a^{2/3}b^{4/3}}}$ (**Option b**).
- **Q3.** *Find $\frac{dy}{dx}$ given $y^3 + 2x = x^4 - 3y$.*
  Implicitly differentiate: $3y^2\frac{dy}{dx} + 2 = 4x^3 - 3\frac{dy}{dx} \implies (3y^2+3)\frac{dy}{dx} = 4x^3 - 2 \implies \mathbf{\frac{dy}{dx} = \frac{4x^3 - 2}{3(y^2 + 1)}}$ (**Option d**).
- **Q4.** *Calculate the slope of the tangent to the curve $x^3 + y^3 = 3$ at the point $(1, 1)$.*
  $3x^2 + 3y^2\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{x^2}{y^2} = \mathbf{-1}$ at $(1,1)$ (**Option c**).
- **Q5.** *What is the magnitude of the vector $\mathbf{r} = 3\mathbf{i} + 2\mathbf{j} + 4\mathbf{k}$?*
  $\|\mathbf{r}\| = \sqrt{9 + 4 + 16} = \sqrt{29} \approx \mathbf{5.385}$ (**Option c**; beware Option b `29` forgot square root!).
- **Q6.** *What is the angle between $\mathbf{r}_1 = 2\mathbf{i} - \mathbf{k}$ and $\mathbf{r}_2 = -\mathbf{i} + 4\mathbf{j} - 2\mathbf{k}$?*
  $\mathbf{r}_1\cdot\mathbf{r}_2 = (2)(-1) + (0)(4) + (-1)(-2) = 0 \implies$ orthogonal = **`90 degrees`** (**Option a**).
- **Q7.** *A point $(1, 2)$ is transformed by first a rotation of $45^\circ$ in an anticlockwise direction, followed by a reflection in the $x$-axis. What are the new coordinates?*
  $\begin{pmatrix}1 & 0 \\ 0 & -1\end{pmatrix}\frac{1}{\sqrt{2}}\begin{pmatrix}1 & -1 \\ 1 & 1\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix} = \begin{pmatrix}1 & 0 \\ 0 & -1\end{pmatrix}\begin{pmatrix}-1/\sqrt{2} \\ 3/\sqrt{2}\end{pmatrix} = \left(-\frac{1}{\sqrt{2}}, -\frac{3}{\sqrt{2}}\right) \approx \mathbf{(-0.707, -2.121)}$ (**Option d**).
- **Q8.** *What is the **minor** at location row 3, column 2 in $\begin{pmatrix}1 & 3 & -2 \\ 6 & 2 & 3 \\ -2 & -1 & 0\end{pmatrix}$?*
  Delete row 3 & col 2: $M_{32} = \det\begin{pmatrix}1 & -2 \\ 6 & 3\end{pmatrix} = 3 - (-12) = \mathbf{15}$ (**Option d**; asks for *minor*, NOT cofactor!).
- **Q9.** *Find $\int \frac{1}{\sqrt{x(x+1)}}\,dx$.*
  Substitute $u = \sqrt{x}\ (dx = 2u\,du) \implies \int \frac{2\,du}{\sqrt{u^2+1}} = 2\ln(u + \sqrt{u^2+1}) + C = \mathbf{2\ln(\sqrt{x} + \sqrt{x+1}) + C}$ (**Option b**).
- **Q10.** *Which Riemann sum limit is correct?*
  $\mathbf{\lim_{\delta\theta\to 0}\sum_{\theta=0}^{\theta=\pi}\sin(\theta)\delta\theta = \int_0^\pi \sin\theta\,d\theta = 2}$ (**Option a**).
- **Q11.** *What is $\int_0^2 x^2 f(x^3)\,dx$ equal to if $\int_0^8 f(x)\,dx = 9$?*
  Let $u = x^3,\ du = 3x^2\,dx,\ u: 0\to 8 \implies \frac{1}{3}\int_0^8 f(u)\,du = \frac{9}{3} = \mathbf{3}$ (**Option b**).
- **Q12.** *Multiply $z_1 = 4\exp(-i\pi/4)$ and $z_2 = 3\exp(i\pi/2)$ (printed with shorthand exponent).*
  Moduli multiply $4\times 3 = 12$, arguments add $-\pi/4 + \pi/2 = +\pi/4 \implies \mathbf{12\exp(\pi/4)}$ (**Option b**).
- **Q13.** *If $z = -1 + \sqrt{3}i$, what is the argument of $z$?*
  Quadrant II ($x<0, y>0$): $\theta = \pi - \arctan(\sqrt{3}) = \pi - \frac{\pi}{3} = \mathbf{\frac{2\pi}{3}\text{ radians}}$ (**Option a**).
- **Q14.** *Evaluate $\lim_{x\to 0}\frac{\cos(kx) - 1}{x^2}$.*
  $\cos(kx) = 1 - \frac{k^2 x^2}{2} + \dots \implies \mathbf{-\frac{k^2}{2}}$ (**Option a**).
- **Q15.** *What is $1 + r + r^2 + r^3 + r^4 + r^5$ equal to if $r \neq 1$?*
  6 terms ($N = 6$) of GP $\implies \mathbf{\frac{1 - r^6}{1 - r}}$ (**Option d**).
- **Q16.** *The series $1 + \frac{x^2}{1!} + \frac{x^4}{2!} + \frac{x^6}{3!} + \dots$ is the Maclaurin expansion of:*
  Substitute $u = x^2$ into $e^u \implies \mathbf{e^{x^2}}$ (**Option a**).
- **Q17.** *Solve $\frac{dy}{dx} + y\cos x = \cos x$.*
  $\mu(x) = e^{\sin x} \implies \frac{d}{dx}(ye^{\sin x}) = e^{\sin x}\cos x \implies ye^{\sin x} = e^{\sin x} + e^C \implies \mathbf{y = 1 + e^C e^{-\sin x}}$ (**Option a**).
- **Q18.** *General form of a 4th-order ODE using $x$ as dependent variable and $y$ as independent variable:*
  $\mathbf{\frac{d^4 x}{dy^4} + f\left(x, y, \frac{dx}{dy}, \frac{d^2 x}{dy^2}, \frac{d^3 x}{dy^3}\right) = 0}$ (**Option b**).
- **Q19.** *Given $z = 2\sin(4xy) - 3\exp(2xy) + x^2 y^2$, find $\frac{\partial^2 z}{\partial x\partial y}$.*
  $z_y = 8x\cos(4xy) - 6x\exp(2xy) + 2x^2 y$; differentiate w.r.t. $x$ using Product Rule: $\mathbf{8\cos(4xy) - 32xy\sin(4xy) - 12xy\exp(2xy) - 6\exp(2xy) + 4xy}$ (**Option b**).
- **Q20.** *Evaluate $I = \int_0^\pi \int_2^4 r^2\sin\theta\,dr\,d\theta$.*
  $\left[\frac{r^3}{3}\right]_2^4 \cdot [-\cos\theta]_0^\pi = \frac{56}{3}\times 2 = \frac{112}{3} \approx \mathbf{37.33}$ (**Option c**).

---

### Part B & Part C: All 4 Long Structured SAQs (15 Marks Each — Complete English Model Scripts)

#### Question 21 (Multivariable Potential, Hessian Saddle Point & 2D Power Integral — 15 Marks)
*Given $\phi(x, y) = x^2 + 3xy - 3y$:*
- **(a) [2 marks]**: $\frac{\partial\phi}{\partial x} = 2x + 3y$ and $\frac{\partial\phi}{\partial y} = 3x - 3$.
- **(b) [6 marks]**: At a stationary point, $\frac{\partial\phi}{\partial x} = 0$ and $\frac{\partial\phi}{\partial y} = 0$:
  $3x - 3 = 0 \implies x = 1$; substituting into $2(1) + 3y = 0$ gives $y = -\frac{2}{3}$. Thus the unique stationary point is $\left(1, -\frac{2}{3}\right)$.
  Second-order partial derivatives: $\phi_{xx} = 2$, $\phi_{yy} = 0$, $\phi_{xy} = 3$.
  Hessian discriminant: $D = \phi_{xx}\phi_{yy} - (\phi_{xy})^2 = (2)(0) - 3^2 = -9 < 0$.
  **Since $D < 0$, $\left(1, -\frac{2}{3}\right)$ is a saddle point.**
- **(c) [2 marks]**: Given $\mathbf{E} = \begin{pmatrix}\partial\phi/\partial x \\ \partial\phi/\partial y\end{pmatrix} = \begin{pmatrix}2x + 3y \\ 3x - 3\end{pmatrix}$:
  - At the stationary point $\left(1, -\frac{2}{3}\right)$: $\mathbf{E} = \begin{pmatrix}0\\0\end{pmatrix}$, so **magnitude $\|\mathbf{E}\| = 0$** (direction is undefined).
  - At the origin $(0, 0)$: $\mathbf{E} = \begin{pmatrix}0\\-3\end{pmatrix}$, so **magnitude $\|\mathbf{E}\| = 3$**, **pointing in the negative $y$-direction ($-\mathbf{j}$)**.
- **(d) [5 marks]**: Power per unit area $P = \sigma(\mathbf{E}\cdot\mathbf{E})$ with $\sigma = 2$:
  $\mathbf{E}\cdot\mathbf{E} = (2x+3y)^2 + (3x-3)^2 = 13x^2 + 12xy + 9y^2 - 18x + 9$.
  Total power over $[0,1]\times[0,1]$:
  $$
  P_{\text{tot}} = 2\int_0^1 \left[\int_0^1 (13x^2 + 12xy + 9y^2 - 18x + 9)\,dx\right]dy = 2\int_0^1 \left(\frac{13}{3} + 6y + 9y^2\right)dy = 2\left[\frac{13}{3}y + 3y^2 + 3y^3\right]_0^1 = \mathbf{\frac{62}{3} \approx 20.67\text{ units}}
  $$

#### Question 22 ($3\times 3$ Eigenvalues & Orthogonal Normalised Eigenvectors — 15 Marks)
*Given $A = \begin{pmatrix}3 & 0 & 0 \\ 0 & 2 & 3 \\ 0 & 1 & 4\end{pmatrix}$:*
- **(a) [3 marks]**: Starting from $A\mathbf{x} = \lambda\mathbf{x}$ for a non-zero eigenvector $\mathbf{x} \neq \mathbf{0}$, rewrite as $(A - \lambda I)\mathbf{x} = \mathbf{0}$. For non-trivial solutions $\mathbf{x} \neq \mathbf{0}$ to exist, the matrix $(A - \lambda I)$ must be singular, requiring $\det(A - \lambda I) = 0$:
  $(3 - \lambda)[(2 - \lambda)(4 - \lambda) - 3] = (3 - \lambda)(\lambda^2 - 6\lambda + 5) = 0$.
- **(b) [3 marks]**: Factorising $(3 - \lambda)(\lambda - 1)(\lambda - 5) = 0$ yields the three eigenvalues **$\lambda_1 = 1,\ \lambda_2 = 3,\ \lambda_3 = 5$**.
- **(c) [5 marks]**:
  - Smallest eigenvalue $\lambda_1 = 1$: $(A - I)\mathbf{x} = \mathbf{0} \implies 2x_1 = 0,\ x_2 + 3x_3 = 0 \implies \mathbf{v}_1 = (0, -3, 1)^T$, $\|\mathbf{v}_1\| = \sqrt{10} \implies \mathbf{\hat{\mathbf{v}}_1 = \frac{1}{\sqrt{10}}(0, -3, 1)^T}$.
  - Largest eigenvalue $\lambda_3 = 5$: $(A - 5I)\mathbf{x} = \mathbf{0} \implies -2x_1 = 0,\ x_2 - x_3 = 0 \implies \mathbf{v}_3 = (0, 1, 1)^T$, $\|\mathbf{v}_3\| = \sqrt{2} \implies \mathbf{\hat{\mathbf{v}}_3 = \frac{1}{\sqrt{2}}(0, 1, 1)^T}$.
- **(d) [4 marks]**: Taking the cross product $\mathbf{v}_1 \times \mathbf{v}_3 = (0, -3, 1)^T \times (0, 1, 1)^T = (-4, 0, 0)^T$, choose perpendicular unit vector $\mathbf{v}_2 = (1, 0, 0)^T$. Substituting into $A\mathbf{v}_2$:
  $A\begin{pmatrix}1\\0\\0\end{pmatrix} = \begin{pmatrix}3\\0\\0\end{pmatrix} = 3\begin{pmatrix}1\\0\\0\end{pmatrix}$, confirming $\mathbf{v}_2 = (1, 0, 0)^T$ is an eigenvector with middle eigenvalue $\lambda_2 = 3$.

#### Question 23 (Two-Element Windkessel Cardiovascular ODE — 15 Marks)
*Given $\frac{dP(t)}{dt} + \frac{P(t) - P_{\text{out}}}{RC} = \frac{Q(t)}{C},\ P(0) = P_0$:*
- **(a) [8 marks]**: Rearrange into standard linear form $\frac{dP}{d\tau} + \frac{1}{RC}P(\tau) = \frac{Q(\tau)}{C} + \frac{P_{\text{out}}}{RC}$.
  Integrating factor $\mu(\tau) = e^{\tau/(RC)}$. Multiply through and integrate from $\tau = 0$ to $\tau = t$:
  $$
  \left[e^{\tau/(RC)}P(\tau)\right]_0^t = \frac{1}{C}\int_0^t Q(\tau)e^{\tau/(RC)}\,d\tau + P_{\text{out}}\left(e^{t/(RC)} - 1\right)
  $$
  $$
  \implies P(t) = P_{\text{out}} + (P_0 - P_{\text{out}})e^{-t/(RC)} + \frac{1}{C}\int_0^t Q(\tau)e^{-(t-\tau)/(RC)}\,d\tau
  $$
- **(b) [4 marks]**: Integrate Eq. (1) over one period $[0, T]$ and divide by $T$:
  $\frac{P(T) - P(0)}{T} + \frac{\overline{P} - P_{\text{out}}}{RC} = \frac{\overline{Q}}{C}$. By periodicity $P(T) = P(0)$, the first term vanishes; multiplying by $C$ gives $\overline{Q} = \frac{\overline{P} - P_{\text{out}}}{R}$.
- **(c) [3 marks]**: Setting $Q(\tau) = 0$ during diastole gives $P(t) = P_{\text{out}} + (P_0 - P_{\text{out}})e^{-t/(RC)}$. Since $R, C > 0$, $e^{-t/(RC)} \to 0$ exponentially as $t$ increases, so $P(t) \to P_{\text{out}}$.

#### Question 24 (Scaffolded Partial Fractions Integration — 15 Marks)
- **(a) [1 mark]**: $\int \frac{1}{t+3}\,dt = \ln|t+3| + C$.
- **(b) [2 marks]**: $\int \frac{t+1}{t^2+2t+2}\,dt = \frac{1}{2}\int \frac{2t+2}{t^2+2t+2}\,dt = \frac{1}{2}\ln(t^2+2t+2) + C$.
- **(c) [4 marks]**: $\int \frac{1}{t^2+2t+2}\,dt = \int \frac{1}{(t+1)^2 + 1}\,dt = \arctan(t+1) + C$.
- **(d) [8 marks]**: Set $\frac{t^2 - 2t - 5}{(t+3)(t^2+2t+2)} = \frac{A}{t+3} + \frac{Bt+C}{t^2+2t+2} \implies t^2 - 2t - 5 = A(t^2+2t+2) + (Bt+C)(t+3)$.
  $t = -3 \implies 10 = 5A \implies A = 2$; $t^2$ coeff $\implies 1 = A + B \implies B = -1$; $t = 0 \implies -5 = 4 + 3C \implies C = -3$.
  Rewrite $-t - 3 = -(t + 1) - 2$ and combine (a)–(c):
  $$
  I = 2\ln|t+3| - \frac{1}{2}\ln(t^2+2t+2) - 2\arctan(t+1) + K
  $$
