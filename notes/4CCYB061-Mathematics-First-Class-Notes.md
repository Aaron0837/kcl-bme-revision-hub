# 4CCYB061 Mathematics for Biomedical Engineering — 一等学位（First-Class Honours）全考点精讲与真题解析笔记

> **Module Code**: `4CCYB061` (`2026–27 SEM1`, 15 Credits)
> **Lecturers**: Dr. Antonios Pouliopoulos (Topics 1, 2, 3, 9, 10) · Dr. Michele Orini (Topics 4, 5, 6, 7, 8) · Dr. Elsa-Marie Otoo (Tutorials)
> **Target Grade**: **First-Class Honours (70%+ / 冲刺 85%+)**

---

## 0. 官方考核规则与一等学位考场策略（KEATS 2026–27 核准）

### 0.1 成绩构成与卷面结构
- **期末笔试（70%，Exam Period 1，2027 年 1 月）**：**2 小时线下监考笔试（In-Person Invigilated Exam）**
  - **Part A — 单项选择题（20 道 MCQs，共 40 分，每题 2 分，建议限时 55–60 分钟）**：全部必答，覆盖 Topics 1–10 全部章节，无倒扣分。
  - **Part B & Part C — 综合推导大题（SAQs，建议限时 55–60 分钟）**：
    - 2026–27 KEATS 课程大纲标注为 **3 道大题选做 2 道**（样卷 `Exam paper example` 历史版式为 Part B 2 选 1 [15 分] + Part C 2 选 1 [15 分]，核心总分占比一致）。每道大题由 `(a)(b)(c)(d)` 阶梯式小问组成，前一小问的结论往往直接作为后一小问的已知条件！
- **平时考核（30%）**：Summative Coursework（已于 11 月提交）。

> [!WARNING]
> **考场规则特别提醒（极为重要）**：
> 1. 根据 KEATS `4CCYB061` 官方说明，1 月线下正式考场为 **闭卷笔试（Closed-Book Pen-and-Paper Exam）**，**不允许携带纸质笔记进入正式考场**（不同于 `4CCYB040` MATLAB 机考的开卷规则）。平时在线测验、模拟自测与考前冲刺可直接使用本笔记速查，但进考场前务必用第 1 节速查表完成脱稿记忆！
> 2. **唯一允许携带的计算器型号**：**Casio fx-83** 或 **Casio fx-85** 系列（如 fx-83GT X / CW、fx-85GT X / CW）。严禁携带具有符号微积分/编程绘图功能的计算器（如 fx-991EX 的高阶积分功能在严格监考下可能被查验，请务必备好合规 fx-83/fx-85！）。

### 0.2 Casio fx-83 / fx-85 考场合法验算黑科技
即使没有微积分按键，Casio fx-83 / fx-85 依然能在考场上帮你**零失误验算 70% 的选择题**：
1. **极坐标/直角坐标一键互转（复数模与幅角神器）**：
   - 求 $z = -1 + \sqrt{3}i$ 的模和主幅角：按 `SHIFT` + `+` (`Pol(`) 输入 `Pol(-1, √3)` $\implies r = 2,\ \theta = 120^\circ = \frac{2\pi}{3}$（**自动处理第二、三象限符号，绝不会掉进 $\arctan$ 象限陷阱！**）。
   - 极坐标转直角坐标：按 `SHIFT` + `-` (`Rec(`) 输入 `Rec(r, θ)`。
2. **代数化简与对数合并题（特殊值代入法）**：
   - 遇到对数化简（如样卷 Q2）或复杂混合偏导（如样卷 Q19），取互质非平凡正数如 $a=2, b=3, c=5$ 或 $x=0.3, y=0.7$（注意弧度制 `RAD`！），分别算题干与 4 个选项的数值，**15 秒锁定唯一正确项**。
3. **导数与极限数值检验**：
   - 检验 $\lim_{x\to 0} \frac{\cos(kx)-1}{x^2}$：令 $k=3, x=0.001$（切到 `RAD` 模式！），计算 $\frac{\cos(0.003)-1}{0.001^2} \approx -4.5 = -\frac{3^2}{2}$，瞬间锁定 $-\frac{k^2}{2}$！
   - 检验隐函数导数 $\frac{dy}{dx}$ 在点 $(x_0, y_0)$ 的值：给 $x_0$ 加微小扰动 $\Delta x = 10^{-4}$ 估算斜率，或检查对称性。
4. **`TABLE` 模式检验级数与积分趋势**：利用 `MODE -> TABLE` 输入 $f(x)$，步长设为 $0.2$，可用复合梯形法在 30 秒内手算近似定积分，排除数量级或正负号错误的选项！

---

## 1. 全书十章秒杀方法决策速查表（Master Formula & Method Matrix）

