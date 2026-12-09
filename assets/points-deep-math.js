/* ==========================================================================
   4CCYB061 Mathematics — Deep Bilingual Point-by-Point Explanations (All 67 Points)
   Every single point teaches from intuition -> exact English terms -> formulas -> step-by-step worked English example -> exam traps
   ========================================================================== */
window.KCL_DEEP_POINTS = window.KCL_DEEP_POINTS || {};
window.KCL_DEEP_POINTS.math = {
  // ==================== TOPIC 1: FOUNDATIONS (9 points) ====================
  "foundations:0": `
- **英文核心术语 (\`English Terms\`)**：\`Domain\`（定义域：合法输入 $x$ 的集合）· \`Range / Image\`（值域：所有可能输出 $f(x)$ 的集合）· \`Composite function\` $(f\\circ g)(x) = f(g(x))$（复合函数：先算内层 $g$，再把结果喂给外层 $f$）· \`One-to-one / Injective\`（单射：水平线测试 \`Horizontal line test\` 最多交一点）· \`Inverse function\` $f^{-1}(x)$（反函数：注意不是倒数 $1/f(x)$！）。
- **原理彻底讲透**：
  1. **求自然定义域（Natural Domain）只需死守三大禁区**：① **分母不能为 0**（$\\frac{1}{B(x)} \\implies B(x)\\ne 0$）；② **偶次根号内必须 $\\ge 0$**（$\\sqrt{A(x)} \\implies A(x)\\ge 0$；若偶次根号同时在分母 $\\frac{1}{\\sqrt{A(x)}}$，则严格 $>0$）；③ **对数真数必须严格 $>0$**（$\\ln(C(x)) \\implies C(x) > 0$）。多个条件同时出现时取它们的**交集（Intersection $\\cap$）**。
  2. **复合函数定义域陷阱**：$f(g(x))$ 有意义，不仅要求 $x$ 在内层 $g$ 的定义域内，还必须保证**内层算出来的值 $g(x)$ 落在外层 $f$ 的定义域内**！
  3. **反函数为什么存在 & 怎么求**：只有单调/一一对应的函数（\`one-to-one\`）才有反函数（如 $y=x^2$ 在 $\\mathbb{R}$ 上不是单射，必须限制定义域 $x \\ge 0$ 才有反函数 $f^{-1}(x)=\\sqrt{x}$）。反函数与原函数图像关于直线 $y=x$ 对称，且满足**核心互换律**：
     $$
     \\text{Domain}(f^{-1}) = \\text{Range}(f), \\qquad \\text{Range}(f^{-1}) = \\text{Domain}(f)
     $$
- **手把手英文例题演练**：*Find the natural domain of $f(x) = \\frac{\\sqrt{x-2}}{x-4}$, and find the inverse (with its domain) of $g(x) = 3 + \\sqrt{x-1}$ ($x \\ge 1$).*
  - 对 $f(x)$：根号要求 $x - 2 \\ge 0 \\implies x \\ge 2$；分母要求 $x - 4 \\ne 0 \\implies x \\ne 4$。取交集得定义域 $[2, 4) \\cup (4, \\infty)$。
  - 对 $g(x)$：先看原函数值域——因 $\\sqrt{x-1} \\ge 0$，故 $y = g(x) \\ge 3$（即 $\\text{Range}(g) = [3, \\infty)$）。令 $y = 3 + \\sqrt{x-1} \\implies y - 3 = \\sqrt{x-1}$；两边平方得 $(y-3)^2 = x - 1 \\implies x = 1 + (y-3)^2$。互换 $x, y$ 得：
    $$
    g^{-1}(x) = 1 + (x-3)^2, \\qquad \\mathbf{\\text{Domain: } x \\ge 3}
    $$
    *（若漏写 $x \\ge 3$，二次抛物线左半支 $x<3$ 就成了平方引入的增根，必扣分！）*
`,

  "foundations:1": `
- **英文核心术语 (\`English Terms\`)**：\`Quadratic equation\`（一元二次方程）· \`Factorisation\`（因式分解）· \`Completing the square\`（配方法）· \`Quadratic formula\`（求根公式）· \`Discriminant\` $\\Delta = b^2 - 4ac$（判别式）· \`Distinct real roots\`（两个不相等的实根）· \`Repeated / Equal root\`（重根，抛物线与 $x$ 轴相切 \`tangent\`）。
- **原理彻底讲透**：
  1. **配方法（Completing the Square）是一切二次问题的万能钥匙**：提取首项系数 $a$ 后，把一次项系数折半平方加进去再减出来：
     $$
     ax^2 + bx + c = a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2 - 4ac}{4a^2}\\right]
     $$
     不仅能一眼看出抛物线**顶点（Vertex）**在 $\\left(-\\frac{b}{2a},\\ c - \\frac{b^2}{4a}\\right)$（无需求导就能直接求最大/最小值！），在积分 $\\int \\frac{dx}{x^2+4x+13}$ 和拉普拉斯变换中更是必用基本功。
  2. **判别式 $\\Delta = b^2 - 4ac$ 三种几何形态**：$\\Delta > 0 \\iff 2$ 个不同实根（穿过 $x$ 轴两次）；$\\Delta = 0 \\iff 1$ 个重根 $x = -\\frac{b}{2a}$（恰好与 $x$ 轴相切）；$\\Delta < 0 \\iff$ 无实根（有一对共轭复根 $\\frac{-b \\pm i\\sqrt{4ac-b^2}}{2a}$，整条抛物线悬在 $x$ 轴上方或下方）。
  3. **二次不等式（Quadratic Inequalities）**：**千万不要直接写成 $x > \\pm 3$**！先调整使 $a > 0$（开口向上），求出两根 $r_1 < r_2$，口诀：**“大于零取两边（$x < r_1$ 或 $x > r_2$），小于零夹中间（$r_1 < x < r_2$）”**。
- **手把手英文例题演练**：*Solve the inequality $-2x^2 + 5x + 3 \\ge 0$ and find the maximum value of $y = -2x^2 + 5x + 3$.*
  - Step 1（变正首项，**乘 $-1$ 必须翻转不等号**）：$2x^2 - 5x - 3 \\le 0 \\implies (2x + 1)(x - 3) \\le 0$。
  - Step 2（两根 $r_1 = -\\frac{1}{2},\\ r_2 = 3$，小于等于零夹中间）：解集为 $\\mathbf{-\\frac{1}{2} \\le x \\le 3}$。
  - Step 3（配方求最大值）：$-2\\left(x^2 - \\frac{5}{2}x\\right) + 3 = -2\\left[\\left(x - \\frac{5}{4}\\right)^2 - \\frac{25}{16}\\right] + 3 = -2\\left(x - \\frac{5}{4}\\right)^2 + \\frac{49}{8}$，故当 $x = \\frac{5}{4}$ 时取最大值 $y_{\\max} = \\mathbf{\\frac{49}{8} = 6.125}$。
`,

  "foundations:2": `
- **英文核心术语 (\`English Terms\`)**：\`Proper / Improper rational function\`（真分式 $\\deg P < \\deg Q$ / 假分式 $\\deg P \\ge \\deg Q$）· \`Polynomial long division\`（多项式长除法）· \`Partial fraction decomposition\`（部分分式拆解）· \`Repeated linear factor\`（重线性因式）· \`Irreducible quadratic factor\`（不可约二次因式，$\\Delta < 0$）。
- **原理彻底讲透**：
  有理分式 $\\frac{P(x)}{Q(x)}$ 积分与求高阶导之前，必须拆成最简分式之和。**拆解前永远先做第 0 步检查次数**：若分子最高次 $\\ge$ 分母最高次（哪怕相等，如 $\\frac{x^2}{x^2-1}$！），它是**假分式**，必须先做长除法（或凑项 $\\frac{(x^2-1)+1}{x^2-1} = 1 + \\frac{1}{x^2-1}$）化为“多项式 + 真分式”，否则直接设待定系数会**漏掉常数/多项式项而全错**！
  对于真分式，分母因式分解后的**三大标准设法模板**：
  $$
  \\text{① 单根: } \\frac{A}{x-a}, \\qquad \\text{② 重根: } \\frac{A}{x-a} + \\frac{B}{(x-a)^2}, \\qquad \\text{③ 不可约二次 (}\\Delta<0\\text{): } \\frac{Ax + B}{x^2 + px + q}
  $$
  *（为什么重根 $(x-a)^2$ 要同时设一次项 $A/(x-a)$ 和二次项 $B/(x-a)^2$？因为通分后分子需要两个自由度才能匹配一般一次式 $cx+d$！）*
- **手把手英文例题演练**：*Express $\\frac{3x^2 + 2x + 1}{(x - 1)(x^2 + 1)}$ in partial fractions.*
  - 分子 2 次 $<$ 分母 3 次（真分式）；$x-1$ 是线性单因式，$x^2+1$ 判别式 $\\Delta = -4 < 0$ 不可约，故分子必须设一次式 $Bx + C$：
    $$
    \\frac{3x^2 + 2x + 1}{(x - 1)(x^2 + 1)} = \\frac{A}{x - 1} + \\frac{Bx + C}{x^2 + 1} \\implies 3x^2 + 2x + 1 \\equiv A(x^2 + 1) + (Bx + C)(x - 1)
    $$
  - **混合秒杀法（先代根掩盖，再代 $x=0$ 与比最高次系数）**：
    1. 令 $x = 1$：$3 + 2 + 1 = A(2) + 0 \\implies 2A = 6 \\implies \\mathbf{A = 3}$；
    2. 令 $x = 0$：$1 = A(1) + C(-1) = 3 - C \\implies \\mathbf{C = 2}$；
    3. 比较 $x^2$ 系数：$3 = A + B = 3 + B \\implies \\mathbf{B = 0}$。
    故拆解结果为 $\\mathbf{\\frac{3}{x - 1} + \\frac{2}{x^2 + 1}}$（代 $x=2$ 验算：左 $= \\frac{17}{5}$，右 $= 3 + \\frac{2}{5} = \\frac{17}{5}$ $\\checkmark$！）。
`,

  "foundations:3": `
- **英文核心术语 (\`English Terms\`)**：\`Natural exponential\` $e^x$ · \`Natural logarithm\` $\\ln x = \\log_e x$ · \`Common logarithm\` $\\log_{10} x$（分贝 $\\text{dB}$ 与 $\\text{pH} = -\\log_{10}[\\text{H}^+]$ 专用！）· \`Change-of-base formula\`（换底公式）· \`Half-life\` $t_{1/2}$ & \`Time constant\` $\\tau$（半衰期与时间常数）。
- **原理彻底讲透**：
  1. **指数与对数互为反函数（互消律）**：$\\ln(e^u) = u$（对一切实数 $u$ 成立），$e^{\\ln u} = u$（仅对 $u > 0$ 成立！注意 $e^{k\\ln x} = e^{\\ln(x^k)} = x^k$，千万别写成 $k\\cdot x$！）。
  2. **三大对数运算法则与考场头号禁区**：对 $a > 0, b > 0$：
     $$
     \\ln(ab) = \\ln a + \\ln b, \\qquad \\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b, \\qquad \\ln(a^k) = k\\ln a, \\qquad \\log_b x = \\frac{\\ln x}{\\ln b}
     $$
     **绝对禁区**：**$\\ln(a + b)$ 绝不等于 $\\ln a + \\ln b$**！$\\frac{\\ln a}{\\ln b}$ 也绝不等于 $\\ln(a - b)$！
  3. **生物医学指数衰减双指标（放射性同位素 $^{18}\\text{F}$ / 药物代谢 / RC 放电 $y(t) = y_0 e^{-kt}$）**：
     - **时间常数 $\\tau = 1/k$**：衰减到初值的 $e^{-1} \\approx 36.8\\%$ 所需时间；
     - **半衰期 $t_{1/2}$**：令 $e^{-k t_{1/2}} = \\frac{1}{2} \\implies -k t_{1/2} = \\ln(1/2) = -\\ln 2 \\implies \\mathbf{t_{1/2} = \\frac{\\ln 2}{k} = \\tau \\ln 2 \\approx 0.693\\tau}$。
- **手把手英文例题演练**：*Solve $2^{x+1} = 5^{2x - 1}$ for exact $x$.*
  - 当未知数在指数上且两边底数无法统一时，**两边同取自然对数 $\\ln$** 把指数放下来：
    $$
    \\ln(2^{x+1}) = \\ln(5^{2x-1}) \\implies (x + 1)\\ln 2 = (2x - 1)\\ln 5
    $$
  - 展开把含 $x$ 项移到一边：$x\\ln 2 + \\ln 2 = 2x\\ln 5 - \\ln 5 \\implies \\ln 2 + \\ln 5 = x(2\\ln 5 - \\ln 2)$：
    $$
    \\mathbf{x = \\frac{\\ln 2 + \\ln 5}{2\\ln 5 - \\ln 2} = \\frac{\\ln 10}{\\ln(25/2)} = \\frac{\\ln 10}{\\ln 12.5} \\approx 0.912}
    $$
`,

  "foundations:4": `
- **英文核心术语 (\`English Terms\`)**：\`Hyperbolic sine\` $\\sinh x$（双曲正弦）· \`Hyperbolic cosine\` $\\cosh x$（双曲余弦 / 悬链线 \`Catenary\`）· \`Hyperbolic tangent\` $\\tanh x$（双曲正切，神经网络激活函数）· \`Osborn's Rule\`（三角恒等式转双曲恒等式的变号法则）。
- **原理彻底讲透**：
  1. **用指数定义彻底看穿双曲函数的图像与奇偶性**：任何函数 $e^x$ 都可以拆成偶函数部分与奇函数部分之和 $e^x = \\cosh x + \\sinh x$：
     $$
     \\cosh x = \\frac{e^x + e^{-x}}{2} \\quad (\\text{偶函数，恒 } \\ge 1\\text{，顶点 }(0,1)), \\qquad \\sinh x = \\frac{e^x - e^{-x}}{2} \\quad (\\text{奇函数，值域 } (-\\infty,\\infty)\\text{，过 }(0,0))
     $$
     $$
     \\tanh x = \\frac{\\sinh x}{\\cosh x} = \\frac{e^x - e^{-x}}{e^x + e^{-x}} \\quad (\\text{奇函数，水平渐近线 } y = \\pm 1)
     $$
  2. **双曲基本恒等式与求导符号对比（最易与三角搞反的地方！）**：
     直接平方相减：$\\cosh^2 x - \\sinh^2 x = \\frac{(e^{2x}+2+e^{-2x}) - (e^{2x}-2+e^{-2x})}{4} = \\mathbf{1}$！
     - 三角是 **加号**：$\\cos^2 x + \\sin^2 x = 1$，$(\\cos x)' = \\mathbf{-}\\sin x$；
     - 双曲是 **减号**：**$\\cosh^2 x - \\sinh^2 x = 1$**，$1 - \\tanh^2 x = \\text{sech}^2 x$；而求导**两者全为正号**：**$(\\sinh x)' = +\\cosh x$，$(\\cosh x)' = +\\sinh x$**！
- **手把手英文例题演练**：*Solve $\\cosh x - 2\\sinh x = 0$ and find $\\ln$ exact form.*
  - **通法：遇到双曲方程一律代回 $e^x$ 定义**，并两边乘 $2e^x$ 化为关于 $u = e^x > 0$ 的代数方程：
    $$
    \\frac{e^x + e^{-x}}{2} - 2\\left(\\frac{e^x - e^{-x}}{2}\\right) = 0 \\implies (e^x + e^{-x}) - 2(e^x - e^{-x}) = 0 \\implies -e^x + 3e^{-x} = 0
    $$
  - 两边同乘 $e^x$：$e^{2x} = 3 \\implies 2x = \\ln 3 \\implies \\mathbf{x = \\frac{1}{2}\\ln 3 = \\ln\\sqrt{3}}$。
`,

  "foundations:5": `
- **英文核心术语 (\`English Terms\`)**：\`Radian measure\`（弧度制）· \`Arc length\` $s = r\\theta$ · \`Sector area\` $A = \\frac{1}{2}r^2\\theta$ · \`Principal value\`（主值）· \`General solution / All solutions in [0, 2\\pi]\`（通解与指定区间内的全部根）。
- **原理彻底讲透**：
  1. **为什么微积分强制只用弧度（Radians）？** 因为极限 $\\lim_{\\theta\\to 0}\\frac{\\sin\\theta}{\\theta} = 1$ 只有在 $\\theta$ 用弧度（弧长除以半径的无量纲纯数，$180^\\circ = \\pi\\text{ rad}$）时才等于 $1$！如果用角度制，$(\\sin x^\\circ)' = \\frac{\\pi}{180}\\cos x^\\circ$，所有微积分公式都会多出系数！**进考场第一步检查 Casio 计算器屏幕顶部是 \`R\`（Radian）还是 \`D\`（Degree）！**
  2. **解区间 $[0, 2\\pi]$ 内三角方程不漏根的“CAST 四象限对称法”**：
     计算器按 $\\arcsin / \\arccos / \\arctan$ 只会吐出 **1 个主值角**，但在一个周期 $[0, 2\\pi)$ 内通常有 **2 个解**（若里面是 $2x$，则 $2x \\in [0, 4\\pi)$ 有 **4 个解**！）：
     - $\\sin\\theta = k$：若主值为 $\\alpha$，另一解为 **$\\pi - \\alpha$**（正弦一、二象限为正）；
     - $\\cos\\theta = k$：若主值为 $\\alpha \\in [0,\\pi]$，另一解为 **$2\\pi - \\alpha$**（或 $-\\alpha$，余弦一、四象限为正）；
     - $\\tan\\theta = k$：周期为 $\\pi$，全部解为 **$\\alpha + n\\pi$**（正切一、三象限为正）。
- **手把手英文例题演练**：*Find all solutions of $2\\sin(2x) = -\\sqrt{3}$ in the interval $0 \\le x \\le 2\\pi$.*
  - Step 1（放大自变量范围！）：设 $\\theta = 2x$。因为 $x \\in [0, 2\\pi]$，所以 **$\\theta = 2x \\in [0, 4\\pi]$（整整两圈，必有 4 个根！）**。
  - Step 2（找锐角参考角 \`Reference acute angle\`）：$|\\sin\\theta| = \\frac{\\sqrt{3}}{2} \\implies \\alpha = \\frac{\\pi}{3}$。因为 $\\sin\\theta = -\\frac{\\sqrt{3}}{2} < 0$，角 $\\theta$ 落在**第三象限（$\\pi + \\alpha$）和第四象限（$2\\pi - \\alpha$）**：
    - 第一圈 $[0, 2\\pi]$：$\\theta_1 = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3}$，$\\theta_2 = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$；
    - 第二圈 $[2\\pi, 4\\pi]$（各加 $2\\pi$）：$\\theta_3 = \\frac{10\\pi}{3}$，$\\theta_4 = \\frac{11\\pi}{3}$。
  - Step 3（最后才除以 $2$ 还原 $x$）：$\\mathbf{x = \\frac{2\\pi}{3},\\ \\frac{5\\pi}{6},\\ \\frac{5\\pi}{3},\\ \\frac{11\\pi}{6}}$。
`,

  "foundations:6": `
- **英文核心术语 (\`English Terms\`)**：\`Secant\` $\\sec\\theta$ · \`Cosecant\` $\\csc\\theta$ (or $\\text{cosec}\\,\\theta$) · \`Cotangent\` $\\cot\\theta$ · \`Reciprocal trig functions\`（倒数三角函数）vs \`Inverse trig functions\` $\\arcsin, \\arccos, \\arctan$（反三角函数——绝不可混淆！）。
- **原理彻底讲透**：
  1. **三字母反记口诀（防止 $\\sec$ 和 $\\csc$ 记反）**：看**第三个字母**！
     - $\\text{se}\\mathbf{c}\\,\\theta = \\frac{1}{\\mathbf{c}\\text{os}\\,\\theta}$，$\quad \\text{co}\\mathbf{s}\\text{ec}\\,\\theta = \\frac{1}{\\mathbf{s}\\text{in}\\,\\theta}$，$\quad \\text{co}\\mathbf{t}\\,\\theta = \\frac{1}{\\mathbf{t}\\text{an}\\,\\theta} = \\frac{\\cos\\theta}{\\sin\\theta}$。
  2. **指数记号致命陷阱（KCL 选择题高频坑）**：
     在三角记号中，$\\cos^2\\theta$ 代表 $(\\cos\\theta)^2$，**唯独指数为 $-1$ 时**，$\\cos^{-1}(x)$ 在英国教材与 Casio 计算器按键上特指**反余弦函数 $\\arccos(x)$（输出是角度！）**，而**绝不是倒数 $\\frac{1}{\\cos x} = \\sec x$**！想写倒数必须写 $(\\cos x)^{-1}$ 或 $\\sec x$！
  3. **毕达哥拉斯恒等式一推三（不必死背，现场 3 秒推）**：
     拿 $\\sin^2\\theta + \\cos^2\\theta = 1$：
     - 两边同除以 $\\cos^2\\theta \\implies \\mathbf{\\tan^2\\theta + 1 = \\sec^2\\theta}$（积分 $\\int \\tan^2 x\\,dx = \\int (\\sec^2 x - 1)\\,dx = \\tan x - x + C$ 的唯一出路！）；
     - 两边同除以 $\\sin^2\\theta \\implies \\mathbf{1 + \\cot^2\\theta = \\csc^2\\theta}$。
- **手把手英文例题演练**：*Given $\\tan\\theta = -\\frac{3}{4}$ and $\\frac{\\pi}{2} < \\theta < \\pi$ (Quadrant II), find exact values of $\\sec\\theta$ and $\\sin\\theta$ without a calculator.*
  - 由 $1 + \\tan^2\\theta = \\sec^2\\theta = 1 + \\frac{9}{16} = \\frac{25}{16} \\implies \\sec\\theta = \\pm\\frac{5}{4}$。
  - 因为 $\\theta$ 在**第二象限**，$\\cos\\theta < 0$，所以 $\\mathbf{\\sec\\theta = -\\frac{5}{4}}$（即 $\\cos\\theta = -\\frac{4}{5}$）。
  - 进而 $\\sin\\theta = \\tan\\theta \\cdot \\cos\\theta = \\left(-\\frac{3}{4}\\right)\\left(-\\frac{4}{5}\\right) = \\mathbf{+\\frac{3}{5}}$（第二象限正弦为正，符号完全吻合！）。
`,

  "foundations:7": `
- **英文核心术语 (\`English Terms\`)**：\`Compound-angle / Addition formulae\`（和差角公式）· \`Double-angle formulae\`（二倍角公式）· \`Half-angle / Power-reduction formulae\`（降幂公式）· \`Sine Rule\`（正弦定理）· \`Cosine Rule\`（余弦定理，骨科关节连杆与步态三角形解算核心）。
- **原理彻底讲透**：
  1. **和差角与二倍角推导链**：
     $$
     \\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B, \\qquad \\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B \\quad (\\text{注意余弦中间正负号相反！})
     $$
     令 $B = A$ 立刻得到二倍角：$\\sin(2A) = 2\\sin A\\cos A$，以及余弦二倍角的**三种变形**（微积分偶次幂积分救命公式）：
     $$
     \\cos(2A) = \\cos^2 A - \\sin^2 A = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A \\implies \\mathbf{\\cos^2 A = \\frac{1 + \\cos(2A)}{2},\\quad \\sin^2 A = \\frac{1 - \\cos(2A)}{2}}
     $$
  2. **任意斜三角形（Oblique Triangle）选正弦还是余弦定理？**
     - 已知**两边及夹角（\`SAS\`）**或**三边求角（\`SSS\`）** $\\to$ 用**余弦定理** $c^2 = a^2 + b^2 - 2ab\\cos C$（当 $C=90^\\circ$ 时退化为勾股定理，且因为 $\\cos C$ 在 $[0^\\circ,180^\\circ]$ 单调，求钝角绝不出错！）；
     - 已知**两角及一边（\`AAS/ASA\`）** $\\to$ 用**正弦定理** $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$（注意已知 \`SSA\` 用正弦定理求角时，因 $\\sin(180^\\circ - A) = \\sin A$，可能存在锐角与钝角两解 \`Ambiguous case\`！）。
- **手把手英文例题演练**：*In a knee biomechanics linkage $\\triangle ABC$, femur link $a = 40\\text{ cm}$, tibia link $b = 35\\text{ cm}$, and included joint angle $C = 120^\\circ$. Find distance $c$ across the joint.*
  - 典型 \`SAS\`，用余弦定理（注意 $\\cos 120^\\circ = -\\frac{1}{2}$ 是**负数**，减负变加！）：
    $$
    c^2 = 40^2 + 35^2 - 2(40)(35)\\cos 120^\\circ = 1600 + 1225 - 2800\\left(-\\frac{1}{2}\\right) = 2825 + 1400 = 4225 \\implies \\mathbf{c = \\sqrt{4225} = 65\\text{ cm}}
    $$
`,

  "foundations:8": `
- **英文核心术语 (\`English Terms\`)**：\`Amplitude\` $A > 0$（振幅：峰值到均值的半高，注意峰峰值 \`Peak-to-peak\` $= 2A$！）· \`Angular frequency\` $\\omega$ ($\text{rad/s}$, 角频率) · \`Frequency\` $f$ ($\text{Hz} = \\text{s}^{-1}$, 频率) · \`Period\` $T$ ($\text{s}$, 周期) · \`Phase angle\` $\\phi$ ($\text{rad}$, 初相位) · \`Time shift / Phase lag\`（时间平移与相位超前/滞后）· \`Harmonic synthesis\` $R\\sin(\\omega t + \\alpha)$（辅助角合成波形）。
- **原理彻底讲透**：
  1. **生物电信号标准正弦模型 $y(t) = A\\sin(\\omega t + \\phi) + D$**：
     - 均值偏置（\`DC offset\`）$= D$，最大值 $= D + A$，最小值 $= D - A$；
     - 角度每增加 $2\\pi$ 重复一个完整周期：$\\omega T = 2\\pi \\implies \\mathbf{T = \\frac{2\\pi}{\\omega},\\quad f = \\frac{1}{T} = \\frac{\\omega}{2\\pi}}$。
  2. **相位角 $\\phi$ 与时间平移 $\\Delta t$ 的换算（极易弄反左右方向！）**：
     把 $\\omega$ 提出来写成 $\\omega\\left(t + \\frac{\\phi}{\\omega}\\right) = \\omega(t - t_0)$，其中 **$t_0 = -\\frac{\\phi}{\\omega}$**：
     - $\\phi > 0$（如 $\\sin(\\omega t + \\pi/4)$）：波形向**左移**（时间提前，称 **Phase lead 超前** $\\sin(\\omega t)$ 角度 $\\phi$）；
     - $\\phi < 0$（如 $\\sin(\\omega t - \\pi/4) = \\sin[\\omega(t - \\tau)]$）：波形向**右移**（时间延迟 $\\tau = |\\phi|/\\omega > 0$，称 **Phase lag 滞后**）。
  3. **同频正余弦合成单一波形（Harmonic Form $a\\cos\\omega t + b\\sin\\omega t = R\\cos(\\omega t - \\alpha)$）**：
     展开右侧 $R\\cos\\omega t\\cos\\alpha + R\\sin\\omega t\\sin\\alpha$，对比系数得 $R\\cos\\alpha = a,\\ R\\sin\\alpha = b \\implies \\mathbf{R = \\sqrt{a^2 + b^2}}$！立刻就能秒答合成波的最大振幅 $R$！
- **手把手英文例题演练**：*Express $v(t) = 3\\sin(100\\pi t) + 4\\cos(100\\pi t)$ in the form $R\\sin(100\\pi t + \\phi)$ ($R>0,\\ 0 < \\phi < \\pi/2$), and state its frequency, period, and maximum voltage.*
  - 展开 $R\\sin(100\\pi t + \\phi) = (R\\cos\\phi)\\sin(100\\pi t) + (R\\sin\\phi)\\cos(100\\pi t)$，对比得 $R\\cos\\phi = 3,\\ R\\sin\\phi = 4$。
  - 振幅 $R = \\sqrt{3^2 + 4^2} = \\mathbf{5\\text{ V}}$（即最大电压 $v_{\\max} = 5\\text{ V}$）；$\\phi = \\arctan(4/3) \\approx \\mathbf{0.927\\text{ rad}}$。
  - 由 $\\omega = 100\\pi = 2\\pi f \\implies$ 频率 $f = \\mathbf{50\\text{ Hz}}$（英国市电工频！），周期 $T = 1/50 = \\mathbf{0.02\\text{ s} = 20\\text{ ms}}$。
`,

  // ==================== TOPIC 2: DIFFERENTIATION (7 points) ====================
  "differentiation:0": `
- **英文核心术语 (\`English Terms\`)**：\`Difference quotient\`（差商 $\\frac{f(x+h)-f(x)}{h}$）· \`Secant line\`（割线）$\\to$ \`Tangent line\`（切线）· \`Differentiate from first principles\`（**从第一性原理/导数极限定义求导**——试卷见到这四个词若直接套公式 $nx^{n-1}$ 得 **0 分**！）· \`Differentiable\`（可导）· \`Continuous\`（连续）· \`Left-hand / Right-hand derivative\`（左/右导数）· \`Sharp corner / Cusp\`（尖点/折角）。
- **原理彻底讲透**：
  1. **几何与生医直觉**：在曲线 $y=f(x)$ 上取定点 $P(x, f(x))$ 与邻近点 $Q(x+h, f(x+h))$，连接 $PQ$ 的直线叫**割线（Secant line）**，斜率 $\\frac{f(x+h)-f(x)}{h}$ 表示区间 $[x, x+h]$ 上的**平均变化率**。当步长 $h \\to 0$（必须同时满足左逼近 $h\\to 0^-$ 与右逼近 $h\\to 0^+$ 收敛到同一个有限实数！）时，割线极限位置就是**切线（Tangent line）**，其斜率即为**瞬时变化率** $f'(x) = \\frac{dy}{dx}$。
  2. **“可导必连续，连续不一定可导”严格证明与三大不可导图像特征**：
     - 若 $f'(a)$ 存在，则 $\\lim_{h\\to 0}[f(a+h)-f(a)] = \\lim_{h\\to 0}\\left[\\frac{f(a+h)-f(a)}{h}\\cdot h\\right] = f'(a)\\cdot 0 = 0 \\implies \\lim_{x\\to a}f(x) = f(a)$，故**可导一定连续**！
     - 反之，连续函数在以下三处**不可导**：① **尖点折角（Corner/Cusp）**如 $f(x)=|x|$ 在 $x=0$：右导数 $\\lim_{h\\to 0^+}\\frac{h-0}{h} = +1$，左导数 $\\lim_{h\\to 0^-}\\frac{-h-0}{h} = -1$，左右导数不等故不可导；② **铅直切线（Vertical tangent）**如 $f(x)=x^{1/3}$ 在 $x=0$（斜率 $\\to \\infty$）；③ **任何间断点**。
  3. **第一性原理求导三大题型消 $h$ 套路**：
     $$
     f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}
     $$
     - **多项式**：展开 $(x+h)^n$ 消去不含 $h$ 的原项，提公因式 $h$ 约掉；
     - **分式**（如 $\\frac{1}{x+2}$）：分子先**通分（Common denominator）**，化简后分子必只剩含 $h$ 项，与分母 $h$ 约掉；
     - **根式**（如 $\\sqrt{3x+1}$）：分子分母同乘**共轭根式（Conjugate）** $\\sqrt{3(x+h)+1} + \\sqrt{3x+1}$，利用 $(\\sqrt{A}-\\sqrt{B})(\\sqrt{A}+\\sqrt{B}) = A - B$ 脱去分子根号消掉常数项，再约去 $h$！
- **手把手英文例题演练**：*Differentiate $f(x) = \\sqrt{2x + 1}$ with respect to $x$ **from first principles**.*
  - Step 1（写出差商，注意 $2(x+h)+1 = 2x+2h+1$）：
    $$
    f'(x) = \\lim_{h\\to 0} \\frac{\\sqrt{2x+2h+1} - \\sqrt{2x+1}}{h}
    $$
  - Step 2（上下同乘共轭根式，消去 $0/0$ 不定式，**每一步必须保留 $\\lim_{h\\to 0}$**！）：
    $$
    f'(x) = \\lim_{h\\to 0} \\frac{(\\sqrt{2x+2h+1} - \\sqrt{2x+1})(\\sqrt{2x+2h+1} + \\sqrt{2x+1})}{h\\left(\\sqrt{2x+2h+1} + \\sqrt{2x+1}\\right)} = \\lim_{h\\to 0} \\frac{(2x+2h+1) - (2x+1)}{h\\left(\\sqrt{2x+2h+1} + \\sqrt{2x+1}\\right)}
    $$
  - Step 3（分子只剩 $2h$，与分母 $h$ 约分后令 $h = 0$）：
    $$
    f'(x) = \\lim_{h\\to 0} \\frac{2}{\\sqrt{2x+2h+1} + \\sqrt{2x+1}} = \\frac{2}{\\sqrt{2x+1} + \\sqrt{2x+1}} = \\mathbf{\\frac{1}{\\sqrt{2x+1}}}
    $$
    *（用幂法则检验：$[(2x+1)^{1/2}]' = \\frac{1}{2}(2x+1)^{-1/2}\\cdot 2 = (2x+1)^{-1/2}$，100% 正确！）*
`,

  "differentiation:1": `
- **英文核心术语 (\`English Terms\`)**：\`Power rule\`（幂法则）· \`Chain rule / Function of a function\`（链式法则 / 复合函数求导：\`outer derivative × inner derivative\`）· \`Exponential & Logarithmic derivatives\`（指对数求导）。
- **原理彻底讲透**：
  1. **先把根号和分母幂统统改写成实数指数 $x^n$，一招通吃**：
     $\\frac{1}{x^3} = x^{-3}$，$\\sqrt{x} = x^{1/2}$，$\\frac{1}{\\sqrt[3]{x^2}} = x^{-2/3}$，再套 $(x^n)' = n x^{n-1}$（绝不需要对 $\\frac{1}{x^3}$ 杀鸡用牛刀套商法则！）。
  2. **链式法则（剥洋葱法则 $\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}$）**：
     把复合函数看成一层套一层的洋葱：**从最外层往最里层逐层求导，每一层求导时保持它肚子里的内层原封不动，最后把各层导数全部乘起来**！
     $$
     [e^{u(x)}]' = e^{u(x)}\\cdot u'(x), \\quad [\\ln|u(x)|]' = \\frac{u'(x)}{u(x)}, \\quad [\\sin u(x)]' = \\cos(u(x))\\cdot u'(x), \\quad [\\cos u(x)]' = -\\sin(u(x))\\cdot u'(x)
     $$
     *（补充反三角高频导数：$(\arcsin x)' = \\frac{1}{\\sqrt{1-x^2}}$，$(\arctan x)' = \\frac{1}{1+x^2}$；一般底指数 $(a^x)' = (e^{x\\ln a})' = a^x \\ln a$！）*
- **手把手英文例题演练**：*Differentiate $y = \\ln\\!\\left(\\cos(3x^2 + 1)\\right)$ with respect to $x$.*
  - 共有 **3 层洋葱**：最外层 $\\ln(\\square)$ $\\to$ 中间层 $\\cos(\\triangle)$ $\\to$ 最内层 $3x^2 + 1$。
  - 逐层相乘：
    $$
    \\frac{dy}{dx} = \\underbrace{\\frac{1}{\\cos(3x^2+1)}}_{\\text{外层 } (\\ln u)'=1/u} \\times \\underbrace{\\left[-\\sin(3x^2+1)\\right]}_{\\text{中层 } (\\cos v)'=-\\sin v} \\times \\underbrace{(6x)}_{\\text{内层 } (3x^2+1)'} = \\mathbf{-6x\\tan(3x^2 + 1)}
    $$
`,

  "differentiation:2": `
- **英文核心术语 (\`English Terms\`)**：\`Product rule\`（乘积法则）· \`Quotient rule\`（商法则）· \`Factorising common fractional powers\`（提取分数/负指数公因式化简——求驻点令 $y'=0$ 的关键！）。
- **原理彻底讲透**：
  1. **乘积法则（Product Rule）**：两个**都含变量 $x$** 的因子相乘 $y = u(x)v(x)$（若其中一个是常数如 $5\\sin x$，直接提常数即可，别套乘积法则！）：
     $$
     (uv)' = u'v + uv' \\quad (\\text{三因子推广: } (uvw)' = u'vw + uv'w + uvw')
     $$
  2. **商法则（Quotient Rule）防记反口诀（“上导乘下 减 上乘下导，除以下平方”）**：
     $$
     \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2} \\qquad (\\text{分子是减号，顺序一旦颠倒整题符号全反！})
     $$
     **重要技巧**：求完商的导数后，**分母 $v^2$ 千万不要展开**！保留因式平方形式 $(x^2+1)^2$ 既省时间、恒非负，又方便直接令**分子 $= 0$** 解驻点！
- **手把手英文例题演练**：*Find and simplify $\\frac{dy}{dx}$ for $y = \\frac{e^{2x}}{x^2 + 1}$, and find all stationary points.*
  - 设分子 $u = e^{2x} \\implies u' = 2e^{2x}$；分母 $v = x^2 + 1 \\implies v' = 2x$。
  - 套商法则并在分子提取公因式 $2e^{2x}$：
    $$
    \\frac{dy}{dx} = \\frac{2e^{2x}(x^2 + 1) - e^{2x}(2x)}{(x^2 + 1)^2} = \\frac{2e^{2x}(x^2 - x + 1)}{(x^2 + 1)^2}
    $$
  - 找驻点令 $\\frac{dy}{dx} = 0$：因 $e^{2x} > 0$ 恒成立，只需看 $x^2 - x + 1 = 0$，其判别式 $\\Delta = (-1)^2 - 4(1)(1) = -3 < 0$，无实根！故该函数在 $\\mathbb{R}$ 上严格单调递增，**无驻点（No stationary points）**！
`,

  "differentiation:3": `
- **英文核心术语 (\`English Terms\`)**：\`Implicit differentiation\`（隐函数求导）· \`Parametric differentiation\`（参数方程求导）· \`Logarithmic differentiation\`（对数求导法——专治底数和指数同时含 $x$ 的幂指函数 $u(x)^{v(x)}$！）。
- **原理彻底讲透**：
  1. **隐函数求导（Implicit Differentiation，当 $x, y$ 纠缠在一起解不出 $y=f(x)$ 时）**：
     **核心心法：把 $y$ 时刻看作 $x$ 的复合函数 $y(x)$！** 方程两边同时对 $x$ 求导：
     - 凡是只含 $x$ 的项照常求导：$(x^3)' = 3x^2$；
     - **凡是含 $y$ 的项，先对 $y$ 求导，再立刻乘一个链式尾巴 $\\frac{dy}{dx}$**：$(y^3)' = 3y^2\\frac{dy}{dx}$，$(\\sin y)' = \\cos y\\frac{dy}{dx}$；
     - **头号失分坑：$xy$ 相乘项必须同时用乘积法则 + 链式尾巴**：$\\frac{d}{dx}(xy) = 1\\cdot y + x\\cdot\\frac{dy}{dx}$！最后把含 $\\frac{dy}{dx}$ 的项移到左边合并解出 $\\frac{dy}{dx}$。
  2. **参数方程求导（$x = x(t),\\ y = y(t)$）**：由链式法则 $\\frac{dy}{dt} = \\frac{dy}{dx}\\frac{dx}{dt}$，直接除过去：
     $$
     \\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} \\qquad \\left(\\text{当 } \\frac{dy}{dt}=0, \\frac{dx}{dt}\\ne 0 \\text{ 时水平切线；当 } \\frac{dx}{dt}=0, \\frac{dy}{dt}\\ne 0 \\text{ 时铅直切线！}\\right)
     $$
  3. **对数求导法（专治 $y = x^x$ 或 $y = (\\sin x)^x$）**：注意 $(x^x)'$ **既不是** $x\\cdot x^{x-1}$ **也不是** $x^x\\ln x$！必须**两边先取 $\\ln$**：$\\ln y = x\\ln x$，再用隐函数求导 $\\frac{1}{y}\\frac{dy}{dx} = 1\\cdot\\ln x + x\\cdot\\frac{1}{x} = \\ln x + 1 \\implies \\frac{dy}{dx} = x^x(\\ln x + 1)$！
- **手把手英文例题演练**：*Find $\\frac{dy}{dx}$ at $(1, 2)$ on the curve $x^3 + x^2 y - y^2 = -1$.*
  - 两边对 $x$ 求导（注意中间 $x^2 y$ 用乘积法则！）：
    $$
    3x^2 + \\left(2x\\cdot y + x^2\\frac{dy}{dx}\\right) - 2y\\frac{dy}{dx} = 0 \\implies (x^2 - 2y)\\frac{dy}{dx} = -3x^2 - 2xy \\implies \\frac{dy}{dx} = \\frac{-3x^2 - 2xy}{x^2 - 2y}
    $$
  - 代入 $(x,y)=(1,2)$：$\\left.\\frac{dy}{dx}\\right|_{(1,2)} = \\frac{-3(1) - 2(1)(2)}{1 - 4} = \\frac{-7}{-3} = \\mathbf{\\frac{7}{3}}$。
`,

  "differentiation:4": `
- **英文核心术语 (\`English Terms\`)**：\`Second derivative\` $f''(x) = \\frac{d^2 y}{dx^2}$（二阶导数：曲率/凹凸性与加速度 $a = \\frac{d^2 s}{dt^2}$）· \`n-th derivative\` $f^{(n)}(x)$（$n$ 阶导数，泰勒展开基础）· \`Parametric second derivative\`（参数方程二阶导数——**每年必有人掉坑的头号杀手**！）。
- **原理彻底讲透**：
  **为什么参数方程二阶导 $\\frac{d^2 y}{dx^2}$ 绝对不等于 $\\frac{d^2 y / dt^2}{d^2 x / dt^2}$？！**
  因为 $\\frac{d^2 y}{dx^2}$ 的真实定义是**“一阶斜率 $y' = \\frac{dy}{dx}$ 对 $x$（而不是对 $t$！）的变化率”**！既然 $y'$ 被表示成了参数 $t$ 的函数 $y'(t)$，我们对 $x$ 求导必须再套一次参数求导链式法则（先对 $t$ 求导，**再除以 $\\frac{dx}{dt}$**）：
  $$
  \\mathbf{\\frac{d^2 y}{dx^2} = \\frac{d}{dx}\\left(\\frac{dy}{dx}\\right) = \\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{\\frac{dx}{dt}}} \\qquad \\left(\\text{绝对错误写法: } \\neq \\frac{d^2 y/dt^2}{d^2 x/dt^2}!\\right)
  $$
- **手把手英文例题演练**：*A projectile trajectory is given parametrically by $x = t^2 + 1$, $y = t^3 - 3t$. Find $\\frac{dy}{dx}$ and $\\frac{d^2 y}{dx^2}$ at $t = 2$.*
  - Step 1（先求一阶导 $\\frac{dy}{dx}$ 关于 $t$ 的表达式）：
    $$
    \\frac{dx}{dt} = 2t, \\quad \\frac{dy}{dt} = 3t^2 - 3 \\implies \\frac{dy}{dx} = \\frac{3t^2 - 3}{2t} = \\frac{3}{2}t - \\frac{3}{2}t^{-1}
    $$
    在 $t = 2$ 时，$\\left.\\frac{dy}{dx}\\right|_{t=2} = \\frac{12-3}{4} = \\mathbf{\\frac{9}{4}}$。
  - Step 2（把上面化简好的 $\\frac{dy}{dx}$ **先对 $t$ 求导**，**再除以 $\\frac{dx}{dt} = 2t$**！）：
    $$
    \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) = \\frac{3}{2} + \\frac{3}{2}t^{-2} \\implies \\frac{d^2 y}{dx^2} = \\frac{\\frac{3}{2} + \\frac{3}{2t^2}}{2t} = \\frac{3(t^2 + 1)}{4t^3}
    $$
    代入 $t = 2$：$\\left.\\frac{d^2 y}{dx^2}\\right|_{t=2} = \\frac{3(4 + 1)}{4(8)} = \\mathbf{\\frac{15}{32}}$。*（看看如果误算 $\\frac{y''(t)}{x''(t)} = \\frac{6t}{2} = 6$，差了十几倍！）*
`,

  "differentiation:5": `
- **英文核心术语 (\`English Terms\`)**：\`Equation of the tangent line\`（切线方程）· \`Equation of the normal line\`（法线方程：过切点且与切线**垂直 \`perpendicular / orthogonal\`** 的直线）· \`Gradient / Slope\`（斜率）。
- **原理彻底讲透**：
  两条非铅直直线互相垂直 $\\iff$ 它们的斜率乘积 $m_{\\text{tan}} \\cdot m_{\\text{norm}} = -1 \\implies m_{\\text{norm}} = -\\frac{1}{f'(a)}$（**负倒数 Negative reciprocal**！）。
  在切点 $P(a, f(a))$ 处：
  $$
  \\text{Tangent Line (切线): } y - f(a) = f'(a)(x - a), \\qquad \\text{Normal Line (法线): } y - f(a) = -\\frac{1}{f'(a)}(x - a)
  $$
  - **特殊退化边界（不用套分式，直接画图秒写）**：若在驻点 $f'(a) = 0$，则**切线是水平线 $y = f(a)$**，与之垂直的**法线就是铅垂线 $x = a$**！
- **手把手英文例题演练**：*Find the equations of the tangent and the normal to the curve $y = x e^{x-1}$ at the point where $x = 1$.*
  - Step 1（先算切点纵坐标 $y_0$）：当 $x = 1$ 时，$y_0 = 1\\cdot e^0 = 1$，切点为 $(1, 1)$。
  - Step 2（乘积法则求导算切线斜率 $m_{\\text{tan}}$）：$\\frac{dy}{dx} = 1\\cdot e^{x-1} + x e^{x-1} = (1 + x)e^{x-1}$。代入 $x = 1$ 得 $m_{\\text{tan}} = (1+1)e^0 = 2$。
  - Step 3（写出两条直线方程）：
    - **Tangent**：$y - 1 = 2(x - 1) \\implies \\mathbf{y = 2x - 1}$；
    - **Normal**（法线斜率 $m_{\\text{norm}} = -\\frac{1}{2}$）：$y - 1 = -\\frac{1}{2}(x - 1) \\implies \\mathbf{x + 2y - 3 = 0}$。
`,

  "differentiation:6": `
- **英文核心术语 (\`English Terms\`)**：\`Stationary point / Turning point\`（驻点 $f'(a)=0$）· \`Local maximum / minimum\`（局部极大/极小值）· \`Global / Absolute extrema\`（闭区间全局最值）· \`Point of inflection\`（拐点：**凹凸性 \`Concavity\` 发生翻转**的点！）· \`Second derivative test\`（二阶导判别法）。
- **原理彻底讲透**：
  1. **求驻点并分类的三步标准流程**：
     - 令 $f'(x) = 0$ 解出所有驻点 $x = a$；
     - 算二阶导 $f''(a)$：
       - **$f''(a) > 0$**（开口向上如笑脸 $\\cup$，斜率从负变正）$\\implies$ **Local minimum（局部极小值点）**；
       - **$f''(a) < 0$**（开口向下如哭脸 $\\cap$，斜率从正变负）$\\implies$ **Local maximum（局部极大值点）**；
       - **$f''(a) = 0$ $\\implies$ 二阶判别法失效（Inconclusive）**！绝不能直接断言它是拐点！（例如 $f(x)=x^4$ 在 $x=0$ 处 $f'(0)=0, f''(0)=0$，但它其实是极小值点！必须检查 $a$ 左右两侧 $f'(x)$ 的正负号表：左负右正为极小，左正右负为极大，左右同号才是水平拐点 \`Horizontal point of inflection\` 如 $y=x^3$！）
  2. **拐点（Point of Inflection）的真正充要条件**：不仅 $f''(c)=0$（或不存在），而且 **$f''(x)$ 在穿过 $c$ 的左右两侧必须真正改变正负号**！
  3. **闭区间 $[A, B]$ 全局最值**：必须把所有内部驻点值 $f(a_i)$ **和两个端点值 $f(A), f(B)$** 放在一起比大小！
- **手把手英文例题演练**：*Find and classify all stationary points and any point of inflection of $f(x) = x^3 - 3x^2 + 4$.*
  - $f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \\implies$ 驻点为 $x = 0$ 和 $x = 2$；二阶导 $f''(x) = 6x - 6$。
  - 在 $x = 0$：$f(0) = 4$，$f''(0) = -6 < 0 \\implies$ **$(0, 4)$ is a local maximum**；
  - 在 $x = 2$：$f(2) = 8 - 12 + 4 = 0$，$f''(2) = +6 > 0 \\implies$ **$(2, 0)$ is a local minimum**；
  - 找拐点：令 $f''(x) = 6(x - 1) = 0 \\implies x = 1$。当 $x < 1$ 时 $f'' < 0$（上凸），当 $x > 1$ 时 $f'' > 0$（下凹），符号发生翻转！$f(1)=2 \\implies$ **$(1, 2)$ is a point of inflection**。
`,

  // ==================== TOPIC 3: VECTORS (7 points) ====================
  "vectors:0": `
- **英文核心术语 (\`English Terms\`)**：\`Position vector\` $\\vec{OA}$（位置向量：从原点指到点 $A$）· \`Displacement vector\` $\\vec{AB} = \\mathbf{b} - \\mathbf{a}$（位移向量：**终点减起点 Tip minus Tail**！）· \`Magnitude / Euclidean norm\` $\\|\\mathbf{a}\\|$（模长）· \`Unit vector\` $\\hat{\\mathbf{a}}$（单位向量：模长严格等于 $1$）· \`Standard basis vectors\` $\\hat{\\mathbf{i}}, \\hat{\\mathbf{j}}, \\hat{\\mathbf{k}}$。
- **原理彻底讲透**：
  1. **两点间的向量永远是“后减前”**：已知 $A(x_1,y_1,z_1)$ 与 $B(x_2,y_2,z_2)$，从 $A$ 指向 $B$ 的向量 $\\vec{AB} = \\vec{OB} - \\vec{OA} = (x_2-x_1,\\ y_2-y_1,\\ z_2-z_1)$（记错成前减后会让力和光线方向 $180^\\circ$ 全反！）。
  2. **三维勾股定理求模长与单位化（Normalisation）**：
     $$
     \\|\\mathbf{a}\\| = \\sqrt{a_1^2 + a_2^2 + a_3^2}, \\qquad \\hat{\\mathbf{a}} = \\frac{\\mathbf{a}}{\\|\\mathbf{a}\\|}
     $$
     **生医应用技巧**：题目说“一个大小为 $F = 60\\text{ N}$ 的肌腱拉力沿着从点 $A$ 到点 $B$ 的方向作用”，怎么写力向量 $\\mathbf{F}$？先求位移向量 $\\vec{AB}$，除以它的模长变成纯方向单位向量 $\\widehat{AB}$，再乘标量大小 $60$：$\\mathbf{F} = 60\\,\\frac{\\vec{AB}}{\\|\\vec{AB}\\|}$！
- **手把手英文例题演练**：*A tendon attaches at $A(1, 2, -1)$ and pulls toward $B(3, 1, 1)$ with tension $T = 15\\text{ N}$. Find the force vector $\\mathbf{T}$.*
  - $\\vec{AB} = (3-1,\\ 1-2,\\ 1-(-1)) = (2, -1, 2)$；模长 $\\|\\vec{AB}\\| = \\sqrt{2^2 + (-1)^2 + 2^2} = \\sqrt{9} = 3$。
  - 单位方向向量 $\\widehat{AB} = \\frac{1}{3}(2, -1, 2)$，故力向量 $\\mathbf{T} = 15 \\times \\frac{1}{3}(2, -1, 2) = \\mathbf{(10,\\ -5,\\ 10)\\text{ N}}$。
`,

  "vectors:1": `
- **英文核心术语 (\`English Terms\`)**：\`Linear combination\`（线性组合）· \`Collinear / Parallel vectors\`（共线/平行向量：$\\mathbf{b} = k\\mathbf{a}$）· \`Direction cosines\` $(\\cos\\alpha, \\cos\\beta, \\cos\\gamma)$（方向余弦）· \`Direction angles\` $(\\alpha, \\beta, \\gamma)$（与 $x, y, z$ 正半轴的夹角）。
- **原理彻底讲透**：
  把向量 $\\mathbf{a} = (a_1, a_2, a_3)$ 单位化后得到的单位向量 $\\hat{\\mathbf{a}} = \\left(\\frac{a_1}{\\|\\mathbf{a}\\|},\\ \\frac{a_2}{\\|\\mathbf{a}\\|},\\ \\frac{a_3}{\\|\\mathbf{a}\\|}\\right)$，它的**三个分量本身就恰好等于 $\\mathbf{a}$ 与 $+x, +y, +z$ 三条坐标轴夹角 $\\alpha, \\beta, \\gamma$ 的余弦值**！因为单位向量模长的平方等于 $1$，所以三个方向余弦必定满足恒等式：
  $$
  \\cos\\alpha = \\frac{a_1}{\\|\\mathbf{a}\\|}, \\quad \\cos\\beta = \\frac{a_2}{\\|\\mathbf{a}\\|}, \\quad \\cos\\gamma = \\frac{a_3}{\\|\\mathbf{a}\\|} \\implies \\mathbf{\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1}
  $$
  *（若某个分量为负，如 $a_2 < 0$，则 $\\cos\\beta < 0 \\implies \\beta \\in (90^\\circ, 180^\\circ]$ 是钝角！）*
- **手把手英文例题演练**：*A surgical drill enters bone making angles $\\alpha = 60^\\circ$ with $+x$ and $\\beta = 45^\\circ$ with $+y$, pointing into $z < 0$. Find angle $\\gamma$ with $+z$.*
  - 由 $\\cos^2 60^\\circ + \\cos^2 45^\\circ + \\cos^2\\gamma = 1 \\implies \\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{\\sqrt{2}}{2}\\right)^2 + \\cos^2\\gamma = 1 \\implies \\frac{1}{4} + \\frac{2}{4} + \\cos^2\\gamma = 1 \\implies \\cos^2\\gamma = \\frac{1}{4}$。
  - 因钻头指向 $z < 0$，取负号 $\\cos\\gamma = -\\frac{1}{2} \\implies \\mathbf{\\gamma = 120^\\circ}$（即 $\\frac{2\\pi}{3}\\text{ rad}$）。
`,

  "vectors:2": `
- **英文核心术语 (\`English Terms\`)**：\`Scalar / Dot product\` $\\mathbf{a}\\cdot\\mathbf{b}$（点积/内积——**结果是标量数字，绝不是向量！**）· \`Orthogonal / Perpendicular\`（正交/垂直 $\\iff \\mathbf{a}\\cdot\\mathbf{b} = 0$）· \`Scalar projection\`（标量投影）· \`Vector projection\` $\\text{proj}_{\\mathbf{b}}\\mathbf{a}$（向量投影）。
- **原理彻底讲透**：
  1. **点积的代数与几何双桥梁**：
     $$
     \\mathbf{a}\\cdot\\mathbf{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\cos\\theta \\implies \\theta = \\arccos\\!\\left(\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|}\\right)
     $$
     - $\\mathbf{a}\\cdot\\mathbf{b} > 0 \\iff$ 锐角（Acute）；$\\mathbf{a}\\cdot\\mathbf{b} = 0 \\iff$ **垂直（Orthogonal，$90^\\circ$）**；$\\mathbf{a}\\cdot\\mathbf{b} < 0 \\iff$ 钝角（Obtuse）。物理功 $W = \\mathbf{F}\\cdot\\mathbf{d}$ 与磁通量 $\\Phi = \\mathbf{B}\\cdot\\mathbf{A}$ 全部是点积！
  2. **极其容易搞混的“标量投影 vs 向量投影”（到底对谁取模长？）**：
     把 $\\mathbf{a}$ 投射到**底板向量 $\\mathbf{b}$** 上（想象阳光垂直照向地板 $\\mathbf{b}$，看 $\\mathbf{a}$ 的影子）：
     - **影子有向长度（Scalar projection of $\\mathbf{a}$ onto $\\mathbf{b}$）**：$\\|\\mathbf{a}\\|\\cos\\theta = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|} = \\mathbf{a}\\cdot\\hat{\\mathbf{b}}$；
     - **影子向量（Vector projection of $\\mathbf{a}$ onto $\\mathbf{b}$）** $=$ 影子长度 $\\times$ **底板单位方向 $\\hat{\\mathbf{b}}$**：
       $$
       \\mathbf{\\text{proj}_{\\mathbf{b}}\\mathbf{a} = (\\mathbf{a}\\cdot\\hat{\\mathbf{b}})\\hat{\\mathbf{b}} = \\left(\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|^2}\\right)\\mathbf{b}} \\qquad (\\text{记住：投到谁身上，分母就是谁的模平方，后面乘的也是谁！})
       $$
     - **垂直分量分解**：$\\mathbf{a}_{\\perp} = \\mathbf{a} - \\text{proj}_{\\mathbf{b}}\\mathbf{a}$（满足 $\\mathbf{a}_{\\perp}\\cdot\\mathbf{b} = 0$，可立即自检！）。
- **手把手英文例题演练**：*Find the vector projection of $\\mathbf{a} = (4, 1, -1)$ onto $\\mathbf{b} = (1, 2, 2)$.*
  - $\\mathbf{a}\\cdot\\mathbf{b} = 4(1) + 1(2) + (-1)(2) = 4$；底板模平方 $\\|\\mathbf{b}\\|^2 = 1^2 + 2^2 + 2^2 = 9$。
  - $\\text{proj}_{\\mathbf{b}}\\mathbf{a} = \\frac{4}{9}(1, 2, 2) = \\mathbf{\\left(\\frac{4}{9},\\ \\frac{8}{9},\\ \\frac{8}{9}\\right)}$。
`,

  "vectors:3": `
- **英文核心术语 (\`English Terms\`)**：\`Vector / Cross product\` $\\mathbf{a}\\times\\mathbf{b}$（叉积/外积——仅三维定义，**结果是同时垂直于 $\\mathbf{a}$ 和 $\\mathbf{b}$ 的新向量！**）· \`Area of parallelogram / triangle\`（平行四边形/三角形面积）· \`Scalar triple product\` $\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$（混合积/平行六面体体积）· \`Coplanar\`（共面）。
- **原理彻底讲透**：
  1. **三阶行列式计算叉积（强烈警惕中间 $\\hat{\\mathbf{j}}$ 分量自带负号！）**：
     $$
     \\mathbf{a}\\times\\mathbf{b} = \\begin{vmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix} = (a_2 b_3 - a_3 b_2)\\hat{\\mathbf{i}} \\;\\mathbf{-}\\; (a_1 b_3 - a_3 b_1)\\hat{\\mathbf{j}} + (a_1 b_2 - a_2 b_1)\\hat{\\mathbf{k}}
     $$
     **5 秒零失误自检铁律**：算完叉积 $\\mathbf{n} = \\mathbf{a}\\times\\mathbf{b}$ 后，立刻心算 **$\\mathbf{n}\\cdot\\mathbf{a} = 0$ 且 $\\mathbf{n}\\cdot\\mathbf{b} = 0$**！只要点积不为 $0$，百分之百是你中间 $\\hat{\\mathbf{j}}$ 忘变负号了！
  2. **几何意义一网打尽**：
     - 模长 $\\|\\mathbf{a}\\times\\mathbf{b}\\| = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\sin\\theta =$ **以 $\\mathbf{a},\\mathbf{b}$ 为邻边的平行四边形面积** $\\implies$ **空间三角形 $\\triangle ABC$ 面积 $= \\frac{1}{2}\\|\\vec{AB}\\times\\vec{AC}\\|$**！（若 $\\mathbf{a}\\times\\mathbf{b} = \\mathbf{0} \\iff$ 两向量平行/共线）。
     - 反交换律：$\\mathbf{b}\\times\\mathbf{a} = -(\\mathbf{a}\\times\\mathbf{b})$。
     - **混合积 $|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|$** $=$ 平行六面体体积（四面体体积为 $\\frac{1}{6}|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|$）；混合积等于 $0 \\iff$ 三个向量**共面（Coplanar）**！
- **手把手英文例题演练**：*Find the area of the triangle with vertices $A(1,0,0),\\ B(0,2,0),\\ C(0,0,3)$.*
  - $\\vec{AB} = (-1, 2, 0)$，$\\vec{AC} = (-1, 0, 3)$。
  - $\\vec{AB}\\times\\vec{AC} = (2\\cdot 3 - 0,\\ -((-1)\\cdot 3 - 0),\\ (-1)\\cdot 0 - 2(-1)) = (6, 3, 2)$（自检：$(6,3,2)\\cdot(-1,2,0)=0$ $\\checkmark$）。
  - 三角形面积 $= \\frac{1}{2}\\|(6,3,2)\\| = \\frac{1}{2}\\sqrt{36 + 9 + 4} = \\mathbf{\\frac{7}{2} = 3.5}$。
`,

  "vectors:4": `
- **英文核心术语 (\`English Terms\`)**：\`Torque / Moment of a force\` $\\mathbf{M}_O = \\mathbf{r}\\times\\mathbf{F}$（力对支点 $O$ 的力矩）· \`Moment arm / Lever arm\`（力臂）· \`Right-hand rule\`（右手螺旋定则）· \`Moment about an axis\` $M_{\\hat{\\mathbf{u}}} = \\hat{\\mathbf{u}}\\cdot(\\mathbf{r}\\times\\mathbf{F})$（力绕指定转轴的标量力矩）。
- **原理彻底讲透**：
  在假肢与关节生物力学（及磁场力矩 $\\boldsymbol{\\tau}=\\boldsymbol{\\mu}\\times\\mathbf{B}$）中，设支点（Pivot）为点 $O$，力的作用点为点 $P$，则：
  $$
  \\mathbf{M}_O = \\vec{OP} \\times \\mathbf{F} = \\mathbf{r} \\times \\mathbf{F} \\qquad (\\text{单位: } \\text{N}\\cdot\\text{m})
  $$
  - **两个绝不能犯的顺序/起点错误**：① **$\\mathbf{r}$ 必须从支点 $O$ 指向施力点 $P$**（$\\vec{OP} = P - O$，不是从原点出发，除非支点就在原点！）；② **顺序必须是 $\\mathbf{r}\\times\\mathbf{F}$**，写成 $\\mathbf{F}\\times\\mathbf{r}$ 旋转方向完全相反！
  - **右手定则**：右手四指先指向位矢 $\\mathbf{r}$，向力 $\\mathbf{F}$ 弯曲（走小于 $180^\\circ$ 的角），大拇指指向即为力矩轴矢量 $\\mathbf{M}_O$（在二维 $xy$ 平面内，大拇指朝屏幕外 $+\\hat{\\mathbf{k}}$ 代表**逆时针旋转 Counter-clockwise**，朝屏幕内 $-\\hat{\\mathbf{k}}$ 代表**顺时针旋转 Clockwise**）。
- **手把手英文例题演练**：*An elbow joint pivot is at $O(0, 1, 0)\\text{ m}$. A hand at $P(0.3, 1, 0)\\text{ m}$ holds a weight exerting $\\mathbf{F} = (0, -50, 0)\\text{ N}$. Find the torque vector $\\mathbf{M}_O$ and its magnitude.*
  - 位矢 $\\mathbf{r} = \\vec{OP} = (0.3-0,\\ 1-1,\\ 0-0) = (0.3, 0, 0)\\text{ m}$。
  - $\\mathbf{M}_O = (0.3\\hat{\\mathbf{i}}) \\times (-50\\hat{\\mathbf{j}}) = -15(\\hat{\\mathbf{i}}\\times\\hat{\\mathbf{j}}) = \\mathbf{-15\\hat{\\mathbf{k}}\\text{ N}\\cdot\\text{m}}$（大小为 $15\\text{ N}\\cdot\\text{m}$，顺时针力矩）。
`,

  "vectors:5": `
- **英文核心术语 (\`English Terms\`)**：\`Vector / Parametric / Symmetric equation of a line\`（空间直线的向量式/参数式/对称式方程）· \`Normal vector to a plane\` $\\mathbf{n}$（平面法向量——垂直于平面！）· \`Cartesian equation of a plane\` $ax+by+cz=d$（平面直角坐标方程）· \`Point of intersection\`（线面交点）。
- **原理彻底讲透**：
  1. **空间直线 = 1 个线上已知点 $\\mathbf{p}$ + 1 个平行方向向量 $\\mathbf{d}$**：
     $$
     \\mathbf{r}(t) = \\mathbf{p} + t\\mathbf{d} \\iff x = p_1 + t d_1,\\ y = p_2 + t d_2,\\ z = p_3 + t d_3 \\iff \\frac{x-p_1}{d_1} = \\frac{y-p_2}{d_2} = \\frac{z-p_3}{d_3}
     $$
  2. **空间平面 = 1 个面上已知点 $\\mathbf{q}$ + 1 个垂直法向量 $\\mathbf{n} = (a,b,c)$**：
     面上任意点 $\\mathbf{r}=(x,y,z)$ 与 $\\mathbf{q}$ 的连线必垂直于法向量 $\\mathbf{n}$：
     $$
     \\mathbf{n}\\cdot(\\mathbf{r} - \\mathbf{q}) = 0 \\iff ax + by + cz = \\mathbf{n}\\cdot\\mathbf{q}
     $$
     *（已知平面上不共线三点 $A,B,C$ 怎么求平面方程？只需做一次叉积 $\\mathbf{n} = \\vec{AB}\\times\\vec{AC}$ 就拿到法向量了！）*
  3. **求直线与平面的交点**：直接把直线的参数式 $(x(t), y(t), z(t))$ 代入平面方程 $ax+by+cz=d$，解一元一次方程求出参数 $t$，再代回直线方程即得交点坐标！（若 $t$ 的系数 $\\mathbf{n}\\cdot\\mathbf{d} = 0$，说明直线与平面平行或在平面内）。
- **手把手英文例题演练**：*Find the intersection of the line $\\mathbf{r}(t) = (1, 0, -1) + t(2, 1, 3)$ with the plane $2x - y + z = 7$.*
  - 把 $x = 1+2t,\\ y = t,\\ z = -1+3t$ 代入平面方程：
    $$
    2(1 + 2t) - (t) + (-1 + 3t) = 7 \\implies 1 + 6t = 7 \\implies 6t = 6 \\implies t = 1
    $$
  - 将 $t = 1$ 代回直线方程得交点：$(1+2,\\ 1,\\ -1+3) = \\mathbf{(3,\\ 1,\\ 2)}$（代回平面验算：$2(3)-1+2=7$ $\\checkmark$）。
`,

  "vectors:6": `
- **英文核心术语 (\`English Terms\`)**：\`Shortest / Perpendicular distance from a point to a plane / line\`（点到平面/直线的最短垂直距离）· \`Skew lines\`（三维异面直线：既不平行也不相交！）· \`Acute angle between two planes\`（两平面的锐二面角）。
- **原理彻底讲透**：
  1. **点 $P(x_0, y_0, z_0)$ 到平面 $ax + by + cz + d = 0$（注意常数项移到等号同侧！）的距离**：
     几何本质就是取平面上任一点 $Q$，把向量 $\\vec{QP}$ 往平面**单位法向量 $\\hat{\\mathbf{n}}$** 上做标量投影取绝对值：
     $$
     D_{\\text{point-plane}} = \\frac{|\\mathbf{n}\\cdot(\\mathbf{p} - \\mathbf{q})|}{\\|\\mathbf{n}\\|} = \\mathbf{\\frac{|a x_0 + b y_0 + c z_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}}
     $$
  2. **点 $P$ 到直线 $\\mathbf{r} = \\mathbf{q} + t\\mathbf{d}$ 的最短距离**：
     以 $\\vec{QP}$ 和方向向量 $\\mathbf{d}$ 张成平行四边形，面积 $= \\|\\vec{QP}\\times\\mathbf{d}\\| =$ 底 $\\|\\mathbf{d}\\| \\times$ 高 $D$，故：
     $$
     D_{\\text{point-line}} = \\mathbf{\\frac{\\|(\\mathbf{p} - \\mathbf{q}) \\times \\mathbf{d}\\|}{\\|\\mathbf{d}\\|}}
     $$
  3. **夹角速记**：两平面的锐夹角 $\\theta$ $=$ 它们法向量夹角的锐角 $\\cos\\theta = \\frac{|\\mathbf{n}_1\\cdot\\mathbf{n}_2|}{\\|\\mathbf{n}_1\\|\\,\\|\\mathbf{n}_2\\|}$；**唯独“直线与平面的夹角 $\\phi$”例外**——法向量与平面差了 $90^\\circ$，所以必须用 **$\\sin\\phi = \\frac{|\\mathbf{d}\\cdot\\mathbf{n}|}{\\|\\mathbf{d}\\|\\,\\|\\mathbf{n}\\|}$**！
- **手把手英文例题演练**：*Find the perpendicular distance from point $P(2, -1, 3)$ to the plane $2x - 2y + z = 4$.*
  - 先把平面写成标准零右端形式：$2x - 2y + z - 4 = 0$，法向量 $\\mathbf{n} = (2, -2, 1)$，$\\|\\mathbf{n}\\| = \\sqrt{4+4+1} = 3$。
  - 代入距离公式：$D = \\frac{|2(2) - 2(-1) + 1(3) - 4|}{3} = \\frac{|4 + 2 + 3 - 4|}{3} = \\mathbf{\\frac{5}{3}}$。
`,

  // ==================== TOPIC 4: MATRICES (7 points) ====================
  "matrices:0": `
- **英文核心术语 (\`English Terms\`)**：\`Dimensions / Order\` $m\\times n$（$m$ 行 $n$ 列：\`Rows × Columns\`）· \`Identity matrix\` $I_n$（主对角线为 1 其余为 0 的单位阵）· \`Diagonal / Upper & Lower triangular\`（对角阵 / 上下三角阵）· \`Transpose\` $A^T$（转置：行列互换 $(A^T)_{ij} = A_{ji}$）· \`Symmetric\` ($A^T = A$) vs \`Skew-symmetric\` ($A^T = -A$) · \`Trace\` $\\text{tr}(A) = \\sum a_{ii}$（迹：主对角线元素之和）。
- **原理彻底讲透**：
  1. **加减法 vs 转置穿脱鞋袜法则**：只有形状完全相同（同为 $m\\times n$）的矩阵才能相加减；矩阵乘积转置时**必须颠倒左右顺序**（就像先穿袜子再穿鞋，脱的时候必须先脱鞋再脱袜子！）：
     $$
     (A + B)^T = A^T + B^T, \\qquad \\mathbf{(AB)^T = B^T A^T}
     $$
  2. **任何方阵都能唯一分解为一个对称阵与一个反对称阵之和**：$A = \\underbrace{\\frac{1}{2}(A + A^T)}_{\\text{对称}} + \\underbrace{\\frac{1}{2}(A - A^T)}_{\\text{反对称}}$；而且对任意形状矩阵 $A$，$A^T A$ 和 $A A^T$ **永远是对称方阵**（最小二乘拟合与主成分分析 PCA 的基石！）。
- **手把手英文例题演练**：*If $A$ is $2\\times 3$ and $B$ is $3\\times 4$, what are the dimensions of $B^T A^T$, and does $A^T B^T$ exist?*
  - $B^T$ 是 $4\\times 3$，$A^T$ 是 $3\\times 2$，中间维度 $3 = 3$ 匹配，故 $B^T A^T = (AB)^T$ 存在且形状为 **$4\\times 2$**；而 $A^T (3\\times 2)$ 与 $B^T (4\\times 3)$ 中间维度 $2 \\ne 4$，故 **$A^T B^T$ 不存在（Undefined）**！
`,

  "matrices:1": `
- **英文核心术语 (\`English Terms\`)**：\`Conformable for multiplication\`（维度可乘匹配）· \`Non-commutative\`（不满足交换律：$AB \\ne BA$！）· \`Zero divisors\`（零因子：$AB=0$ 不能推出 $A=0$ 或 $B=0$！）。
- **原理彻底讲透**：
  1. **“左行点乘右列”规则**：设 $A$ 为 $m\\times k$，$B$ 为 $k\\times n$（**左矩阵列数必须等于右矩阵行数 $k$**），结果 $C = AB$ 的形状为外侧维度 **$m\\times n$**，其中第 $i$ 行第 $j$ 列元素等于 $A$ 的第 $i$ 行与 $B$ 的第 $j$ 列做向量点积：$c_{ij} = \\sum_{r=1}^k a_{ir} b_{rj}$。
  2. **矩阵代数三大反直觉铁律（MCQ 判断题必考！）**：
     - **不可交换**：一般 $AB \\ne BA$，因此 $(A + B)^2 = (A+B)(A+B) = A^2 + AB + BA + B^2 \\ne A^2 + 2AB + B^2$！
     - **不能随便左右消去**：由 $AB = AC$ **不能**直接消去 $A$ 得到 $B = C$——只有当 $A$ **可逆（$\\det A \\ne 0$）**时，左乘 $A^{-1}$ 才能推出 $B = C$！
     - **逆矩阵同样遵循倒序律**：$\\mathbf{(AB)^{-1} = B^{-1} A^{-1}}$。
- **手把手英文例题演练**：*Compute $AB$ and $BA$ for $A = \\begin{pmatrix}1 & 2\\\\ 0 & 3\\end{pmatrix}$ and $B = \\begin{pmatrix}2 & -1\\\\ 1 & 0\\end{pmatrix}$.*
  - $AB = \\begin{pmatrix}1(2)+2(1) & 1(-1)+2(0)\\\\ 0(2)+3(1) & 0(-1)+3(0)\\end{pmatrix} = \\mathbf{\\begin{pmatrix}4 & -1\\\\ 3 & 0\\end{pmatrix}}$；
  - $BA = \\begin{pmatrix}2(1)+(-1)(0) & 2(2)+(-1)(3)\\\\ 1(1)+0(0) & 1(2)+0(3)\\end{pmatrix} = \\mathbf{\\begin{pmatrix}2 & 1\\\\ 1 & 2\\end{pmatrix}} \\ne AB$！
`,

  "matrices:2": `
- **英文核心术语 (\`English Terms\`)**：\`Linear transformation\`（线性变换）· \`Counter-clockwise / Anti-clockwise rotation\`（逆时针旋转）· \`Reflection\`（镜像反射）· \`Scaling\`（缩放）· \`Shear\`（剪切形变）。
- **原理彻底讲透**：
  **完全不用死背任何 2D 几何变换矩阵！只需用“基向量追踪法（Track Basis Vectors）” 5 秒现场画出来**：
  任何 $2\\times 2$ 矩阵 $M = \\begin{pmatrix} | & | \\\\ M\\mathbf{e}_1 & M\\mathbf{e}_2 \\\\ | & | \\end{pmatrix}$ 的**第 1 列**就是水平基向量 $\\mathbf{e}_1 = \\begin{pmatrix}1\\\\0\\end{pmatrix}$ 变换后落到的坐标，**第 2 列**就是竖直基向量 $\\mathbf{e}_2 = \\begin{pmatrix}0\\\\1\\end{pmatrix}$ 变换后落到的坐标！
  - **绕原点逆时针旋转 $\\theta$**：$(1,0)$ 转到 $(\\cos\\theta, \\sin\\theta)$（作第 1 列），$(0,1)$ 转到 $(-\\sin\\theta, \\cos\\theta)$（作第 2 列）：
    $$
    R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix} \\quad (\\det R_\\theta = +1,\\ R_\\theta^{-1} = R_{-\\theta} = R_\\theta^T)
    $$
  - **关于直线 $y = x$ 反射**：$(1,0)$ 翻到 $(0,1)$，$(0,1)$ 翻到 $(1,0) \\implies \\begin{pmatrix}0 & 1\\\\ 1 & 0\\end{pmatrix}$（所有反射矩阵 $\\det = -1$，代表手性翻转；矩阵 $|\det M|$ 代表面积放大倍数！）。
- **手把手英文例题演练**：*Find the $2\\times 2$ matrix that reflects a 2D medical image across the $y$-axis, followed by a counter-clockwise rotation of $90^\\circ$.*
  - Step 1（关于 $y$ 轴反射 $M_1$）：$(1,0) \\to (-1,0)$，$(0,1) \\to (0,1) \\implies M_1 = \\begin{pmatrix}-1 & 0\\\\ 0 & 1\\end{pmatrix}$。
  - Step 2（逆时针转 $90^\\circ$ 矩阵 $M_2$）：$\\cos 90^\\circ=0, \\sin 90^\\circ=1 \\implies M_2 = \\begin{pmatrix}0 & -1\\\\ 1 & 0\\end{pmatrix}$。
  - Step 3（**先做 $M_1$ 再做 $M_2$，向量在最右边 $M_2(M_1\\mathbf{v})$，故后做的变换乘在左边！**）：
    $$
    M_{\\text{total}} = M_2 M_1 = \\begin{pmatrix}0 & -1\\\\ 1 & 0\\end{pmatrix}\\begin{pmatrix}-1 & 0\\\\ 0 & 1\\end{pmatrix} = \\mathbf{\\begin{pmatrix}0 & -1\\\\ -1 & 0\\end{pmatrix}} \\quad (\\text{即关于直线 } y=-x \\text{ 的反射！})
    $$
`,

  "matrices:3": `
- **英文核心术语 (\`English Terms\`)**：\`Homogeneous coordinates\` $(x, y, 1)^T$（齐次坐标——医学图像配准 MRI/CT Registration 与手术机器人运动学核心！）· \`Translation\`（平移）· \`Composite rigid-body transformation\`（复合刚体变换）。
- **原理彻底讲透**：
  1. **为什么 2D 变换要用 $3\\times 3$ 矩阵（3D 机器人要用 $4\\times 4$ 矩阵）？**
     因为任何 $2\\times 2$ 线性矩阵乘零向量永远得零向量 $M\\begin{pmatrix}0\\\\0\\end{pmatrix} = \\begin{pmatrix}0\\\\0\\end{pmatrix}$，**根本无法移动原点（实现不了平移 Translation）**！把 2D 点 $(x,y)$ 升维补一个 \`1\` 写成齐次坐标 $(x, y, 1)^T$，就能把平移 $(t_x, t_y)$ 和旋转/缩放全部统一成矩阵乘法：
     $$
     T(t_x, t_y) = \\begin{pmatrix} 1 & 0 & t_x \\\\ 0 & 1 & t_y \\\\ 0 & 0 & 1 \\end{pmatrix}, \\qquad R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}
     $$
  2. **绕任意指定点 $C(c_x, c_y)$（而非原点！）旋转 $\\theta$ 的三步三明治公式**：
     ① 先把旋转中心平移回原点 $T(-c_x, -c_y)$ $\\to$ ② 绕原点旋转 $R_\\theta$ $\\to$ ③ 再平移回原位置 $T(c_x, c_y)$。按**从右往左**作用顺序：
     $$
     \\mathbf{M = T(c_x, c_y)\\, R_\\theta\\, T(-c_x, -c_y)}
     $$
- **手把手英文例题演练**：*Rotate the point $P(3, 1)$ counter-clockwise by $90^\\circ$ about the centre $C(1, 1)$.*
  - 先移回原点：$P - C = (3-1, 1-1) = (2, 0)$；绕原点逆时针转 $90^\\circ$：$\\begin{pmatrix}0 & -1\\\\ 1 & 0\\end{pmatrix}\\begin{pmatrix}2\\\\ 0\\end{pmatrix} = \\begin{pmatrix}0\\\\ 2\\end{pmatrix}$；再加回中心 $C(1,1)$ 得新坐标 $\\mathbf{(1,\\ 3)}$！
`,

  "matrices:4": `
- **英文核心术语 (\`English Terms\`)**：\`Determinant\` $\\det(A)$ or $|A|$（行列式）· \`Minor\` $M_{ij}$（余子式：划掉第 $i$ 行第 $j$ 列剩下的子行列式）· \`Cofactor\` $C_{ij} = (-1)^{i+j} M_{ij}$（代数余子式：带棋盘正负号！）· \`Singular / Non-invertible\`（奇异不可逆 $\\iff \\det A = 0$）。
- **原理彻底讲透**：
  1. **$2\\times 2$ 与 $3\\times 3$ 按含零最多的行/列展开**：
     - $2\\times 2$：$\\det\\begin{pmatrix}a & b\\\\ c & d\\end{pmatrix} = ad - bc$。
     - $3\\times 3$：**永远挑含 $0$ 最多的那一行或那一列展开**，记住 $3\\times 3$ **棋盘正负号矩阵**（对角线全为 \`+\`，相邻交替变号）：
       $$
       \\begin{pmatrix} + & - & + \\\\ - & + & - \\\\ + & - & + \\end{pmatrix}, \\qquad \\det A = a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}
       $$
  2. **秒杀大行列式的三大性质**：① **上/下三角阵与对角阵的行列式直接等于主对角线元素连乘** $\\prod a_{ii}$；② $\\det(AB) = (\\det A)(\\det B)$，$\\det(A^T) = \\det A$，**$\\det(kA) = k^n \\det A$**（$n$ 阶方阵每一行都提一个 $k$，一共提出 **$k^n$**，绝不是 $k\\det A$！）；③ 某行加上另一行的倍数（行消元），行列式值**严格不变**！
- **手把手英文例题演练**：*Evaluate $\\det A$ for $A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 0 & 4 & -2 \\\\ 0 & 1 & 5 \\end{pmatrix}$.*
  - **挑第 1 列展开**（有两个 $0$，只算 1 项就结束！）：
    $$
    \\det A = +2 \\begin{vmatrix} 4 & -2 \\\\ 1 & 5 \\end{vmatrix} - 0 + 0 = 2\\big(4(5) - (-2)(1)\\big) = 2(22) = \\mathbf{44}
    $$
`,

  "matrices:5": `
- **英文核心术语 (\`English Terms\`)**：\`Inverse matrix\` $A^{-1}$ · \`Adjugate / Adjoint matrix\` $\\text{adj}(A) = C^T$（伴随矩阵：**代数余子式矩阵的转置**！）· \`Gaussian elimination / Row echelon form\`（高斯消元法）· \`Unique solution / Infinitely many solutions / Inconsistent (no solution)\`（唯一解 / 无穷多解 / 无解矛盾方程组）。
- **原理彻底讲透**：
  1. **$2\\times 2$ 逆矩阵一秒口诀**：“主对角线互换位置，副对角线只变正负号，整体除以 $ad-bc$”：
     $$
     \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}
     $$
  2. **$3\\times 3$ 伴随矩阵求逆 $A^{-1} = \\frac{1}{\\det A} C^T$ 三步铁律**：
     ① 先算 $\\det A$（若为 $0$ 则无逆矩阵，直接停笔）；② 算出 9 个带棋盘符号的代数余子式 $C_{ij} = (-1)^{i+j}M_{ij}$；③ **千万别忘了把矩阵 $C$ 转置成 $C^T$**！最后拿 $A\\cdot A^{-1}$ 乘第一行第一列看是否等于 $1$，10 秒就能 100% 验出有没有算错符号！
  3. **线性方程组 $A\\mathbf{x} = \\mathbf{b}$ 解的三种情况**：
     - $\\det A \\ne 0 \\implies$ **唯一解** $\\mathbf{x} = A^{-1}\\mathbf{b}$；
     - $\\det A = 0$ 时必须做高斯行消元看增广矩阵 $[A\\mid\\mathbf{b}]$ 的全零行：若出现 \`$0 = 5$\` 矛盾行 $\\implies$ **No solution（无解/不相容）**；若出现 \`$0 = 0$\` 恒等行 $\\implies$ **Infinitely many solutions（含自由参数的无穷多解）**！
- **手把手英文例题演练**：*Solve $\\begin{pmatrix}3 & 2\\\\ 5 & 4\\end{pmatrix}\\begin{pmatrix}x\\\\ y\\end{pmatrix} = \\begin{pmatrix}7\\\\ 13\\end{pmatrix}$ using the matrix inverse.*
  - $\\det A = 3(4) - 2(5) = 2 \\ne 0 \\implies A^{-1} = \\frac{1}{2}\\begin{pmatrix}4 & -2\\\\ -5 & 3\\end{pmatrix}$。
  - $\\begin{pmatrix}x\\\\ y\\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix}4 & -2\\\\ -5 & 3\\end{pmatrix}\\begin{pmatrix}7\\\\ 13\\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix}28 - 26\\\\ -35 + 39\\end{pmatrix} = \\mathbf{\\begin{pmatrix}1\\\\ 2\\end{pmatrix}}$（代回原方程：$3(1)+2(2)=7,\\ 5(1)+4(2)=13$ $\\checkmark$）。
`,

  "matrices:6": `
- **英文核心术语 (\`English Terms\`)**：\`Eigenvalue\` $\\lambda$（特征值）· \`Eigenvector\` $\\mathbf{v} \\ne \\mathbf{0}$（特征向量——**零向量永远不能当特征向量！**）· \`Characteristic equation\` $\\det(A - \\lambda I) = 0$（特征方程）· \`Normalized eigenvector\` $\\hat{\\mathbf{v}} = \\mathbf{v}/\\|\\mathbf{v}\\|$ · \`Diagonalization\` $A = P D P^{-1}$（对角化）。
- **原理彻底讲透**：
  1. **几何直觉（骨应力主轴与扩散张量 MRI DTI 纤维追踪原理）**：矩阵乘普通向量会同时改变它的方向和长度；但有几条特殊的“主轴方向” $\\mathbf{v} \\ne \\mathbf{0}$，矩阵作用上去**方向完全不偏转（顶多反向），只做纯伸缩 $\\lambda$ 倍**：$A\\mathbf{v} = \\lambda\\mathbf{v} \\iff (A - \\lambda I)\\mathbf{v} = \\mathbf{0}$。
  2. **求特征值与特征向量的满分步骤 + 两个秒级验算公式**：
     - **Step 1**：令 $\\det(A - \\lambda I) = 0$ 解出所有 $\\lambda$。**秒级自检铁律**：对任意方阵，所有特征值之和 **$\\sum \\lambda_i = \\text{tr}(A)$（主对角线之和）**，所有特征值之积 **$\\prod \\lambda_i = \\det(A)$**！对 $2\\times 2$ 矩阵特征方程永远是 **$\\lambda^2 - \\text{tr}(A)\\lambda + \\det(A) = 0$**！
     - **Step 2**：对每个 $\\lambda_i$，代回齐次方程 $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$。**如果解出来两行没有成比例退化（算出了 $\\mathbf{v}=\\mathbf{0}$），说明你的 $\\lambda_i$ 百分之百算错了！** 设自由变量为非零整数消去分数写出 $\\mathbf{v}_i$，若题目要求 \`normalized / unit eigenvector\` 再除以 $\\|\\mathbf{v}_i\\|$。
     - **Step 3（高次幂应用）**：若 $P = [\\mathbf{v}_1\\ \\mathbf{v}_2]$，$D = \\text{diag}(\\lambda_1, \\lambda_2)$，则 $A = PDP^{-1} \\implies \\mathbf{A^n = P D^n P^{-1}}$！
- **手把手英文例题演练**：*Find the eigenvalues and normalized eigenvectors of $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$.*
  - $\\text{tr}(A) = 4+3 = 7$，$\\det(A) = 12 - 2 = 10 \\implies$ 特征方程 $\\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0 \\implies \\mathbf{\\lambda_1 = 5,\\ \\lambda_2 = 2}$。
  - 对 $\\lambda_1 = 5$：$(A - 5I)\\mathbf{v} = \\begin{pmatrix}-1 & 1\\\\ 2 & -2\\end{pmatrix}\\begin{pmatrix}x\\\\ y\\end{pmatrix} = \\begin{pmatrix}0\\\\ 0\\end{pmatrix} \\implies -x + y = 0 \\implies y = x$。取 $\\mathbf{v}_1 = (1, 1)^T$，单位化得 $\\mathbf{\\hat{\\mathbf{v}}_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\ 1\\end{pmatrix}}$。
  - 对 $\\lambda_2 = 2$：$(A - 2I)\\mathbf{v} = \\begin{pmatrix}2 & 1\\\\ 2 & 1\\end{pmatrix}\\begin{pmatrix}x\\\\ y\\end{pmatrix} = \\begin{pmatrix}0\\\\ 0\\end{pmatrix} \\implies 2x + y = 0 \\implies y = -2x$。取 $\\mathbf{v}_2 = (1, -2)^T$，单位化得 $\\mathbf{\\hat{\\mathbf{v}}_2 = \\frac{1}{\\sqrt{5}}\\begin{pmatrix}1\\\\ -2\\end{pmatrix}}$。
`,

  // ==================== TOPIC 5: INTEGRATION (7 points) ====================
  "integration:0": `
- **英文核心术语 (\`English Terms\`)**：\`Indefinite integral / Antiderivative\`（不定积分/原函数：必加 $+C$！）· \`Constant of integration\` $C$ · \`Definite integral\`（定积分：结果是数值，不加 $C$）· \`Fundamental Theorem of Calculus (FTC)\`（微积分基本定理 / 牛顿-莱布尼茨公式）· \`Leibniz integral rule\`（变上限积分求导）。
- **原理彻底讲透**：
  1. **微积分基本定理的两部分（FTC Part 1 & Part 2）**：
     - **Part 1（变上限积分求导——MCQ 秒杀高频题！）**：若 $G(x) = \\int_a^{u(x)} f(t)\\,dt$，根本不需要真的把积分算出来！直接把上限 $u(x)$ 代进被积函数，再乘上限的导数 $u'(x)$（链式法则）：
       $$
       \\frac{d}{dx}\\int_a^{u(x)} f(t)\\,dt = f\\big(u(x)\\big)\\cdot u'(x)
       $$
     - **Part 2（定积分计算）**：找到任一原函数 $F'(x) = f(x)$，则 $\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - \\big(F(a)\\big)$。**铁律：减下限 $F(a)$ 时必须给整个 $F(a)$ 套大括号**！注意 $e^0 = 1$ 且 $\\cos 0 = 1$（千万别随手把下限 $x=0$ 当成 $0$ 扔掉！）。
- **手把手英文例题演练**：*Find $\\frac{d}{dx}\\int_1^{x^2} \\sqrt{1 + t^3}\\,dt$.*
  - 被积函数 $\\sqrt{1+t^3}$ 没有初等原函数，但由 FTC Part 1 + 链式法则（上限 $u(x)=x^2,\\ u'(x)=2x$），一秒写出：
    $$
    \\frac{d}{dx}\\int_1^{x^2} \\sqrt{1 + t^3}\\,dt = \\sqrt{1 + (x^2)^3}\\cdot (2x) = \\mathbf{2x\\sqrt{1 + x^6}}
    $$
`,

  "integration:1": `
- **英文核心术语 (\`English Terms\`)**：\`Riemann sum\`（黎曼和）· \`Net signed area\`（净有向面积：$x$ 轴上方为正，$x$ 轴下方为负，直接定积分会正负抵消！）vs \`Total geometric area\`（总几何面积：凡在 $x$ 轴下方部分必须加绝对值取正！）· \`Area enclosed between two curves\`（两曲线围成的面积）。
- **原理彻底讲透**：
  题干一字之差决定生死：
  - 若问 *"Evaluate the definite integral $\\int_0^{2\\pi} \\sin x\\,dx$"* $\\implies$ 求的是**净有向值**，上半波 $+2$ 与下半波 $-2$ 抵消得 **$0$**；
  - 若问 *"Find the **area** bounded by $y = \\sin x$ and the $x$-axis on $[0, 2\\pi]$"* $\\implies$ 几何面积绝不能为负或抵消！必须**先令 $f(x)=0$ 找出区间内所有穿轴零点**，在零点处分段并对负区间加负号：$\\int_0^\\pi \\sin x\\,dx + \\int_\\pi^{2\\pi} (-\\sin x)\\,dx = 2 + 2 = \\mathbf{4}$！
  - **两条曲线 $y_1(x), y_2(x)$ 围成的封闭面积**：先联立 $y_1(x) = y_2(x)$ 解出交点横坐标 $a < b$，然后积分 **“上曲线减下曲线”**：$A = \\int_a^b |y_{\\text{top}}(x) - y_{\\text{bottom}}(x)|\\,dx$。
- **手把手英文例题演练**：*Find the total area enclosed between the parabola $y = x^2$ and the line $y = x + 2$.*
  - Step 1（求交点定上下限）：$x^2 = x + 2 \\implies x^2 - x - 2 = (x-2)(x+1) = 0 \\implies x = -1,\\ 2$。
  - Step 2（代中间点 $x=0$ 看谁在上：直线 $2 >$ 抛物线 $0$）：
    $$
    A = \\int_{-1}^{2} (x + 2 - x^2)\\,dx = \\left[\\frac{x^2}{2} + 2x - \\frac{x^3}{3}\\right]_{-1}^{2} = \\left(2 + 4 - \\frac{8}{3}\\right) - \\left(\\frac{1}{2} - 2 + \\frac{1}{3}\\right) = \\frac{10}{3} - \\left(-\\frac{7}{6}\\right) = \\mathbf{\\frac{9}{2} = 4.5}
    $$
`,

  "integration:2": `
- **英文核心术语 (\`English Terms\`)**：\`Table of standard integrals\`（基本积分公式表）· \`Linear argument scaling\` $\\frac{1}{a}$（一次线性内层缩放因子——微积分最常见的漏系数处！）。
- **原理彻底讲透**：
  1. **幂积分唯一奇点 $n = -1$**：
     - $n \\ne -1$ 时：$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$（例如 $\\int \\frac{1}{x^2}\\,dx = \\int x^{-2}\\,dx = -\\frac{1}{x} + C$，**千万别把 $1/x^2$ 积成 $\\ln(x^2)$**！）；
     - $n = -1$ 时：$\\int \\frac{1}{x}\\,dx = \\ln|x| + C$（必须加绝对值 $|x|$，以覆盖负半轴！）。
  2. **内层是“一次线性式 $ax + b$”的秒积规律（求导是乘 $a$，积分永远是除以 $a$！）**：
     $$
     \\int e^{ax+b}\\,dx = \\frac{1}{a}e^{ax+b} + C, \\quad \\int \\sin(ax+b)\\,dx = -\\frac{1}{a}\\cos(ax+b) + C, \\quad \\int \\frac{dx}{a^2 + x^2} = \\frac{1}{a}\\arctan\\!\\left(\\frac{x}{a}\\right) + C
     $$
     *（警告：这一招**只对一次式 $ax+b$ 有效**！如果内层是二次式如 $\\int \\cos(x^2)\\,dx$，绝不能写成 $\\frac{\\sin(x^2)}{2x}$！）*
- **手把手英文例题演练**：*Evaluate $\\int_0^3 \\frac{6}{9 + x^2}\\,dx$.*
  - 识别 $a^2 = 9 \\implies a = 3$，套反正切标准式：
    $$
    \\int_0^3 \\frac{6}{3^2 + x^2}\\,dx = 6 \\cdot \\left[\\frac{1}{3}\\arctan\\!\\left(\\frac{x}{3}\\right)\\right]_0^3 = 2\\big(\\arctan(1) - \\arctan(0)\\big) = 2\\left(\\frac{\\pi}{4} - 0\\right) = \\mathbf{\\frac{\\pi}{2}}
    $$
`,

  "integration:3": `
- **英文核心术语 (\`English Terms\`)**：\`Integration by substitution\`（换元积分法——链式求导的逆运算）· \`Differential\` $du = g'(x)\\,dx$ · \`Changing the limits of integration\`（**定积分换元同步换上下限**！）。
- **原理彻底讲透**：
  1. **一眼识别换元信号**：当你看到被积函数里**某一部分 $g(x)$ 的导数 $g'(x)$（最多差个常数倍）正好乘在旁边**时，立刻设 $u = g(x)$！
  2. **特高频秒杀公式（分子恰好是分母的导数）**：
     $$
     \\mathbf{\\int \\frac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + C} \\qquad \\left(\\text{例如 } \\int \\tan x\\,dx = \\int \\frac{\\sin x}{\\cos x}\\,dx = -\\ln|\\cos x| + C = \\ln|\\sec x| + C\\right)
     $$
  3. **定积分换元铁律**：“**换元必换限，换限不回代**”——令 $u = g(x)$ 时，立刻把原下限 $x = a$ 换成 $u_1 = g(a)$，原上限 $x = b$ 换成 $u_2 = g(b)$，算完 $[F(u)]_{u_1}^{u_2}$ 直接结束，既省掉回代 $x$ 的步骤，又绝不会犯“忘了回代却把原 $x$ 上下限直接代进 $u$”的致命错误！
- **手把手英文例题演练**：*Evaluate $\\int_0^2 x\\sqrt{2x^2 + 1}\\,dx$.*
  - 根号内 $2x^2 + 1$ 的导数是 $4x$，外面正好有 $x\\,dx$！设 $u = 2x^2 + 1 \\implies du = 4x\\,dx \\implies x\\,dx = \\frac{1}{4}\\,du$。
  - **同步换上下限**：当 $x = 0$ 时 $u = 1$；当 $x = 2$ 时 $u = 2(4)+1 = 9$。
  - 积分瞬间变成简单幂函数：
    $$
    \\int_1^9 u^{1/2}\\cdot\\frac{1}{4}\\,du = \\frac{1}{4}\\left[\\frac{2}{3}u^{3/2}\\right]_1^9 = \\frac{1}{6}\\left(9^{3/2} - 1^{3/2}\\right) = \\frac{1}{6}(27 - 1) = \\mathbf{\\frac{13}{3}}
    $$
`,

  "integration:4": `
- **英文核心术语 (\`English Terms\`)**：\`Integration by parts (IBP)\`（分部积分法——乘积求导 $(uv)' = u'v + uv'$ 的逆运算）· \`LIATE priority rule\`（选 $u$ 优先级口诀）。
- **原理彻底讲透**：
  1. **公式与核心目标**：
     $$
     \\int u\\,dv = uv - \\int v\\,du, \\qquad \\int_a^b u\\,dv = [uv]_a^b - \\int_a^b v\\,du
     $$
     核心目的是让新积分 $\\int v\\,du$ 比原积分更简单（即选那个**求导后会降次或化简**的因子当 $u$，把容易积分的因子连同 $dx$ 一起塞进 $dv$）。
  2. **选 $u$ 的黄金优先级 \`LIATE\`（谁排在前面谁当 $u$！）**：
     - **L** — **Logarithmic**（对数：$\\ln x$）$>$ **I** — **Inverse trig**（反三角：$\\arctan x, \\arcsin x$）$>$ **A** — **Algebraic**（多项式：$x, x^2$）$>$ **T** — **Trigonometric**（三角：$\\sin x, \\cos x$）$>$ **E** — **Exponential**（指数：$e^{kx}$）。
     - **单因子隐藏 $1\\cdot dx$ 题型**：求 $\\int \\ln x\\,dx$ 或 $\\int \\arctan x\\,dx$ 时，必须设 $u = \\ln x,\\ dv = 1\\,dx$（从而 $v = x$）！
     - **循环回归题型（$\\int e^{ax}\\sin(bx)\\,dx$）**：连续做**两次**同向分部积分后，右边会重新出现原积分 $I$ 的倍数，像解一元一次方程一样移项即可解出 $I$！
- **手把手英文例题演练**：*Evaluate $\\int_1^e x^2 \\ln x\\,dx$.*
  - 按 \`LIATE\`，**L（$\\ln x$）排在 A（$x^2$）前面**，所以**必须选 $u = \\ln x$**（千万别选 $u = x^2$，否则 $\\ln x$ 没法直接积！），$dv = x^2\\,dx$：
    $$
    du = \\frac{1}{x}\\,dx, \\qquad v = \\frac{x^3}{3}
    $$
  - 代入定积分分部公式：
    $$
    \\int_1^e x^2\\ln x\\,dx = \\left[\\frac{x^3}{3}\\ln x\\right]_1^e - \\int_1^e \\frac{x^3}{3}\\cdot\\frac{1}{x}\\,dx = \\left(\\frac{e^3}{3}\\cdot 1 - 0\\right) - \\frac{1}{3}\\int_1^e x^2\\,dx = \\frac{e^3}{3} - \\frac{1}{9}\\left[x^3\\right]_1^e = \\mathbf{\\frac{2e^3 + 1}{9}}
    $$
`,

  "integration:5": `
- **英文核心术语 (\`English Terms\`)**：\`Rational function integration\`（有理分式积分）· \`Improper integral\`（反常积分/广义积分：无穷区间或被积函数有奇点）· \`Convergent vs Divergent\`（收敛 vs 发散）。
- **原理彻底讲透**：
  1. **部分分式拆解后的三大收尾积分模板**：
     - $\\int \\frac{A}{ax+b}\\,dx = \\frac{A}{a}\\ln|ax+b| + C$；
     - $\\int \\frac{B}{(x-a)^2}\\,dx = -\\frac{B}{x-a} + C$（注意重线性平方项积出来是负一次幂，**不是 $\\ln$**！）；
     - $\\int \\frac{Ax + B}{x^2 + k^2}\\,dx$：拆成两半——前半 $\\frac{A}{2}\\int \\frac{2x}{x^2+k^2}\\,dx = \\frac{A}{2}\\ln(x^2+k^2)$，后半 $\\frac{B}{k}\\arctan(x/k)$！
  2. **反常积分标准极限写法与 $p$-积分判据**：
     书写反常积分大题时不能把 $\\infty$ 直接当数字代进中括号，规范写法是设上限 $R \\to \\infty$：$\\int_1^\\infty f(x)\\,dx = \\lim_{R\\to\\infty}\\int_1^R f(x)\\,dx$。
     记住基准标尺：$\\int_1^\\infty \\frac{1}{x^p}\\,dx$ **当且仅当 $p > 1$ 时收敛**（值为 $\\frac{1}{p-1}$）；当 $p \\le 1$（包括 $p=1$ 时的 $\\ln R \\to \\infty$）时**发散（Diverges）**！
- **手把手英文例题演练**：*Evaluate $\\int_2^4 \\frac{2}{x^2 - 1}\\,dx$.*
  - 拆部分分式：$\\frac{2}{(x-1)(x+1)} = \\frac{1}{x-1} - \\frac{1}{x+1}$。
  - 积分并合并对数：
    $$
    \\int_2^4 \\left(\\frac{1}{x-1} - \\frac{1}{x+1}\\right)dx = \\Big[\\ln|x-1| - \\ln|x+1|\\Big]_2^4 = \\left[\\ln\\left|\\frac{x-1}{x+1}\\right|\\right]_2^4 = \\ln\\left(\\frac{3}{5}\\right) - \\ln\\left(\\frac{1}{3}\\right) = \\mathbf{\\ln\\left(\\frac{9}{5}\\right)}
    $$
`,

  "integration:6": `
- **英文核心术语 (\`English Terms\`)**：\`Powers of sine and cosine\`（正余弦幂次积分）· \`Power-reduction identity\`（二倍角降幂公式）· \`Product-to-sum identities\`（积化和差公式——傅里叶级数正交性基础）。
- **原理彻底讲透**：
  看到 $\\int \\sin^m x \\cos^n x\\,dx$，只需看幂次奇偶，**两招走遍天下**：
  1. **至少有一个奇数次幂（如 $\\sin^3 x$ 或 $\\sin^3 x\\cos^2 x$）——“掰出一个单兵凑 $du$”**：
     谁是奇数次，就从它身上掰出 $1$ 次跟 $dx$ 放一起当 $du$，剩下的偶数次用 $\\sin^2 x = 1 - \\cos^2 x$（或 $\\cos^2 x = 1 - \\sin^2 x$）全部转成另一个函数！
  2. **全是偶数次幂（如 $\\int \\sin^2 x\\,dx$、$\\int \\cos^2 x\\,dx$ — 求交流信号 RMS 必考！）——“二倍角降幂”**：
     绝对不能凑微分！必须用二倍角公式把平方降成一次余弦：
     $$
     \\int \\sin^2(\\omega t)\\,dt = \\int \\frac{1 - \\cos(2\\omega t)}{2}\\,dt = \\frac{t}{2} - \\frac{\\sin(2\\omega t)}{4\\omega} + C, \\qquad \\int \\cos^2(\\omega t)\\,dt = \\frac{t}{2} + \\frac{\\sin(2\\omega t)}{4\\omega} + C
     $$
     *（重要周期结论：在任意整数个周期 $[0, T]$ 上，$\\sin^2(\\omega t)$ 和 $\\cos^2(\\omega t)$ 的平均值恒等于 **$\\frac{1}{2}$**！）*
- **手把手英文例题演练**：*Find $\\int \\sin^3 x \\cos^2 x\\,dx$.*
  - $\\sin^3 x$ 是奇数次！掰出一个 $\\sin x\\,dx$，剩下的 $\\sin^2 x = 1 - \\cos^2 x$，令 $u = \\cos x \\implies du = -\\sin x\\,dx$：
    $$
    \\int (1 - \\cos^2 x)\\cos^2 x (\\sin x\\,dx) = \\int (1 - u^2)u^2 (-du) = \\int (u^4 - u^2)\\,du = \\frac{u^5}{5} - \\frac{u^3}{3} + C = \\mathbf{\\frac{\\cos^5 x}{5} - \\frac{\\cos^3 x}{3} + C}
    $$
`,

  // ==================== TOPIC 6: APPLICATIONS OF INTEGRATION (6 points) ====================
  "applications:0": `
- **英文核心术语 (\`English Terms\`)**：\`Solid of revolution\`（旋转体）· \`Disc method\`（圆盘法：实心无孔）· \`Washer / Annulus method\`（垫圈/圆环法：中间挖空）· \`Cylindrical shell method\`（柱壳法：平行于旋转轴剥洋葱）。
- **原理彻底讲透**：
  1. **圆盘/垫圈法（切片垂直于旋转轴）**：
     把旋转体沿旋转轴切成厚度为 $dx$（绕水平轴）或 $dy$（绕竖直轴）的薄圆片。若实心无孔，薄片面积为 $\\pi R^2$；若由外边界 $R(x)$ 和内边界 $r(x)$ 围成空心环，**圆环面积是大圆面积减小圆面积 $\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$**（**头号死穴：绝不能写成 $\\pi(R - r)^2$**！）：
     $$
     \\text{绕 } x\\text{ 轴: } V = \\pi\\int_a^b \\big([R(x)]^2 - [r(x)]^2\\big)\\,dx, \\qquad \\text{绕 } y\\text{ 轴: } V = \\pi\\int_c^d \\big([R(y)]^2 - [r(y)]^2\\big)\\,dy
     $$
  2. **什么时候改用柱壳法（Shell Method）？** 当图形由 $y = f(x)$ 给出却要求**绕 $y$ 轴旋转**，且反解 $x = f^{-1}(y)$ 很难时，直接把位置 $x$ 处宽 $dx$、高 $h(x)$ 的竖条绕 $y$ 轴卷成薄圆筒（周长 $2\\pi x \\times$ 高 $h(x) \\times$ 厚 $dx$）：$V = 2\\pi\\int_a^b x\\,h(x)\\,dx$！
- **手把手英文例题演练**：*Find the volume of the solid formed by rotating the region bounded by $y = x$ and $y = x^2$ ($0 \\le x \\le 1$) about the $x$-axis.*
  - 在 $(0, 1)$ 内，直线在上（外半径 $R(x) = x$），抛物线在下（内半径 $r(x) = x^2$）。套垫圈法：
    $$
    V = \\pi\\int_0^1 \\left(x^2 - (x^2)^2\\right)dx = \\pi\\int_0^1 (x^2 - x^4)\\,dx = \\pi\\left[\\frac{x^3}{3} - \\frac{x^5}{5}\\right]_0^1 = \\mathbf{\\frac{2\\pi}{15}}
    $$
`,

  "applications:1": `
- **英文核心术语 (\`English Terms\`)**：\`Centre of mass\` $(\\bar{x}, \\bar{y})$（质心：考虑非均匀密度 $\\rho(x)$）· \`Centroid\`（形心/几何中心：密度均匀 $\\rho = \\text{const}$ 时的质心）· \`First moment of mass / area\`（质量/面积一阶矩）· \`Planar lamina\`（平面薄板）。
- **原理彻底讲透**：
  把连续假肢杆件或薄板想象成无数微元 $dm$ 坐在跷跷板上，质心 $\\bar{x}$ 就是让总力矩平衡的支点位置（总一阶矩除以总质量）：
  - **一维变密度细杆**（线密度 $\\lambda(x)$，$dm = \\lambda(x)\\,dx$）：$M = \\int_a^b \\lambda(x)\\,dx$，$\\bar{x} = \\frac{1}{M}\\int_a^b x\\,\\lambda(x)\\,dx$。
  - **二维均匀平面薄板**（$0 \\le y \\le f(x)$，$x \\in [a,b]$，面积 $A = \\int_a^b f(x)\\,dx$）：
    竖窄条微元面积 $dA = f(x)\\,dx$，该竖条自身的几何中心在 $(x,\\ \\frac{1}{2}f(x))$（**注意纵坐标自带一个 $\\frac{1}{2}$！**），因此：
    $$
    \\bar{x} = \\frac{1}{A}\\int_a^b x\\,f(x)\\,dx, \\qquad \\mathbf{\\bar{y} = \\frac{1}{A}\\int_a^b \\frac{1}{2}[f(x)]^2\\,dx}
    $$
    *（做题先看对称性：若图形关于 $y$ 轴对称且密度均匀，直接写 *\"By symmetry, $\\bar{x} = 0$\"* 省一半计算！）*
- **手把手英文例题演练**：*Find the centroid $(\\bar{x}, \\bar{y})$ of a uniform semicircular lamina $y = \\sqrt{R^2 - x^2}$ ($-R \\le x \\le R,\\ y \\ge 0$).*
  - 由左右对称性立得 $\\mathbf{\\bar{x} = 0}$；半圆面积 $A = \\frac{1}{2}\\pi R^2$。
  - 计算 $\\bar{y}$（根号平方后积分超级简单！）：
    $$
    \\bar{y} = \\frac{1}{\\frac{1}{2}\\pi R^2}\\int_{-R}^{R} \\frac{1}{2}(R^2 - x^2)\\,dx = \\frac{2}{\\pi R^2}\\int_0^R (R^2 - x^2)\\,dx = \\frac{2}{\\pi R^2}\\left[R^2 x - \\frac{x^3}{3}\\right]_0^R = \\frac{2}{\\pi R^2}\\left(\\frac{2}{3}R^3\\right) = \\mathbf{\\frac{4R}{3\\pi}}
    $$
`,

  "applications:2": `
- **英文核心术语 (\`English Terms\`)**：\`Moment of inertia / Second moment of mass\` $I$（转动惯量：旋转运动中的“惯性质量”，单位 $\\text{kg}\\cdot\\text{m}^2$）· \`Perpendicular distance to axis\` $r_\\perp$（到转轴的垂直距离）· \`Parallel-axis theorem\`（平行轴定理）。
- **原理彻底讲透**：
  1. **第一性原理定义**：每个质量微元 $dm$ 对转动惯量的贡献等于它的质量乘以**到转轴垂直距离的平方**：$I = \\int r_\\perp^2\\,dm$（同样总质量 $M$，质量离转轴越远，$I$ 越大，越难转起来——花样滑冰收臂加速与步态摆腿能耗的核心原理！）。
  2. **平行轴定理（Parallel-Axis Theorem — 必背！）**：
     已知刚体绕**过质心（Centre of Mass）转轴**的转动惯量 $I_{\\text{cm}}$，若把转轴平行平移距离 $d$（例如从大腿质心移到髋关节转轴！），新转动惯量一定变大：
     $$
     \\mathbf{I = I_{\\text{cm}} + M d^2} \\qquad (\\text{注意：只能从质心轴 } I_{\\text{cm}} \\text{ 出发平移！两个非质心轴之间不能直接套 } +Md^2\\text{！})
     $$
- **手把手英文例题演练**：*Derive from integration the moment of inertia of a uniform thin rod (mass $M$, length $L$) about its centre, and hence find $I_{\\text{end}}$ about one end.*
  - 把杆放在 $x \\in [-L/2, L/2]$，线密度 $\\lambda = M/L$，$dm = \\frac{M}{L}dx$，到中心轴距离 $r_\\perp = |x|$：
    $$
    I_{\\text{cm}} = \\int_{-L/2}^{L/2} x^2 \\left(\\frac{M}{L}dx\\right) = \\frac{2M}{L}\\left[\\frac{x^3}{3}\\right]_0^{L/2} = \\frac{2M}{L}\\cdot\\frac{L^3}{24} = \\mathbf{\\frac{1}{12}ML^2}
    $$
  - 用平行轴定理移到端点（$d = L/2$）：$I_{\\text{end}} = \\frac{1}{12}ML^2 + M\\left(\\frac{L}{2}\\right)^2 = \\frac{1}{12}ML^2 + \\frac{1}{4}ML^2 = \\mathbf{\\frac{1}{3}ML^2}$。
`,

  "applications:3": `
- **英文核心术语 (\`English Terms\`)**：\`Arc length of a curve\`（平面/参数曲线弧长）· \`Infinitesimal arc element\` $ds$（弧微分微元）。
- **原理彻底讲透**：
  把弯曲导管或血管中心线切成极小段，水平增量 $dx$，竖直增量 $dy$，由微元勾股定理得弧微分 $ds = \\sqrt{(dx)^2 + (dy)^2}$！提取 $dx$ 或 $dt$ 立刻得到两种标准公式：
  $$
  \\text{直角坐标 } y=f(x):\\ L = \\int_a^b \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx, \\qquad \\text{参数曲线 } (x(t),y(t)):\\ L = \\int_{t_1}^{t_2} \\sqrt{\\left(\\frac{dx}{dt}\\right)^2 + \\left(\\frac{dy}{dt}\\right)^2}\\,dt
  $$
  **出题人凑完全平方套路**：弧长题为了能开出根号，根号里的 $1 + [f'(x)]^2$ 往往会凑成 $\\left(A + \\frac{1}{4A}\\right)^2$（把中间的 $-\\frac{1}{2}$ 加 $1$ 变成 $+\\frac{1}{2}$）或 $\\cosh^2 x$（$1 + \\sinh^2 x = \\cosh^2 x$）！
- **手把手英文例题演练**：*Find the exact arc length of the curve $y = \\frac{2}{3}x^{3/2}$ from $x = 0$ to $x = 3$.*
  - 求导：$\\frac{dy}{dx} = x^{1/2} \\implies 1 + \\left(\\frac{dy}{dx}\\right)^2 = 1 + x$。
  - 代入弧长公式：$L = \\int_0^3 \\sqrt{1 + x}\\,dx = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3 = \\frac{2}{3}(4^{3/2} - 1^{3/2}) = \\frac{2}{3}(8 - 1) = \\mathbf{\\frac{14}{3}}$。
`,

  "applications:4": `
- **英文核心术语 (\`English Terms\`)**：\`Area of a surface of revolution\`（旋转曲面侧面积）· \`Lateral surface area vs Total closed surface area\`（纯侧面积 vs 含底盖的闭合总表面积）。
- **原理彻底讲透**：
  **千万别写成 $2\\pi\\int f(x)\\,dx$！** 斜边旋转一圈是个圆台侧面，它的母线斜长是**弧微分 $ds = \\sqrt{1 + [f'(x)]^2}\\,dx$**（而不是水平投影 $dx$！），旋转半径是点到旋转轴的垂直距离 $r_\\perp$：
  $$
  S = \\int 2\\pi r_\\perp\\,ds \\implies \\begin{cases} \\text{绕 } x\\text{ 轴 } (r_\\perp = y): & S = 2\\pi\\int_a^b f(x)\\sqrt{1 + [f'(x)]^2}\\,dx \\\\ \\text{绕 } y\\text{ 轴 } (r_\\perp = x): & S = 2\\pi\\int_a^b x\\sqrt{1 + [f'(x)]^2}\\,dx \\end{cases}
  $$
- **手把手英文例题演练**：*Verify the surface area of a sphere of radius $R$ by rotating $y = \\sqrt{R^2 - x^2}$ ($-R \\le x \\le R$) about the $x$-axis.*
  - $y' = \\frac{-x}{\\sqrt{R^2 - x^2}} \\implies 1 + (y')^2 = 1 + \\frac{x^2}{R^2 - x^2} = \\frac{R^2}{R^2 - x^2} \\implies \\sqrt{1 + (y')^2} = \\frac{R}{\\sqrt{R^2 - x^2}}$。
  - 代入公式，根号奇迹般约掉：$S = 2\\pi\\int_{-R}^{R} \\sqrt{R^2 - x^2}\\cdot\\frac{R}{\\sqrt{R^2 - x^2}}\\,dx = 2\\pi R\\int_{-R}^{R} 1\\,dx = 2\\pi R(2R) = \\mathbf{4\\pi R^2}$！
`,

  "applications:5": `
- **英文核心术语 (\`English Terms\`)**：\`Mean / Average value of a function\` $\\bar{f}$（函数平均值 / 直流分量 DC component）· \`Root Mean Square (RMS)\` $f_{\\text{rms}}$（均方根值 / 交流有效值——心电/肌电 EMG 能量与除颤功率标准指标！）。
- **原理彻底讲透**：
  1. **字面拆解 \`Root-Mean-Square\`（严格按英文从右往左做三步！）**：
     ① **Square**（先把整个函数平方 $[f(t)]^2$）$\\to$ ② **Mean**（求区间 $[a,b]$ 上的积分平均值 $\\frac{1}{b-a}\\int_a^b [f(t)]^2\\,dt$）$\\to$ ③ **Root**（最后在最外层开算术平方根）：
     $$
     \\bar{f} = \\frac{1}{b-a}\\int_a^b f(t)\\,dt, \\qquad \\mathbf{f_{\\text{rms}} = \\sqrt{\\frac{1}{b-a}\\int_a^b [f(t)]^2\\,dt}}
     $$
  2. **生物电/电路必背正交叠加定理**：
     - 纯正弦波 $v(t) = V_m\\sin(\\omega t + \\phi)$ 在整周期 $T$ 上：均值 $\\bar{v} = 0$，有效值 **$v_{\\text{rms}} = \\frac{|V_m|}{\\sqrt{2}} \\approx 0.707|V_m|$**（英国市电 $230\\text{ V}_{\\text{rms}}$ 的峰值其实是 $230\\sqrt{2} \\approx 325\\text{ V}$！）；
     - 含直流偏置 $v(t) = V_0 + V_m\\sin(\\omega t)$：平方展开 $(V_0 + V_m\\sin\\omega t)^2 = V_0^2 + 2V_0 V_m\\sin\\omega t + V_m^2\\sin^2\\omega t$，整周期上交叉项 $\\sin\\omega t$ 积分为 $0$，故 **$v_{\\text{rms}} = \\sqrt{V_0^2 + \\frac{V_m^2}{2}}$**！
- **手把手英文例题演练**：*Find the mean value and RMS value of $v(t) = 3 + 4\\cos(100\\pi t)$ over one full period $T = 0.02\\text{ s}$.*
  - 一周期内 $\\cos(100\\pi t)$ 均值为 $0$，$\\cos^2(100\\pi t)$ 均值为 $\\frac{1}{2}$。
  - 故平均值 $\\bar{v} = \\mathbf{3\\text{ V}}$；均方值 $\\overline{v^2} = 3^2 + 0 + 4^2\\cdot\\frac{1}{2} = 9 + 8 = 17 \\implies v_{\\text{rms}} = \\mathbf{\\sqrt{17} \\approx 4.123\\text{ V}}$。
`,

  // ==================== TOPIC 7: COMPLEX NUMBERS (6 points) ====================
  "complex:0": `
- **英文核心术语 (\`English Terms\`)**：\`Imaginary unit\` $i$ (or $j$ in EEE, $i^2 = -1$) · \`Cartesian / Rectangular form\` $z = a + ib$ · \`Real part\` $\\text{Re}(z) = a$ · \`Imaginary part\` $\\text{Im}(z) = b$（**头号概念坑：虚部 $b$ 是纯实数，绝不含字母 $i$**！）· \`Complex conjugate\` $\\bar{z} = z^* = a - ib$（共轭复数：关于实轴镜像对称）· \`Modulus\` $|z|$（模长：到原点的欧氏距离）。
- **原理彻底讲透**：
  - $i$ 的幂次以 $4$ 为周期循环：$i^1 = i,\\ i^2 = -1,\\ i^3 = -i,\\ i^4 = 1$（算 $i^{2027}$ 只需看 $2027 \\div 4$ 余 $3 \\implies i^3 = -i$）。
  - **模长必非负且绝不含 $i$**：$|a + ib| = \\sqrt{a^2 + b^2}$（**千万别把 $(ib)^2 = -b^2$ 代进根号写成 $\\sqrt{a^2 - b^2}$**！$a,b$ 都是实坐标，永远是加号 $a^2 + b^2$！）。
  - **共轭消虚神技**：$z\\bar{z} = (a + ib)(a - ib) = a^2 - (ib)^2 = \\mathbf{a^2 + b^2 = |z|^2}$（实数！），且 $\\text{Re}(z) = \\frac{z + \\bar{z}}{2}$，$\\text{Im}(z) = \\frac{z - \\bar{z}}{2i}$。
- **手把手英文例题演练**：*For $z = 3 - 4i$, state $\\text{Re}(z)$, $\\text{Im}(z)$, $\\bar{z}$, $|z|$, and verify $z\\bar{z} = |z|^2$.*
  - $\\text{Re}(z) = 3$，**$\\text{Im}(z) = -4$**（写 $-4i$ 必判错！），$\\bar{z} = 3 + 4i$，$|z| = \\sqrt{3^2 + (-4)^2} = \\mathbf{5}$，且 $z\\bar{z} = (3-4i)(3+4i) = 9 + 16 = 25 = 5^2$ $\\checkmark$。
`,

  "complex:1": `
- **英文核心术语 (\`English Terms\`)**：\`Rationalising / Realising the denominator\`（分母实数化：上下同乘分母共轭 $\\bar{w}$）· \`Complex conjugate root theorem\`（实系数多项式的非实复根必成共轭对 $a \\pm ib$ 出现！）。
- **原理彻底讲透**：
  1. **复数除法唯一通法**：遇到 $\\frac{z_1}{z_2} = \\frac{a+ib}{c+id}$，**分子分母同时乘以分母的共轭复数 $(c - id)$**，分母立刻变成实数 $c^2 + d^2$，最后一定要拆成标准形式 $X + iY$！
  2. **实系数多项式共轭根定理**：若实系数二次或三次方程已知有一个复根 $z_1 = 2 + 3i$，不用算就知道**它的共轭 $z_2 = 2 - 3i$ 必定也是根**！且这两个共轭根构成的实二次因式永远是 $(z - z_1)(z - \\bar{z}_1) = z^2 - 2\\text{Re}(z_1)z + |z_1|^2 = z^2 - 4z + 13$！
- **手把手英文例题演练**：*Express $z = \\frac{5 + 5i}{3 - 4i}$ in Cartesian form $a + ib$ and find $|z|$.*
  - 上下同乘分母共轭 $(3 + 4i)$：
    $$
    z = \\frac{(5 + 5i)(3 + 4i)}{(3 - 4i)(3 + 4i)} = \\frac{15 + 20i + 15i + 20i^2}{3^2 + 4^2} = \\frac{(15 - 20) + 35i}{25} = \\frac{-5 + 35i}{25} = \\mathbf{-\\frac{1}{5} + \\frac{7}{5}i}
    $$
  - 模长既可算 $\\sqrt{(-1/5)^2 + (7/5)^2} = \\frac{\\sqrt{50}}{5} = \\sqrt{2}$，更可直接用商的模性质秒杀：$|z| = \\frac{|5+5i|}{|3-4i|} = \\frac{5\\sqrt{2}}{5} = \\mathbf{\\sqrt{2}}$！
`,

  "complex:2": `
- **英文核心术语 (\`English Terms\`)**：\`Argand diagram\`（阿根图 / 复平面）· \`Polar / Modulus-argument form\` $r(\\cos\\theta + i\\sin\\theta)$ · \`Euler's exponential form\` $r e^{i\\theta}$ · \`Principal argument\` $\\text{Arg}(z) \\in (-\\pi, \\pi]$（主辐角——**考场 60% 学生栽在二、三象限漏加减 $\\pi$！**）。
- **原理彻底讲透**：
  **为什么求辐角绝不能闭眼按 $\\arctan(b/a)$？**
  因为计算器的 $\\arctan$ 值域只有 $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$（永远只指第一、四象限！），它无法区分 $(-1, -1)$（第三象限）和 $(1, 1)$（第一象限），因为两者的比值 $b/a$ 都等于 $+1$！
  **零失误三步画点求主辐角 $\\text{Arg}(z) \\in (-\\pi, \\pi]$**：
  1. 先在草稿纸画十字轴标出点 $(a, b)$ 在**第几象限**（或哪条半轴：正实轴 $0$，正虚轴 $+\\frac{\\pi}{2}$，负实轴 **$+\\pi$**，负虚轴 $-\\frac{\\pi}{2}$）；
  2. 用正数算锐角参考角 $\\alpha = \\arctan\\!\\left(\\frac{|b|}{|a|}\\right) \\in (0, \\frac{\\pi}{2})$；
  3. 按象限对号入座：**第一象限 $+\\alpha$**；**第四象限 $-\\alpha$**；**第二象限 $\\pi - \\alpha$**；**第三象限 $-(\\pi - \\alpha) = \\alpha - \\pi$**！
- **手把手英文例题演练**：*Convert $z = -\\sqrt{3} - i$ into polar and Euler exponential forms with principal argument.*
  - 模长 $r = \\sqrt{(-\\sqrt{3})^2 + (-1)^2} = \\sqrt{3+1} = 2$。
  - 点 $(-\\sqrt{3}, -1)$ 在**第三象限**！锐角 $\\alpha = \\arctan\\!\\left(\\frac{1}{\\sqrt{3}}\\right) = \\frac{\\pi}{6}$，第三象限主辐角 $\\theta = -\\left(\\pi - \\frac{\\pi}{6}\\right) = \\mathbf{-\\frac{5\\pi}{6}}$。
  - 故 $z = 2\\!\\left[\\cos\\!\\left(-\\frac{5\\pi}{6}\\right) + i\\sin\\!\\left(-\\frac{5\\pi}{6}\\right)\\right] = \\mathbf{2 e^{-i 5\\pi / 6}}$。
`,

  "complex:3": `
- **英文核心术语 (\`English Terms\`)**：\`De Moivre's Theorem\`（棣莫弗定理）· \`Polar multiplication & division\`（极式乘除法：模相乘除，辐角相加减！）。
- **原理彻底讲透**：
  一旦化成欧拉指数形式 $z = r e^{i\\theta}$，复数的乘、除、高次幂瞬间退化为初中指数律：
  $$
  z_1 z_2 = r_1 r_2 e^{i(\\theta_1 + \\theta_2)}, \\qquad \\frac{z_1}{z_2} = \\frac{r_1}{r_2} e^{i(\\theta_1 - \\theta_2)}, \\qquad \\mathbf{z^n = r^n(\\cos(n\\theta) + i\\sin(n\\theta)) = r^n e^{i n\\theta}}
  $$
  - **两大核心用途**：① 算高次幂如 $(1 - i)^{12}$（千万别用二项式硬乘 12 次！转极式 10 秒出答案）；② 反向把 $\\cos(3\\theta), \\sin(3\\theta)$ 表示成 $\\cos\\theta, \\sin\\theta$ 的多项式（展开 $(\\cos\\theta + i\\sin\\theta)^3$ 对比实部与虚部！）。
  - **收尾提醒**：算完 $n\\theta$ 后若要求主辐角 $\\text{Arg}(z^n)$，记得加减 $2\\pi$ 的整数倍把它拉回 $(-\\pi, \\pi]$ 区间！
- **手把手英文例题演练**：*Use De Moivre's theorem to evaluate $(1 - i)^{10}$ in Cartesian form.*
  - 先转极式：$r = \\sqrt{1^2 + (-1)^2} = \\sqrt{2}$，点 $(1, -1)$ 在第四象限 $\\implies \\theta = -\\frac{\\pi}{4}$，即 $1 - i = \\sqrt{2} e^{-i\\pi/4}$。
  - 升 10 次幂：$(1 - i)^{10} = (\\sqrt{2})^{10} e^{-i 10\\pi/4} = 2^5 e^{-i 5\\pi/2} = 32\\left[\\cos\\!\\left(-\\frac{5\\pi}{2}\\right) + i\\sin\\!\\left(-\\frac{5\\pi}{2}\\right)\\right] = 32(0 - i) = \\mathbf{-32i}$。
`,

  "complex:4": `
- **英文核心术语 (\`English Terms\`)**：\`n-th roots of a complex number\`（复数的 $n$ 次方根——必有恰好 $n$ 个互不相同的根！）· \`Roots of unity\`（单位根 $z^n = 1$）· \`Regular n-gon on Argand diagram\`（复平面圆周上的内接正 $n$ 边形）。
- **原理彻底讲透**：
  解方程 $z^n = w = r e^{i\\theta}$（$r > 0$）为什么会有 $n$ 个根？因为绕原点多转整数圈 $2\\pi k$ 还是同一个复数 $w = r e^{i(\\theta + 2\\pi k)}$，但**开 $n$ 次方除以 $n$ 之后，$\frac{2\\pi k}{n}$ 就变成了圆周上间隔 $\frac{2\\pi}{n}$ 的 $n$ 个不同方向**！
  $$
  \\mathbf{z_k = r^{1/n} \\exp\\!\\left(i\\frac{\\theta + 2\\pi k}{n}\\right), \\qquad k = 0, 1, 2, \\dots, n-1}
  $$
  - **铁律**：① **必须先给 $\\theta$ 加上 $+2\\pi k$，然后再整体除以 $n$**！② 几何上这 $n$ 个根均匀分布在半径为 $r^{1/n}$ 的圆周上，构成正 $n$ 边形顶点（所以这 $n$ 个根加起来的总和恒为 $0$，可用于快速验算！）。
- **手把手英文例题演练**：*Find all three cube roots of $z^3 = -8i$ in Cartesian form.*
  - Step 1：把右端 $-8i$（在负虚轴上！）写成极式：$r = 8$，$\\theta = -\\frac{\\pi}{2} \\implies z^3 = 8 e^{i(-\\pi/2 + 2\\pi k)}$。
  - Step 2：开三次方（$r^{1/3} = 8^{1/3} = 2$，$k = 0, 1, 2$）：
    - $k = 0$：$\\phi_0 = \\frac{-\\pi/2}{3} = -\\frac{\\pi}{6} \\implies z_0 = 2(\\cos(-\\frac{\\pi}{6}) + i\\sin(-\\frac{\\pi}{6})) = \\mathbf{\\sqrt{3} - i}$；
    - $k = 1$：$\\phi_1 = \\frac{3\\pi/2}{3} = \\frac{\\pi}{2} \\implies z_1 = 2(0 + i) = \\mathbf{2i}$；
    - $k = 2$：$\\phi_2 = \\frac{7\\pi/2}{3} = \\frac{7\\pi}{6} \\equiv -\\frac{5\\pi}{6} \\implies z_2 = 2(-\\frac{\\sqrt{3}}{2} - \\frac{1}{2}i) = \\mathbf{-\\sqrt{3} - i}$。
    *（自检三根之和：$(\sqrt{3}-i) + 2i + (-\sqrt{3}-i) = 0$，且 $(2i)^3 = 8i^3 = -8i$，100% 满分！）*
`,

  "complex:5": `
- **英文核心术语 (\`English Terms\`)**：\`Phasor\` $\\tilde{V} = V_m e^{i\\phi}$（相量）· \`Complex impedance\` $Z = R + iX$（复阻抗，生物组织电阻抗谱 Bioimpedance / BIA 核心！）· \`Reactance\` $X$（电抗）· \`Phase lead vs Phase lag\`（相位超前 vs 滞后）。
- **原理彻底讲透**：
  在正弦稳态交流电路中，利用欧拉公式 $V_m\\cos(\\omega t + \\phi) = \\text{Re}\\!\\left[(V_m e^{i\\phi})e^{i\\omega t}\\right]$，对时间求导 $\\frac{d}{dt}$ 变成直接乘 $i\\omega$，积分 $\\int dt$ 变成除以 $i\\omega$，从而把微分方程直接变成复数版欧姆定律 $\\tilde{V} = Z\\tilde{I}$：
  - **电阻 $R$**：$Z_R = R$（电压与电流同相，相位差 $0$）；
  - **电感 $L$**：$Z_L = i\\omega L = \\omega L e^{+i\\pi/2}$（**电压超前电流 $+90^\\circ$**，口诀 \`ELI\`）；
  - **电容 $C$**（细胞膜双脂层等效为电容！）：$Z_C = \\frac{1}{i\\omega C} = -\\frac{i}{\\omega C} = \\frac{1}{\\omega C}e^{-i\\pi/2}$（**电压滞后电流 $90^\\circ$**，即电流超前电压 $+90^\\circ$，口诀 \`ICE\`）。
  - 串联总阻抗 $Z = R + i\\!\\left(\\omega L - \\frac{1}{\\omega C}\\right)$：幅度 $|Z| = \\sqrt{R^2 + (\\omega L - \\frac{1}{\\omega C})^2}$，电压相对电流相位角 $\\theta = \\arctan\\!\\left(\\frac{\\omega L - 1/(\\omega C)}{R}\\right)$。
- **手把手英文例题演练**：*A cell-membrane tissue model consists of resistor $R = 300\\ \\Omega$ in series with capacitor $C = 2.5\\ \\mu\\text{F}$ at angular frequency $\\omega = 1000\\text{ rad/s}$. Find complex impedance $Z$, $|Z|$, and phase angle.*
  - $Z_C = \\frac{-i}{1000 \\times 2.5\\times 10^{-6}} = \\frac{-i}{2.5\\times 10^{-3}} = -400i\\ \\Omega \\implies Z = \\mathbf{300 - 400i\\ \\Omega}$。
  - $|Z| = \\sqrt{300^2 + (-400)^2} = \\mathbf{500\\ \\Omega}$；相位角 $\\theta = \\arctan(-4/3) \\approx \\mathbf{-53.1^\\circ}$（电压滞后电流 $53.1^\\circ$）。
`,

  // ==================== TOPIC 8: SEQUENCES & SERIES (6 points) ====================
  "series:0": `
- **英文核心术语 (\`English Terms\`)**：\`Sigma summation notation\` $\\sum_{k=m}^n a_k$ · \`Index of summation\` $k$（求和哑指标）· \`Telescoping sum\`（裂项相消求和）。
- **原理彻底讲透**：
  1. **三大幂和公式与项数陷阱**：
     $$
     \\sum_{k=1}^n 1 = n, \\qquad \\sum_{k=1}^n k = \\frac{n(n+1)}{2}, \\qquad \\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}, \\qquad \\sum_{k=1}^n k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2
     $$
     **头号粗心坑（起始下标不是 1！）**：从 $k = m$ 到 $k = n$ 一共有 **$n - m + 1$ 项**（不是 $n - m$ 项！特别地 $\\sum_{k=0}^n c = (n+1)c$！）。若下限从 $k=5$ 开始，用 $\\sum_{k=5}^{20} = \\sum_{k=1}^{20} - \\sum_{k=1}^{\\mathbf{4}}$（减到 $4$，千万别把第 $5$ 项误减掉！）。
  2. **裂项相消法（Telescoping Series）**：遇到 $\\sum_{k=1}^n \\frac{1}{k(k+1)}$，先拆部分分式 $\\frac{1}{k} - \\frac{1}{k+1}$，写前两项和最后一项：$(1 - \\frac{1}{2}) + (\\frac{1}{2} - \\frac{1}{3}) + \\dots + (\\frac{1}{n} - \\frac{1}{n+1}) = 1 - \\frac{1}{n+1} = \\frac{n}{n+1}$！
- **手把手英文例题演练**：*Evaluate $\\sum_{k=1}^{10} (3k^2 - 2k + 4)$.*
  - 线性拆开：$= 3\\sum_{k=1}^{10} k^2 - 2\\sum_{k=1}^{10} k + \\sum_{k=1}^{10} 4 = 3\\cdot\\frac{10(11)(21)}{6} - 2\\cdot\\frac{10(11)}{2} + 4(10) = 3(385) - 110 + 40 = \\mathbf{1085}$。
`,

  "series:1": `
- **英文核心术语 (\`English Terms\`)**：\`Arithmetic Progression (AP)\`（等差数列：公差 \`Common difference\` $d = a_{n+1} - a_n$）· \`Geometric Progression (GP)\`（等比数列：公比 \`Common ratio\` $r = a_{n+1}/a_n$）· \`Sum to infinity\` $S_\\infty$（无穷等比级数和——重复给药稳态血药浓度必考模型！）。
- **原理彻底讲透**：
  1. **等差（AP）vs 等比（GP）全公式对照**：
     - **AP**（首项 $a$，公差 $d$）：第 $n$ 项 $a_n = a + (n-1)d$；前 $n$ 项和 $S_n = \\frac{n}{2}(a + a_n) = \\frac{n}{2}[2a + (n-1)d]$。
     - **GP**（首项 $a$，公比 $r \\ne 1$）：第 $n$ 项 $a_n = a r^{n-1}$；前 $n$ 项和 $S_n = \\frac{a(1 - r^n)}{1 - r}$。
  2. **无穷等比收敛充要条件**：当且仅当 **$|r| < 1$（即 $-1 < r < 1$）** 时，$\\lim_{n\\to\\infty} r^n = 0$，无穷和收敛于：
     $$
     \\mathbf{S_\\infty = \\sum_{k=0}^\\infty a r^k = \\frac{\\text{实际第一项}}{1 - \\text{公比}} = \\frac{a}{1 - r}} \\qquad (|r| < 1)
     $$
     *（无脑防错秘诀：不管 $\\sum$ 下标从 $k=0$、$k=1$ 还是 $k=3$ 起算，**直接把起始下标代进去算出“实际第一项”放分子**，分母写 $1 - r$，永远不会错次幂！）*
- **手把手英文例题演练**：*Evaluate $\\sum_{k=2}^\\infty 12\\left(-\\frac{1}{2}\\right)^k$.*
  - 公比 $r = -\\frac{1}{2}$，满足 $|r| = \\frac{1}{2} < 1$ 收敛；代入起始下标 $k=2$ 得**实际第一项** $= 12(-\\frac{1}{2})^2 = 3$。
  - 套公式：$S_\\infty = \\frac{3}{1 - (-1/2)} = \\frac{3}{3/2} = \\mathbf{2}$。
`,

  "series:2": `
- **英文核心术语 (\`English Terms\`)**：\`Binomial coefficient\` $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ · \`Binomial Theorem\`（正整数二项式定理：有限 $n+1$ 项）· \`Generalised Binomial Series\` $(1+u)^\\alpha$（广义二项级数：当指数 $\\alpha$ 为**负数或分数**时为无穷级数，仅在 $|u| < 1$ 内收敛！）。
- **原理彻底讲透**：
  当指数 $\\alpha$ 是分数或负数（如 $\\frac{1}{\\sqrt{1+x}} = (1+x)^{-1/2}$、$\\frac{1}{(2-3x)^2} = (2-3x)^{-2}$）时，套广义二项展开公式：
  $$
  (1 + u)^\\alpha = 1 + \\alpha u + \\frac{\\alpha(\\alpha - 1)}{2!}u^2 + \\frac{\\alpha(\\alpha - 1)(\\alpha - 2)}{3!}u^3 + \\cdots, \\qquad \\mathbf{|u| < 1}
  $$
  **头号救命步骤（首项不是 $1$ 时必须先提常数化成 $1 + u$！）**：
  若遇到 $(a + bx)^\\alpha$（$a \\ne 1$），**绝不能直接套上面公式**！必须先把 $a$ 连同指数 $\\alpha$ 一起提到括号外：
  $$
  (a + bx)^\\alpha = \\mathbf{a^\\alpha}\\!\\left(1 + \\frac{bx}{a}\\right)^\\alpha, \\qquad \\text{收敛域 (Valid for): } \\left|\\frac{bx}{a}\\right| < 1 \\iff |x| < \\left|\\frac{a}{b}\\right|
  $$
- **手把手英文例题演练**：*Expand $(4 - 2x)^{-1/2}$ in ascending powers of $x$ up to $x^2$, stating the range of $x$ for which the expansion is valid.*
  - Step 1（提出 $4^{-1/2} = \\frac{1}{2}$，令 $u = -\\frac{x}{2}$）：$(4 - 2x)^{-1/2} = 4^{-1/2}\\left(1 - \\frac{x}{2}\\right)^{-1/2} = \\frac{1}{2}\\left(1 + \\left(-\\frac{x}{2}\\right)\\right)^{-1/2}$。
  - Step 2（套 $\\alpha = -\\frac{1}{2}$ 展开）：
    $$
    = \\frac{1}{2}\\left[1 + \\left(-\\frac{1}{2}\\right)\\left(-\\frac{x}{2}\\right) + \\frac{(-\\frac{1}{2})(-\\frac{3}{2})}{2!}\\left(-\\frac{x}{2}\\right)^2 + \\cdots\\right] = \\mathbf{\\frac{1}{2} + \\frac{1}{8}x + \\frac{3}{64}x^2 + \\cdots}
    $$
  - Step 3（收敛域）：$\\left|-\\frac{x}{2}\\right| < 1 \\implies \\mathbf{|x| < 2}$（即 $-2 < x < 2$）。
`,

  "series:3": `
- **英文核心术语 (\`English Terms\`)**：\`Taylor polynomial of degree n about x = a\`（在点 $x=a$ 处的 $n$ 阶泰勒多项式）· \`Maclaurin series\`（在原点 $a=0$ 处的泰勒级数）· \`Lagrange remainder / Truncation error\`（截断余项误差）。
- **原理彻底讲透**：
  泰勒展开的核心思想是：让一个 $n$ 次多项式 $P_n(x)$ 在中心点 $x = a$ 处的**函数值、一阶导、二阶导……直到 $n$ 阶导全部与原函数 $f(x)$ 一模一样**！为了抵消 $(x-a)^k$ 求 $k$ 次导冒出来的 $k!$，第 $k$ 项必须除以 $k!$：
  $$
  f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!}(x - a)^k + R_n(x) = f(a) + f'(a)(x-a) + \\frac{f''(a)}{2!}(x-a)^2 + \\frac{f'''(a)}{3!}(x-a)^3 + \\cdots
  $$
  *（避坑：题目要求 **\"about $x = a$\"** 且 $a \\ne 0$ 时，比如 $\\ln x$ 在 $x=1$ 展开，每一项都是 $(x - 1)^k$，导数也全是代 $a=1$ 算出来的数字 $f^{(k)}(1)$，千万别在 $a=0$ 硬展——$\\ln 0$ 根本无定义！）*
- **手把手英文例题演练**：*Find the Taylor polynomial of degree $3$ of $f(x) = \\sqrt{x}$ about $a = 4$, and estimate $\\sqrt{4.2}$.*
  - 列导数表代 $a=4$：$f(4) = 2$；$f'(x) = \\frac{1}{2}x^{-1/2} \\implies f'(4) = \\frac{1}{4}$；$f''(x) = -\\frac{1}{4}x^{-3/2} \\implies f''(4) = -\\frac{1}{32}$；$f'''(x) = \\frac{3}{8}x^{-5/2} \\implies f'''(4) = \\frac{3}{256}$。
  - 拼装泰勒多项式（别忘除以 $2!=2$ 和 $3!=6$！）：
    $$
    P_3(x) = \\mathbf{2 + \\frac{1}{4}(x - 4) - \\frac{1}{64}(x - 4)^2 + \\frac{1}{512}(x - 4)^3}
    $$
  - 代入 $x = 4.2$（$x - 4 = 0.2$）：$\\sqrt{4.2} \\approx 2 + 0.05 - \\frac{0.04}{64} + \\frac{0.008}{512} \\approx \\mathbf{2.04939}$（真实值 $2.04939015\\dots$，精确到小数点后 6 位！）。
`,

  "series:4": `
- **英文核心术语 (\`English Terms\`)**：\`Standard Maclaurin expansions\`（五大必背麦克劳林展开）· \`Series substitution & multiplication\`（幂级数复合代换与截断相乘——避免硬求高阶导的秒杀绝技！）。
- **原理彻底讲透**：
  **闭卷考场必背五大麦克劳林母公式**（注意奇偶对称性：$e^x$ 全有，$\\sin x$ 只含奇数次正负交替，$\\cos x$ 只含偶数次正负交替，前三个对一切 $x\\in\\mathbb{R}$ 收敛，后两个仅在 $|x|<1$ 收敛）：
  $$
  e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots, \\qquad \\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots, \\qquad \\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots
  $$
  $$
  \\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\frac{x^4}{4} + \\cdots \\quad (\\text{注意分母无阶乘！}), \\qquad \\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \\cdots
  $$
  **省时 10 倍铁律**：考场让你展开 $e^{-2x}\\sin(3x)$ 到 $x^3$，**千万不要去求它的三阶导数**！直接把两个母级数截断到 $x^3$ 乘开，凡是次数超过 $3$ 的项全部扔进 $O(x^4)$！还能直接秒求 $0/0$ 极限与 $\\int_0^{0.2} e^{-x^2}\\,dx$ 近似积分！
- **手把手英文例题演练**：*Find the Maclaurin expansion of $e^{2x}\\cos x$ up to and including the $x^3$ term.*
  - $e^{2x} = 1 + 2x + \\frac{(2x)^2}{2!} + \\frac{(2x)^3}{3!} + \\cdots = 1 + 2x + 2x^2 + \\frac{4}{3}x^3 + O(x^4)$；$\\cos x = 1 - \\frac{x^2}{2} + O(x^4)$。
  - 按次数收集交叉乘积（不漏项）：
    - 常数项：$1\\cdot 1 = 1$；一次项：$2x\\cdot 1 = 2x$；二次项：$1(-\\frac{x^2}{2}) + 2x^2(1) = \\frac{3}{2}x^2$；三次项：$2x(-\\frac{x^2}{2}) + \\frac{4}{3}x^3(1) = \\frac{1}{3}x^3$。
    - 合并得 $\\mathbf{1 + 2x + \\frac{3}{2}x^2 + \\frac{1}{3}x^3 + O(x^4)}$。
`,

  "series:5": `
- **英文核心术语 (\`English Terms\`)**：\`Limit of a sequence\` $\\lim_{n\\to\\infty} a_n$ vs \`Convergence of an infinite series\` $\\sum_{n=1}^\\infty a_n = \\lim_{N\\to\\infty} S_N$ · \`n-th term divergence test\`（通项不为零发散判别法）· \`Ratio test\`（达朗贝尔比值判别法）· \`Radius of convergence\` $R$（幂级数收敛半径）。
- **原理彻底讲透**：
  1. **最容易答错的逻辑命题（“数列极限为 0” vs “级数求和收敛”）**：
     - 如果无穷级数 $\\sum a_n$ 收敛，那么它的通项**必定**趋于零（$a_n \\to 0$）；因此**只要 $\\lim_{n\\to\\infty} a_n \\ne 0$（或极限不存在），级数 $\\sum a_n$ 100% 发散**！
     - **但反过来绝不成立！** 即使 $a_n \\to 0$，级数仍然可能发散！最著名的反例就是**调和级数（Harmonic Series）$\\sum_{n=1}^\\infty \\frac{1}{n} = 1 + \\frac{1}{2} + \\frac{1}{3} + \\cdots = +\\infty$（发散！）**，而 $\\sum_{n=1}^\\infty \\frac{1}{n^2} = \\frac{\\pi^2}{6}$ 收敛！
  2. **比值判别法（Ratio Test — 专治含阶乘 $n!$、指数 $c^n$ 与幂级数 $\\sum c_n x^n$）**：
     算相邻两项绝对值之比的极限 $L = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|$：**$L < 1 \\implies$ 绝对收敛**；**$L > 1 \\implies$ 发散**；**$L = 1 \\implies$ 比值法失效**（用于单独检验收敛区间两个端点 $x = \\pm R$！）。
- **手把手英文例题演练**：*Find the radius of convergence of $\\sum_{n=1}^\\infty \\frac{n\\, x^n}{3^n}$.*
  - 套比值法：$L = \\lim_{n\\to\\infty}\\left|\\frac{(n+1)x^{n+1}}{3^{n+1}} \\cdot \\frac{3^n}{n x^n}\\right| = \\frac{|x|}{3}\\lim_{n\\to\\infty}\\frac{n+1}{n} = \\frac{|x|}{3}$。
  - 令 $L < 1 \\implies \\frac{|x|}{3} < 1 \\implies |x| < 3$，故收敛半径 $\\mathbf{R = 3}$。
`,

  // ==================== TOPIC 9: ORDINARY DIFFERENTIAL EQUATIONS (6 points) ====================
  "ode:0": `
- **英文核心术语 (\`English Terms\`)**：\`Order of an ODE\`（阶数：**方程中出现的最高阶导数的阶数**，不是幂次！）· \`Linear vs Non-linear ODE\`（线性 vs 非线性微分方程）· \`General solution\`（含 $n$ 个任意常数的通解）vs \`Particular solution\`（代入初值 \`Initial conditions, IVP\` 确定常数后的特解）。
- **原理彻底讲透**：
  - **怎么一秒分清阶数（Order）和线性（Linearity）？**
    例如 $(y')^4 + x^2 y = \\sin x$：最高阶导数是 $y'$，所以是**一阶（1st-order）**；但 $y'$ 被升了 $4$ 次方，所以是**非线性（Non-linear）**！
    **线性 ODE 的严格判据**：未知函数 $y$ 及其各阶导数 $y', y'', \\dots$ 都只能以**一次幂**单独出现，不能有 $y^2$、$y\\cdot y'$、$\\sin(y)$、$e^y$！（自变量 $x$ 怎么非线性如 $x^3 y'' + \\sin(x)y = e^x$ 都依然是**线性 ODE**！）。
  - $n$ 阶微分方程的通解必含 **$n$ 个独立的任意常数**（一阶 1 个 $C$，二阶 2 个 $C_1, C_2$），因此二阶初值问题需要 2 个初值条件（通常是 $y(0)$ 和 $y'(0)$）。
- **手把手英文例题演练**：*Classify the order and linearity of (a) $t^2 \\frac{d^2 y}{dt^2} + 3\\frac{dy}{dt} + y = e^t$; (b) $\\frac{dy}{dt} + y^2 = 1$.*
  - (a) 最高含二阶导且 $y, y', y''$ 均为一次无互乘 $\\implies$ **Second-order linear non-homogeneous ODE**；
  - (b) 最高含一阶导，但含有 $y^2$ 项 $\\implies$ **First-order non-linear ODE**。
`,

  "ode:1": `
- **英文核心术语 (\`English Terms\`)**：\`Separable first-order ODE\`（可分离变量一阶微分方程）· \`Equilibrium / Constant solution\`（平衡常数解 $h(y)=0$）· \`Logistic growth\`（逻辑斯蒂种群/肿瘤生长方程）。
- **原理彻底讲透**：
  当方程能写成**纯 $x$ 函数乘纯 $y$ 函数** $\\frac{dy}{dx} = g(x)\\,h(y)$ 时（注意中间若是加号如 $\\frac{dy}{dx} = x + y$ 就**不是**可分离变量，得用下一卡的积分因子！）：
  1. 先看 $h(y) = 0$ 有没有常数平衡解；
  2. 把所有 $y$ 移到左边跟 $dy$ 在一起，所有 $x$ 移到右边跟 $dx$ 在一起，两边同时积分（常数 $+C$ 只加在右边一侧即可！）：
     $$
     \\int \\frac{1}{h(y)}\\,dy = \\int g(x)\\,dx + C
     $$
  3. 若左边积出 $\\ln|y| = F(x) + C$，取指数去对数时把 $\\pm e^C$ 吸收为一个任意实常数 $A$：**$y = A e^{F(x)}$**，立刻代初值 $y(x_0)=y_0$ 算出 $A$ 最简洁不易错！
- **手把手英文例题演练**：*Solve the initial-value problem $\\frac{dy}{dx} = 2x(4 - y)$ given $y(0) = 1$.*
  - 分离变量：$\\int \\frac{1}{4 - y}\\,dy = \\int 2x\\,dx \\implies -\\ln|4 - y| = x^2 + C_1 \\implies \\ln|4 - y| = -x^2 - C_1$。
  - 取指数：$4 - y = A e^{-x^2} \\implies y(x) = 4 - A e^{-x^2}$。
  - 代入初值 $x=0, y=1$：$1 = 4 - A e^0 \\implies A = 3$，得唯一特解 $\\mathbf{y(x) = 4 - 3e^{-x^2}}$。
`,

  "ode:2": `
- **英文核心术语 (\`English Terms\`)**：\`First-order linear ODE in standard form\`（一阶线性标准型）· \`Integrating factor (IF)\` $\\mu(x) = e^{\\int P(x)\\,dx}$（积分因子——**KEATS 官方样卷动脉血压 Windkessel 大题必考核心！**）。
- **原理彻底讲透**：
  解一阶线性方程的四步铁律（错一步全盘皆输）：
  1. **Step 1（化标准型——$y'$ 前面系数必须化为 $1$！）**：若原方程是 $x y' + 2y = 4x^3$，**必须先两边同除以 $x$** 化成：
     $$
     \\frac{dy}{dx} + P(x)y = Q(x) \\qquad (\\text{看准 } P(x) \\text{ 连同它前面的正负号！})
     $$
  2. **Step 2（算积分因子 $\\mu(x)$）**：$\\mu(x) = \\exp\\!\\left(\\int P(x)\\,dx\\right)$（这里指数上不需要加 $+C$；注意 $e^{k\\ln x} = e^{\\ln(x^k)} = x^k$！）。
  3. **Step 3（方程两边同时乘 $\\mu(x)$，左端必自动合并为乘积导数！）**：
     $$
     \\frac{d}{dx}\\big[\\mu(x)\\,y\\big] = \\mu(x)\\,Q(x) \\qquad (\\text{警惕：右端也必须乘 } \\mu(x)\\text{！})
     $$
  4. **Step 4（两边积分再除以 $\\mu(x)$）**：$\\mu(x)y = \\int \\mu(x)Q(x)\\,dx + C \\implies \\mathbf{y(x) = \\frac{1}{\\mu(x)}\\left(\\int \\mu(x)Q(x)\\,dx + C\\right)}$（**$+C$ 被包在括号里，也要一起除以 $\\mu(x)$**！千万别漏除！）。
- **手把手英文例题演练**：*Solve $x\\frac{dy}{dx} + 2y = 4x^2$ ($x > 0$) with $y(1) = 3$.*
  - Step 1（同除以 $x$ 化标准型！）：$\\frac{dy}{dx} + \\frac{2}{x}y = 4x \\implies P(x) = \\frac{2}{x},\\ Q(x) = 4x$。
  - Step 2：$\\mu(x) = e^{\\int (2/x)\\,dx} = e^{2\\ln x} = e^{\\ln(x^2)} = x^2$。
  - Step 3–4：$\\frac{d}{dx}(x^2 y) = x^2 (4x) = 4x^3 \\implies x^2 y = \\int 4x^3\\,dx = x^4 + C \\implies y = x^2 + \\frac{C}{x^2}$。
  - 代初值 $y(1) = 3$：$3 = 1 + C \\implies C = 2$，故 $\\mathbf{y(x) = x^2 + \\frac{2}{x^2}}$。
`,

  "ode:3": `
- **英文核心术语 (\`English Terms\`)**：\`Second-order homogeneous linear ODE with constant coefficients\`（二阶常系数齐次线性 ODE）· \`Auxiliary / Characteristic equation\` $ar^2 + br + c = 0$（特征方程）· \`Complementary function\` $y_c(x)$ · \`Overdamped / Critically damped / Underdamped\`（过阻尼 / 临界阻尼 / 欠阻尼振荡）。
- **原理彻底讲透**：
  猜指数解 $y = e^{rx}$ 代入 $a y'' + b y' + c y = 0$，约掉永不为零的 $e^{rx}$ 即得代数特征方程 $ar^2 + br + c = 0$。根据判别式 $\\Delta = b^2 - 4ac$ 严格对应**三种通解模板**：
  1. **$\\Delta > 0$（两个不等实根 $r_1 \\ne r_2$，过阻尼）**：$y_c = C_1 e^{r_1 x} + C_2 e^{r_2 x}$；
  2. **$\\Delta = 0$（二重实根 $r_1 = r_2 = r$，临界阻尼）**：第二个独立解**必须乘一个 $x$**！**$y_c = (C_1 + C_2 x)e^{rx}$**；
  3. **$\\Delta < 0$（共轭复根 $r = \\alpha \\pm i\\beta,\\ \\beta > 0$，欠阻尼振荡）**：由欧拉公式化为纯实函数：**$y_c = e^{\\alpha x}(C_1\\cos(\\beta x) + C_2\\sin(\\beta x))$**（当实部 $\\alpha < 0$ 时振幅指数衰减趋于稳定平衡；$\\alpha = 0$ 时简谐等幅振荡）。
- **手把手英文例题演练**：*Solve $y'' + 4y' + 13y = 0$ subject to $y(0) = 2$ and $y'(0) = -1$.*
  - 特征方程 $r^2 + 4r + 13 = (r + 2)^2 + 9 = 0 \\implies r = -2 \\pm 3i$（$\\alpha = -2,\\ \\beta = 3$）。
  - 通解：$y(x) = e^{-2x}(C_1\\cos 3x + C_2\\sin 3x)$。代 $y(0) = 2 \\implies \\mathbf{C_1 = 2}$。
  - 求导（乘积法则别漏外层 $-2e^{-2x}$！）：$y'(x) = -2e^{-2x}(C_1\\cos 3x + C_2\\sin 3x) + e^{-2x}(-3C_1\\sin 3x + 3C_2\\cos 3x)$。
  - 代 $x=0,\\ y'(0)=-1$：$-1 = -2C_1 + 3C_2 = -4 + 3C_2 \\implies 3C_2 = 3 \\implies \\mathbf{C_2 = 1}$。特解为 $\\mathbf{y(x) = e^{-2x}(2\\cos 3x + \\sin 3x)}$。
`,

  "ode:4": `
- **英文核心术语 (\`English Terms\`)**：\`Non-homogeneous ODE\`（非齐次方程）· \`Method of undetermined coefficients\`（待定系数法猜特解 $y_p$）· \`Resonance / Duplication modification rule\`（重根共振升幂修正法则：$x^s$）。
- **原理彻底讲透**：
  非齐次方程 $ay'' + by' + cy = f(x)$ 的通解永远等于 **$y(x) = y_c(x) + y_p(x)$**（齐次通解 $+$ 一个非齐次特解）。
  1. **三大标准试探特解 $y_p$ 设法**：
     - $f(x) = P_m(x)$（$m$ 次多项式，哪怕只给 $x^2$ 也要把低次项写全！）$\\to$ 试 $A_m x^m + \\dots + A_1 x + A_0$；
     - $f(x) = k e^{\\gamma x}$ $\\to$ 试 $A e^{\\gamma x}$；
     - $f(x) = k\\sin(\\omega x)$ 或 $k\\cos(\\omega x)$（**哪怕右端只有 $\\sin$ 一项，特解也必须把 $\\cos$ 和 $\\sin$ 成对写齐！**）$\\to$ 试 $A\\cos(\\omega x) + B\\sin(\\omega x)$。
  2. **两条生死铁律**：
     - **共振撞车修正**：如果右端指数 $e^{\\gamma x}$ 的 $\\gamma$ 恰好是齐次特征方程的根（单根重数 $s=1$，二重根 $s=2$），直接代 $A e^{\\gamma x}$ 左边会变成 $0$！必须给试探特解**乘上 $x^s$**（即试 $A x e^{\\gamma x}$ 或 $A x^2 e^{\\gamma x}$）！
     - **初值何时代入？** **绝对禁止拿齐次解 $y_c$ 就提前代初值 $y(0), y'(0)$**！必须等 $y = y_c + y_p$ 拼好总解之后，最后一步才能代初值定 $C_1, C_2$！
- **手把手英文例题演练**：*Find the general solution of $y'' - 3y' + 2y = 4e^x$.*
  - Step 1（先求齐次解 $y_c$）：$r^2 - 3r + 2 = (r-1)(r-2) = 0 \\implies r_1 = 1,\\ r_2 = 2 \\implies y_c = C_1 e^x + C_2 e^{2x}$。
  - Step 2（撞车检查！）：右端是 $4e^{1\\cdot x}$，而 $\\gamma = 1$ **恰好是特征单根（$s=1$）**！故特解必须乘 $x$ 设为 **$y_p = A x e^x$**！
  - Step 3：$y_p' = A(1 + x)e^x$，$y_p'' = A(2 + x)e^x$，代回原方程：$A[(2+x) - 3(1+x) + 2x]e^x = -A e^x = 4e^x \\implies A = -4$。
  - 总通解：$\\mathbf{y(x) = C_1 e^x + C_2 e^{2x} - 4x e^x}$。
`,

  "ode:5": `
- **英文核心术语 (\`English Terms\`)**：\`Steady state / Equilibrium\` $y_\\infty$（稳态平衡值：$t\\to\\infty$ 且 $\\frac{dy}{dt}=0$）· \`Transient term\`（瞬态衰减项）· \`Time constant\` $\\tau = 1/k$ · \`Forward Euler's numerical method\`（向前欧拉数值步进法——Dr. Orini \`Eulers_Method.pdf\` 重点！）。
- **原理彻底讲透**：
  1. **一阶生物医学线性系统通用公式**（牛顿冷却、动脉舒张期 Windkessel 血压衰减 $C\\frac{dP}{dt} + \\frac{P}{R} = I_0$、单室静脉输注血药浓度）：
     方程 $\\frac{dy}{dt} + k y = k y_\\infty$（$k > 0$）的精确解永远可以一眼写出物理结构：
     $$
     y(t) = \\underbrace{y_\\infty}_{\\text{Steady state}} + \\underbrace{(y_0 - y_\\infty)e^{-t/\\tau}}_{\\text{Transient}}, \\qquad \\tau = \\frac{1}{k}
     $$
     当 $t = 1\\tau$ 时完成 $63.2\\%$ 的过渡；当 $t = 5\\tau$ 时 $e^{-5} < 0.007$，工程上视为已达稳态（$>99.3\\%$）！
  2. **欧拉数值方法（Euler's Method）手算表格模板**：
     对任意一阶初值问题 $\\frac{dy}{dt} = f(t, y),\\ y(t_0) = y_0$，给定步长 $h = \\Delta t$，用当前点的切线斜率向外线性迈一步：
     $$
     \\mathbf{t_{n+1} = t_n + h, \\qquad y_{n+1} = y_n + h\\,f(t_n, y_n)} \\qquad (\\text{全局截断误差 } O(h)\\text{，步长减半误差约减半！})
     $$
- **手把手英文例题演练**：*Use Euler's method with step size $h = 0.5$ to approximate $y(1.0)$ for $\\frac{dy}{dt} = t - y$, $y(0) = 2$, and compare with exact value.*
  - **Step $n=0 \\to 1$**（$t_0 = 0,\\ y_0 = 2$）：斜率 $f(0, 2) = 0 - 2 = -2 \\implies y_1 = 2 + 0.5(-2) = \\mathbf{1.0}$（在 $t_1 = 0.5$）；
  - **Step $n=1 \\to 2$**（$t_1 = 0.5,\\ y_1 = 1.0$）：斜率 $f(0.5, 1.0) = 0.5 - 1.0 = -0.5 \\implies y_2 = 1.0 + 0.5(-0.5) = \\mathbf{0.75}$（在 $t_2 = 1.0$）。
  - *（精确解为 $y(t) = t - 1 + 3e^{-t} \\implies y(1) = 3e^{-1} \\approx 1.1036$，因曲线下凹 $y'' > 0$，切线欧拉步进在曲线下方略偏低。）*
`,

  // ==================== TOPIC 10: MULTIVARIABLE CALCULUS (6 points) ====================
  "multivariable:0": `
- **英文核心术语 (\`English Terms\`)**：\`Domain in\` $\\mathbb{R}^2$（二维平面定义域区域）· \`Level curves / Contours / Isolines\` $f(x,y) = c$（等高线/等势线，如心电体表等电位图 Body-surface potential map）· \`Vertical cross-sections / Traces\`（固定 $x$ 或 $y$ 的垂直剖面线）。
- **原理彻底讲透**：
  二元函数 $z = f(x, y)$ 的图像是三维空间 $(x,y,z)$ 里的一张曲面。因为纸面是二维的，工程上用两种方法看清曲面长相：
  1. **定义域画图规则**：把分母 $\\ne 0$、偶次根号 $\\ge 0$、$\\ln(\\cdot) > 0$ 转成 $xy$ 平面上的几何不等式（严格不等号 $>$ 画虚线边界，含等号 $\\ge$ 画实线边界！）。
  2. **等高线图（Level Curves）**：令高度 $f(x, y) = c$（常数）投影到 $xy$ 平面——**等高线越密集的地方，地形越陡峭（梯度 $\\|\\nabla f\\|$ 越大）**！
- **手把手英文例题演练**：*Sketch/describe the domain and level curves of $f(x, y) = \\ln(4 - x^2 - y^2)$.*
  - 对数真数要求 $4 - x^2 - y^2 > 0 \\iff \\mathbf{x^2 + y^2 < 4}$：定义域是以原点为圆心、半径为 $2$ 的**开圆盘内部**（不含圆周边界 $r=2$，越靠近圆周 $z \\to -\\infty$）。
  - 令 $\\ln(4 - x^2 - y^2) = c \\implies x^2 + y^2 = 4 - e^c$（要求 $4 - e^c \\ge 0 \\iff c \\le \\ln 4$）：等高线是一族同心圆，中心 $(0,0)$ 达到最高峰 $z_{\\max} = \\ln 4$。
`,

  "multivariable:1": `
- **英文核心术语 (\`English Terms\`)**：\`First-order partial derivatives\` $f_x = \\frac{\\partial f}{\\partial x},\\ f_y = \\frac{\\partial f}{\\partial y}$（一阶偏导数）· \`Mixed second partial derivatives\` $f_{xy} = \\frac{\\partial^2 f}{\\partial y\\,\\partial x}$ · \`Clairaut's symmetry theorem\`（光滑函数混合偏导与求导次序无关 $f_{xy} = f_{yx}$！）· \`Multivariable Chain Rule\`（多元链式法则）。
- **原理彻底讲透**：
  1. **求偏导唯一心法——“冻结其余变量当死常数”**：
     求 $\\frac{\\partial f}{\\partial x}$ 时，把所有 $y$ 都看成数字 $5$ 一样的死常数！（例如 $f(x,y) = x^2 y^3 + e^{xy} + \\sin y$：对 $x$ 求偏导时 $\\sin y$ 是纯常数导数为 $0$，$e^{xy}$ 内层 $(xy)'_x = y$，所以 $f_x = 2x y^3 + y e^{xy}$！）。
  2. **二阶偏导记号顺序与混合偏导自检**：$f_{xx} = \\frac{\\partial^2 f}{\\partial x^2}$，$f_{yy} = \\frac{\\partial^2 f}{\\partial y^2}$；做题算出 $f_{xy}$ 后顺手对 $f_y$ 对 $x$ 求一次 $f_{yx}$，**两者必须一字不差相等**，免费检验一阶偏导有没有算错！
  3. **多元链式法则（传感器沿着运动轨迹 $(x(t), y(t))$ 采样温度场 $T(x,y)$ 的变化率）**：
     $$
     \\frac{dT}{dt} = \\frac{\\partial T}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial T}{\\partial y}\\frac{dy}{dt}
     $$
- **手把手英文例题演练**：*For $f(x, y) = x^2 e^{3y}$, find $f_x, f_y, f_{xx}, f_{yy}$ and verify $f_{xy} = f_{yx}$.*
  - $f_x = 2x e^{3y}$，$f_y = 3x^2 e^{3y}$；
  - $f_{xx} = 2e^{3y}$，$f_{yy} = 9x^2 e^{3y}$；混合偏导 $(f_x)_y = 6x e^{3y}$，$(f_y)_x = 6x e^{3y} \\implies f_{xy} = f_{yx} = \\mathbf{6x e^{3y}}$ $\\checkmark$。
`,

  "multivariable:2": `
- **英文核心术语 (\`English Terms\`)**：\`Gradient vector\` $\\nabla f$（梯度向量）· \`Directional derivative\` $D_{\\hat{\\mathbf{u}}} f$（方向导数——**方向向量必须先单位化 $\\|\\hat{\\mathbf{u}}\\|=1$！**）· \`Direction of steepest ascent / descent\`（最速上升/下降方向）· \`Tangent plane\`（三维曲面切平面）。
- **原理彻底讲透**：
  1. **梯度 $\\nabla f = (f_x, f_y)$ 的三大几何神级性质（机器学习梯度下降与趋化因子导航核心）**：
     - **任意方向 $\\mathbf{v}$ 上的变化率（方向导数）**：先把 $\\mathbf{v}$ **单位化**为 $\\hat{\\mathbf{u}} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$（**忘了除以 $\\|\\mathbf{v}\\|$ 是考场第一大丢分点！**），然后与梯度做点积：
       $$
       D_{\\hat{\\mathbf{u}}} f(a, b) = \\nabla f(a, b) \\cdot \\hat{\\mathbf{u}} = \\|\\nabla f(a, b)\\|\\cos\\theta
       $$
     - 当 $\\theta = 0^\\circ$（即沿着 **$+\\nabla f$ 方向**）时上升最快，**最大上升率 $= +\\|\\nabla f\\|$**；沿着 **$-\\nabla f$ 方向**下降最快，最大下降率 $= -\\|\\nabla f\\|$；
     - 当 $\\theta = 90^\\circ$ 时 $D_{\\hat{\\mathbf{u}}} f = 0$，即 **梯度 $\\nabla f$ 处处垂直于等高线（Level curve）**（电场 $\\mathbf{E} = -\\nabla V$ 处处垂直于等势面就是这个定理！）。
  2. **切平面方程**：曲面 $z = f(x,y)$ 在点 $(a, b, f(a,b))$ 处的切平面为 $z = f(a,b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)$。
- **手把手英文例题演练**：*Find the directional derivative of $f(x, y) = x^2 y - 2y^2$ at $(2, 1)$ in the direction of $\\mathbf{v} = (3, -4)$, and state the maximum rate of increase at $(2, 1)$.*
  - $\\nabla f = (2xy,\\ x^2 - 4y) \\implies \\nabla f(2, 1) = (4,\\ 4 - 4) = (4, 0)$。
  - **先把 $\\mathbf{v}$ 单位化！** $\\|\\mathbf{v}\\| = \\sqrt{3^2 + (-4)^2} = 5 \\implies \\hat{\\mathbf{u}} = (\\frac{3}{5}, -\\frac{4}{5})$。
  - 方向导数 $D_{\\hat{\\mathbf{u}}} f(2,1) = (4, 0)\\cdot(\\frac{3}{5}, -\\frac{4}{5}) = \\mathbf{\\frac{12}{5} = 2.4}$；最大上升率 $= \\|\\nabla f(2,1)\\| = \\|(4,0)\\| = \\mathbf{4}$（沿 $+x$ 方向 $(1,0)$）。
`,

  "multivariable:3": `
- **英文核心术语 (\`English Terms\`)**：\`Critical / Stationary point\`（驻点：$\\nabla f = \\mathbf{0}$）· \`Hessian matrix & discriminant\` $D = f_{xx}f_{yy} - (f_{xy})^2$（黑塞行列式判别式）· \`Local minimum / Local maximum / Saddle point\`（局部极小值点 / 局部极大值点 / **鞍点**：像马鞍一样一个方向向上弯、另一个方向向下弯！）。
- **原理彻底讲透**：
  二元函数极值分类**标准三步满分模板**：
  1. **Step 1（联立方程组解所有驻点）**：同时令 $f_x(x,y) = 0$ 且 $f_y(x,y) = 0$（注意消元因式分解时不要随手约掉 $x=0$ 导致漏掉原点驻点！）。
  2. **Step 2（计算二阶黑塞行列式 $D$）**：
     $$
     D(x, y) = \\det\\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{yx} & f_{yy} \\end{pmatrix} = f_{xx} f_{yy} - (f_{xy})^2
     $$
  3. **Step 3（四分支判别口诀）**：
     - **$D > 0$ 且 $f_{xx} > 0$**（碗底朝下，四周全往上翘）$\\implies$ **Local minimum（局部极小值）**；
     - **$D > 0$ 且 $f_{xx} < 0$**（山峰朝上，四周全往下垂）$\\implies$ **Local maximum（局部极大值）**；
     - **$D < 0$**（不用看 $f_{xx}$ 正负！）$\\implies$ **Saddle point（鞍点）**；
     - **$D = 0$** $\\implies$ **Test is inconclusive（二阶判别法失效，需沿不同直线剖面看正负）**。
- **手把手英文例题演练**：*Find and classify all critical points of $f(x, y) = x^3 + y^3 - 3xy$.*
  - $f_x = 3x^2 - 3y = 0 \\implies y = x^2$；代进 $f_y = 3y^2 - 3x = 0 \\implies 3(x^4 - x) = 3x(x^3 - 1) = 0 \\implies x = 0$ 或 $x = 1$。得两个驻点 **$(0, 0)$** 和 **$(1, 1)$**。
  - 二阶偏导：$f_{xx} = 6x,\\ f_{yy} = 6y,\\ f_{xy} = -3 \\implies D(x,y) = 36xy - 9$。
  - 在 $(0, 0)$：$D(0,0) = -9 < 0 \\implies$ **$(0, 0)$ is a saddle point**；
  - 在 $(1, 1)$：$D(1,1) = 36 - 9 = 27 > 0$ 且 $f_{xx}(1,1) = 6 > 0 \\implies$ **$(1, 1)$ is a local minimum**（极小值 $f(1,1) = -1$）。
`,

  "multivariable:4": `
- **英文核心术语 (\`English Terms\`)**：\`Double integral\` $\\iint_D f(x,y)\\,dA$（二重积分）· \`Iterated integral\`（累次积分：由内向外逐层积分，**最外层上下限必须是纯数字常数！**）· \`Reversing the order of integration\`（交换积分次序——**KEATS 官方样卷大题 Q4 必考题型！**）· \`Polar coordinates Jacobian\` $dA = r\\,dr\\,d\\theta$（极坐标面积微元必乘雅可比因子 $r$！）。
- **原理彻底讲透**：
  1. **计算顺序**：$\\int_a^b \\left[\\int_{g_1(x)}^{g_2(x)} f(x,y)\\,dy\\right]dx$ 先算方括号里的内层（对 $y$ 积分，此时把 $x$ 当常数！代完上下限 $y = g_2(x)$ 和 $y = g_1(x)$ 后 $y$ 彻底消失，变成纯 $x$ 函数），再对 $x$ 从常数 $a$ 积到常数 $b$。
  2. **为什么必须会“交换积分次序”（Reversing Order）？**
     像样卷真题 $\\int_0^1 \\int_x^1 e^{y^2}\\,dy\\,dx$，内层 $\\int e^{y^2}\\,dy$ **根本没有初等原函数，死算一百年也积不出来**！但只要**画出积分区域草图交换成 $dx\\,dy$**，内层变成对 $x$ 积常数 $e^{y^2}$，瞬间冒出一个因子 $y$ 凑成 $\\int y e^{y^2}\\,dy$ 秒解！
  3. **圆形/扇形区域转极坐标**：令 $x = r\\cos\\theta,\\ y = r\\sin\\theta,\\ x^2+y^2 = r^2$，**千万别漏面积元里的 $r$：$dx\\,dy = r\\,dr\\,d\\theta$**！
- **手把手英文例题演练**：*Evaluate $\\int_0^1 \\int_x^1 e^{y^2}\\,dy\\,dx$ by reversing the order of integration.*
  - Step 1（写出不等式画三角形区域）：原限为 $0 \\le x \\le 1$ 且 $x \\le y \\le 1$（由直线 $y=x$、顶边 $y=1$ 和左轴 $x=0$ 围成的左上直角三角形）。
  - Step 2（改按水平横条扫描换为 $dx\\,dy$）：外层 $y$ 从最低 $0$ 到最高 $1$；对固定 $y$，横条 $x$ 从左边界 $x = 0$ 穿到斜线右边界 $x = y$！
  - Step 3（先积 $x$ 再换元积 $y$）：
    $$
    \\int_0^1 \\left[\\int_0^y e^{y^2}\\,dx\\right]dy = \\int_0^1 y e^{y^2}\\,dy = \\left[\\frac{1}{2}e^{y^2}\\right]_0^1 = \\mathbf{\\frac{e - 1}{2}}
    $$
`,

  "multivariable:5": `
- **英文核心术语 (\`English Terms\`)**：\`Total differential\` $df = f_x\\,dx + f_y\\,dy$（全微分）· \`First-order linear approximation\`（一阶线性近似）· \`Propagation of measurement error / Worst-case maximum error bound\`（传感器测量误差传递与最大绝对误差上界）。
- **原理彻底讲透**：
  当两个物理测量值从 $(a, b)$ 发生微小偏差 $(\\Delta x, \\Delta y)$ 时，输出量 $f(x, y)$ 的变化量用切平面近似为：
  $$
  \\Delta f \\approx df = f_x(a, b)\\,\\Delta x + f_y(a, b)\\,\\Delta y
  $$
  - **重大审题陷阱（“实际有符号偏差” vs “最大可能误差上界 Maximum possible error”）**：
    如果题目说 $x$ 测大了 $+0.02$、$y$ 测小了 $-0.03$，直接带正负号代上面公式算 $\\Delta f$；
    但如果题目说测量仪器误差范围为 $x = a \\pm \\delta x$、$y = b \\pm \\delta y$（不知道正偏还是负偏），求**最坏情况最大绝对误差（Maximum error bound）**时，两个误差可能同向叠加，**绝不能相减抵消，必须全部加绝对值相加**：
    $$
    |\\Delta f|_{\\max} \\approx |f_x(a, b)|\\,\\delta x + |f_y(a, b)|\\,\\delta y
    $$
    *（幂乘积公式 $Q = k x^m y^n$ 的相对百分比误差秒杀公式：两边取 $\\ln Q = \\ln k + m\\ln x + n\\ln y$ 求微分，立得最大相对误差 **$\\frac{|\\Delta Q|_{\\max}}{|Q|} \\approx |m|\\frac{\\delta x}{|x|} + |n|\\frac{\\delta y}{|y|}$**！例如泊肃叶流量 $Q \\propto r^4 / L$，血管半径测偏 $2\\%$、长度测偏 $1\\%$，流量最大百分比误差高达 $4(2\\%) + 1(1\\%) = \\mathbf{9\\%}$！）*
- **手把手英文例题演练**：*Body Surface Area / Cylinder volume $V = \\pi r^2 h$ is measured at $r = 2.0\\text{ cm} \\pm 0.05\\text{ cm}$ and $h = 10.0\\text{ cm} \\pm 0.1\\text{ cm}$. Estimate the maximum absolute and percentage error in $V$.*
  - $V_0 = \\pi(2^2)(10) = 40\\pi\\text{ cm}^3$；偏导 $V_r = 2\\pi r h = 40\\pi$，$V_h = \\pi r^2 = 4\\pi$。
  - 最大绝对误差 $|\\Delta V|_{\\max} \\approx |40\\pi|(0.05) + |4\\pi|(0.1) = 2.0\\pi + 0.4\\pi = \\mathbf{2.4\\pi \\approx 7.54\\text{ cm}^3}$；
  - 最大相对百分比误差 $= \\frac{2.4\\pi}{40\\pi} = 0.06 = \\mathbf{6\\%}$（用对数口诀核对：$2\\times\\frac{0.05}{2.0} + 1\\times\\frac{0.1}{10.0} = 5\\% + 1\\% = 6\\%$，1 秒验证无误！）。
`
};