| 题型特征 / 关键词 | 首选核心公式 / 标准解法 | 必须核对的前提条件 | 考官高频陷阱（失分重灾区） |
| :--- | :--- | :--- | :--- |
| **有理式/指数无穷极限** $x \to +\infty$ | 分子分母同除**增长最快项**（如 $e^x$ 或最高次幂 $x^n$） | 区分 $x\to +\infty$（$e^x\to\infty$）与 $x\to -\infty$（$e^x\to 0$） | 把 $\frac{e^x+3}{10e^x+5}$ 错看成常数比 $3/5$（正解 $1/10$） |
| **对数合并** $\sum c_i \ln(\dots)$ | $c\ln u = \ln(u^c)$，$\ln u + \ln v = \ln(uv)$，$\ln u - \ln v = \ln(u/v)$ | 真数严格为正 $a,b,c > 0$ | 负号后面多项未加括号：$-\frac{1}{2}\ln(ab) = \ln(a^{-1/2}b^{-1/2})$ |
| **隐函数求导** $F(x,y)=0$ | 两边对 $x$ 求导，凡遇到 $g(y)$ 必乘链式因子 $\frac{dy}{dx}$ | 分母 $\frac{\partial F}{\partial y} \neq 0$ | 漏乘 $\frac{dy}{dx}$，或移项提取公因式时正负号翻转 |
| **$0/0$ 或 $\infty/\infty$ 极限** | **L'Hôpital 法则** $\lim \frac{f'(x)}{g'(x)}$ 或 **Maclaurin 展开** | 每次用洛必达前**必须先验**确实是 $0/0$ 或 $\infty/\infty$ 型 | 对非不定式强行求导；$\cos(kx) \approx 1 - \frac{(kx)^2}{2}$ 忘平方 $k$ |
| **直线与平面夹角 $\alpha$** | $\sin\alpha = \frac{|\mathbf{v}\cdot\mathbf{n}|}{\|\mathbf{v}\|\|\mathbf{n}\|}$（方向向量 $\mathbf{v}$ 与法向量 $\mathbf{n}$） | 线面角 $\alpha \in [0, \pi/2]$ 与线法角 $\theta$ **互余** | 把 $\cos\theta$ 直接当成线面角的 $\cos\alpha$（应为 $\sin\alpha$！） |
| **2D 几何线性变换先后顺序** | 先做 $T_1$ 再做 $T_2$：**左乘** $\mathbf{v}' = T_2 (T_1 \mathbf{v}) = (T_2 T_1)\mathbf{v}$ | 逆时针旋转角 $\theta > 0$；矩阵乘法不可交换 | 顺序写反成 $T_1 T_2 \mathbf{v}$ |
| **$3\times 3$ 余子式 Minor vs 代数余子式 Cofactor** | **Minor $M_{ij}$**：划去第 $i$ 行第 $j$ 列的 $2\times 2$ 行列式（**不带 $(-1)^{i+j}$**）；**Cofactor $C_{ij} = (-1)^{i+j}M_{ij}$** | 伴随矩阵 $\text{adj}(A) = C^T$（**必须转置！**） | 题目问 **Minor** 却多乘了 $(-1)^{i+j}$，或求逆时忘转置代数余子式矩阵 |
| **矩阵特征值与归一化特征向量** | $\det(A - \lambda I) = 0 \implies (A-\lambda I)\mathbf{x} = \mathbf{0} \implies \hat{\mathbf{x}} = \frac{\mathbf{x}}{\|\mathbf{x}\|}$ | 特征向量必为**非零向量** $\mathbf{x} \neq \mathbf{0}$ | 忘记 **Normalised**（未除以模长 $\sqrt{x_1^2+x_2^2+x_3^2}$）痛失 2 分 |
| **不可约二次因式积分** $\frac{Ax+B}{t^2+pt+q}$ | 先凑分母导数 $\frac{A}{2}\frac{2t+p}{t^2+pt+q} \to \ln$，余数配方 $\frac{1}{(t+a)^2+b^2} \to \frac{1}{b}\arctan\frac{t+a}{b}$ | $\Delta = p^2 - 4q < 0$ 无法实数因式分解 | $\int \frac{dt}{u^2+b^2} = \frac{1}{b}\arctan\frac{u}{b}$ 漏掉前面的系数 $\frac{1}{b}$ |
| **信号均值 Mean vs 均方根 RMS** | $\bar{f} = \frac{1}{b-a}\int_a^b f(t)\,dt$，$\quad f_{\text{rms}} = \sqrt{\frac{1}{b-a}\int_a^b [f(t)]^2\,dt}$ | 先平方、再求积分平均、最后开根号 | 忘记除以区间长度 $(b-a)$，或先积分再平方 |
| **复数主幅角 $\arg(z)$** | 画 Argand 复平面象限图！第二象限：$x<0,y>0 \implies \pi - \arctan\frac{|y|}{|x|}$ | 主值区间通常取 $(-\pi, \pi]$ | 直接按 $\arctan(y/x)$ 把 $-1+\sqrt{3}i$ 算成 $-\pi/3$（正解 $2\pi/3$！） |
| **等比数列有限项求和** | $\sum_{k=0}^{N-1} a r^k = a\frac{1 - r^N}{1 - r}$（$N$ 是**总项数**，不是末项指数！） | $r \neq 1$；无穷级数收敛需 $\|r\| < 1$ | $1 + r + r^2 + \dots + r^5$ 共有 **6 项**，分子是 $1-r^6$ 而非 $1-r^5$！ |
| **一阶线性 ODE** $y' + P(x)y = Q(x)$ | 积分因子 $\mu(x) = e^{\int P(x)\,dx} \implies \frac{d}{dx}[\mu(x)y] = \mu(x)Q(x)$ | 先把 $y'$ 系数化为 **1**！常数 $C$ 写在积分号括号内：$y = \frac{1}{\mu}\left(\int \mu Q\,dx + C\right)$ | 漏把常数 $C$ 除以 $\mu(x)$，写成 $y = y_p + C$（大错！） |
| **二元驻点分类（Hessian 判别式）** | 令 $f_x=0, f_y=0$；算 $D = f_{xx}f_{yy} - (f_{xy})^2$ | $D>0, f_{xx}>0$ 极小；$D>0, f_{xx}<0$ 极大；**$D<0$ 鞍点 Saddle**；$D=0$ 失效 | $D = f_{xx}f_{yy} - f_{xy}^2$ 减号写反，或把 $D<0$ 误判为极小值 |
| **极坐标二重积分** | $x = r\cos\theta,\ y = r\sin\theta,\quad dx\,dy = r\,dr\,d\theta$ | 雅可比因子 $r$；先对内层积分变量算上下限 | 忘记乘雅可比因子 $r$，或 $\int_0^\pi \sin\theta\,d\theta = 2$ 错算成 $0$ |

---

## 2. 逐章核心定理、推导与生医工程模型深度精讲（Topics 1 – 10）

### Topic 1: Introduction — 代数、指对数、三角函数与基础极限

#### 1.1 指数与对数铁律（Laws of Exponentials & Logarithms）
对于 $a, b > 0$ 且底数 $B > 0, B \neq 1$：
$$
\ln(ab) = \ln a + \ln b, \qquad \ln\left(\frac{a}{b}\right) = \ln a - \ln b, \qquad \ln(a^p) = p\ln a
$$
$$
\log_B x = \frac{\ln x}{\ln B}, \qquad e^{\ln x} = x\ (x>0), \qquad \ln(e^x) = x\ (\forall x \in \mathbb{R})
$$
- **生医应用**：
  - **pH 酸碱度**：$\text{pH} = -\log_{10}[\text{H}^+] \implies [\text{H}^+] = 10^{-\text{pH}}$。
  - **分贝信号衰减（dB）**：超声/医学电子中幅度增益 $G_{\text{dB}} = 20\log_{10}\left(\frac{V_{\text{out}}}{V_{\text{in}}}\right)$，功率增益 $G_{\text{dB}} = 10\log_{10}\left(\frac{P_{\text{out}}}{P_{\text{in}}}\right)$。$-3\text{ dB}$ 对应功率减半（$10^{-0.3} \approx 0.501$），幅度变为 $1/\sqrt{2} \approx 0.707$。
  - **Beer-Lambert 光吸收定律**（血氧仪 Pulse Oximetry 核心）：$I(x) = I_0 e^{-\mu x} \implies A = \ln(I_0/I) = \mu x$。

#### 1.2 三角恒等式与正余弦定理（必背工具箱）
- **毕达哥拉斯恒等式**：$\cos^2\theta + \sin^2\theta = 1$，$\quad 1 + \tan^2\theta = \sec^2\theta$，$\quad 1 + \cot^2\theta = \csc^2\theta$。
- **和差角与倍角/降幂公式（积分高频必用！）**：
  $$
  \sin(A \pm B) = \sin A\cos B \pm \cos A\sin B, \qquad \cos(A \pm B) = \cos A\cos B \mp \sin A\sin B
  $$
  $$
  \sin(2\theta) = 2\sin\theta\cos\theta, \qquad \cos(2\theta) = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta
  $$
  $$
  \cos^2\theta = \frac{1 + \cos(2\theta)}{2}, \qquad \sin^2\theta = \frac{1 - \cos(2\theta)}{2}
  $$
- **任意三角形正弦与余弦定理**（Week 1 讲义含几何证明，用于生物力学关节力矩解算）：
  $$
  \frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R, \qquad c^2 = a^2 + b^2 - 2ab\cos C
  $$

#### 1.3 反函数与传感器校准区间（Calibration Uniqueness）
- 函数 $y = f(x)$ 在区间 $I$ 上存在唯一反函数 $x = f^{-1}(y)$ 的充要条件是 $f$ 在 $I$ 上**严格单调（一对一 Injection）**。
- **误差放大律**：局部反解敏感度 $\left|\frac{dx}{dy}\right| = \frac{1}{|f'(x)|}$。当传感器工作在极值/饱和区附近（$f'(x) \approx 0$）时，微小的读数噪声 $\Delta y$ 会导致反推浓度 $\Delta x \approx \frac{\Delta y}{f'(x)}$ 急剧发散！

---

### Topic 2: Differentiation — 微分法则、隐函数、洛必达与极值优化

#### 2.1 标准导数表与四大求导法则
- **基本导数**（角度一律为**弧度 Radian**！）：
  - $(x^n)' = nx^{n-1}$，$\quad (e^{kx})' = ke^{kx}$，$\quad (a^x)' = a^x \ln a$，$\quad (\ln|x|)' = \frac{1}{x}$
  - $(\sin x)' = \cos x$，$\quad (\cos x)' = -\sin x$，$\quad (\tan x)' = \sec^2 x$
  - $(\arcsin x)' = \frac{1}{\sqrt{1-x^2}}$，$\quad (\arccos x)' = -\frac{1}{\sqrt{1-x^2}}$，$\quad (\arctan x)' = \frac{1}{1+x^2}$
  - 双曲函数：$(\sinh x)' = \cosh x$，$\quad (\cosh x)' = \sinh x$（其中 $\sinh x = \frac{e^x-e^{-x}}{2},\ \cosh x = \frac{e^x+e^{-x}}{2},\ \cosh^2 x - \sinh^2 x = 1$）。
- **乘积法则（Product Rule）**：$(uv)' = u'v + uv'$
- **商法则（Quotient Rule）**：$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$（口诀：**子导母不导 减 母导子不导，除以分母平方**）
- **链式法则（Chain Rule）**：$\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}$

#### 2.2 隐函数求导、对数求导与参数方程求导
1. **隐函数求导（Implicit Differentiation — 样卷连考 2 题！）**：
   - 步骤：方程两边逐项对 $x$ 求导 $\to$ 含 $y$ 项按链式法则写成 $\frac{d}{dy}[g(y)]\cdot\frac{dy}{dx}$ $\to$ 将所有含 $\frac{dy}{dx}$ 的项移到左边提取公因式，其余项移到右边相除。
   - 注意乘积项如 $\frac{d}{dx}(x^2 y^3) = 2x y^3 + x^2 (3y^2 \frac{dy}{dx})$！
2. **对数求导法（Logarithmic Differentiation）**：
   - 适用于幂指函数 $y = [u(x)]^{v(x)}$ 或多项连乘除 $y = \frac{(x+1)^3\sqrt{x-2}}{(2x+5)^4}$：先取对数 $\ln y = v(x)\ln u(x)$，再两边求导 $\frac{1}{y}\frac{dy}{dx} = \dots$，最后把 $y$ 乘回右边。
3. **参数方程求导（Parametric Differentiation）**：
   - 若 $x = x(t),\ y = y(t)$，则：
     $$
     \frac{dy}{dx} = \frac{\dot{y}(t)}{\dot{x}(t)}, \qquad \frac{d^2 y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right) = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\dot{x}(t)} = \frac{\ddot{y}\dot{x} - \dot{y}\ddot{x}}{(\dot{x})^3}
     $$
     *（高危陷阱：二阶参数导数**绝不等于** $\frac{\ddot{y}}{\ddot{x}}$！必须除以 $\dot{x}$！）*

#### 2.3 驻点、拐点与 L'Hôpital 法则
- **驻点分类（Stationary Points，$f'(x_0)=0$）**：
  - $f''(x_0) > 0 \implies$ 局部极小值（Local Minimum）；
  - $f''(x_0) < 0 \implies$ 局部极大值（Local Maximum）；
  - $f''(x_0) = 0 \implies$ **二阶导数判别法失效！** 必须检查 $f'(x)$ 在 $x_0$ 左右两侧是否变号（如 $y=x^4$ 在 $x=0$ 处 $f''(0)=0$ 但仍是极小值；$y=x^3$ 在 $x=0$ 处不变号，为水平拐点 Inflection Point）。
- **拐点（Point of Inflection）**：凹凸性改变的点，必要条件（二阶可导时）$f''(x_0)=0$ **且** $f''(x)$ 在 $x_0$ 两侧变号（或 $f'''(x_0) \neq 0$）。
- **L'Hôpital 法则**：若 $\lim_{x\to a} f(x) = \lim_{x\to a} g(x) = 0$（或 $\pm\infty$），且右侧极限存在，则 $\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}$。对 $0\cdot\infty$ 型先改写为 $\frac{f}{1/g}$；对 $1^\infty, 0^0, \infty^0$ 型先取对数 $\ln L$。

---

### Topic 3: Vectors — 空间向量、点积叉积、直线与平面方程

#### 3.1 点积（Scalar / Dot Product）与投影
设 $\mathbf{a} = (a_1, a_2, a_3)$，$\mathbf{b} = (b_1, b_2, b_3)$：
$$
\mathbf{a}\cdot\mathbf{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = \|\mathbf{a}\|\|\mathbf{b}\|\cos\theta
$$
- **夹角公式**：$\theta = \arccos\left(\frac{\mathbf{a}\cdot\mathbf{b}}{\|\mathbf{a}\|\|\mathbf{b}\|}\right)$。特例：$\mathbf{a} \perp \mathbf{b} \iff \mathbf{a}\cdot\mathbf{b} = 0$（非零向量正交充要条件）。
- **标量投影与向量投影**：$\mathbf{a}$ 在 $\mathbf{b}$ 方向上的标量投影为 $\text{comp}_{\mathbf{b}}\mathbf{a} = \mathbf{a}\cdot\hat{\mathbf{b}} = \frac{\mathbf{a}\cdot\mathbf{b}}{\|\mathbf{b}\|}$；向量投影为 $\text{proj}_{\mathbf{b}}\mathbf{a} = \left(\frac{\mathbf{a}\cdot\mathbf{b}}{\|\mathbf{b}\|^2}\right)\mathbf{b}$。

#### 3.2 叉积（Vector / Cross Product）与面积体积
$$
\mathbf{a}\times\mathbf{b} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix} = (a_2 b_3 - a_3 b_2)\mathbf{i} - (a_1 b_3 - a_3 b_1)\mathbf{j} + (a_1 b_2 - a_2 b_1)\mathbf{k}
$$
- **性质**：
  1. **反交换律**：$\mathbf{b}\times\mathbf{a} = -(\mathbf{a}\times\mathbf{b})$；自身叉积 $\mathbf{a}\times\mathbf{a} = \mathbf{0}$。
  2. **双向正交（一等学位做题利器！）**：$\mathbf{a}\times\mathbf{b}$ **同时垂直于 $\mathbf{a}$ 和 $\mathbf{b}$**！当题目（如样卷 Q22d）要求“找第三个向量同时垂直于已知的两个特征向量 $\mathbf{v}_1, \mathbf{v}_2$”时，直接算 $\mathbf{v}_3 = \mathbf{v}_1 \times \mathbf{v}_2$ 秒出答案！
  3. **几何面积**：$\|\mathbf{a}\times\mathbf{b}\| = \|\mathbf{a}\|\|\mathbf{b}\|\sin\theta =$ 平行四边形面积；**三角形面积** $= \frac{1}{2}\|\mathbf{a}\times\mathbf{b}\|$。
  4. **混合积（Scalar Triple Product）**：$V_{\text{平行六面体}} = |\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|$；三向量共面 $\iff \mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = 0$。

#### 3.3 三维空间中的直线与平面（Lines & Planes in $\mathbb{R}^3$ — 手术导航核心）
1. **直线方程**（过点 $\mathbf{r}_0 = (x_0, y_0, z_0)$，方向向量 $\mathbf{v} = (l, m, n)$）：
   - 向量式：$\mathbf{r}(t) = \mathbf{r}_0 + t\mathbf{v}$
   - 笛卡尔对称式：$\frac{x - x_0}{l} = \frac{y - y_0}{m} = \frac{z - z_0}{n} = t$
2. **平面方程**（过点 $\mathbf{r}_0$，法向量 $\mathbf{n} = (A, B, C)$）：
   - 点法式 / 向量式：$(\mathbf{r} - \mathbf{r}_0)\cdot\mathbf{n} = 0 \iff \mathbf{r}\cdot\mathbf{n} = d$
   - 一般笛卡尔式：$Ax + By + Cz = D$（其中 $D = Ax_0 + By_0 + Cz_0$，**直接读出法向量 $\mathbf{n} = (A, B, C)$**！）。
   - **已知平面上不共线三点 $P, Q, R$ 求平面方程**：取 $\mathbf{n} = \overrightarrow{PQ} \times \overrightarrow{PR}$，再代入点 $P$ 即可！
3. **点 $P_1(x_1, y_1, z_1)$ 到平面 $Ax + By + Cz + k = 0$（或 $Ax + By + Cz = D$）的最短垂直距离**：
   $$
   d = \frac{|Ax_1 + By_1 + Cz_1 - D|}{\sqrt{A^2 + B^2 + C^2}}
   $$
4. **探针轨迹与靶平面求交（经典立体定向穿刺题）**：
   - 将 $\mathbf{r}(t) = (x_0 + lt,\ y_0 + mt,\ z_0 + nt)$ 代入 $Ax + By + Cz = D$ 解出参数 $t^*$：
     - 若 $\mathbf{n}\cdot\mathbf{v} \neq 0$，唯一交点对应 $t^* = \frac{D - \mathbf{n}\cdot\mathbf{r}_0}{\mathbf{n}\cdot\mathbf{v}}$；穿刺实际走过的路程为 $\|t^* \mathbf{v}\| = |t^*|\sqrt{l^2+m^2+n^2}$（注意 $t^* < 0$ 表示在反向延长线上，正向探针 $t \ge 0$ 无法命中！）。
     - 若 $\mathbf{n}\cdot\mathbf{v} = 0$，轨迹与平面平行（若 $\mathbf{n}\cdot\mathbf{r}_0 = D$ 则整条线躺在平面内）。

---

### Topic 4: Matrices — 线性变换、行列式、逆矩阵与特征值问题

#### 4.1 2D 几何变换矩阵（Geometric Transformations — 样卷 Q7 原题考点！）
对列向量 $\mathbf{x} = \begin{pmatrix} x \\ y \end{pmatrix}$ 进行线性变换 $\mathbf{x}' = M\mathbf{x}$：
- **绕原点逆时针旋转 $\theta$ 角（Anticlockwise Rotation）**：
  $$
  R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
  $$
  *(顺时针旋转 $\theta$ 即代入 $-\theta$：右上变 $+\sin\theta$，左下变 $-\sin\theta$；若记混，用标准基向量 $\mathbf{e}_1 = (1,0)^T$ 和 $\mathbf{e}_2 = (0,1)^T$ 画图看变换后落到哪，第 1 列就是 $T(\mathbf{e}_1)$，第 2 列就是 $T(\mathbf{e}_2)$，**永远不会错**！)*
- **常见镜像反射（Reflections）**：
  - 关于 **$x$ 轴反射**：$\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$；关于 **$y$ 轴反射**：$\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$；
  - 关于 **$y = x$ 反射**：$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$；关于 **$y = -x$ 反射**：$\begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$。
- **复合变换顺序铁律**：**先执行变换 $A$，再执行变换 $B$** $\implies$ 总变换矩阵为 **$M = BA$**（后做的变换在**左边**！）：
  $$
  \mathbf{x}_{\text{final}} = B(A\mathbf{x}) = (BA)\mathbf{x}
  $$

#### 4.2 行列式、子式（Minor）、代数余子式（Cofactor）与逆矩阵
1. **$2\times 2$ 矩阵求逆秒杀公式**：
   $$
   A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \implies \det(A) = ad - bc, \qquad A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} \quad (\det A \neq 0)
   $$
   *(主对角线互换，副对角线变号，除以行列式。做完立刻心算 $AA^{-1} = I$ 验算！)*
2. **$3\times 3$ 矩阵的 Minor、Cofactor 与 Adjugate 求逆（样卷 Q8 原题考点！）**：
   - **子式（Minor $M_{ij}$）**：删去第 $i$ 行和第 $j$ 列后剩下的 $2\times 2$ 子矩阵的行列式（**不乘符号因子**！）。
   - **代数余子式（Cofactor $C_{ij}$）**：带棋盘正负号：
     $$
     C_{ij} = (-1)^{i+j} M_{ij}, \qquad \text{符号棋盘} = \begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}
     $$
   - **行列式按任意行/列展开**：$\det(A) = \sum_{j=1}^3 a_{ij} C_{ij}$（优先选含 `0` 最多的那一行或那一列展开！）。
   - **伴随矩阵与逆矩阵**：
     $$
     \text{adj}(A) = C^T = \begin{pmatrix} C_{11} & C_{21} & C_{31} \\ C_{12} & C_{22} & C_{32} \\ C_{13} & C_{23} & C_{33} \end{pmatrix}, \qquad A^{-1} = \frac{1}{\det(A)}\text{adj}(A)
     $$
3. **线性方程组 $A\mathbf{x} = \mathbf{b}$ 解的存在唯一性**：
   - $\det(A) \neq 0$（满秩）：**唯一解** $\mathbf{x} = A^{-1}\mathbf{b}$。若 $\det(A) = \varepsilon \approx 0$（病态矩阵 Ill-conditioned），测量微小误差 $\Delta\mathbf{b}$ 会被放大 $1/\varepsilon$ 倍。
   - $\det(A) = 0$（奇异矩阵 Singular）：消元后出现 $0 = 0$ 则有**无穷多解**（相容 Consistent）；出现 $0 = c \neq 0$ 则**无解**（矛盾 Inconsistent）。

#### 4.3 特征值与特征向量（Eigenvalues & Eigenvectors — 样卷 Q22 15分大题！）
1. **定义与特征方程推导（标准 3 分答题模板）**：
   - 由 $A\mathbf{x} = \lambda\mathbf{x}$（其中 $\mathbf{x} \neq \mathbf{0}$），改写为 $A\mathbf{x} = \lambda I\mathbf{x} \implies (A - \lambda I)\mathbf{x} = \mathbf{0}$。
   - 因为特征向量 $\mathbf{x} \neq \mathbf{0}$，齐次线性方程组有非零解（Non-trivial solution）的充要条件是系数矩阵奇异：
     $$
     \det(A - \lambda I) = 0 \quad \text{（特征方程 Characteristic Equation）}
     $$
2. **快速自检恒等式（一等学位防错绝招！）**：
   - 所有特征值之和等于矩阵的**迹（Trace，主对角线元素之和）**：$\sum_{i=1}^n \lambda_i = \text{tr}(A) = \sum_{i=1}^n a_{ii}$。
   - 所有特征值之积等于矩阵的**行列式**：$\prod_{i=1}^n \lambda_i = \det(A)$。
   - *每次解出三次特征多项式的根后，花 3 秒钟加一加看是否等于主对角线之和，100% 杜绝解方程算错根！*
3. **归一化特征向量（Normalised Eigenvector）**：
   - 对每个 $\lambda_k$，解 $(A - \lambda_k I)\mathbf{x} = \mathbf{0}$ 得到非零基础解向量 $\mathbf{v}_k$，再除以欧氏模长：
     $$
     \hat{\mathbf{v}}_k = \pm \frac{\mathbf{v}_k}{\|\mathbf{v}_k\|}
     $$
   - 若 $A$ 为**实对称矩阵**（$A^T = A$），不同特征值对应的特征向量**必然相互正交**（$\mathbf{v}_i \cdot \mathbf{v}_j = 0$）；若 $A$ 非对称（如样卷 Q22），不同特征值的特征向量**不一定**互相垂直！

---

### Topic 5: Integration — 不定积分、换元、分部积分与有理分式分解

#### 5.1 核心积分公式与黎曼和定义
- **黎曼和定义定积分（样卷 Q10 原题考点！）**：
  $$
  \lim_{\delta x \to 0} \sum_{x=a}^{x=b} f(x)\,\delta x = \int_a^b f(x)\,dx
  $$
  *（看清极限是 $\delta x \to 0$ 而不是 $\delta x \to \infty$！）*
- **高阶常考标准积分**：
  - $\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C$（看到分式积分，**第一反应永远先看分子能不能凑成分母的导数**！）
  - $\int \frac{1}{x^2 + a^2}\,dx = \frac{1}{a}\arctan\left(\frac{x}{a}\right) + C$
  - $\int \frac{1}{\sqrt{a^2 - x^2}}\,dx = \arcsin\left(\frac{x}{a}\right) + C$
  - $\int \frac{1}{\sqrt{x^2 \pm a^2}}\,dx = \ln\left|x + \sqrt{x^2 \pm a^2}\right| + C$（即 $\text{arsinh}\frac{x}{a}$ 或 $\text{arcosh}\frac{x}{a}$）

#### 5.2 换元积分（Substitution）与分部积分（Integration by Parts）
1. **定积分换元铁律**：设 $u = g(x)$，**必须同步替换微元 $du = g'(x)\,dx$ 和上下限 $u(a), u(b)$**！
   - 例（样卷 Q11）：已知 $\int_0^8 f(u)\,du = 9$，求 $I = \int_0^2 x^2 f(x^3)\,dx$。令 $u = x^3 \implies du = 3x^2\,dx \implies x^2\,dx = \frac{1}{3}du$；当 $x: 0\to 2$ 时 $u: 0\to 8$，故 $I = \frac{1}{3}\int_0^8 f(u)\,du = 3$。
2. **分部积分与 LIATE 选 $u$ 优先级**：
   $$
   \int u\,dv = uv - \int v\,du
   $$
   - 选 $u$ 优先级：**L**ogarithmic ($\ln x$) $>$ **I**nverse trig ($\arctan x$) $>$ **A**lgebraic ($x^n$) $>$ **T**rigonometric ($\sin x, \cos x$) $>$ **E**xponential ($e^{kx}$)。
   - 特例：求 $\int \ln x\,dx$ 或 $\int \arctan x\,dx$ 时，令 $u = \ln x,\ dv = 1\cdot dx$！
   - 循环分部积分：$\int e^{ax}\cos(bx)\,dx$ 做两次分部积分后移项解方程，得 $\frac{e^{ax}}{a^2+b^2}(a\cos bx + b\sin bx) + C$。

#### 5.3 部分分式分解（Partial Fractions — 样卷 Q24 15分大题！）
前提：必须是**真分式**（分子次数 $<$ 分母次数；若分子次数 $\ge$ 分母次数，**先做多项式长除法**！）。
1. **互异一次因式**：$\frac{P(x)}{(x-a)(x-b)} = \frac{A}{x-a} + \frac{B}{x-b}$（可用遮盖法 Cover-up rule 秒求 $A, B$）。
2. **重根一次因式**：$\frac{P(x)}{(x-a)^2(x-b)} = \frac{A}{x-a} + \frac{B}{(x-a)^2} + \frac{C}{x-b}$。
3. **不可约二次因式（Irreducible Quadratic，$t^2+pt+q$ 无实根）**：
   $$
   \frac{P(t)}{(t-a)(t^2 + pt + q)} = \frac{A}{t-a} + \frac{Bt + C}{t^2 + pt + q}
   $$
   - **分子必须设为一次式 $Bt + C$**（绝不能只设常数 $B$！）。
   - 通分后令 $t = a$ 先秒出 $A$，再代 $t = 0$ 和比较最高次项系数秒出 $B, C$。
   - 积分 $\int \frac{Bt+C}{(t+\alpha)^2 + \beta^2}\,dt$ 时，把分子拆成 $B(t+\alpha) + (C - B\alpha)$：第一项出 $\frac{B}{2}\ln\big((t+\alpha)^2+\beta^2\big)$，第二项出 $\frac{C-B\alpha}{\beta}\arctan\left(\frac{t+\alpha}{\beta}\right)$！

---

### Topic 6: Applications of Integration — 几何物理量与生物信号均值/RMS（Dr. Orini 讲义原版全收录）

以下是 Week 7 `Lecture 6` 与手写精讲 `Worked_examples_final.pdf` 的 **6 大必考积分应用公式**：

| 应用物理/几何量 | 标准积分公式（$a \le x \le b$） | KEATS 讲义真题结论与量纲核查 |
| :--- | :--- | :--- |
| **1. 旋转体体积（绕 $x$ 轴）** | $V_x = \pi \int_a^b [y(x)]^2\,dx$（空心环垫圈法：$\pi\int_a^b (R_{\text{out}}^2 - R_{\text{in}}^2)\,dx$） | 绕 $y$ 轴：$V_y = \pi\int_c^d [x(y)]^2\,dy$ 或柱壳法 $2\pi\int_a^b x y(x)\,dx$ |
| **2. 平面曲线弧长（Arc Length）** | $L = \int_a^b \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$ | 讲义 Ex 3：$y=3x+2\ (1\le x\le 5) \implies L = 4\sqrt{10} \approx 12.65$ |
| **3. 旋转曲面侧面积（Surface of Revolution）** | $A_s = \int_a^b 2\pi y(x)\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$ | 讲义 Ex 4：$y=x^3\ (0\le x\le 4)$，换元 $u=1+9x^4 \implies \frac{\pi}{27}(2305^{3/2}-1)$ |
| **4. 均匀薄板质心（Centre of Mass / Centroid）** | 总质量 $M = m\int_a^b h(x)\,dx$；$\bar{x} = \frac{M_y}{M} = \frac{\int_a^b x\cdot m h(x)\,dx}{M}$ | 讲义 Ex 1：对称三角形 $y=\pm 3x\ (0\le x\le 1) \implies (\bar{x}, \bar{y}) = (\frac{2}{3}, 0)$ |
| **5. 转动惯量（Moment of Inertia）** | $I_y = \int x^2\,dm$（条带微元质量 $dm = m\cdot h(x)\,dx$，乘以到转轴距离平方 $x^2$） | 讲义 Ex 2：边长 $b$ 正方形薄板绕中心 $y$ 轴 $I_y = \frac{mb^4}{12} = \frac{Mb^2}{12}$ |
| **6. 信号均值与均方根（Mean & RMS）** | $\text{Mean} = \frac{1}{b-a}\int_a^b f(t)\,dt$，$\quad \text{RMS} = \sqrt{\frac{1}{b-a}\int_a^b [f(t)]^2\,dt}$ | 讲义 Ex 5：$f(t)=t^2\ (1\le t\le 3) \implies \text{Mean}=\frac{13}{3},\ \text{RMS}=\sqrt{24.2}\approx 4.92$ |

- **工程快记结论**：正弦交流电或生物电信号 $v(t) = V_0\sin(\omega t)$ 在整周期 $[0, T]$ 上：**均值 $\bar{v} = 0$**，而 **均方根 $v_{\text{rms}} = \frac{V_0}{\sqrt{2}} \approx 0.707 V_0$**（因为 $\sin^2$ 的整周期平均值为 $1/2$！）。

---

### Topic 7: Complex Numbers — 复数三种形式、象限幅角、棣莫弗定理与单位根

#### 7.1 三种表示法与四象限主幅角表
$$
z = x + iy = r(\cos\theta + i\sin\theta) = r e^{i\theta}, \qquad r = |z| = \sqrt{x^2 + y^2}, \qquad z^* = x - iy = r e^{-i\theta}
$$
- **复数除法**：分子分母同乘分母共轭 $\frac{z_1}{z_2} = \frac{z_1 z_2^*}{|z_2|^2}$（分母瞬间变为实数 $x_2^2 + y_2^2$！）。
- **主幅角 $\theta = \arg(z) \in (-\pi, \pi]$ 四象限零失误对照表**（设锐角 $\alpha = \arctan\frac{|y|}{|x|} \in (0, \frac{\pi}{2})$）：
  - **第一象限**（$x>0, y>0$）：$\theta = +\alpha$
  - **第二象限**（$x<0, y>0$，如 $z = -1 + \sqrt{3}i$）：**$\theta = \pi - \alpha$**（样卷 Q13：$\alpha = \pi/3 \implies \theta = 2\pi/3$！）
  - **第三象限**（$x<0, y<0$，如 $z = -1 - i$）：**$\theta = -(\pi - \alpha) = \alpha - \pi$**（此处为 $-3\pi/4$）
  - **第四象限**（$x>0, y<0$）：$\theta = -\alpha$
  - **坐标轴上**：正实轴 $0$，正虚轴 $+\pi/2$，**负实轴 $+\pi$**，负虚轴 $-\pi/2$。

#### 7.2 极坐标乘除、De Moivre 定理与复数开 $n$ 次方根
- **指数式乘除**：$z_1 z_2 = r_1 r_2 e^{i(\theta_1 + \theta_2)}$，$\quad \frac{z_1}{z_2} = \frac{r_1}{r_2} e^{i(\theta_1 - \theta_2)}$（模相乘除，相位相加减；*注：样卷 Q12 印刷中把 $e^{i\theta}$ 简写漏了 $i$ 印成 $4\exp(-\pi/4)$，考场看到此类指数形式复数直接把指数相加 $-\pi/4 + \pi/2 = \pi/4$，模相乘 $4\times 3 = 12$ 即可*）。
- **De Moivre 定理**：$(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$。
- **求 $z^n = w = r e^{i\theta}$ 的全部 $n$ 个复根（必加 $2\pi k$！）**：
  $$
  z_k = r^{1/n} \exp\left(i\,\frac{\theta + 2\pi k}{n}\right), \qquad k = 0, 1, 2, \dots, n-1
  $$
  在 Argand 平面上，这 $n$ 个根均匀分布在半径为 $r^{1/n}$ 的圆周上，相邻两根夹角为 $\frac{2\pi}{n}$，所有 $n$ 个单位根之和恒为 $0$。
- **欧拉反解三角函数**：$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$，$\quad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$。

---

### Topic 8: Sequences & Series — 数列求和、二项式定理与 Taylor / Maclaurin 级数

#### 8.1 求和公式与等差/等比级数（Week 9 `L8_Sequences_and_Series.pdf`）
- **自然数幂和**：$\sum_{k=1}^n k = \frac{n(n+1)}{2}$，$\quad \sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$，$\quad \sum_{k=1}^n k^3 = \left[\frac{n(n+1)}{2}\right]^2$。
- **等差数列（AP）**：$a_n = a + (n-1)d$，$\quad S_n = \frac{n}{2}[2a + (n-1)d] = \frac{n}{2}(a_1 + a_n)$。
- **等比数列（GP）**：前 $N$ 项和 $S_N = a\frac{1 - r^N}{1 - r}\ (r\neq 1)$；无穷等比级数和 $S_\infty = \frac{a}{1 - r}\ (|r| < 1)$。

#### 8.2 广义二项式定理（Generalised Binomial Theorem）
对任意实指数 $\alpha \in \mathbb{R}$（包括负数和分数，要求 $|x| < 1$）：
$$
(1 + x)^\alpha = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2!}x^2 + \frac{\alpha(\alpha - 1)(\alpha - 2)}{3!}x^3 + \cdots
$$
- 若为 $(a + bx)^\alpha$，**必须先提出 $a^\alpha$ 化为 $1 + u$ 的标准形式**：$(a + bx)^\alpha = a^\alpha \left(1 + \frac{b}{a}x\right)^\alpha$，收敛域为 $\left|\frac{b}{a}x\right| < 1 \iff |x| < \frac{|a|}{|b|}$！

#### 8.3 五大黄金 Maclaurin 级数（$x=0$ 处展开 — 闭卷必背！）
1. $e^x = \sum_{n=0}^\infty \frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots \quad (\forall x \in \mathbb{R})$
   - *复合代换秒杀（样卷 Q16）*：将 $x$ 换为 $x^2$，立即得 $e^{x^2} = 1 + \frac{x^2}{1!} + \frac{x^4}{2!} + \frac{x^6}{3!} + \cdots$！
2. $\sin x = \sum_{n=0}^\infty (-1)^n \frac{x^{2n+1}}{(2n+1)!} = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \quad (\forall x \in \mathbb{R} \text{，奇函数只含奇次幂})$
3. $\cos x = \sum_{n=0}^\infty (-1)^n \frac{x^{2n}}{(2n)!} = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots \quad (\forall x \in \mathbb{R} \text{，偶函数只含偶次幂})$
4. $\ln(1 + x) = \sum_{n=1}^\infty (-1)^{n-1}\frac{x^n}{n} = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \cdots \quad (-1 < x \le 1 \text{，注意分母无阶乘！})$
5. $\frac{1}{1 - x} = \sum_{n=0}^\infty x^n = 1 + x + x^2 + x^3 + \cdots \quad (|x| < 1)$
- **一般点 $x=a$ 处的 Taylor 级数**：$f(x) = \sum_{n=0}^\infty \frac{f^{(n)}(a)}{n!}(x - a)^n$。
- **比值审敛法（Ratio Test）**：$L = \lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|$，$L < 1$ 绝对收敛，$L > 1$ 发散，$L = 1$ 需单独检验端点。

---

### Topic 9: Differential Equations — 一阶常微分方程、欧拉数值法与心血管 Windkessel 模型

#### 9.1 基本概念（样卷 Q18 原题考点！）
- **阶（Order）**：方程中出现的**最高阶导数**的阶数（如 $\frac{d^4 x}{dy^4}$ 为四阶 ODE）。
- **因变量 vs 自变量辨析**：若题目指定 **“$x$ as dependent variable, $y$ as independent variable”**，则导数是 $\frac{dx}{dy}, \frac{d^2 x}{dy^2}, \dots, \frac{d^4 x}{dy^4}$！正规隐式/显式四阶一般形式写作 $\frac{d^4 x}{dy^4} + f\left(x, y, \frac{dx}{dy}, \frac{d^2 x}{dy^2}, \frac{d^3 x}{dy^3}\right) = 0$（函数 $f$ 内部不再重复包含已移出的最高阶 $\frac{d^4 x}{dy^4}$，且括号末尾绝不能有语法错误的逗号！）。

#### 9.2 四类必考 ODE 求解模板（含 Week 10 `Tutorial 9` 伯努利与二阶振子）
1. **可分离变量（Separable ODE）**：$\frac{dy}{dx} = g(x)h(y) \implies \int \frac{dy}{h(y)} = \int g(x)\,dx + C$。
2. **一阶线性 ODE 与积分因子法（Integrating Factor — 必考大题核心！）**：
   - 标准形式：$\frac{dy}{dx} + P(x)y = Q(x)$（**第一步必须把 $\frac{dy}{dx}$ 前面的系数除成 $1$！**）
   - 积分因子：$\mu(x) = \exp\left(\int P(x)\,dx\right)$（此处指数积分不加常数）
   - 两边同乘 $\mu(x)$ 后，左边**必然坍缩为乘积导数** $\frac{d}{dx}[\mu(x)y] = \mu(x)Q(x)$（做题时顺手对 $\mu y$ 求导验算，防止 $\mu$ 正负号算错！）。
   - 通解公式：
     $$
     y(x) = \frac{1}{\mu(x)}\left(\int \mu(x)Q(x)\,dx + C\right)
     $$
3. **伯努利方程（Bernoulli Equation — `Tutorial 9` Q4 & Q6c！）**：
   - 形式：$\frac{dy}{dx} + P(x)y = Q(x)y^n\ (n \neq 0, 1)$。
   - **标准变量代换**：令 **$z = y^{1-n}$**，则 $\frac{dz}{dx} = (1-n)y^{-n}\frac{dy}{dx}$。原方程两边同乘 $(1-n)y^{-n}$，瞬间化为关于 $z(x)$ 的一阶线性方程：
     $$
     \frac{dz}{dx} + (1-n)P(x)z = (1-n)Q(x)
     $$
4. **欧拉数值方法（Euler's Method — Week 10 `Eulers_Method.pdf`）**：
   - 初值问题 $y' = f(x, y),\ y(x_0) = y_0$，步长 $h = \frac{x_{\text{end}} - x_0}{N}$：
     $$
     x_{n+1} = x_n + h, \qquad y_{n+1} = y_n + h\,f(x_n, y_n)
     $$
   - 考场制表规范：画 4 列 `$n$ | $x_n$ | $y_n$ | $f(x_n, y_n)$`，每步保留 6 位有效数字，最后按题目要求四舍五入。
   - 几何意义：用点 $(x_n, y_n)$ 处的切线斜率向前线性外推一步；当 $f$ 不含 $y$（即 $y'=f(x),\ y(a)=0$）时，$y_n = h\sum_{i=0}^{n-1} f(a+ih)$ 恰好退化为定积分的**复合左矩形法则（Composite Left Rectangle Rule）**（`Tutorial 9` Q7 原题证明！）。
5. **二阶常系数齐次线性 ODE** $ay'' + by' + cy = 0$：
   - 特征方程 $ar^2 + br + c = 0$：
     - 两不等实根 $r_1 \neq r_2$：$y = C_1 e^{r_1 t} + C_2 e^{r_2 t}$
     - 重实根 $r_1 = r_2 = r$：$y = (C_1 + C_2 t)e^{rt}$
     - 共轭复根 $\alpha \pm i\omega$：$y = e^{\alpha t}(A\cos\omega t + B\sin\omega t)$（特例：简谐振子 $\ddot{x} + \omega^2 x = 0 \implies x = A\cos\omega t + B\sin\omega t$）。

---

### Topic 10: Functions of Multiple Variables — 偏导、梯度、Hessian 极值与二重积分

#### 10.1 一阶、二阶偏导数与全微分误差传播
- 对 $x$ 求偏导 $\frac{\partial z}{\partial x}$ 时，将 $y$ 视为**常数**；混合偏导在光滑条件下满足 Clairaut 对称性 $\frac{\partial^2 z}{\partial x\partial y} = \frac{\partial^2 z}{\partial y\partial x}$（可先对 $y$ 求导再对 $x$ 求导做双向验算！注意乘积法则：对 $y$ 求导后若出现 $x\cos(4xy)$，再对 $x$ 求导时**必须用乘积法则**！）。
- **全微分与对数相对误差敏感度**（Poiseuille 血管流量 $Q = C \frac{r^4 \Delta p}{L}$）：
  $$
  \ln Q = \ln C + 4\ln r + \ln(\Delta p) - \ln L \implies \frac{dQ}{Q} \approx 4\frac{dr}{r} + \frac{d(\Delta p)}{\Delta p} - \frac{dL}{L}
  $$
  最坏情况相对误差上界：$\left|\frac{\Delta Q}{Q}\right|_{\max} \approx 4\left|\frac{\Delta r}{r}\right| + \left|\frac{\Delta(\Delta p)}{\Delta p}\right| + \left|\frac{\Delta L}{L}\right|$（半径 $r$ 权重为 4 倍，是测量控制最关键变量）。

#### 10.2 梯度向量、驻点与 Hessian 二阶判别式（样卷 Q21 15分大题！）
1. **梯度向量（Gradient）**：$\nabla\phi(x, y) = \begin{pmatrix} \frac{\partial\phi}{\partial x} \\ \frac{\partial\phi}{\partial y} \end{pmatrix}$，指向函数增长最快的方向，模长 $\|\nabla\phi\| = \sqrt{\phi_x^2 + \phi_y^2}$ 为最大变化率，沿单位向量 $\hat{\mathbf{u}}$ 的方向导数为 $D_{\hat{\mathbf{u}}}\phi = \nabla\phi \cdot \hat{\mathbf{u}}$。
   - **在驻点（Stationary Point）处**：$\phi_x = 0$ 且 $\phi_y = 0 \implies \nabla\phi = \mathbf{0}$，模长必为 $0$，方向未定义（Undefined）！
2. **Hessian 行列式分类二元驻点 $(x_0, y_0)$**：
   $$
   H(x,y) = \begin{pmatrix} \phi_{xx} & \phi_{xy} \\ \phi_{yx} & \phi_{yy} \end{pmatrix}, \qquad D = \det(H) = \phi_{xx}\phi_{yy} - (\phi_{xy})^2
   $$
   - $D > 0$ 且 $\phi_{xx} > 0 \implies$ **Local Minimum（局部极小值）**
   - $D > 0$ 且 $\phi_{xx} < 0 \implies$ **Local Maximum（局部极大值）**
   - **$D < 0 \implies$ Saddle Point（鞍点）**
   - $D = 0 \implies$ 判别法无结论（Inconclusive），需直接考察增量 $\Delta\phi$ 符号。

#### 10.3 二重积分（Double Integrals — 直角坐标与极坐标）
- **矩形区域累次积分（Fubini 定理）**：$\int_{y=c}^{d}\left[\int_{x=a}^{b} f(x,y)\,dx\right]dy$。内层对 $x$ 积分时把 $y$ 当常数，代入 $x=a\to b$ 消去 $x$ 后，外层再对 $y$ 积分。
- **可分离被积函数提速技巧**：若积分域为矩形 $[a,b]\times[c,d]$ 且 $f(x,y) = g(x)h(y)$，可直接拆成两个一重积分之积：$\left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right)$！（如样卷 Q20：$\int_0^\pi \int_2^4 r^2\sin\theta\,dr\,d\theta = \left(\int_0^\pi \sin\theta\,d\theta\right)\left(\int_2^4 r^2\,dr\right)$！）

---

## 3. KEATS 官方样卷（`Exam_paper_example.pdf`）全卷逐题满分解析

> 以下完整覆盖 KEATS `Period 1 Assessment 2026-2027` 官方发布的 `Exam paper example` 全部 **20 道选择题（Part A）** 与 **4 道综合大题（Part B & Part C）**，严格按 KCL 给分点书写。

### Part A: 20 MCQs 满分速解（40 Marks）

1. **Q1**: $\lim_{x\to +\infty}\frac{e^x + 3}{10e^x + 5}$
   - **解析**：分子分母同除 $e^x$ 得 $\frac{1 + 3e^{-x}}{10 + 5e^{-x}} \to \frac{1 + 0}{10 + 0} = \frac{1}{10}$。 $\implies$ **选 b (`1/10`)**。
2. **Q2**: 化简 $\frac{2}{3}\ln\frac{a^2 b}{c^2} + \frac{3}{2}\ln\frac{c}{ab} - \frac{1}{2}\ln(ab)$
   - **解析**：分别统计 $a, b, c$ 的指数：
     - $a$: $\frac{2}{3}(2) + \frac{3}{2}(-1) - \frac{1}{2}(1) = \frac{4}{3} - 2 = -\frac{2}{3}$
     - $b$: $\frac{2}{3}(1) + \frac{3}{2}(-1) - \frac{1}{2}(1) = \frac{2}{3} - 2 = -\frac{4}{3}$
     - $c$: $\frac{2}{3}(-2) + \frac{3}{2}(1) = -\frac{4}{3} + \frac{3}{2} = +\frac{1}{6}$
     合并为 $\ln\left(\frac{c^{1/6}}{a^{2/3}b^{4/3}}\right)$。 $\implies$ **选 b**。
3. **Q3**: 已知 $y^3 + 2x = x^4 - 3y$，求 $\frac{dy}{dx}$
   - **解析**：两边对 $x$ 隐函数求导：$3y^2\frac{dy}{dx} + 2 = 4x^3 - 3\frac{dy}{dx} \implies (3y^2 + 3)\frac{dy}{dx} = 4x^3 - 2 \implies \frac{dy}{dx} = \frac{4x^3 - 2}{3(y^2 + 1)}$。 $\implies$ **选 d**。
4. **Q4**: 曲线 $x^3 + y^3 = 3$ 在点 $(1, 1)$ 处的切线斜率
   - **解析**：$3x^2 + 3y^2\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{x^2}{y^2}$。代入 $(1,1)$ 得 $-1$。 $\implies$ **选 c (`-1`)**。
5. **Q5**: 向量 $\mathbf{r} = 3\mathbf{i} + 2\mathbf{j} + 4\mathbf{k}$ 的模长
   - **解析**：$\|\mathbf{r}\| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{9 + 4 + 16} = \sqrt{29} \approx 5.385$（注意选项 b 是未开方的 `29`，典型陷阱！）。 $\implies$ **选 c (`5.385`)**。
6. **Q6**: $\mathbf{r}_1 = 2\mathbf{i} - \mathbf{k} = (2, 0, -1)$ 与 $\mathbf{r}_2 = -\mathbf{i} + 4\mathbf{j} - 2\mathbf{k} = (-1, 4, -2)$ 的夹角
   - **解析**：算点积 $\mathbf{r}_1\cdot\mathbf{r}_2 = 2(-1) + 0(4) + (-1)(-2) = -2 + 0 + 2 = 0 \implies$ 两向量正交！ $\implies$ **选 a (`90 degrees`)**。
7. **Q7**: 点 $(1, 2)$ 先逆时针旋转 $45^\circ$，再关于 $x$ 轴反射
   - **解析**：第一步旋转：$R(45^\circ)\begin{pmatrix}1\\2\end{pmatrix} = \frac{\sqrt{2}}{2}\begin{pmatrix}1 & -1 \\ 1 & 1\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix} = \frac{\sqrt{2}}{2}\begin{pmatrix}-1\\3\end{pmatrix} \approx (-0.707, 2.121)$。第二步关于 $x$ 轴反射（$y \to -y$）：$(-0.707, -2.121)$。 $\implies$ **选 d**。
8. **Q8**: 矩阵 $\begin{pmatrix} 1 & 3 & -2 \\ 6 & 2 & 3 \\ -2 & -1 & 0 \end{pmatrix}$ 在第 3 行第 2 列（row 3, col 2）的 **Minor（子式）**
   - **解析**：删去第 3 行与第 2 列，剩下 $\begin{pmatrix} 1 & -2 \\ 6 & 3 \end{pmatrix}$，其行列式 $M_{32} = (1)(3) - (-2)(6) = 3 + 12 = 15$（注意问的是 **Minor** 而非 Cofactor，不乘 $(-1)^{3+2}$！）。 $\implies$ **选 d (`15`)**。
9. **Q9**: 求 $\int \frac{1}{\sqrt{x(x+1)}}\,dx$
   - **解析**：令 $u = \sqrt{x}\ (x = u^2, dx = 2u\,du)$，则 $\int \frac{2u\,du}{u\sqrt{u^2+1}} = 2\int \frac{du}{\sqrt{u^2+1}} = 2\ln\left(u + \sqrt{u^2+1}\right) + C = 2\ln\left(\sqrt{x} + \sqrt{x+1}\right) + C$。（也可直接对选项求导验算！）。 $\implies$ **选 b**。
10. **Q10**: 哪个黎曼和极限式正确？
    - **解析**：$\lim_{\delta\theta\to 0}\sum_{\theta=0}^{\theta=\pi}\sin(\theta)\,\delta\theta = \int_0^\pi \sin\theta\,d\theta = [-\cos\theta]_0^\pi = -(-1) - (-1) = 2$。 $\implies$ **选 a**。
11. **Q11**: 若 $\int_0^8 f(x)\,dx = 9$，求 $\int_0^2 x^2 f(x^3)\,dx$
    - **解析**：换元 $u = x^3, du = 3x^2\,dx$，上下限 $0\to 8$，原式 $= \frac{1}{3}\int_0^8 f(u)\,du = \frac{9}{3} = 3$。 $\implies$ **选 b (`3`)**。
12. **Q12**: 指数形式复数 $z_1 = 4\exp(-i\pi/4)$ 与 $z_2 = 3\exp(i\pi/2)$ 相乘（原卷简写为 `exp(-π/4)`）
    - **解析**：模相乘 $4\times 3 = 12$，相位相加 $-\frac{\pi}{4} + \frac{\pi}{2} = +\frac{\pi}{4}$。 $\implies$ **选 b (`12 exp(π/4)`)**。
13. **Q13**: $z = -1 + \sqrt{3}i$ 的主幅角 $\arg(z)$
    - **解析**：位于第二象限（$x=-1<0, y=\sqrt{3}>0$），参考锐角 $\arctan(\sqrt{3}/1) = \pi/3$，故 $\arg(z) = \pi - \pi/3 = \frac{2\pi}{3}\text{ radians}$。 $\implies$ **选 a (`2π/3 radians`)**。
14. **Q14**: $\lim_{x\to 0}\frac{\cos(kx) - 1}{x^2}$
    - **解析**：由 Maclaurin 展开 $\cos(kx) = 1 - \frac{(kx)^2}{2!} + O(x^4)$，代入得 $\lim_{x\to 0}\frac{-\frac{1}{2}k^2 x^2 + O(x^4)}{x^2} = -\frac{k^2}{2}$（或连续两次洛必达法则）。 $\implies$ **选 a (`-k²/2`)**。
15. **Q15**: $1 + r + r^2 + r^3 + r^4 + r^5\ (r\neq 1)$
    - **解析**：首项 $a=1$，公比 $r$，共 **$N = 6$ 项**（从 $r^0$ 到 $r^5$！），故和为 $\frac{1 - r^6}{1 - r}$。 $\implies$ **选 d (`(1-r⁶)/(1-r)`)**。
16. **Q16**: $1 + \frac{x^2}{1!} + \frac{x^4}{2!} + \frac{x^6}{3!} + \cdots$ 是谁的 Maclaurin 展开？
    - **解析**：对比 $e^u = 1 + \frac{u}{1!} + \frac{u^2}{2!} + \frac{u^3}{3!} + \cdots$，其中 $u = x^2 \implies e^{x^2}$。 $\implies$ **选 a (`e^(x²)`)**。
17. **Q17**: 解 $\frac{dy}{dx} + y\cos x = \cos x$
    - **解析**：积分因子 $\mu(x) = e^{\int \cos x\,dx} = e^{\sin x}$。两边乘 $e^{\sin x}$ 得 $\frac{d}{dx}(y e^{\sin x}) = e^{\sin x}\cos x \implies y e^{\sin x} = \int e^{\sin x}\cos x\,dx = e^{\sin x} + \tilde{C} \implies y = 1 + \tilde{C}e^{-\sin x}$。对应选项 a 中常数记为 $e^C$（正任意常数写法）：$y = 1 + e^C e^{-\sin x}$。 $\implies$ **选 a**。
18. **Q18**: 以 $x$ 为因变量（dependent）、$y$ 为自变量（independent）的四阶常微分方程一般形式
    - **解析**：导数均为 $x$ 对 $y$ 求导 $\frac{d^k x}{dy^k}$，最高阶为 $\frac{d^4 x}{dy^4}$，移出最高阶后 $f$ 含低阶导数：$x, y, \frac{dx}{dy}, \frac{d^2 x}{dy^2}, \frac{d^3 x}{dy^3}$。 $\implies$ **选 b**。
19. **Q19**: $z = 2\sin(4xy) - 3\exp(2xy) + x^2 y^2$，求 $\frac{\partial^2 z}{\partial x\partial y}$
    - **解析**：先对 $y$ 求一阶偏导：$\frac{\partial z}{\partial y} = 8x\cos(4xy) - 6x\exp(2xy) + 2x^2 y$。
      再对 $x$ 求偏导（前两项必须用乘积法则！）：
      $\frac{\partial^2 z}{\partial x\partial y} = [8\cos(4xy) + 8x(-4y\sin(4xy))] - [6\exp(2xy) + 6x(2y\exp(2xy))] + 4xy$
      $= 8\cos(4xy) - 32xy\sin(4xy) - 12xy\exp(2xy) - 6\exp(2xy) + 4xy$。 $\implies$ **选 b**。
20. **Q20**: 计算 $I = \int_0^\pi \int_2^4 r^2\sin\theta\,dr\,d\theta$
    - **解析**：内层 $\int_2^4 r^2\,dr = \left[\frac{r^3}{3}\right]_2^4 = \frac{64 - 8}{3} = \frac{56}{3}$；外层 $\int_0^\pi \sin\theta\,d\theta = [-\cos\theta]_0^\pi = 2$。相乘得 $I = \frac{112}{3} \approx 37.33$。 $\implies$ **选 c (`37.33`)**。

---

### Part B & Part C: 4 道综合大题（SAQs）一等学位标准答案示范

#### Question 21 — 二维电势场、鞍点判定与功率耗散二重积分 [15 Marks]
已知二维电势分布 $\phi(x,y) = x^2 + 3xy - 3y$：
- **(a) 求 $x$ 和 $y$ 方向偏导 [2 marks]**：
  $$
  \frac{\partial\phi}{\partial x} = 2x + 3y, \qquad \frac{\partial\phi}{\partial y} = 3x - 3
  $$
- **(b) 求驻点位置并用二阶导数判定性质 [6 marks]**：
  - 令梯度为零：
    $$
    \begin{cases} 2x + 3y = 0 \\ 3x - 3 = 0 \end{cases} \implies x = 1,\quad y = -\frac{2}{3}
    $$
    唯一驻点坐标为 $\left(1,\ -\frac{2}{3}\right)$。
  - 计算二阶偏导数与 Hessian 判别式：
    $$
    \phi_{xx} = 2, \qquad \phi_{yy} = 0, \qquad \phi_{xy} = 3 \implies D = \phi_{xx}\phi_{yy} - (\phi_{xy})^2 = (2)(0) - 3^2 = -9 < 0
    $$
    因为 $D < 0$，该驻点 $\left(1, -\frac{2}{3}\right)$ 为 **鞍点（Saddle Point）**。
- **(c) 题面定义向量 $\mathbf{E} = \begin{pmatrix} \partial\phi/\partial x \\ \partial\phi/\partial y \end{pmatrix}$，求驻点处与原点处的模长和方向 [2 marks]**：
  - **在驻点 $(1, -2/3)$ 处**：$\mathbf{E} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$，故**模长 $\|\mathbf{E}\| = 0$**，零向量无特定方向（Direction is undefined）。
  - **在原点 $(0, 0)$ 处**：代入得 $\mathbf{E}(0,0) = \begin{pmatrix} 0 \\ -3 \end{pmatrix}$，故**模长 $\|\mathbf{E}\| = 3$**，**方向沿负 $y$ 轴方向**（即 $-\mathbf{j}$ 或与正 $x$ 轴成 $-90^\circ / 270^\circ$）。
- **(d) 单位面积耗散功率 $P = \sigma \mathbf{E}\cdot\mathbf{E}\ (\sigma = 2)$，求正方形 $[0,1]\times[0,1]$ 上的总耗散功率 [5 marks]**：
  - 先展开被积函数：
    $$
    \mathbf{E}\cdot\mathbf{E} = (2x + 3y)^2 + (3x - 3)^2 = (4x^2 + 12xy + 9y^2) + (9x^2 - 18x + 9) = 13x^2 + 12xy + 9y^2 - 18x + 9
    $$
  - 计算总功率二重积分（$\sigma = 2$）：
    $$
    P_{\text{total}} = 2 \int_0^1 \int_0^1 (13x^2 + 12xy + 9y^2 - 18x + 9)\,dx\,dy
    $$
  - 先对 $x \in [0, 1]$ 积分：
    $$
    \int_0^1 (13x^2 + 12xy + 9y^2 - 18x + 9)\,dx = \left[\frac{13}{3}x^3 + 6x^2 y + 9y^2 x - 9x^2 + 9x\right]_{x=0}^{x=1} = \frac{13}{3} + 6y + 9y^2
    $$
  - 再对 $y \in [0, 1]$ 积分：
    $$
    \int_0^1 \left(\frac{13}{3} + 6y + 9y^2\right)dy = \left[\frac{13}{3}y + 3y^2 + 3y^3\right]_0^1 = \frac{13}{3} + 3 + 3 = \frac{31}{3}
    $$
  - 乘上 $\sigma = 2$：**$P_{\text{total}} = 2 \times \frac{31}{3} = \frac{62}{3} \approx 20.67\text{ units}$**。

---

#### Question 22 — $3\times 3$ 矩阵特征值、归一化特征向量与正交检验 [15 Marks]
已知矩阵 $A = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 2 & 3 \\ 0 & 1 & 4 \end{pmatrix}$：
- **(a) 从定义出发推导特征方程 [3 marks]**：
  - 设非零向量 $\mathbf{x} \neq \mathbf{0}$ 满足 $A\mathbf{x} = \lambda\mathbf{x} = \lambda I\mathbf{x}$，移项得齐次线性方程组 $(A - \lambda I)\mathbf{x} = \mathbf{0}$。
  - 若 $\det(A - \lambda I) \neq 0$，则 $(A-\lambda I)$ 可逆，仅有零解 $\mathbf{x} = \mathbf{0}$，与特征向量非零矛盾；因此必有 $\det(A - \lambda I) = 0$。
  - 代入 $A$ 按第 1 行展开：
    $$
    \det\begin{pmatrix} 3-\lambda & 0 & 0 \\ 0 & 2-\lambda & 3 \\ 0 & 1 & 4-\lambda \end{pmatrix} = (3-\lambda)\big[(2-\lambda)(4-\lambda) - 3(1)\big] = (3-\lambda)(\lambda^2 - 6\lambda + 5) = 0
    $$
- **(b) 求全部特征值 [3 marks]**：
  - 因式分解：$(3-\lambda)(\lambda - 1)(\lambda - 5) = 0 \implies$ 三个特征值为 **$\lambda_1 = 1,\ \lambda_2 = 3,\ \lambda_3 = 5$**。
  - *自检*：$\lambda_1 + \lambda_2 + \lambda_3 = 1 + 3 + 5 = 9 = 3 + 2 + 4 = \text{tr}(A)$，完全吻合！
- **(c) 求最小特征值（$\lambda = 1$）与最大特征值（$\lambda = 5$）对应的归一化特征向量 [5 marks]**：
  - **对最小特征值 $\lambda_1 = 1$**：
    $$
    (A - I)\mathbf{x} = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 1 & 3 \\ 0 & 1 & 3 \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \mathbf{0} \implies x_1 = 0,\ x_2 = -3x_3
    $$
    取 $x_3 = 1$ 得 $\mathbf{v}_1 = (0, -3, 1)^T$，模长 $\sqrt{0 + 9 + 1} = \sqrt{10}$，故**归一化特征向量**为：
    $$
    \hat{\mathbf{v}}_1 = \frac{1}{\sqrt{10}}\begin{pmatrix} 0 \\ -3 \\ 1 \end{pmatrix}
    $$
  - **对最大特征值 $\lambda_3 = 5$**：
    $$
    (A - 5I)\mathbf{x} = \begin{pmatrix} -2 & 0 & 0 \\ 0 & -3 & 3 \\ 0 & 1 & -1 \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \mathbf{0} \implies x_1 = 0,\ x_2 = x_3
    $$
    取 $x_3 = 1$ 得 $\mathbf{v}_3 = (0, 1, 1)^T$，模长 $\sqrt{2}$，故**归一化特征向量**为：
    $$
    \hat{\mathbf{v}}_3 = \frac{1}{\sqrt{2}}\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}
    $$
- **(d) 求同时垂直于上述两个特征向量的第三个向量，并代入验证它是中间特征值（$\lambda_2 = 3$）的特征向量 [4 marks]**：
  - 利用叉积构造公垂向量：$\mathbf{v}_1 = (0, -3, 1)^T$ 与 $\mathbf{v}_3 = (0, 1, 1)^T$ 都在 $yz$ 平面内（第 1 分量均为 $0$），计算叉积：
    $$
    \mathbf{w} = \mathbf{v}_1 \times \mathbf{v}_3 = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 0 & -3 & 1 \\ 0 & 1 & 1 \end{vmatrix} = (-3 - 1)\mathbf{i} - 0\mathbf{j} + 0\mathbf{k} = -4\mathbf{i}
    $$
    取单位公垂向量 $\hat{\mathbf{v}}_2 = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$（显然 $\hat{\mathbf{v}}_2\cdot\hat{\mathbf{v}}_1 = 0$ 且 $\hat{\mathbf{v}}_2\cdot\hat{\mathbf{v}}_3 = 0$）。
  - 代入特征值方程检验：
    $$
    A\hat{\mathbf{v}}_2 = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 2 & 3 \\ 0 & 1 & 4 \end{pmatrix}\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} = \begin{pmatrix} 3 \\ 0 \\ 0 \end{pmatrix} = 3\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} = \lambda_2 \hat{\mathbf{v}}_2
    $$
    证毕：$\hat{\mathbf{v}}_2 = (1, 0, 0)^T$ 确为中间特征值 $\lambda_2 = 3$ 对应的特征向量！

---

#### Question 23 — 心血管二元 Windkessel 动脉血压微分方程模型 [15 Marks]
已知体循环二元 Windkessel 方程：
$$
\frac{dP(t)}{dt} + \frac{P(t) - P_{\text{out}}}{RC} = \frac{Q(t)}{C}, \qquad P(0) = P_0
$$
- **(a) 求动脉血压 $P(t)$ 关于血流 $Q(t)$ 的显式解 [8 marks]**：
  - 第一步：整理为一阶线性 ODE 标准形式（把常数项 $-\frac{P_{\text{out}}}{RC}$ 移到右端，或作平移代换 $u(t) = P(t) - P_{\text{out}}$，下面展示更优雅且零失误的平移+积分因子法）：
    $$
    \frac{dP}{dt} + \frac{1}{RC}P(t) = \frac{Q(t)}{C} + \frac{P_{\text{out}}}{RC}
    $$
  - 积分因子（时间自变量记为 $\tau \in [0, t]$ 以区分积分上限 $t$——**一等学位严谨写法！**）：
    $$
    \mu(\tau) = \exp\left(\int \frac{1}{RC}\,d\tau\right) = e^{\tau/(RC)}
    $$
  - 方程两边同乘 $e^{\tau/(RC)}$：
    $$
    \frac{d}{d\tau}\left[e^{\tau/(RC)} P(\tau)\right] = \frac{Q(\tau)}{C}e^{\tau/(RC)} + \frac{P_{\text{out}}}{RC}e^{\tau/(RC)}
    $$
  - 从 $\tau = 0$ 到 $\tau = t$ 两边定积分，并代入初值 $P(0) = P_0$：
    $$
    e^{t/(RC)}P(t) - P_0 = \frac{1}{C}\int_0^t Q(\tau)e^{\tau/(RC)}\,d\tau + P_{\text{out}}\left[e^{\tau/(RC)}\right]_0^t = \frac{1}{C}\int_0^t Q(\tau)e^{\tau/(RC)}\,d\tau + P_{\text{out}}\left(e^{t/(RC)} - 1\right)
    $$
  - 两边同乘 $e^{-t/(RC)}$ 得到完整解：
    $$
    P(t) = P_{\text{out}} + (P_0 - P_{\text{out}})e^{-t/(RC)} + \frac{1}{C}\int_0^t Q(\tau)e^{-(t-\tau)/(RC)}\,d\tau
    $$
- **(b) 对周期为 $T$ 的稳态心动周期（$P(T) = P(0),\ Q(T) = Q(0)$），证明欧姆流阻关系 $\overline{Q} = \frac{\overline{P} - P_{\text{out}}}{R}$ [4 marks]**：
  - 将原微分方程两边在 $[0, T]$ 上积分并除以周期 $T$：
    $$
    \frac{1}{T}\int_0^T \frac{dP}{dt}\,dt + \frac{1}{RC}\left(\frac{1}{T}\int_0^T P(t)\,dt - \frac{1}{T}\int_0^T P_{\text{out}}\,dt\right) = \frac{1}{C}\left(\frac{1}{T}\int_0^T Q(t)\,dt\right)
    $$
  - 利用微积分基本定理与周期性 $P(T) = P(0)$，第一项为 $\frac{P(T) - P(0)}{T} = 0$！
  - 代入均值定义 $\overline{P} = \frac{1}{T}\int_0^T P\,dt$ 与 $\overline{Q} = \frac{1}{T}\int_0^T Q\,dt$：
    $$
    0 + \frac{\overline{P} - P_{\text{out}}}{RC} = \frac{\overline{Q}}{C} \implies \text{两边同乘 } C \text{ 得 } \overline{Q} = \frac{\overline{P} - P_{\text{out}}}{R} \quad \blacksquare
    $$
- **(c) 舒张期（Diastole）主动脉瓣关闭，$Q(t) = 0$，证明血压指数衰减趋向渐近值 $P_{\text{out}}$ [3 marks]**：
  - 在 (a) 的解中代入 $Q(\tau) = 0$（或直接分离变量解 $\frac{dP}{dt} = -\frac{P - P_{\text{out}}}{RC}$）：
    $$
    P(t) = P_{\text{out}} + (P_0 - P_{\text{out}})e^{-t/(RC)}
    $$
  - 因为血管外周阻力 $R > 0$ 且顺应性 $C > 0$，时间常数 $\tau_c = RC > 0$；当 $t$ 增大（$t \to \infty$）时，$e^{-t/(RC)} \to 0$，故 $P(t)$ 按时间常数 $RC$ 单调指数衰减趋近于静脉端渐近压 $P_{\text{out}}$。

---

#### Question 24 — 阶梯式不可约二次部分分式积分 [15 Marks]
- **(a) [1 mark]**：$\int \frac{1}{t + 3}\,dt = \ln|t + 3| + C$。
- **(b) [2 marks]**：$\int \frac{t + 1}{t^2 + 2t + 2}\,dt$
  - 注意分母导数为 $\frac{d}{dt}(t^2 + 2t + 2) = 2t + 2 = 2(t + 1)$，故：
    $$
    \int \frac{t + 1}{t^2 + 2t + 2}\,dt = \frac{1}{2}\int \frac{2t + 2}{t^2 + 2t + 2}\,dt = \frac{1}{2}\ln(t^2 + 2t + 2) + C
    $$
    *（因 $t^2+2t+2 = (t+1)^2+1 > 0$ 恒正，可省去绝对值号）*。
- **(c) [4 marks]**：$\int \frac{1}{t^2 + 2t + 2}\,dt$
  - 分母配方：$t^2 + 2t + 2 = (t + 1)^2 + 1^2$。令 $u = t + 1, du = dt$：
    $$
    \int \frac{1}{(t + 1)^2 + 1}\,dt = \arctan(t + 1) + C
    $$
- **(d) [8 marks]**：利用前三问结果求 $I = \int \frac{t^2 - 2t - 5}{(t + 3)(t^2 + 2t + 2)}\,dt$
  - 设部分分式分解（分母含一次因式与不可约二次因式）：
    $$
    \frac{t^2 - 2t - 5}{(t + 3)(t^2 + 2t + 2)} = \frac{A}{t + 3} + \frac{Bt + C}{t^2 + 2t + 2}
    $$
  - 两边同乘公分母：
    $$
    t^2 - 2t - 5 \equiv A(t^2 + 2t + 2) + (Bt + C)(t + 3)
    $$
  - 令 $t = -3$：$9 + 6 - 5 = A(9 - 6 + 2) + 0 \implies 10 = 5A \implies \mathbf{A = 2}$。
  - 比较 $t^2$ 项系数：$1 = A + B = 2 + B \implies \mathbf{B = -1}$。
  - 令 $t = 0$（常数项）：$-5 = 2A + 3C = 4 + 3C \implies 3C = -9 \implies \mathbf{C = -3}$。
  - *（核验一次项 $t$：$2A + 3B + C = 4 - 3 - 3 = -2$，与左端 $-2t$ 100% 吻合！）*
  - 将第二项分子 $-t - 3$ 拆成 (b) 的 $(t+1)$ 和 (c) 的常数组合：$-t - 3 = -(t + 1) - 2$！
  - 直接组合 (a)(b)(c) 写出最终积分：
    $$
    I = 2\int \frac{dt}{t+3} - \int \frac{t+1}{t^2+2t+2}\,dt - 2\int \frac{dt}{t^2+2t+2} = 2\ln|t + 3| - \frac{1}{2}\ln(t^2 + 2t + 2) - 2\arctan(t + 1) + K
    $$

---

## 4. 冲刺一等学位（80%+）考前最后 10 条黄金自检清单

1. **不定积分结尾永远检查 `+ C`**（SAQ 小问漏写积分常数会直接扣 0.5–1 分！）。
2. **三角函数微积分计算器必切 `RAD` 弧度制**；反三角与主幅角看清题目要求 `radians` 还是 `degrees`。
3. **看到“normalised vector / unit vector”立刻除以模长 $\|\mathbf{v}\|$**。
4. **物理/生医背景大题（电势功率、Windkessel 血压、示踪剂浓度）写清单位与极限自检**（如 $t=0$ 是否回到初值 $P_0$，$t\to\infty$ 是否收敛到稳态 $P_{\text{out}}$）。
5. **分段开关输入 ODE（如前 4 min 给药、4 min 后停药）**：状态量连续 $M(4^-) = M(4^+)$，第二段用平移时间 $(t - 4)$ 最不易算错系数。
6. **矩阵乘法与几何变换**：先 $T_1$ 后 $T_2$ 写作 $T_2 T_1 \mathbf{x}$；求逆后花 10 秒乘回原矩阵验证是否等于单位阵 $I$。
7. **部分分式核验**：解出 $A, B, C$ 后随便代一个简单整数（如 $t = 1$）验证左右分式数值相等再开始积分，避免一步错步步错。
8. **极坐标二重积分**：写下 $dr\,d\theta$ 的同一秒立刻补上雅可比因子 **$r$**！
9. **SAQ 选做策略**：先花 2 分钟通读 3 道大题全部小问，挑自己能 100% 拿满前 3 问且最后一问思路最清晰的两道；若前一小问卡住，可直接引用上一问“Show that...”给出的目标公式继续做下一问，依然拿满后续步骤分！
10. **步骤分（Method Marks）最大化**：即使数值复杂，也要先把通用定理方程（如 $\det(A-\lambda I)=0$、$\mu(t)=e^{\int P\,dt}$、$D = f_{xx}f_{yy}-f_{xy}^2$）完整写出来——在 KCL 评分标准中，通用公式与推理说明占 40–50% 的分数！
