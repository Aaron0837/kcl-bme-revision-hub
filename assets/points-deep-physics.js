/* ==========================================================================
   4CCYB050 Physics — Deep Bilingual Point-by-Point Explanations (All 44 Points)
   ========================================================================== */
window.KCL_DEEP_POINTS = window.KCL_DEEP_POINTS || {};
window.KCL_DEEP_POINTS.physics = {
  // ==================== INTRO: FORCES, UNITS & DIMENSIONS (3 points) ====================
  "intro:0": {
    english: "Vectors, orthogonal resolution & resultant force",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Resultant / Net force\` $\\mathbf{F}_{\\text{net}}$（合力）· \`Orthogonal components\` $(F_x, F_y)$（正交分解分量）· \`Magnitude\` $\\|\\mathbf{F}\\|$（大小）· \`Counter-clockwise angle from +x axis\`（自 $+x$ 轴逆时针方向角）· \`Static equilibrium\` $\\sum\\mathbf{F} = \\mathbf{0}$（静力平衡）。
- **物理原理彻底讲透**：
  力、电场 $\\mathbf{E}$、磁场 $\\mathbf{B}$、动量 $\\mathbf{p}$ 都是**矢量（Vector）**，**绝不能把大小直接相加**！当多个不同方向的力同时作用在关节或电荷上时，唯一零失误通法是**正交分解法（Component Method）**：
  1. 建立直角坐标系，把每个力 $\\mathbf{F}_i$ 投影到 $x$ 轴和 $y$ 轴（**谁挨着夹角 $\\theta$ 谁乘 $\\cos\\theta$，对边乘 $\\sin\\theta$**，并根据箭头指向左/下赋予负号！）；
  2. 分别把所有水平分量相加、所有竖直分量相加：
     $$
     F_x = \\sum_{i=1}^N F_{i,x}, \\qquad F_y = \\sum_{i=1}^N F_{i,y} \\implies |\\mathbf{F}_{\\text{net}}| = \\sqrt{F_x^2 + F_y^2}, \\qquad \\theta = \\text{atan2}(F_y, F_x)
     $$
  - **考场象限大坑**：计算器算 $\\arctan(F_y/F_x)$ 只给 $(-90^\\circ, 90^\\circ)$！若 $F_x < 0$（合力指向左半平面第二、三象限），**必须给计算器算出的角度加上 $180^\\circ$**！
- **手把手英文例题演练**：*Two heads of the deltoid muscle pull on the humerus: $F_1 = 80\\text{ N}$ at $30^\\circ$ above $+x$, and $F_2 = 60\\text{ N}$ at $120^\\circ$ counter-clockwise from $+x$. Find the magnitude and direction of the resultant force.*
  - $F_x = 80\\cos 30^\\circ + 60\\cos 120^\\circ = 69.28 + 60(-0.5) = +39.28\\text{ N}$；
  - $F_y = 80\\sin 30^\\circ + 60\\sin 120^\\circ = 40.0 + 51.96 = +91.96\\text{ N}$；
  - 合力大小 $|\\mathbf{F}| = \\sqrt{39.28^2 + 91.96^2} = \\mathbf{100.0\\text{ N}}$，方向在第一象限 $\\theta = \\arctan(91.96/39.28) = \\mathbf{66.9^\\circ}$ above $+x$。
`
  },

  "intro:1": {
    english: "Newton's laws, free-body diagrams (FBD) & apparent weight",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Free-Body Diagram (FBD)\`（隔离体受力图）· \`Inertial reference frame\`（惯性系）· \`Normal contact force\` $N$（法向支持力 / 体重秤读数即视重 \`Apparent weight\`）· \`Action-reaction pair\`（作用力与反作用力：作用在**两个不同物体**上！）· \`Work-Kinetic Energy Theorem\` $W_{\\text{net}} = \\Delta K$。
- **物理原理彻底讲透**：
  1. **画受力图（FBD）铁律**：用虚线把**唯一一个研究对象**圈出来，**只画外界施加在它身上的力**，绝不能把“它施加给地板的压力”也画在它自己身上！注意支持力 $N = mg$ **并不是**永远成立——在斜面（$N = mg\\cos\\theta$）或竖直加速运动（步态蹬地测力台 Force plate）中，取向上为正：
     $$
     N - mg = m a_y \\implies \\mathbf{N = m(g + a_y)}
     $$
     向上加速（或向下减速制动，$a_y > 0$）时超重 $N > mg$；自由下落 $a_y = -g$ 时完全失重 $N = 0$。
  2. **牛顿第三定律陷阱**：大卡车撞小轿车（或电荷 $+4\\text{ C}$ 吸 $-1\\text{ C}$、平行导线 $I$ 与 $2I$ 互吸），**两物体受到的相互作用力大小永远严格相等、方向相反** $|\mathbf{F}_{1\\to 2}| = |\mathbf{F}_{2\\to 1}|$！小车被撞飞只是因为它的质量 $m$ 小，所以加速度 $a = F/m$ 大！
- **手把手英文例题演练**：*During a vertical jump on a biomechanics force plate, a $70\\text{ kg}$ athlete accelerates upward at $a_y = 4.2\\text{ m/s}^2$. What ground reaction force $N$ does the force plate read?*
  - $N = m(g + a_y) = 70(9.81 + 4.2) = 70(14.01) = \\mathbf{980.7\\text{ N}}$（静止体重仅为 $686.7\\text{ N}$）。
`
  },

  "intro:2": {
    english: "SI base units, dimensional homogeneity & inverse-square scaling",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`SI base units\` ($\\text{kg, m, s, A, K, mol, cd}$) · \`Dimensional analysis / Homogeneity\`（量纲一致性：加减号与等号两边量纲必须相同，指数/三角/对数的括号内部必须**无量纲 Dimensionless**！）· \`Inverse-square law\` $F \\propto 1/r^2$（平方反比律）。
- **物理原理彻底讲透**：
  1. **秒抓公式默写错误的量纲自检术**：考场上不确定时间常数是 $RC$、$L/R$ 还是 $R/L$？查量纲：$R = V/I$，$C = Q/V = (It)/V \\implies RC = t$（秒 $\\checkmark$）！感应电动势 $V = L(I/t) \\implies L/R = (Vt/I)/(V/I) = t$（秒 $\\checkmark$，若是 $R/L$ 单位变成 $\\text{s}^{-1}$ 立马发现写反了！）。
  2. **考场最惨烈的面积/体积单位换算坑（必须连词头一起平方/立方！）**：
     - $1\\text{ mm} = 10^{-3}\\text{ m} \\implies \\mathbf{1\\text{ mm}^2 = (10^{-3}\\text{ m})^2 = 10^{-6}\\text{ m}^2}$，$1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$，$1\\text{ cm}^3 = 1\\text{ mL} = 10^{-6}\\text{ m}^3$！
     - 电子伏特必须换焦耳才能进牛顿/薛定谔方程：**$1\\text{ eV} = 1.602\\times 10^{-19}\\text{ J}$**，$1\\text{ MeV} = 1.602\\times 10^{-13}\\text{ J}$。
  3. **平方反比律（万有引力、点电荷库仑力、点光源/X 射线辐射强度 $I = P/(4\\pi r^2)$）**：距离变为原来的 $3$ 倍，强度降至原来的 **$1/3^2 = 1/9$**（这也是临床放射科远离 X 光源一步剂量骤降的防护金律！）。
- **手把手英文例题演练**：*Find the SI base units of permittivity $\\varepsilon_0$ from Coulomb's law $F = \\frac{q_1 q_2}{4\\pi\\varepsilon_0 r^2}$.*
  - $[\\varepsilon_0] = \\frac{[q]^2}{[F][r]^2} = \\frac{(\\text{A}\\cdot\\text{s})^2}{(\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2})(\\text{m}^2)} = \\mathbf{\\text{kg}^{-1}\\cdot\\text{m}^{-3}\\cdot\\text{s}^4\\cdot\\text{A}^2}$（常用等价单位 $\\text{F/m} = \\text{C}^2\\text{N}^{-1}\\text{m}^{-2}$）。
`
  },

  // ==================== LECTURE 1: REFLECTION, REFRACTION & OPTICAL FIBRES (4 points) ====================
  "refract:0": {
    english: "Law of reflection, plane mirrors & spherical mirror paraxial approximation",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Normal to the surface\`（界面法线——**光学所有角度永远跟法线量，绝不跟镜面量！**）· \`Angle of incidence / reflection\` $\\theta_i = \\theta_r$ · \`Specular vs Diffuse reflection\`（镜面反射 vs 漫反射）· \`Virtual image\`（虚像：反向延长线交点，不能投到屏幕上） vs \`Real image\`（实像：实际光线汇聚，可成像于屏幕/视网膜）。
- **物理原理彻底讲透**：
  1. **审题头号陷阱（掠射角 Grazing Angle）**：如果英文题干说 *"A laser beam strikes a mirror at an angle of $25^\\circ$ **to the mirror surface**"*，千万别写 $\\theta_i = 25^\\circ$！法线垂直于镜面，所以真实入射角是 **$\\theta_i = 90^\\circ - 25^\\circ = 65^\\circ$**！光线偏转总角为 $180^\\circ - 2\\theta_i = 50^\\circ$。
  2. **平面镜成像四性质**：正立（Upright）、等大（$m = +1$）、**虚像（Virtual）**、物距等于像距（像在镜后同等距离处）且左右手性反转。
  3. **球面反射镜近轴焦距**：曲率半径为 $R$ 的凹面镜（Concave mirror，汇聚）焦距 $f = +R/2$；凸面镜（Convex mirror，发散广角视野）焦距 $f = -R/2$，同样满足 $\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}$。
- **手把手英文例题演练**：*If a plane mirror is rotated by angle $\\alpha = 10^\\circ$ while the incident laser beam stays fixed, by what angle does the reflected beam rotate?*
  - 镜面转 $\\alpha$ $\\implies$ 法线跟着转 $\\alpha$ $\\implies$ 入射角增加 $\\alpha$，反射角也相对新法线增加 $\\alpha$，故反射光线相对原方向总共偏转 **$2\\alpha = 20^\\circ$**（光学杠杆微位移传感器原理！）。
`
  },

  "refract:1": {
    english: "Refractive index, Snell's law & wavelength compression in media",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Index of refraction\` $n = c/v \\ge 1$（折射率）· \`Snell's Law\` $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ · \`Optically denser medium\`（光密介质：$n$ 更大，光速更慢）· \`Chromatic dispersion\`（色散：同一玻璃对短波蓝紫光的折射率 $n_{\\text{violet}} > n_{\\text{red}}$，故紫光偏折最厉害！）。
- **物理原理彻底讲透**：
  1. **一束光从空气射入角膜/水（$n_1 < n_2$）时，到底什么变了、什么绝对不变？（MCQ 年年必考！）**
     - **频率 $f$（和光子能量 $E = hf$）绝对不变**！（由光源原子跃迁决定，界面两侧每秒穿过的波峰数必须相等，否则波峰会在界面堆积消失）；
     - **波速变慢**：$v = \\frac{c}{n}$；
     - **介质内波长同比例缩短**：$\\lambda_n = \\frac{v}{f} = \\frac{c/f}{n} = \\mathbf{\\frac{\\lambda_0}{n}}$（薄膜干涉算光程时极重要！）。
  2. **偏折方向一秒口诀**：由 $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$，$n$ 变大则 $\\sin\\theta$ 必须变小——**光疏进光密（$n_1 < n_2$）向法线靠拢（Bends towards the normal，$\theta_2 < \theta_1$）**；**光密进光疏（$n_1 > n_2$）远离法线（Bends away from the normal，$\theta_2 > \theta_1$）**！
- **手把手英文例题演练**：*A $633\\text{ nm}$ He-Ne surgical laser in air ($n_1 = 1.00$) enters vitreous humour ($n_2 = 1.34$) at $40^\\circ$ to the normal. Find the angle of refraction, speed, frequency, and wavelength inside the eye.*
  - $\\sin\\theta_2 = \\frac{1.00}{1.34}\\sin 40^\\circ = 0.4797 \\implies \\theta_2 = \\arcsin(0.4797) = \\mathbf{28.7^\\circ}$；
  - 频率不变 $f = \\frac{3.00\\times 10^8}{633\\times 10^{-9}} = \\mathbf{4.74\\times 10^{14}\\text{ Hz}}$；波速 $v = \\frac{3.00\\times 10^8}{1.34} = \\mathbf{2.24\\times 10^8\\text{ m/s}}$；眼内波长 $\\lambda_2 = \\frac{633\\text{ nm}}{1.34} = \\mathbf{472\\text{ nm}}$。
`
  },

  "refract:2": {
    english: "Critical angle, Total Internal Reflection (TIR) & endoscope Numerical Aperture (NA)",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Critical angle\` $\\theta_c$（临界角）· \`Total Internal Reflection (TIR)\`（全内反射：100% 能量无损反射！）· \`Step-index optical fibre\`（阶跃光纤：高折射率纤芯 \`Core\` $n_1 >$ 低折射率包层 \`Cladding\` $n_2$）· \`Acceptance half-angle\` $\\theta_{\\max}$ & \`Numerical Aperture (NA)\`（最大接收半角与数值孔径）。
- **物理原理彻底讲透**：
  1. **全反射发生的两个缺一不可的前提条件**：① 光**必须从光密射向光疏介质（$n_1 > n_2$）**（从空气进水永远不可能发生全反射！）；② 入射角**大于临界角 $\\theta_i > \\theta_c$**，其中在临界状态折射角刚好贴着界面擦过 $\\theta_2 = 90^\\circ$：
     $$
     n_1\\sin\\theta_c = n_2\\sin 90^\\circ = n_2 \\implies \\mathbf{\\theta_c = \\arcsin\\!\\left(\\frac{n_2}{n_1}\\right)}
     $$
  2. **医用内窥镜光纤数值孔径 \`NA\` 三步推导结论（必背！）**：
     外部介质折射率 $n_0$（空气 $1.00$，体液 $1.33$）中的光线以入射角 $\\theta_{\\max}$ 从端面射入纤芯 $n_1$（折射角 $r_{\\max} = 90^\\circ - \\theta_c$），为保证打到侧壁时发生全反射，由端面斯涅尔定律 + $\\sin(90^\\circ - \\theta_c) = \\cos\\theta_c = \\sqrt{1 - (n_2/n_1)^2}$ 得：
     $$
     \\mathbf{\\text{NA} = n_0\\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2}} \\implies \\theta_{\\max} = \\arcsin\\!\\left(\\frac{\\sqrt{n_1^2 - n_2^2}}{n_0}\\right)
     $$
     *（为什么裸光纤纤芯外面必须裹一层低折射率包层 Cladding？如果不裹包层，多根光纤束紧贴接触或沾上油脂血迹时，侧壁折射率变大破坏 TIR 导致漏光串扰！）*
- **手把手英文例题演练**：*An endoscope fibre has core $n_1 = 1.55$ and cladding $n_2 = 1.45$. Find $\\theta_c$, $\\text{NA}$, and $\\theta_{\\max}$ in air ($n_0 = 1.00$).*
  - $\\theta_c = \\arcsin(1.45/1.55) = \\mathbf{69.3^\\circ}$；$\\text{NA} = \\sqrt{1.55^2 - 1.45^2} = \\sqrt{0.300} = \\mathbf{0.548}$；$\\theta_{\\max} = \\arcsin(0.548) = \\mathbf{33.2^\\circ}$。
`
  },

  "refract:3": {
    english: "Apparent depth & paraxial flat-interface refraction",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Real depth\` $d_{\\text{real}}$（真实深度）· \`Apparent depth\` $d_{\\text{app}}$（视深——眼睛逆着折射光线反向延长看到的虚像深度）· \`Paraxial / Small-angle approximation\` $\\tan\\theta \\approx \\sin\\theta \\approx \\theta$（近轴小角度近似）。
- **物理原理彻底讲透**：
  从正上方（近轴小角度 $\\theta_1, \\theta_2 \\ll 1\\text{ rad}$）观察浸在组织液/水底（$n_{\\text{obj}}$）深度为 $d_{\\text{real}}$ 的异物，光线从液体射向观察者所在介质（$n_{\\text{obs}}$，空气为 $1$）时远离法线张开，人脑以为光走直线，把光线反向延长交于更浅的虚像点 $d_{\\text{app}}$。利用水平半宽 $x = d_{\\text{real}}\\tan\\theta_1 = d_{\\text{app}}\\tan\\theta_2$ 与小角度 $\\tan\\theta \\approx \\sin\\theta$：
  $$
  \\frac{d_{\\text{app}}}{d_{\\text{real}}} = \\frac{\\tan\\theta_1}{\\tan\\theta_2} \\approx \\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{n_{\\text{obs}}}{n_{\\text{obj}}} \\implies \\mathbf{d_{\\text{app}} = d_{\\text{real}} \\cdot \\frac{n_{\\text{obs}}}{n_{\\text{obj}}}}
  $$
  - 从空气（$n_{\\text{obs}}=1$）看水下（$n_{\\text{obj}}=1.33$）：$d_{\\text{app}} = d_{\\text{real}}/1.33 < d_{\\text{real}}$（**看起来变浅了 25%**！）；反之鱼从水下看岸上的人看起来变高变远了。
- **手把手英文例题演练**：*Microscope focus tracks a cell under a $1.50\\text{ mm}$ thick glass coverslip ($n = 1.50$) viewed from air ($n = 1.00$). What is the apparent depth of the cell below the top surface?*
  - $d_{\\text{app}} = 1.50\\text{ mm} \\times \\frac{1.00}{1.50} = \\mathbf{1.00\\text{ mm}}$（镜头表观下移距离比实际厚度少 $0.50\\text{ mm}$！）。
`
  },

  // ==================== LECTURE 2: THIN LENSES & THE HUMAN EYE (4 points) ====================
  "lens:0": {
    english: "Gaussian thin-lens equation, lateral magnification & Real-is-Positive sign convention",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Converging / Convex / Biconvex lens\`（汇聚凸透镜：$f > 0$）· \`Diverging / Concave lens\`（发散凹透镜：**$f < 0$，代入前必加负号！**）· \`Object distance\` $u$ · \`Image distance\` $v$ · \`Lateral magnification\` $m = h_i/h_o = -v/u$（横向放大率）。
- **物理原理彻底讲透**：
  **把“实正虚负（Real-is-Positive）”符号法则一次性钉死，做透镜题永不翻车**：
  $$
  \\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}, \\qquad m = \\frac{h_i}{h_o} = -\\frac{v}{u}
  $$
  1. **焦距 $f$**：凸透镜（汇聚）**$f > 0$**；凹透镜（发散）**$f < 0$**；
  2. **物距 $u$**：普通实物永远 **$u > 0$**；
  3. **像距 $v$（算出正负直接决定像的虚实与位置！）**：
     - **$v > 0$ $\\iff$ 实像（Real image）**，位于透镜**出射对侧**（能投在屏幕/视网膜上），此时 $m = -v/u < 0$ 必为**倒立（Inverted）**！
     - **$v < 0$ $\\iff$ 虚像（Virtual image）**，位于透镜与实物**同一侧**（光屏接不到，只能隔着透镜用眼看），此时 $m = -v/u > 0$ 必为**正立（Upright / Erect）**！
  4. **放大大小只看绝对值 $|m|$**：$|m| > 1$ 放大（Magnified），$|m| < 1$ 缩小（Diminished），$|m| = 1$ 等大（当 $u = 2f$ 时 $v = 2f,\\ m = -1$）。
- **手把手英文例题演练**：*An object of height $2.0\\text{ cm}$ is placed $12\\text{ cm}$ in front of a diverging lens of focal length $24\\text{ cm}$. Find the image position, height, and nature.*
  - **发散凹透镜先给焦距加负号 $f = -24\\text{ cm}$**！$u = +12\\text{ cm}$：
    $$
    \\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{1}{-24} - \\frac{1}{12} = -\\frac{3}{24} = -\\frac{1}{8} \\implies \\mathbf{v = -8.0\\text{ cm}}
    $$
  - $m = -\\frac{v}{u} = -\\frac{-8.0}{12} = +\\frac{2}{3} \\implies h_i = m h_o = +\\mathbf{1.33\\text{ cm}}$。性质：**Virtual ($v<0$), upright ($m>0$), diminished ($|m|<1$)**，位于透镜前方同侧 $8.0\\text{ cm}$ 处！（注意：发散单透镜对任何实物**永远只成正立缩小的虚像**！）
`
  },

  "lens:1": {
    english: "Three principal rays & the 5 canonical convex-lens imaging regimes",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Principal axis\`（主光轴）· \`Optical centre\` $O$（光心）· \`Principal focus / Focal point\` $F$（焦点）· \`Ray diagram\`（光路作图题）。
- **物理原理彻底讲透**：
  1. **画光路图只需从物体顶端射出“三条黄金主光线”中的任意两条找交点**：
     - **Ray 1（平行进 $\\to$ 过焦出）**：平行于主光轴入射，折射后穿过对侧焦点 $F'$（凹透镜则是反向延长线过入射侧焦点）；
     - **Ray 2（过光心 $\\to$ 直线穿）**：穿过薄透镜正中心 $O$，不发生偏折沿直线穿过；
     - **Ray 3（过焦进 $\\to$ 平行出）**：穿过入射侧焦点 $F$ 入射，折射后平行于主光轴射出。
  2. **凸透镜（$f > 0$）实物从远推近的 5 个档位全景图（闭眼能背！）**：
     - $u > 2f$（照相机/人眼看景）：$f < v < 2f$，**倒立、缩小、实像**；
     - $u = 2f$（等大对称点）：$v = 2f$，**倒立、等大、实像**；
     - $f < u < 2f$（投影仪/显微镜物镜 Objective！）：$v > 2f$，**倒立、放大、实像**；
     - $u = f$（手电筒准直）：$v \\to \\infty$，出射平行光束，不成像；
     - **$u < f$（放大镜 Magnifying glass / 显微镜目镜 Eyepiece！）**：$v < 0$，**正立、放大、虚像**！
- **手把手英文例题演练**：*Where must a slide be placed relative to a microscope objective lens of $f = 4.0\\text{ mm}$ to form a real image magnified by $25\\times$?*
  - 实像必倒立，故放大率代负号 **$m = -25 = -v/u \\implies v = 25u$**！
  - 代入薄透镜公式：$\\frac{1}{u} + \\frac{1}{25u} = \\frac{26}{25u} = \\frac{1}{4.0} \\implies u = \\frac{104}{25} = \\mathbf{4.16\\text{ mm}}$（刚好在 $f$ 和 $2f$ 之间且紧贴焦点外侧！）。
`
  },

  "lens:2": {
    english: "Optical power (Dioptres), accommodation, myopia & hyperopia correction",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Optical / Refractive power\` $P = 1/f$（屈光度/光焦度，单位 \`Dioptre, D\` $= \\text{m}^{-1}$，**$f$ 必须先化成米 m！**）· \`Ciliary muscle accommodation\`（睫状肌调节晶状体曲率）· \`Far point\`（远点：正常眼 $\\infty$）· \`Near point\`（近点：正常青年约 $25\\text{ cm}$）· \`Myopia / Short-sightedness\`（近视）· \`Hyperopia / Long-sightedness\`（远视）。
- **物理原理彻底讲透**：
  **配眼镜计算唯一核心原理（KCL 每年必考计算题！）**：
  **眼镜镜片的作用，就是把病人“看不清的目标位置 $u$”，先成一幅虚像（$v < 0$！）恰好投射到病人裸眼自己能看清的“远点”或“近点”上！**（注意：若题目给出眼镜距角膜间距 $d_{\\text{gap}} = 2\\text{ cm}$，所有距离必须以**镜片**为基准扣除这 $2\\text{ cm}$！）
  1. **近视眼（Myopia）**：眼球过长或角膜屈光太强，平行远光汇聚在**视网膜前方**，最远只能看清有限远点 $d_{\\text{far}}$（如 $80\\text{ cm}$）。
     - 矫正：要把无穷远物体（$u = \\infty$）成虚像在远点处（$v = -(d_{\\text{far}} - d_{\\text{gap}})$）$\\implies \\frac{1}{f} = \\frac{1}{\\infty} + \\frac{1}{-d_{\\text{far}}} \\implies \\mathbf{f = -d_{\\text{far}} < 0}$（用**负屈光度凹透镜 Diverging lens**！）。
  2. **远视眼（Hyperopia / 老花 Presbyopia）**：眼球过短或屈光不足，近光汇聚在**视网膜后方**，最近只能看清较远的近点 $d_{\\text{near}} > 25\\text{ cm}$（如 $75\\text{ cm}$）。
     - 矫正：要把正常阅读距离的书（$u = 0.25\\text{ m} - d_{\\text{gap}}$）成虚像在病人的裸眼近点（**$v = -(d_{\\text{near}} - d_{\\text{gap}}) < 0$，千万别漏负号！**）$\\implies \\mathbf{P = \\frac{1}{u} + \\frac{1}{v} > 0}$（用**正屈光度凸透镜 Converging lens**！）。
- **手把手英文例题演练**：*A hyperopic patient has a near point of $100\\text{ cm}$ from the eye. Calculate the contact lens power (in Dioptres) needed to read comfortably at $25\\text{ cm}$.*
  - 隐形眼镜紧贴角膜 $d_{\\text{gap}} = 0$。实物书本在 $u = +0.25\\text{ m}$，必须成**同侧虚像**在病人近点 **$v = -1.00\\text{ m}$**：
    $$
    P = \\frac{1}{f} = \\frac{1}{0.25\\text{ m}} + \\frac{1}{-1.00\\text{ m}} = 4.00 - 1.00 = \\mathbf{+3.00\\text{ D}}
    $$
`
  },

  "lens:3": {
    english: "Contact lens combinations & two-lens compound optical Microscope",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Thin lenses in contact\`（紧贴透镜组 $P_{\\text{eq}} = P_1 + P_2$）· \`Compound microscope\`（复式显微镜：短焦物镜 \`Objective\` $f_o$ + 目镜 \`Eyepiece\` $f_e$）· \`Tube separation\` $L$（两镜间距）· \`Intermediate image\`（中间像）。
- **物理原理彻底讲透**：
  1. **紧贴双透镜组**：当两片薄透镜紧挨在一起（间距 $d \\approx 0$）时，光焦度直接代数相加：**$P_{\\text{total}} = P_1 + P_2 \\iff \\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2}$**（人眼角膜约 $+40\\text{ D}$ $+$ 晶状体约 $+20\\text{ D} \\approx +60\\text{ D}$！）。
  2. **相隔距离 $L$ 的双透镜系统（复式生物显微镜）通用接力接棒法**：
     - **第一棒（物镜 Lens 1）**：单独用 $\\frac{1}{u_1} + \\frac{1}{v_1} = \\frac{1}{f_1}$ 算出中间像距 $v_1$ 和第一级放大率 $m_1 = -v_1/u_1$；
     - **接力换算（最关键一步！）**：第一片透镜成的像就是第二片透镜的“物”，故第二片透镜的物距为 **$u_2 = L - v_1$**！（若 $v_1 < L$ 则 $u_2 > 0$ 为实物；若 $v_1 > L$ 光线还没来得及汇聚就被第二镜截住，则 $u_2 < 0$ 为虚物，公式照样精确成立！）；
     - **第二棒（目镜 Lens 2）**：用 $\\frac{1}{u_2} + \\frac{1}{v_2} = \\frac{1}{f_2}$ 算最终像 $v_2$ 与 $m_2 = -v_2/u_2$，**系统总横向放大率是相乘（绝不是相加！）：$M_{\\text{total}} = m_1 \\times m_2$**！
- **手把手英文例题演练**：*Two converging lenses ($f_1 = 10\\text{ cm}$, $f_2 = 20\\text{ cm}$) are separated by $L = 35\\text{ cm}$. An object sits $u_1 = 15\\text{ cm}$ in front of Lens 1. Find the final image and total magnification.*
  - Lens 1：$\\frac{1}{v_1} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30} \\implies v_1 = +30\\text{ cm}$，$m_1 = -\\frac{30}{15} = -2$。
  - 接力物距：$u_2 = L - v_1 = 35 - 30 = +5.0\\text{ cm}$（落在 $f_2 = 20\\text{ cm}$ 焦点以内，目镜作放大镜！）。
  - Lens 2：$\\frac{1}{v_2} = \\frac{1}{20} - \\frac{1}{5} = -\\frac{3}{20} \\implies v_2 = \\mathbf{-6.67\\text{ cm}}$（Lens 2 前方虚像），$m_2 = -\\frac{-20/3}{5} = +\\frac{4}{3}$。
  - 总放大率 $M = m_1 m_2 = (-2)(+\\frac{4}{3}) = \\mathbf{-2.67}$（倒立放大 $2.67$ 倍的虚像）。
`
  },

  // ==================== LECTURE 3: WAVE OPTICS & INTERFERENCE (4 points) ====================
  "wave:0": {
    english: "Travelling harmonic wave equation, wavenumber k & propagation direction",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Transverse vs Longitudinal wave\`（横波如光波 vs 纵波如医用超声波 Ultrasound）· \`Wavenumber\` $k = 2\\pi/\\lambda$ ($\text{rad/m}$, 波数：每米包含多少弧度空间相位) · \`Angular frequency\` $\\omega = 2\\pi f$ ($\text{rad/s}$) · \`Phase velocity\` $v = f\\lambda = \\omega/k$。
- **物理原理彻底讲透**：
  一维简谐行波函数 $y(x, t) = A\\cos(kx \\mp \\omega t + \\phi_0)$ 中藏着**三个一秒读出全部物理参数的密码**：
  1. $x$ 前面的系数就是**波数 $k = \\frac{2\\pi}{\\lambda} \\implies \\lambda = \\frac{2\\pi}{k}$**；
  2. $t$ 前面的系数绝对值就是**角频率 $\\omega = 2\\pi f = \\frac{2\\pi}{T} \\implies f = \\frac{\\omega}{2\\pi}$**；
  3. **传播方向看 $kx$ 与 $\\omega t$ 的正负号是否相反**：令波峰相位 $kx - \\omega t = \\text{const} \\implies x = \\frac{\\omega}{k}t + \\text{const}$，随 $t$ 增大 $x$ 增大——因此 **\`kx - ωt\`（异号）代表向 $+x$ 正方向传播**；**\`kx + ωt\`（同号）代表向 $-x$ 负方向传播**！相速度直接拿系数相除：$v = \\frac{\\omega}{k}$！
- **手把手英文例题演练**：*An ultrasound pressure wave in tissue is $p(x,t) = 50\\cos(4000\\pi x + 6.0\\times 10^6\\pi t)\\text{ Pa}$ ($x$ in m, $t$ in s). Find $\\lambda$, $f$, speed $v$, and propagation direction.*
  - $k = 4000\\pi\\text{ rad/m} \\implies \\lambda = \\frac{2\\pi}{4000\\pi} = \\mathbf{0.50\\text{ mm}}$；$\\omega = 6.0\\times 10^6\\pi\\text{ rad/s} \\implies f = \\frac{\\omega}{2\\pi} = \\mathbf{3.0\\text{ MHz}}$；
  - 波速 $v = \\frac{\\omega}{k} = \\frac{6.0\\times 10^6\\pi}{4000\\pi} = \\mathbf{1500\\text{ m/s}}$（人体软组织标准声速！），因中间为 \`$+$\` 同号，沿 **$-x$ 方向**传播。
`
  },

  "wave:1": {
    english: "Superposition, coherence, optical path difference & resultant intensity",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Coherent sources\`（相干光源：频率严格相同且相位差恒定！）· \`Path difference\` $\\Delta r$（几何路程差）· \`Phase difference\` $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta r$（相位差）· \`Constructive vs Destructive interference\`（相长干涉亮纹 vs 相消干涉暗纹）。
- **物理原理彻底讲透**：
  1. **路程差与相位差的换算尺**：差 $1$ 个完整波长 $\\lambda$ 刚好差一圈相位 $2\\pi\\text{ rad}$：
     - **相长干涉（Constructive，波峰叠波峰）**：$\\Delta r = m\\lambda \\iff \\Delta\\phi = 2m\\pi$（$m = 0, \\pm 1, \\pm 2, \\dots$）；
     - **相消干涉（Destructive，波峰抵消波谷）**：$\\Delta r = \\left(m + \\frac{1}{2}\\right)\\lambda \\iff \\Delta\\phi = (2m + 1)\\pi$。
  2. **合光强不等于光强简单相加！（能量重分布黄金公式）**：
     光强 $I \\propto E_0^2$（正比于电场振幅的**平方**！）。当两束等强相干光 $I_1 = I_2 = I_0$ 叠加时：
     $$
     I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\Delta\\phi \\xrightarrow{I_1=I_2=I_0} 2I_0(1 + \\cos\\Delta\\phi) = \\mathbf{4I_0\\cos^2\\!\\left(\\frac{\\Delta\\phi}{2}\\right)}
     $$
     看清楚：亮纹中心最大光强是 **$4I_0$（4 倍，绝不是 $2I_0$！）**，因为振幅加倍 $2E_0$ 平方后变 $4$ 倍；暗纹处为 $0$，空间平均光强恰为 $2I_0$，完美遵守能量守恒！（若用两个普通独立手电筒非相干照射，$\\Delta\\phi$ 随机高速跳变，$\\langle\\cos\\Delta\\phi\\rangle = 0$，才退化为 $I = 2I_0$ 无条纹）。
- **手把手英文例题演练**：*Two coherent beams each of intensity $I_0$ meet with a path difference of $\\lambda / 6$. Find the resultant intensity in terms of $I_0$.*
  - $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\left(\\frac{\\lambda}{6}\\right) = \\frac{\\pi}{3}$；代入得 $I = 4I_0\\cos^2\\!\\left(\\frac{\\pi}{6}\\right) = 4I_0\\left(\\frac{\\sqrt{3}}{2}\\right)^2 = \\mathbf{3I_0}$。
`
  },

  "wave:2": {
    english: "Young's double-slit fringes, single-slit diffraction & Rayleigh resolution limit",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Young's double-slit interference\`（杨氏双缝干涉：缝距 $d$）· \`Fringe spacing\` $\\Delta y = \\frac{\\lambda L}{d}$（相邻条纹间距）· \`Single-slit Fraunhofer diffraction\`（单缝夫琅禾费衍射：缝宽 $a$）· \`Diffraction grating\` $d\\sin\\theta = m\\lambda$ · \`Rayleigh criterion\` $\\theta_{\\min} = \\frac{1.22\\lambda}{D}$（圆孔瑞利分辨极限角）。
- **物理原理彻底讲透**：
  **千万别把“双缝公式（给亮纹！）”和“单缝公式（给暗纹！）”记串了！**
  1. **杨氏双缝干涉**（两缝间距 $d$，屏距 $L \\gg d$，小角度 $\\sin\\theta \\approx \\tan\\theta = y/L$）：
     - **亮纹（Bright maxima）**：$d\\sin\\theta = m\\lambda \\implies y_m = \\frac{m\\lambda L}{d}$（$m = 0, \\pm 1, \\pm 2\\dots$），所有亮纹**等间距** $\\Delta y = \\frac{\\lambda L}{d}$；
     - **暗纹（Dark minima）**：$d\\sin\\theta = \\left(m + \\frac{1}{2}\\right)\\lambda$。
  2. **单缝衍射**（单条缝自身宽度为 $a$，把缝上下对半拆成成对相消光源推得）：
     - **$a\\sin\\theta = m\\lambda$（$m = \\pm 1, \\pm 2\\dots$，注意 $m \\ne 0$！）给出的是【暗纹 Dark minima】**！
     - 因此第 $+1$ 暗纹与第 $-1$ 暗纹之间的**中央主极大亮斑宽度是普通旁瓣的两倍宽**：$W_{\\text{central}} = \\mathbf{\\frac{2\\lambda L}{a}}$！而且缝越窄（$a \\downarrow$），衍射展宽反而**越宽**！
  3. **瞳孔/显微镜圆孔瑞利判据**：恰能分辨两个相邻物点的最小张角 $\\theta_{\\min} = \\frac{1.22\\lambda}{D}$（在折射率 $n$ 介质中波长缩短为 $\\lambda/n$，故油浸物镜和短波电子显微镜能大幅提升分辨率！）。
- **手把手英文例题演练**：*Green light ($\\lambda = 540\\text{ nm}$) passes through a double slit ($d = 0.30\\text{ mm}$) onto a screen $L = 1.5\\text{ m}$ away. Find the fringe spacing $\\Delta y$.*
  - 统一化为米：$\\Delta y = \\frac{(540\\times 10^{-9}\\text{ m})(1.5\\text{ m})}{0.30\\times 10^{-3}\\text{ m}} = 2.7\\times 10^{-3}\\text{ m} = \\mathbf{2.7\\text{ mm}}$。
`
  },

  "wave:3": {
    english: "Thin-film interference, half-wave reflection phase shift & Malus's polarization law",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Anti-reflection (AR) coating\`（内窥镜/眼镜增透减反镀膜）· \`Reflection phase reversal / Half-wave loss\`（反射半波损失 $\\pi$ 相移）· \`Linear polarization\`（线偏振）· \`Malus's Law\` $I = I_0\\cos^2\\alpha$（马吕斯定律）。
- **物理原理彻底讲透**：
  1. **薄膜干涉零失误“三步判相法”（90% 学生漏算反射跳变！）**：
     一束真空波长 $\\lambda_0$ 的光垂直照射厚度为 $t$、折射率为 $n_{\\text{film}}$ 的薄膜，上下表面两束反射光的几何往返路程是 $2t$，在膜内波长缩短为 $\\lambda_{\\text{film}} = \\lambda_0/n_{\\text{film}}$（等价于**光程差 $\\text{OPD} = 2 n_{\\text{film}} t$**），**但必须先查上下两个界面的反射有没有 $\\pi$ 相移（$\\lambda/2$ 半波损失）**：
     - **反射相移铁律**：光从**低 $n$ 撞向高 $n$ 界面**反射时，相位突变 $\\pi$（多出半个波长）；从**高 $n$ 撞向低 $n$ 界面**反射时，**零相移（$0$）**！
     - **Case A（两次反射同有或同无 $\\pi$ 相移，如空气 $1.0 \\to$ $\\text{MgF}_2$ 镀膜 $1.38 \\to$ 玻璃镜片 $1.52$，两次全是从小 $n$ 撞大 $n$！$\\pi - \\pi = 0$ 抵消！）**：
       相长增强 $2 n_{\\text{film}} t = m\\lambda_0$；**增透消反（反射相消）$2 n_{\\text{film}} t = (m + \\frac{1}{2})\\lambda_0 \\implies$ 最薄镀膜厚度 $t_{\\min} = \\frac{\\lambda_0}{4 n_{\\text{film}}}$**！
     - **Case B（只有一次反射有 $\\pi$ 相移，如空气 $1.0 \\to$ 肥皂膜 $1.33 \\to$ 空气 $1.0$！）**：条件彻底反转！相长亮色变成 $2 n_{\\text{film}} t = (m + \\frac{1}{2})\\lambda_0$，相消变暗（极薄处 $t\\to 0$ 发黑！）变成 $2 n_{\\text{film}} t = m\\lambda_0$！
  2. **偏振片两级法则**：**自然非偏振光**穿过第一块起偏器后光强**先砍半 $I_1 = \\frac{1}{2}I_{\\text{unpol}}$**；已偏振光再穿过夹角为 $\\alpha$ 的检偏器才套马吕斯定律 **$I_2 = I_1\\cos^2\\alpha$**！
- **手把手英文例题演练**：*Find the minimum thickness of an $\\text{MgF}_2$ coating ($n = 1.38$) on a glass endoscope lens ($n = 1.52$) to eliminate reflection at $\\lambda_0 = 552\\text{ nm}$ in air.*
  - $1.00 < 1.38 < 1.52$（上下表面均有 $\\pi$ 反射相移，相互抵消），反射相消取 $m=0$：$t_{\\min} = \\frac{\\lambda_0}{4n} = \\frac{552\\text{ nm}}{4 \\times 1.38} = \\mathbf{100\\text{ nm}}$。
`
  },

  // ==================== LECTURE 4: ELECTROSTATIC & MAGNETIC FORCES/FIELDS (4 points) ====================
  "fields:0": {
    english: "Coulomb's Law, electric field vector superposition & electric dipoles",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Coulomb's Law\`（库仑定律）· \`Permittivity of free space\` $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$ ($k_e = \\frac{1}{4\\pi\\varepsilon_0} = 8.988\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$) · \`Electric field strength\` $\\mathbf{E} = \\mathbf{F}/q_{\\text{test}}$（电场强度，单位 $\\text{N/C} = \\text{V/m}$）· \`Electric dipole moment\` $\\mathbf{p} = q\\mathbf{d}$（电偶极矩：**方向从负电荷 $-q$ 指向正电荷 $+q$**！心电图心脏等效电偶极子核心！）。
- **物理原理彻底讲透**：
  1. **算库仑力与电场绝对不乱符号的“大小方向分离法”**：
     - 第一步：**全部代电荷绝对值**算纯大小：$|\mathbf{F}| = k_e\\frac{|q_1||q_2|}{r^2}$，$|\mathbf{E}| = k_e\\frac{|Q|}{r^2}$；
     - 第二步：**画图人工定方向矢量**——同种电荷相斥、异种电荷相吸；正源电荷 $+Q$ 的电场线向四周发散（Away from $+Q$），负源电荷 $-Q$ 的电场线向内汇聚（Towards $-Q$）！
     - 第三步：试探电荷 $q$ 在外场 $\\mathbf{E}$ 中受力 $\\mathbf{F} = q\\mathbf{E}$：**正电荷顺着 $\\mathbf{E}$ 跑，负电荷（电子 $-e$）逆着 $\\mathbf{E}$ 跑**！（注意外场 $\\mathbf{E}$ 由源电荷决定，跟放不放试探电荷 $q$ 无关！）。
- **手把手英文例题演练**：*Charge $q_1 = +4.0\\ \\mu\\text{C}$ sits at $x = 0$ and $q_2 = -9.0\\ \\mu\\text{C}$ sits at $x = 1.0\\text{ m}$. Where on the $x$-axis is the net electric field zero?*
  - 夹在中间 $(0 < x < 1)$ 时 $+q_1$ 向右推、$-q_2$ 也向右吸，同向不可能抵消！右侧 $|q_2| > |q_1|$ 更近也抵消不了，故零点必在 **\`q_1\` 左侧负半轴 $x = -d$（$d > 0$）**！
  - 令 $|\mathbf{E}_1| = |\mathbf{E}_2|$：$\\frac{k_e(4)}{d^2} = \\frac{k_e(9)}{(d + 1)^2} \\implies \\frac{2}{d} = \\frac{3}{d + 1} \\implies 2d + 2 = 3d \\implies d = 2.0\\text{ m}$，即在 **$\mathbf{x = -2.0\text{ m}}$** 处 $\\mathbf{E} = \\mathbf{0}$！
`
  },

  "fields:1": {
    english: "Electric potential V, potential energy U, electron-volts & E = -grad V",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Electric potential\` $V$（电势/电位，**标量**，单位 $\\text{V} = \\text{J/C}$）vs \`Electrostatic potential energy\` $U = qV$（电势能，单位 $\\text{J}$ 或 $\\text{eV}$）· \`Equipotential surface\`（等势面：处处垂直于电场线！沿等势面移动电荷做功恒为 $0$）。
- **物理原理彻底讲透**：
  **彻底分清矢量 $\\mathbf{E}$（$1/r^2$）与标量 $V$（$1/r$）的天壤之别（KEATS PC4 & MCQ 最高频考点！）**：
  1. **电势 $V$ 是纯标量，必须连同源电荷的正负号直接代数相加**（绝对不要分解 $x,y$ 分量！）：
     $$
     V = \\sum_i \\frac{q_i}{4\\pi\\varepsilon_0 r_i}, \\qquad U = q_{\\text{test}} V, \\qquad W_{\\text{field}} = -\\Delta U = -q(V_f - V_i)
     $$
     **经典陷阱**：两个等量异号电荷 $+q, -q$ 连线中点处，两电势 $+kq/r + (-kq/r) = \\mathbf{0}$（**$V = 0$**），但两电场同指 $-q$ 叠加为 $2kq/r^2 \\ne 0$（**$V=0$ 绝不意味着 $\\mathbf{E}=\\mathbf{0}$**！反之导体球内部 $\\mathbf{E}=\\mathbf{0}$，电势却是恒定非零常数 $V = kQ/R$！）。
  2. **电场永远指向电势降低最快的方向（带负号！）**：$\\mathbf{E} = -\\nabla V$（匀强板间 $E = |\\Delta V|/d$）。正电荷顺电场走电势降、电势能降；**电子（$q = -e$）逆着电场往高电势（阳极 $+V$）加速冲，电势升高 $\\Delta V > 0$，但因为乘了负电荷 $-e$，电势能 $\\Delta U = (-e)\\Delta V < 0$ 依然减小并转化为动能 $K = e|\\Delta V|$**！
- **手把手英文例题演练**：*An electron is accelerated from rest from a cathode at $0\\text{ V}$ to an X-ray anode at $+50\\text{ kV}$. Find $\\Delta U$ and final kinetic energy $K$ in $\\text{keV}$ and Joules.*
  - $\\Delta U = (-e)(+50\\text{ kV}) = \\mathbf{-50\\text{ keV}}$；动能增加 $K = -\\Delta U = \\mathbf{+50\\text{ keV}} = 5.0\\times 10^4 \\times 1.602\\times 10^{-19}\\text{ J} = \\mathbf{8.01\\times 10^{-15}\\text{ J}}$。
`
  },

  "fields:2": {
    english: "Lorentz magnetic force, cyclotron orbits & crossed-field velocity selector",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Lorentz force\` $\\mathbf{F} = q(\\mathbf{E} + \\mathbf{v}\\times\\mathbf{B})$ · \`Cyclotron radius\` $r = \\frac{mv_\\perp}{|q|B}$ · \`Cyclotron period\` $T = \\frac{2\\pi m}{|q|B}$ · \`Velocity selector\` $v = E/B$（正交电磁场速度选择器）。
- **物理原理彻底讲透**：
  1. **纯磁场永不做功定理**：磁洛伦兹力 $\\mathbf{F}_B = q(\\mathbf{v}\\times\\mathbf{B})$ 大小 $|q|vB\\sin\\theta$，方向**永远垂直于瞬时速度 $\\mathbf{v}$**！因此瞬时功率 $P = \\mathbf{F}_B\\cdot\\mathbf{v} = 0$——**纯静磁场只改变带电粒子的运动方向，永远不改变速率 $v$ 和动能 $K$**！（当 $\\mathbf{v} \\parallel \\mathbf{B}$ 即 $\\theta = 0^\\circ$ 或 $180^\\circ$ 时，磁力直接等于 **$0$**！）。
  2. **右手定则防负电荷翻车铁律**：右手四指沿速度 $\\mathbf{v}$ 弯向磁场 $\\mathbf{B}$，大拇指给出的是**正电荷（$+q$，质子/$\\alpha$ 粒子）**受力方向；**如果题目给的是电子（$q = -e < 0$），必须把大拇指反向 $180^\\circ$**！
  3. **圆周运动与速度选择器**：当 $\\mathbf{v}\\perp\\mathbf{B}$ 时，$|q|vB = \\frac{mv^2}{r} \\implies r = \\frac{mv}{|q|B}$；若同时加上反向平衡电场使粒子沿直线不偏转：$|q|E = |q|vB \\implies \\mathbf{v = E/B}$（与粒子质量、电量甚至正负号都无关！）。
- **手把手英文例题演练**：*A proton ($m_p = 1.67\\times 10^{-27}\\text{ kg},\\ q = +e$) moves east ($+x$) at $2.0\\times 10^6\\text{ m/s}$ into a $0.50\\text{ T}$ magnetic field pointing into the page ($-z$). Find the initial magnetic force vector and orbit radius.*
  - $\\mathbf{v}\\times\\mathbf{B} = (+\\hat{\\mathbf{i}})\\times(-\\hat{\\mathbf{k}}) = +\\hat{\\mathbf{j}}$（向上/北），质子带正电不反向：$|\mathbf{F}| = (1.602\\times 10^{-19})(2.0\\times 10^6)(0.50) = \\mathbf{1.60\\times 10^{-13}\\text{ N}}$ along $+\\hat{\\mathbf{j}}$；半径 $r = \\frac{(1.67\\times 10^{-27})(2.0\\times 10^6)}{(1.602\\times 10^{-19})(0.50)} = \\mathbf{4.17\\times 10^{-2}\\text{ m} = 4.17\\text{ cm}}$。
`
  },

  "fields:3": {
    english: "Electromagnetic waves, E/B amplitude ratio & biomedical EM spectrum",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Transverse electromagnetic wave\`（电磁横波：$\\mathbf{E} \\perp \\mathbf{B} \\perp \\text{传播方向 }\\hat{\\mathbf{k}}$）· \`Poynting vector / Intensity\` $\\mathbf{S} = \\frac{1}{\\mu_0}\\mathbf{E}\\times\\mathbf{B}$（能流密度矢量，指明波传播方向！）· \`Ionising vs Non-ionising radiation\`（电离辐射 UV/X-ray/$\\gamma$-ray vs 非电离辐射 Radio/MRI/IR/Visible）。
- **物理原理彻底讲透**：
  麦克斯韦方程组预言变化的电场激发磁场、变化的磁场激发电场，在真空中以光速传播：
  $$
  c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = 3.00\\times 10^8\\text{ m/s} = f\\lambda_0, \\qquad \\mathbf{E_0 = c B_0}
  $$
  - **重要特性**：电磁波中电场 $\\mathbf{E}$ 与磁场 $\\mathbf{B}$ **同相位（In phase：同时达峰值、同时过零点）**，且右手四指从 $\\mathbf{E}$ 弯向 $\\mathbf{B}$ 时大拇指必指向**波的传播方向**！平均光强 $I = \\frac{1}{2}c\\varepsilon_0 E_0^2 = \\frac{c B_0^2}{2\\mu_0}$。
  - **医学电磁波谱波长/频率排序（从长波低能到短波高能电离）**：**Radio**（MRI 射频脉冲 $\\sim 64\text{–}128\\text{ MHz}$）$\\to$ **Microwave** $\\to$ **Infrared**（热成像 $\\sim 10\\ \\mu\\text{m}$）$\\to$ **Visible**（$400\\text{ nm 紫} \\leftrightarrow 700\\text{ nm 红}$）$\\to$ **Ultraviolet** $\\to$ **X-rays**（CT $\\sim 0.01\text{–}0.1\\text{ nm}$）$\\to$ **$\\gamma$-rays**（PET 正电子湮灭 $511\\text{ keV}$ 光子）。
- **手把手英文例题演练**：*A surgical laser beam in vacuum has peak electric field $E_0 = 600\\text{ V/m}$ propagating along $+z$ with $\\mathbf{E}$ along $+x$. Find $B_0$ and the direction of $\\mathbf{B}$ at that instant.*
  - $B_0 = \\frac{E_0}{c} = \\frac{600}{3.00\\times 10^8} = \\mathbf{2.00\\times 10^{-6}\\text{ T} = 2.00\\ \\mu\\text{T}}$；要满足 $\\mathbf{E}\\times\\mathbf{B}$ 指向 $+z$（$\\hat{\\mathbf{i}}\\times\\hat{\\mathbf{j}} = \\hat{\\mathbf{k}}$），故 $\\mathbf{B}$ 必指向 **$+y$ 方向**。
`
  },

  // ==================== LECTURE 5: GAUSS'S LAW & AMPÈRE'S LAW (4 points) ====================
  "flux:0": {
    english: "Electric flux, outward surface normal & Gauss's Law",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Electric flux\` $\\Phi_E = \\int \\mathbf{E}\\cdot d\\mathbf{A}$（电通量，单位 $\\text{N}\\cdot\\text{m}^2/\\text{C} = \\text{V}\\cdot\\text{m}$）· \`Closed Gaussian surface\`（闭合高斯面：面积法向量 $d\\mathbf{A} = \\hat{\\mathbf{n}}\\,dA$ 规定一律指向**闭合面外侧 Outward**！）· \`Enclosed net charge\` $Q_{\\text{enc}}$（高斯面**内部包裹**的净电荷代数和）。
- **物理原理彻底讲透**：
  1. **平面通量夹角头号杀手（再强调一百遍！）**：$\\Phi_E = E A \\cos\\theta$ 中的 $\\theta$ 是 $\\mathbf{E}$ 与**平面法线（Normal $\\hat{\\mathbf{n}}$）**的夹角！
     - 当电场**垂直穿过**平面（Perpendicular to the plane）时，$\\mathbf{E} \\parallel \\hat{\\mathbf{n}} \\implies \\theta = 0^\\circ \\implies \\Phi_E = EA$（通量最大！）；
     - 当电场**平行擦过**平面（Parallel to / lies in the plane）时，$\\mathbf{E} \\perp \\hat{\\mathbf{n}} \\implies \\theta = 90^\\circ \\implies \\Phi_E = 0$！
  2. **高斯定理（Gauss's Law）的神仙威力**：
     $$
     \\Phi_E = \\oint_S \\mathbf{E}\\cdot d\\mathbf{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}
     $$
     无论闭合曲面是个球、正方体还是歪七扭八的土豆袋，穿过它的**净电通量只取决于袋子里面包了多少净电荷 $Q_{\\text{enc}}$**，跟电荷在袋子里的位置无关，而且**袋子外面的电荷对闭合总通量贡献严格为 $0$**（从一侧穿进多少条线必从另一侧穿出多少条线！）。
- **手把手英文例题演练**：*An electric dipole ($+5\\text{ nC}$ and $-5\\text{ nC}$) and an extra proton ($+e$) are enclosed inside a cube of side $10\\text{ cm}$, while a $+1\\text{ C}$ charge sits outside. What is the total electric flux through the cube?*
  - 外部 $+1\\text{ C}$ 贡献为 $0$；内部 $Q_{\\text{enc}} = (+5\\text{ nC}) + (-5\\text{ nC}) + e = +1.602\\times 10^{-19}\\text{ C}$，故总通量 $\\Phi_E = \\frac{e}{\\varepsilon_0} = \\frac{1.602\\times 10^{-19}}{8.854\\times 10^{-12}} = \\mathbf{1.81\\times 10^{-8}\\text{ V}\\cdot\\text{m}}$（通过立方体大小完全无关！）。
`
  },

  "flux:1": {
    english: "Solving E(r) in 3 canonical symmetries (Spherical, Cylindrical, Planar) & Conductors",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Spherical / Cylindrical / Planar symmetry\`（球对称 / 柱对称 / 平面对称）· \`Gaussian pillbox\`（扁圆柱高斯药盒）· \`Electrostatic shielding / Conductor in equilibrium\`（静电平衡导体：内部场强恒为 $\\mathbf{0}$，净电荷 100% 分布在导体外表面！）。
- **物理原理彻底讲透**：
  只有当电荷分布具有以下**三大高度对称性**时，才能把 $|\mathbf{E}|$ 从积分号 $\\oint \\mathbf{E}\\cdot d\\mathbf{A}$ 里提出来反解电场（**大题必写英文对称性假设句，否则扣步骤分！**）：
  1. **球对称（点电荷、金属球、均匀带电球体，选同心球面 $A = 4\\pi r^2$）**：
     - 球外 $r \\ge R$：$E(4\\pi r^2) = \\frac{Q}{\\varepsilon_0} \\implies \\mathbf{E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}}$（球壳定理：外部完全等价于电荷集中在球心！）；
     - **球内 $r < R$ 重大区分**：若为**导体金属球（或空心球壳）**，内部 $Q_{\\text{enc}} = 0 \\implies \\mathbf{E = 0}$（电势恒等于表面电势 $kQ/R$）；若为**均匀绝缘实心球**，$Q_{\\text{enc}} = Q\\frac{r^3}{R^3} \\implies \\mathbf{E = \\frac{Qr}{4\\pi\\varepsilon_0 R^3} \\propto r}$（线性正比于 $r$！）。
  2. **无限长直导线/神经轴突柱对称（线电荷密度 $\\lambda = Q/L$，选同轴圆柱面：两端盖 $\\mathbf{E}\\perp d\\mathbf{A}$ 通量为 0，只有侧面积 $2\\pi r L$）**：$E(2\\pi r L) = \\frac{\\lambda L}{\\varepsilon_0} \\implies \\mathbf{E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} \\propto \\frac{1}{r}}$。
  3. **无限大平面（面电荷密度 $\\sigma = Q/A$，选跨面扁药盒，注意前后两个底面都穿出通量 $2EA$！）**：
     - **单层无限薄绝缘电荷片**：$2 E A = \\frac{\\sigma A}{\\varepsilon_0} \\implies \\mathbf{E = \\frac{\\sigma}{2\\varepsilon_0}}$（与距离无关的匀强场！）；
     - **带 $+\\sigma, -\\sigma$ 的平行板电容器两板之间**：正板向右推 $\\frac{\\sigma}{2\\varepsilon_0}$ $+$ 负板向右吸 $\\frac{\\sigma}{2\\varepsilon_0} = \\mathbf{\\frac{\\sigma}{\\varepsilon_0}}$（板外抵消为 $0$！）。
- **手把手英文例题演练**：*A long cylindrical axon model of length $L$ carries linear charge density $\\lambda = +2.0\\text{ nC/m}$. Find $E$ at radial distance $r = 3.0\\text{ mm}$.*
  - $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2 k_e \\lambda}{r} = \\frac{2(8.988\\times 10^9)(2.0\\times 10^{-9})}{3.0\\times 10^{-3}} = \\mathbf{1.20\\times 10^4\\text{ V/m}}$（径向向外）。
`
  },

  "flux:2": {
    english: "Ampère's Circuital Law, wires, solenoids & toroids",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Ampère's Circuital Law\` $\\oint_C \\mathbf{B}\\cdot d\\mathbf{l} = \\mu_0 I_{\\text{enc}}$（安培环路定理）· \`Permeability of free space\` $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ T}\\cdot\\text{m/A}$ · \`Amperian loop\`（闭合安培环路）· \`Solenoid\`（长直螺线管 — MRI 主超导磁体构型！）· \`Toroid\`（环形螺线管）。
- **物理原理彻底讲透**：
  右手大拇指顺着电流方向，四指弯曲方向即为环形磁感线方向！利用安培环路定理秒推三大经典磁场：
  1. **无限长圆柱直导线（半径 $R$，总电流 $I$，选半径 $r$ 的同心圆环路 $2\\pi r$）**：
     - 导线外部（$r \\ge R$）：$B(2\\pi r) = \\mu_0 I \\implies \\mathbf{B = \\frac{\\mu_0 I}{2\\pi r} \\propto \\frac{1}{r}}$；
     - 均匀实心导线内部（$r < R$）：穿过小圆的电流按面积比缩放 $I_{\\text{enc}} = I\\frac{\\pi r^2}{\\pi R^2} \\implies B(2\\pi r) = \\mu_0 I\\frac{r^2}{R^2} \\implies \\mathbf{B = \\frac{\\mu_0 I r}{2\\pi R^2} \\propto r}$（轴心 $r=0$ 处 $B=0$，表面 $r=R$ 处最大！）。
  2. **理想长直螺线管（单位长度匝数 $n = N/\\ell$）**：内部匀强磁场 **$\\mathbf{B = \\mu_0 n I = \\frac{\\mu_0 N I}{\\ell}}$**（外部 $B \\approx 0$；注意只与**匝数密度 $N/\\ell$** 有关，与螺线管截面积/半径无关！）。
  3. **环形螺线管（Toroid，总匝数 $N$，环芯内半径 $r$）**：$B(2\\pi r) = \\mu_0 N I \\implies \\mathbf{B(r) = \\frac{\\mu_0 N I}{2\\pi r}}$（注意环内磁场不是匀强的，内圈强外圈弱！环外和中心空洞处 $I_{\\text{enc}} = 0$ 或净穿过为 $0$，故 $B = 0$）。
- **手把手英文例题演练**：*An MRI superconducting solenoid of length $\\ell = 1.6\\text{ m}$ has $N = 3200$ turns. What current $I$ is required to produce a central field of $B = 1.5\\text{ T}$?*
  - $n = 3200 / 1.6 = 2000\\text{ turns/m}$；$I = \\frac{B}{\\mu_0 n} = \\frac{1.5}{(4\\pi\\times 10^{-7})(2000)} = \\mathbf{596.8\\text{ A}}$。
`
  },

  "flux:3": {
    english: "Symmetry limitations, Gauss's Law for magnetism & Maxwell's displacement current",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`No magnetic monopoles\` $\\oint_S \\mathbf{B}\\cdot d\\mathbf{A} = 0$（磁场高斯定理：无磁单极子，磁感线永远是闭合曲线！）· \`Biot-Savart Law\`（毕奥-萨伐尔定律：缺乏安培对称性时的通用积分公式）· \`Displacement current\` $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$（麦克斯韦位移电流）。
- **物理原理彻底讲透**：
  1. **重大概念陷阱：“高斯/安培定律在没有对称性时还成不成立？”**
     **定律本身永远 100% 成立**！只是当缺乏球/柱/平面对称性（比如**有限长线段**、**正方形线圈**或**单个圆环**！）时，$|\mathbf{E}|$ 或 $|\mathbf{B}|$ 在闭合面/环路上处处不等，**提不出积分号，无法用它直接反解场强**！此时必须改用库仑微元积分或**毕奥-萨伐尔定律** $d\\mathbf{B} = \\frac{\\mu_0 I}{4\\pi}\\frac{d\\mathbf{l}\\times\\hat{\\mathbf{r}}}{r^2}$（例如单匝圆环圆心处场强是 **$B = \\frac{\\mu_0 I}{2R}$**，分母没有 $\\pi$，千万别跟长直导线的 $\\frac{\\mu_0 I}{2\\pi r}$ 混了！）。
  2. **为什么要引入麦克斯韦位移电流？**
     给平行板电容器充电时，导线里有传导电流 $I_c$，但两极板之间的真空缝隙里没有电荷穿过（$I_c = 0$），极板间却有随时间快速增强的电通量 $\\frac{d\\Phi_E}{dt} = \\frac{I_c}{\\varepsilon_0}$！麦克斯韦补上位移电流项：
     $$
     \\oint_C \\mathbf{B}\\cdot d\\mathbf{l} = \\mu_0\\left(I_{\\text{enc}} + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)
     $$
     揭示了**“变化的电场和真实电流一样能在周围激发环形磁场”**，与法拉第定律共同构成了电磁波自维持传播的闭环！
- **手把手英文例题演练**：*Compare the magnetic field at distance $R = 5.0\\text{ cm}$ from a long straight wire carrying $I = 4.0\\text{ A}$ versus at the centre of a single circular loop of radius $R = 5.0\\text{ cm}$ carrying the same $I = 4.0\\text{ A}$.*
  - 直导线：$B_{\\text{wire}} = \\frac{\\mu_0 I}{2\\pi R} = \\frac{(4\\pi\\times 10^{-7})(4.0)}{2\\pi(0.050)} = \\mathbf{1.60\\times 10^{-5}\\text{ T} = 16.0\\ \\mu\\text{T}}$；
  - 圆环中心：$B_{\\text{loop}} = \\frac{\\mu_0 I}{2 R} = \\pi \\times B_{\\text{wire}} = \\mathbf{5.03\\times 10^{-5}\\text{ T} = 50.3\\ \\mu\\text{T}}$（整整大了 $\\pi$ 倍！）。
`
  },

  // ==================== LECTURE 6: CIRCUITS, COILS, CAPACITANCE & INDUCTION (4 points) ====================
  "circuits:0": {
    english: "Conventional current, electron drift velocity, Ohm's Law & resistivity",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Conventional current\` $I = dQ/dt$（传统电流方向：规定为正电荷移动方向，与金属中自由电子漂移方向**相反**！）· \`Drift velocity\` $v_d = \\frac{I}{n A e}$（电子漂移速度）· \`Resistivity\` $\\rho$ ($\Omega\\cdot\\text{m}$, 电阻率) vs \`Electrical conductivity\` $\\sigma = 1/\\rho$ ($(\\Omega\\cdot\\text{m})^{-1}$, 电导率)。
- **物理原理彻底讲透**：
  1. **为什么一合上开关灯立刻亮，而铜线里电子漂移速度 $v_d$ 却慢如蜗牛（$\\sim 0.1\text{–}1\\text{ mm/s}$）？**
     因为建立电场的速度接近光速 $c$，整根导线内海量自由电子（密度 $n \\sim 10^{28}\\text{ m}^{-3}$）几乎同时开始缓慢定向蠕动：$I = n A v_d e$。
  2. **几何电阻公式与拉伸导线 $4$ 倍面积陷阱**：
     $$
     R = \\rho\\frac{\\ell}{A} = \\frac{\\ell}{\\sigma A} \\qquad \\left(\\text{圆导线截面积 } A = \\pi r^2 = \\frac{\\pi d^2}{4}\\text{，警惕题干给的是直径 } d \\text{ 还是半径 } r\\text{！}\\right)
     $$
     **经典陷阱**：把一根体积固定（$V = A\\ell = \\text{const}$）的金属丝均匀拉长到 $2\\ell$，横截面积必然同时缩半为 $A/2$，故新电阻变成 **$R' = \\rho\\frac{2\\ell}{A/2} = 4R$（4 倍，绝不是 2 倍！）**。
- **手把手英文例题演练**：*A $50$-turn copper coil of radius $R = 2.0\\text{ cm}$ is wound from wire of diameter $d_w = 0.20\\text{ mm}$ and conductivity $\\sigma = 5.9\\times 10^7\\ (\\Omega\\cdot\\text{m})^{-1}$. Calculate the coil's resistance.*
  - 总线长 $\\ell = 50(2\\pi \\times 0.020) = 6.283\\text{ m}$；导线截面积 $A_w = \\pi(0.10\\times 10^{-3}\\text{ m})^2 = 3.142\\times 10^{-8}\\text{ m}^2$。
  - $R = \\frac{\\ell}{\\sigma A_w} = \\frac{6.283}{(5.9\\times 10^7)(3.142\\times 10^{-8})} = \\mathbf{3.39\\ \\Omega}$（KEATS PC6 Q4 原题！）。
`
  },

  "circuits:1": {
    english: "Series/parallel resistors & capacitors, Kirchhoff's Laws (KCL & KVL) & RC/RL transients",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Kirchhoff's Current Law (KCL / Junction rule)\`（电荷守恒）· \`Kirchhoff's Voltage Law (KVL / Loop rule)\`（能量守恒）· \`Equivalent resistance / capacitance\`（等效电阻与等效电容——**串并联公式正好相反**！）· \`Time constant\` $\\tau_{RC} = RC,\\ \\tau_{RL} = L/R$。
- **物理原理彻底讲透**：
  1. **电阻 vs 电容串并联公式反向对照表（千万别用串！）**：
     - **串联（Series，同一条路径，电流 $I$ 相同 / 极板电荷 $Q$ 相同）**：$R_{\\text{eq}} = R_1 + R_2$（越串越大），而电容 **$\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2}$**（越串越小！）；
     - **并联（Parallel，两端跨接同两点，电压 $\\Delta V$ 相同）**：$\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\implies R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$（永远比最小的那支电阻还小！），而电容 **$C_{\\text{eq}} = C_1 + C_2$**（极板总面积相加，越并越大！）。
  2. **心脏除颤器 $RC$ 充放电瞬态**：放电电压 $V(t) = V_0 e^{-t/(RC)}$，充电电压 $V(t) = \\mathcal{E}(1 - e^{-t/(RC)})$，每经过 $1$ 个时间常数 $\\tau = RC$，剩余差值衰减到原来的 $e^{-1} \\approx 36.8\\%$。
- **手把手英文例题演练**：*A cardiac defibrillator charges a $32\\ \\mu\\text{F}$ capacitor to $2500\\text{ V}$ and discharges through a patient's chest resistance of $50\\ \\Omega$. Find the stored energy, initial peak current, and time constant $\\tau$.*
  - 储能 $U = \\frac{1}{2}CV^2 = \\frac{1}{2}(32\\times 10^{-6})(2500)^2 = \\mathbf{100\\text{ J}}$；峰值电流 $I_0 = \\frac{2500}{50} = \\mathbf{50\\text{ A}}$；时间常数 $\\tau = RC = 50 \\times 32\\times 10^{-6} = \\mathbf{1.6\\text{ ms}}$。
`
  },

  "circuits:2": {
    english: "Joule heating power, internal resistance & ideal vs real ammeters/voltmeters",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Joule heating / Power dissipation\` $P = IV = I^2 R = V^2/R$ · \`EMF\` $\\mathcal{E}$ & \`Internal resistance\` $r$（电源电动势与内阻：$V_{\\text{terminal}} = \\mathcal{E} - Ir$）· \`Ammeter\`（电流表：**串联**，理想内阻为 $0$）· \`Voltmeter\`（电压表：**并联**，理想内阻为 $\\infty$）。
- **物理原理彻底讲透**：
  1. **该用 $I^2 R$ 还是 $V^2 / R$ 比亮度/发热功率？**
     - **串联电路**各元件电流 $I$ 严格相等 $\\implies$ 用 **$P = I^2 R$**（电阻越大发热越猛！）；
     - **并联电路**（如家用插座/医院病房所有仪器全并联在 $230\\text{ V}$ 上！）各元件电压 $V$ 相等 $\\implies$ 用 **$P = V^2 / R$**（电阻**越小**功率反而越大！）。
  2. **测生物微弱电位（ECG/细胞膜电位）为什么放大器输入阻抗必须极大（$\\ge 10\\text{ M}\\Omega$）？**
     皮肤电极接触内阻 $r_{\\text{skin}}$ 高达数十 $\\text{k}\\Omega$，电压表内阻 $R_V$ 与之形成分压器 $V_{\\text{meas}} = \\mathcal{E}\\frac{R_V}{r_{\\text{skin}} + R_V}$——只有 $R_V \\gg r_{\\text{skin}}$ 时才不会把真实生物电信号拉垮衰减！
- **手把手英文例题演练**：*A battery of EMF $\\mathcal{E} = 12.0\\text{ V}$ and internal resistance $r = 0.50\\ \\Omega$ drives a $5.5\\ \\Omega$ load. Find the terminal voltage and power wasted inside the battery.*
  - $I = \\frac{\\mathcal{E}}{R + r} = \\frac{12.0}{5.5 + 0.50} = 2.0\\text{ A}$；路端电压 $V_{\\text{term}} = 12.0 - 2.0(0.50) = \\mathbf{11.0\\text{ V}}$；内阻损耗 $P_{\\text{int}} = I^2 r = 4.0 \\times 0.50 = \\mathbf{2.0\\text{ W}}$。
`
  },

  "circuits:3": {
    english: "Magnetic dipole torque, Faraday's Law, Lenz's Law & self-inductance",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Magnetic dipole moment\` $\\boldsymbol{\\mu} = NIA\\hat{\\mathbf{n}}$ ($\text{A}\\cdot\\text{m}^2$) · \`Torque\` $\\boldsymbol{\\tau} = \\boldsymbol{\\mu}\\times\\mathbf{B}$ · \`Faraday's Law of Induction\` $\\varepsilon = -N\\frac{d\\Phi_B}{dt}$ · \`Lenz's Law\`（楞次定律）· \`Self-inductance\` $L = \\frac{N\\Phi_B}{I}$ ($\text{H}$) & \`Magnetic stored energy\` $U_B = \\frac{1}{2}LI^2$。
- **物理原理彻底讲透**：
  1. **磁通量 $\\cos\\theta$ vs 磁力矩 $\\sin\\theta$ 的互补陷阱**：
     $\\theta$ 永远是外磁场 $\\mathbf{B}$ 与**线圈平面法线 $\\hat{\\mathbf{n}}$** 的夹角！
     - 当线圈平面**垂直**于 $\\mathbf{B}$（$\\hat{\\mathbf{n}} \\parallel \\mathbf{B},\\ \\theta = 0^\\circ$）时：**磁通量最大 $\\Phi_B = BA$，但磁力矩为零 $\\tau = 0$**（稳定平衡态）；
     - 当 $\\mathbf{B}$ **躺在线圈平面内**（$\\hat{\\mathbf{n}} \\perp \\mathbf{B},\\ \\theta = 90^\\circ$）时：**磁通量为零 $\\Phi_B = 0$，但磁力矩达到最大值 $\\tau_{\\max} = NIAB$**！
  2. **楞次定律（增反减同）四步判向法**：**并不是磁通量大就有感应电流，只有磁通量“变化” $\\frac{d\\Phi_B}{dt} \\ne 0$ 才有感应电动势**！判断感应电流方向：① 看原磁场方向；② 看原磁通量是在**增加**还是**减少**；③ 若增加，感应磁场与原磁场**反向抵抗**；若减少，感应磁场与原磁场**同向挽留**；④ 右手大拇指指感应磁场，四指弯曲即感应电流方向！
- **手把手英文例题演练**：*A $100$-turn circular TMS coil of radius $4.0\\text{ cm}$ carries a current that ramps from $0$ to $5000\\text{ A}$ in $0.10\\text{ ms}$, producing a peak field of $2.0\\text{ T}$ through a cortical loop of area $1.0\\text{ cm}^2$ perpendicular to $\\mathbf{B}$. Estimate the induced EMF in the cortical loop.*
  - $|\\varepsilon| = A\\left|\\frac{\\Delta B}{\\Delta t}\\right| = (1.0\\times 10^{-4}\\text{ m}^2)\\times\\frac{2.0\\text{ T}}{1.0\\times 10^{-4}\\text{ s}} = \\mathbf{2.0\\text{ V}}$（足以使皮层神经元跨过阈电位触发动作电位！）。
`
  },

  // ==================== LECTURE 7 / WEEK 9: ATOMIC NUCLEUS, SCATTERING & DECAY (5 points) ====================
  "nucleus:0": {
    english: "Nuclide notation, isotopes, Rutherford scattering & distance of closest approach",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Nuclide\` \${}_Z^A X$ · \`Atomic / Proton number\` $Z$（质子数，决定化学元素）· \`Mass / Nucleon number\` $A = Z + N$（核子总数）· \`Isotopes\`（同位素：**同 $Z$ 不同 $N$**，化学性质相同而核稳定性不同，如 PET 显像剂 \${}_9^{18}\\text{F}$ 与稳定氟 \${}_9^{19}\\text{F}$）· \`Distance of closest approach\` $d_{\\min}$（卢瑟福对心散射最近距离）。
- **物理原理彻底讲透**：
  1. **原子与原子核的尺度鸿沟**：原子半径（电子云）$\\sim 10^{-10}\\text{ m} = 1\\text{ \\AA}$，而原子核半径 $R \\approx R_0 A^{1/3}$（$R_0 \\approx 1.2\\times 10^{-15}\\text{ m} = 1.2\\text{ fm}$）仅 $\\sim 10^{-15}\text{–}10^{-14}\\text{ m}$，相差 **$10^4\text{–}10^5$ 倍**！核密度高达 $\\sim 2\\times 10^{17}\\text{ kg/m}^3$ 且对所有原子核几乎恒定。
  2. **卢瑟福 $\\alpha$ 粒子金箔散射估算核半径上限（Week 9 必推公式！）**：
     动能为 $K_\\alpha$ 的 $\\alpha$ 粒子（电荷 $+2e$）对心正面射向静止重核（电荷 $+Ze$），到达最近折返点 $d_{\\min}$ 瞬间速度减为 $0$，初始动能 100% 转化为库仑静电势能：
     $$
     K_\\alpha = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(2e)(Ze)}{d_{\\min}} \\implies \\mathbf{d_{\\min} = \\frac{2 Z e^2}{4\\pi\\varepsilon_0 K_\\alpha}}
     $$
- **手把手英文例题演练**：*A $6.0\\text{ MeV}$ $\\alpha$-particle makes a head-on collision with a gold nucleus ($Z = 79$). Calculate $d_{\\min}$.*
  - 先把 $\\text{MeV}$ 换焦耳：$K_\\alpha = 6.0\\times 10^6 \\times 1.602\\times 10^{-19} = 9.612\\times 10^{-13}\\text{ J}$。
  - $d_{\\min} = \\frac{2(79)(1.602\\times 10^{-19})^2(8.988\\times 10^9)}{9.612\\times 10^{-13}} = \\mathbf{3.79\\times 10^{-14}\\text{ m} = 37.9\\text{ fm}}$。
`
  },

  "nucleus:1": {
    english: "Alpha, Beta-minus, Beta-plus (PET) & Gamma radioactive decay rules",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Alpha decay\` ($\\alpha = {}_2^4\\text{He}^{2+}$) · \`Beta-minus decay\` ($\\beta^- = e^- + \\bar{\\nu}_e$) · \`Positron / Beta-plus decay\` ($\\beta^+ = e^+ + \\nu_e$, PET 成像核心！) · \`Gamma emission\` ($\\gamma$, 如 SPECT 核素 $^{99\\text{m}}\\text{Tc}$) · \`Penetrating power vs Ionising power\`（穿透本领 vs 电离本领）。
- **物理原理彻底讲透**：
  写任何核衰变方程只需死守**左上角质量数 $A$ 守恒 + 左下角电荷数 $Z$ 守恒**：
  1. **$\\alpha$ 衰变**：\${}_Z^A X \\to {}_{Z-2}^{A-4} Y + {}_2^4\\text{He}$（重核瘦身；电离能力最强，一张薄纸或几厘米空气即可挡住，体外安全但吸入体内剧毒！）；
  2. **$\\beta^-$ 衰变**（核内中子转质子 $n \\to p + e^- + \\bar{\\nu}_e$）：\${}_Z^A X \\to {}_{Z+1}^{A} Y + {}_{-1}^0 e + \\bar{\\nu}_e$（**$A$ 不变，$Z$ 加 $1$**！几毫米铝板可挡住）；
  3. **$\\beta^+$ 正电子衰变（PET 显像物理基础！）**（核内质子转中子 $p \\to n + e^+ + \\nu_e$）：\${}_Z^A X \\to {}_{Z-1}^{A} Y + {}_{+1}^0 e + \\nu_e$（如 \${}_9^{18}\\text{F} \\to {}_8^{18}\\text{O} + e^+ + \\nu_e$）。射出的正电子在组织内走 $\\sim 1\\text{ mm}$ 遇电子发生**正负电子湮灭（Annihilation）**，反向 $180^\\circ$ 射出**一对各为 $m_e c^2 = 511\\text{ keV}$ 的 $\\gamma$ 光子**，被环形探测器符合计数定位肿瘤！
  4. **$\\gamma$ 跃迁**：激发态核释放高能光子，**$A$ 与 $Z$ 均不变**（穿透力最强，需厚铅板屏蔽）。
- **手把手英文例题演练**：*\${}_{92}^{238}\\text{U}$ undergoes a decay chain to stable \${}_{82}^{206}\\text{Pb}$. How many $\\alpha$ and $\\beta^-$ decays occur?*
  - 只有 $\\alpha$ 衰变改变质量数 $A$：$N_\\alpha = \\frac{238 - 206}{4} = \\mathbf{8\\text{ alpha decays}}$；
  - $8$ 次 $\\alpha$ 会把 $Z$ 减掉 $16$（从 $92$ 降到 $76$），而最终铅是 $Z=82$，每次 $\\beta^-$ 使 $Z+1$，故 $N_{\\beta^-} = 82 - 76 = \\mathbf{6\\text{ beta-minus decays}}$！
`
  },

  "nucleus:2": {
    english: "Exponential decay law, half-life & activity (Becquerels)",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Decay constant\` $\\lambda$ ($\text{s}^{-1}$, 衰变常数——注意切勿与波长 $\\lambda$ 混淆！) · \`Half-life\` $T_{1/2} = \\frac{\\ln 2}{\\lambda}$ · \`Activity\` $A(t) = \\left|\\frac{dN}{dt}\\right| = \\lambda N(t)$（放射性活度，SI 单位 \`Becquerel\` $1\\text{ Bq} = 1\\text{ decay/s}$，时间必须化为**秒 s**！）。
- **物理原理彻底讲透**：
  单位时间内发生衰变的核子数正比于当前存活的未衰变核子总数 $N$：$\\frac{dN}{dt} = -\\lambda N$，积分得：
  $$
  N(t) = N_0 e^{-\\lambda t} = N_0 \\left(\\frac{1}{2}\\right)^{t / T_{1/2}}, \\qquad A(t) = \\lambda N(t) = A_0 e^{-\\lambda t}, \\qquad \\mathbf{\\lambda = \\frac{\\ln 2}{T_{1/2}} \\approx \\frac{0.693}{T_{1/2}}}
  $$
  - **考场必防单位坑**：算指数比值 $e^{-\\lambda t}$ 时，只要 $\\lambda$ 和 $t$ 用同一时间单位（比如都用小时 h）就能消掉；**但是只要算活度 $A = \\lambda N$（单位 $\\text{Bq} = \\text{s}^{-1}$），半衰期 $T_{1/2}$ 必须先化成秒（Seconds）再算 $\\lambda$**！另外注意题目问的是“**剩余未衰变核数** $N(t)$”还是“**已经衰变掉的子核数** $N_{\\text{decayed}} = N_0 - N(t) = N_0(1 - e^{-\\lambda t})$”！
- **手把手英文例题演练**：*PET tracer $^{18}\\text{F}$ has half-life $T_{1/2} = 110\\text{ min}$. A syringe is prepared with initial activity $A_0 = 400\\text{ MBq}$. Find (a) its activity after $220\\text{ min}$, and (b) the initial number of $^{18}\\text{F}$ nuclei $N_0$.*
  - (a) $220\\text{ min} = 2\\,T_{1/2} \\implies A = 400 \\times (1/2)^2 = \\mathbf{100\\text{ MBq}}$；
  - (b) 把半衰期化为秒：$T_{1/2} = 110 \\times 60 = 6600\\text{ s} \\implies \\lambda = \\frac{\\ln 2}{6600} = 1.050\\times 10^{-4}\\text{ s}^{-1}$；由 $A_0 = \\lambda N_0$ 得 $N_0 = \\frac{4.00\\times 10^8\\text{ s}^{-1}}{1.050\\times 10^{-4}\\text{ s}^{-1}} = \\mathbf{3.81\\times 10^{12}\\text{ nuclei}}$（质量仅约 $1.1\\times 10^{-10}\\text{ g}$！）。
`
  },

  "nucleus:3": {
    english: "Mass defect, nuclear binding energy per nucleon, fission & fusion Q-value",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Atomic mass unit\` $1\\text{ u} = 1.6605\\times 10^{-27}\\text{ kg} \\leftrightarrow 931.5\\text{ MeV}/c^2$ · \`Mass defect\` $\\Delta m$（质量亏损）· \`Binding energy\` $\\text{BE} = \\Delta m\\,c^2$（结合能：**把整个原子核彻底拆散成自由质子和中子所需外界提供的能量**！）· \`Reaction Q-value\` $Q = (m_{\\text{initial}} - m_{\\text{final}})c^2$。
- **物理原理彻底讲透**：
  1. **为什么拼好的原子核总质量比单独质子+中子加起来更轻？**
     因为核子靠强核力结合成束缚态释放出了巨大结合能，由爱因斯坦质能方程 $E = mc^2$，质量亏损 $\\Delta m = [Z m_p + (A - Z)m_n] - m_{\\text{nucleus}} > 0$。换算捷径：**算出以 $\\text{u}$ 为单位的 $\\Delta m$ 后直接乘 $931.5\\text{ MeV/u}$**，不必再乘 $c^2$ 除 $e$！
  2. **比结合能曲线（$\\text{BE}/A$ vs $A$）与裂变/聚变放能原理**：
     比结合能（平均每个核子的结合能）在**铁 \${}^{56}\\text{Fe}$ 附近达到最高峰（$\\approx 8.8\\text{ MeV/nucleon}$，最稳定）**！因此：
     - 轻核**聚变（Fusion，如氘氚聚成氦）**往铁峰爬升 $\\implies$ 终态结合更紧质量更轻 $\\implies$ 放能（$Q > 0$）；
     - 重核**裂变（Fission，如 \${}^{235}\\text{U}$ 裂成中等核）**也往铁峰爬升 $\\implies$ 同样质量减轻放能（$Q > 0$）！
- **手把手英文例题演练**：*Given $m_p = 1.00728\\text{ u}$, $m_n = 1.00866\\text{ u}$, and $\\alpha$-particle (\${}_2^4\\text{He}$ nucleus) mass $m_\\alpha = 4.00151\\text{ u}$, calculate the total binding energy and binding energy per nucleon of \${}_2^4\\text{He}$.*
  - $\\Delta m = 2(1.00728) + 2(1.00866) - 4.00151 = 4.03188 - 4.00151 = 0.03037\\text{ u}$；
  - $\\text{BE} = 0.03037 \\times 931.5\\text{ MeV} = \\mathbf{28.29\\text{ MeV}}$；比结合能 $\\text{BE}/4 = \\mathbf{7.07\\text{ MeV/nucleon}}$。
`
  },

  "nucleus:4": {
    english: "Thomson e/m, Millikan oil-drop, X-ray Duane-Hunt cutoff & conservation laws",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Specific charge\` $e/m_e = 1.759\\times 10^{11}\\text{ C/kg}$ · \`Charge quantization\` $q = Ne$ · \`Bremsstrahlung X-ray cutoff wavelength\` $\\lambda_{\\min} = \\frac{hc}{eV}$（医用 X 光管轫致辐射最短截止波长）· \`Characteristic X-ray peaks\` ($K_\\alpha, K_\\beta$)。
- **物理原理彻底讲透**：
  1. **汤姆孙测电子荷质比 $e/m_e$ 与密立根油滴测基本电荷 $e$**：
     - 汤姆孙用加速电压 $e V_{\\text{acc}} = \\frac{1}{2}m_e v^2$（或正交场 $v = E/B$）配合磁场偏转 $r = \\frac{m_e v}{eB}$ 测出比值 $\\frac{e}{m_e} = \\frac{2 V_{\\text{acc}}}{B^2 r^2}$；
     - 密立根让带电油滴在平行板间悬浮平衡 $q\\frac{\\Delta V}{d} = mg$，发现所有油滴电荷全都是最小单元 $e = 1.602\\times 10^{-19}\\text{ C}$ 的整数倍，从而同时定出了电子质量 $m_e = 9.109\\times 10^{-31}\\text{ kg}$！
  2. **医用 CT / X 射线球管连续谱最短截止波长（Duane-Hunt Law — 高频必考！）**：
     阴极电子经管电压 $V_{\\text{tube}}$（如 $80\\text{ kV}$）加速获动能 $e V_{\\text{tube}}$ 撞击钨靶减速辐射 X 光子；当某个电子一次性把 **100% 动能交给单个光子**时，产生最高频、**最短波长**的 X 射线：
     $$
     e V_{\\text{tube}} = h f_{\\max} = \\frac{hc}{\\lambda_{\\min}} \\implies \\mathbf{\\lambda_{\\min} = \\frac{hc}{e V_{\\text{tube}}} \\approx \\frac{1240\\text{ eV}\\cdot\\text{nm}}{e V_{\\text{tube}}}}
     $$
     *（记住：$\\lambda_{\\min}$ **只取决于加速管电压 $V_{\\text{tube}}$**，换靶金属材料 $\\lambda_{\\min}$ 完全不变；而叠在上面的尖锐特征峰 $K_\\alpha, K_\\beta$ 位置**只取决于靶金属原子序数 $Z$**！）*
- **手把手英文例题演练**：*A diagnostic chest X-ray tube operates at $100\\text{ kV}$. Calculate the minimum X-ray wavelength emitted.*
  - 利用黄金常数 $hc = 1240\\text{ eV}\\cdot\\text{nm}$：$\\lambda_{\\min} = \\frac{1240\\text{ eV}\\cdot\\text{nm}}{100\\times 10^3\\text{ eV}} = \\mathbf{0.0124\\text{ nm} = 12.4\\text{ pm}}$。
`
  },

  // ==================== LECTURE 8 / WEEK 10: BLACKBODY, BOHR MODEL & SPECTRA (4 points) ====================
  "bohr:0": {
    english: "Blackbody radiation (Stefan-Boltzmann, Wien, Planck) & failure of classical planetary atom",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Blackbody\`（理想黑体：发射率 $\\varepsilon = 1$）· \`Stefan-Boltzmann Law\` $P = A\\varepsilon\\sigma T^4$ · \`Wien's Displacement Law\` $\\lambda_{\\max} T = 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K}$ · \`Ultraviolet catastrophe\`（瑞利-金斯经典紫外灾难）· \`Planck's quantum hypothesis\` $E = nhf$ · \`Radiative collapse of Rutherford atom\`（经典卢瑟福行星原子辐射坍缩悖论）。
- **物理原理彻底讲透**：
  1. **热辐射三大支柱（红外额温枪与热成像物理基础）**：
     - 总辐射功率按**绝对温度开尔文 $T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$ 的四次方**暴涨：$P_{\\text{net}} = A\\varepsilon\\sigma(T^4 - T_{\\text{amb}}^4)$（$\\sigma = 5.67\\times 10^{-8}\\text{ W m}^{-2}\\text{K}^{-4}$，千万别用摄氏度，也别写成 $(T - T_{\\text{amb}})^4$！）；
     - 温度越高，峰值辐射波长越往短波蓝紫方向移动（维恩定律 $\\lambda_{\\max} T = 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K}$）；
     - 普朗克假设腔壁振子能量不连续（只能取 $hf$ 的整数倍），彻底消除了经典物理在短波紫外端预测无穷大能量的“紫外灾难”。
  2. **经典卢瑟福模型的致命死穴**：绕核做圆周运动的电子具有巨大的向心加速度 $a = v^2/r$；按经典麦克斯韦电磁学，加速电荷必持续向外辐射电磁波损失能量，电子会在 **$\\sim 10^{-11}\\text{ s}$ 内沿螺旋线坠入原子核**，且辐射出连续光谱——无法解释原子的稳定性与分立明线光谱！玻尔正是为此提出了**定态不辐射假设**。
- **手把手英文例题演练**：*Human skin ($\\varepsilon = 0.98$, area $1.8\\text{ m}^2$) is at $33^\\circ\\text{C}$ in a room at $20^\\circ\\text{C}$. Find peak IR wavelength $\\lambda_{\\max}$ and net radiative heat loss rate.*
  - $T_1 = 306.15\\text{ K},\\ T_0 = 293.15\\text{ K}$；$\\lambda_{\\max} = \\frac{2.898\\times 10^{-3}}{306.15} = \\mathbf{9.47\\ \\mu\\text{m}}$（中红外）；
  - $P_{\\text{net}} = (1.8)(0.98)(5.67\\times 10^{-8})(306.15^4 - 293.15^4) = 1.000\\times 10^{-7}(8.785\\times 10^9 - 7.385\\times 10^9) = \\mathbf{140\\text{ W}}$。
`
  },

  "bohr:1": {
    english: "Bohr's postulates, angular momentum quantization & complete derivation of r_n and E_n",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Stationary states\`（定态）· \`Principal quantum number\` $n = 1, 2, 3, \\dots$ · \`Orbital angular momentum quantization\` $L = m_e v r = n\\hbar$ · \`Bohr radius\` $a_0 = 0.529\\text{ \\AA}$ · \`Ground state\` ($n=1$) & \`Excited states\` ($n \\ge 2$)。
- **物理原理彻底讲透（大题必背两步完整推导！）**：
  对单电子类氢体系（核电荷 $+Ze$，氢原子 $Z=1$，$\\text{He}^+$ 取 $Z=2$）：
  1. **联立库仑向心力与角动量量子化推轨道半径 $r_n$**：
     $$
     \\frac{Z e^2}{4\\pi\\varepsilon_0 r^2} = \\frac{m_e v^2}{r} \\implies m_e v^2 r = \\frac{Z e^2}{4\\pi\\varepsilon_0}; \\quad \\text{代 } v = \\frac{n\\hbar}{m_e r} \\implies \\mathbf{r_n = \\left(\\frac{4\\pi\\varepsilon_0 \\hbar^2}{m_e e^2}\\right)\\frac{n^2}{Z} = \\frac{n^2}{Z}a_0}
     $$
     其中玻尔半径 $a_0 = 5.29\\times 10^{-11}\\text{ m}$（轨道速度 $v_n \\propto Z/n$，轨道越高电子飞得越慢！）。
  2. **动能 + 势能推量子化总能量 $E_n$（记住黄金比例 $K = -\\frac{1}{2}U = -E$！）**：
     由向心力式知动能 $K_n = \\frac{1}{2}m_e v_n^2 = +\\frac{Z e^2}{8\\pi\\varepsilon_0 r_n}$，而吸引库仑势能是负的 $U_n = -\\frac{Z e^2}{4\\pi\\varepsilon_0 r_n}$：
     $$
     E_n = K_n + U_n = -\\frac{Z e^2}{8\\pi\\varepsilon_0 r_n} = \\mathbf{-\\frac{13.6\\,Z^2}{n^2}\\text{ eV}}
     $$
     **负号代表什么？** 无穷远自由静止电子定为 $E_\\infty = 0$；$E_n < 0$ 说明电子被原子核**束缚（Bound state）**，外界必须输入至少 $+|E_n|$ 的能量才能把它电离拉到无穷远！
- **手把手英文例题演练**：*Calculate the ground-state radius $r_1$, kinetic energy $K_1$, potential energy $U_1$, and total energy $E_1$ of a singly ionised helium ion $\\text{He}^+$ ($Z = 2$).*
  - $r_1 = \\frac{1^2}{2}a_0 = \\mathbf{0.265\\text{ \\AA}}$；总能量 $E_1 = -13.6\\frac{2^2}{1^2} = \\mathbf{-54.4\\text{ eV}}$；动能 $K_1 = -E_1 = \\mathbf{+54.4\\text{ eV}}$；势能 $U_1 = 2E_1 = \\mathbf{-108.8\\text{ eV}}$。
`
  },

  "bohr:2": {
    english: "Quantum jumps, photon emission/absorption, Rydberg formula & Lyman/Balmer/Paschen series",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Emission vs Absorption transition\`（高跳低发射光子 vs 低跳高吸收**能量严丝合缝匹配**的光子！）· \`Rydberg constant\` $R_H = 1.097\\times 10^7\\text{ m}^{-1}$ · \`Lyman (UV) / Balmer (Visible) / Paschen (IR)\` · \`Series limit / Shortest wavelength\`（谱系极限最短波长：$n_{\\text{upper}} \\to \\infty$）。
- **物理原理彻底讲透**：
  1. **跃迁波长最快零失误算法（强烈推荐用 $hc = 1240\\text{ eV}\\cdot\\text{nm}$！）**：
     先算两个氢能级（$E_1=-13.6,\\ E_2=-3.40,\\ E_3=-1.51,\\ E_4=-0.85\\text{ eV}$）的能量差 $\\Delta E = |E_i - E_f|$（单位 $\\text{eV}$），然后一行除出来：
     $$
     \\mathbf{\\lambda\\text{ (in nm)} = \\frac{hc}{\\Delta E} = \\frac{1240\\text{ eV}\\cdot\\text{nm}}{\\Delta E\\text{ (in eV)}}} \\quad \\Longleftrightarrow \\quad \\frac{1}{\\lambda} = R_H Z^2\\left(\\frac{1}{n_l^2} - \\frac{1}{n_u^2}\\right)
     $$
  2. **三大光谱系与“最长 vs 最短波长”反向陷阱**：
     - **Lyman 系（落回基态 $n_l = 1$）**：能级跨度最大（$\\ge 10.2\\text{ eV}$），全在**紫外区（UV）**；
     - **Balmer 系（落回 $n_l = 2$）**：前 4 条线在**可见光区（Visible，$656\\text{ nm}$ 红光 $H_\\alpha$ 等）**；
     - **Paschen 系（落回 $n_l = 3$）**：全在**红外区（IR）**。
     - **必防陷阱**：某谱系的**最长波长 $\\lambda_{\\max}$** 对应**最小能级差**（紧邻上一级跳下来 $n_u = n_l + 1$！）；**最短波长 $\\lambda_{\\min}$（谱系极限 Series limit）** 对应**最大能级差**（从无穷远 $n_u = \\infty$ 跳下来）！
- **手把手英文例题演练**：*Calculate the longest and shortest wavelengths in the Balmer series ($n_l = 2$) of Hydrogen.*
  - 最长波长（最小跳 $3 \\to 2$）：$\\Delta E = -1.51 - (-3.40) = 1.89\\text{ eV} \\implies \\lambda_{\\max} = \\frac{1240}{1.89} = \\mathbf{656\\text{ nm}}$（红光 $H_\\alpha$）；
  - 最短波长（极限跳 $\\infty \\to 2$）：$\\Delta E = 0 - (-3.40) = 3.40\\text{ eV} \\implies \\lambda_{\\min} = \\frac{1240}{3.40} = \\mathbf{365\\text{ nm}}$（近紫外）。
`
  },

  "bohr:3": {
    english: "Ionization energy, photon vs electron-impact excitation & multi-electron limitations",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Ionization energy\`（电离能：把电子彻底剥离到 $n=\\infty$ 所需的最小能量）· \`Selective photon absorption vs Collisional excitation\`（光子共振全或无吸收 vs 外来电子碰撞激发）· \`Single-electron / Hydrogenic limitation\`（玻尔模型仅适用于单电子体系！）。
- **物理原理彻底讲透**：
  1. **极其经典的考题陷阱：“用 $11.0\\text{ eV}$ 的光子 vs $11.0\\text{ eV}$ 的外来电子撞击基态氢原子（$E_1 = -13.6\\text{ eV},\\ E_2 = -3.4\\text{ eV}$，第一激发需 $10.2\\text{ eV}$）会发生什么？”**
     - **如果是 $11.0\\text{ eV}$ 的光子（且低于电离阈值 $13.6\\text{ eV}$）**：光子不能只被吃掉一部分！因为氢原子里没有任何一个能级在 $-13.6 + 11.0 = -2.6\\text{ eV}$ 处，**光子完全不被吸收，直接穿过去**！（只有当光子能量 $\\ge 13.6\\text{ eV}$ 足以直接电离时，多余能量才变成自由光电子动能 $K = hf - 13.6\\text{ eV}$！）
     - **如果是 $11.0\\text{ eV}$ 的外来运动电子碰撞**：电子可以只交出 $10.2\\text{ eV}$ 把氢激发到 $n=2$，自己揣着剩下的 $0.8\\text{ eV}$ 动能弹开！
  2. **玻尔模型的适用边界**：玻尔模型**只能精确计算只有 1 个电子的原子或类氢离子**（$\\text{H},\\ \\text{He}^+,\\ \\text{Li}^{2+}$）；对于中性氦原子 $\\text{He}$（2 个电子）及多电子原子，由于存在电子间库仑排斥屏蔽、电子自旋（Spin）与泡利不相容原理（Pauli Exclusion Principle），必须用完整三维薛定谔量子力学（四个量子数 $n, l, m_l, m_s$）求解！
- **手把手英文例题演练**：*A hydrogen atom is already in its first excited state ($n = 2$). What minimum photon energy (and maximum wavelength) can ionise it?*
  - 在 $n = 2$ 时 $E_2 = -3.40\\text{ eV}$，距电离连续谱阈值 $E_\\infty = 0$ 仅需 $E_{\\text{ion, }n=2} = \\mathbf{3.40\\text{ eV}}$（对应最大波长 $\\lambda = \\frac{1240}{3.40} = \\mathbf{365\\text{ nm}}$）。
`
  },

  // ==================== LECTURE 9: PHOTONS, PHOTOELECTRIC EFFECT & MATTER WAVES (4 points) ====================
  "photons:0": {
    english: "Photon energy quantum, relativistic zero-rest-mass momentum & photon flux",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Photon\`（光子：静止质量 $m_0 = 0$，真空中永远以光速 $c$ 运动！）· \`Planck's constant\` $h = 6.626\\times 10^{-34}\\text{ J}\\cdot\\text{s}$ · \`Photon momentum\` $p_\\gamma = \\frac{E}{c} = \\frac{h}{\\lambda}$ · \`Photon emission rate\` $\\dot{N} = \\frac{P}{hf}$（每秒光子数）。
- **物理原理彻底讲透**：
  1. **光子虽然静止质量为 $0$，但它同时拥有能量和动量！（光镊 Optical Tweezers 操控单个红细胞/DNA 的力学来源！）**
     由相对论总能量动量关系 $E^2 = (pc)^2 + (m_0 c^2)^2$，令光子静质量 $m_0 = 0$ 立得 $E = pc$：
     $$
     E_\\gamma = hf = \\frac{hc}{\\lambda}, \\qquad \\mathbf{p_\\gamma = \\frac{E_\\gamma}{c} = \\frac{hf}{c} = \\frac{h}{\\lambda}} \\qquad \\left(\\text{注意：绝对不能对光子写 } p = mv \\text{ 或 } E = \\tfrac{1}{2}mv^2\\text{！}\\right)
     $$
  2. **宏观激光功率 $P$（瓦特 $\\text{W} = \\text{J/s}$）与微观光子流的桥梁**：功率等于每秒发射的光子数 $\\dot{N}$ 乘以单个光子的能量 $hf$，即 **$\\dot{N} = \\frac{P}{hf} = \\frac{P\\lambda}{hc}$**。
- **手把手英文例题演练**：*A $5.0\\text{ mW}$ green laser pointer emits at $\\lambda = 532\\text{ nm}$. Find the energy and momentum of one photon, and the number of photons emitted per second.*
  - 单光子能量 $E_\\gamma = \\frac{(6.626\\times 10^{-34})(3.00\\times 10^8)}{532\\times 10^{-9}} = \\mathbf{3.74\\times 10^{-19}\\text{ J}} = \\mathbf{2.33\\text{ eV}}$；
  - 单光子动量 $p_\\gamma = \\frac{h}{\\lambda} = \\frac{6.626\\times 10^{-34}}{532\\times 10^{-9}} = \\mathbf{1.25\\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}}$；
  - 每秒光子数 $\\dot{N} = \\frac{5.0\\times 10^{-3}\\text{ J/s}}{3.74\\times 10^{-19}\\text{ J}} = \\mathbf{1.34\\times 10^{16}\\text{ photons/s}}$。
`
  },

  "photons:1": {
    english: "Einstein's photoelectric equation, work function, stopping potential & intensity vs frequency",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Work function\` $\\phi$（金属逸出功：表面最松散电子挣脱金属束缚的最低门票）· \`Threshold frequency\` $f_0 = \\phi/h$ & \`Threshold wavelength\` $\\lambda_0 = hc/\\phi$（要求 $f \\ge f_0 \\iff \\lambda \\le \\lambda_0$！）· \`Maximum kinetic energy\` $K_{\\max}$ · \`Stopping potential\` $V_{\\text{stop}}$（遏止电压）· \`Saturation photocurrent\`（饱和光电流）。
- **物理原理彻底讲透**：
  $$
  \\mathbf{K_{\\max} = \\frac{1}{2}m_e v_{\\max}^2 = e V_{\\text{stop}} = hf - \\phi = \\frac{hc}{\\lambda} - \\phi}
  $$
  1. **为什么叫“最大”动能 $K_{\\max}$？** 表层电子只需克服最低逸出功 $\\phi$ 就能带着 $K_{\\max} = hf - \\phi$ 飞出；深层电子出来途中碰撞损失额外能量，动能分布在 $[0, K_{\\max}]$ 之间。施加反向电压 $V_{\\text{stop}}$ 刚好把跑得最快的光电子也挡回去（电流归零），故 $e V_{\\text{stop}} = K_{\\max}$！
  2. **“改光强 $I$” vs “改频率 $f$” 二维矩阵（选择题秒杀神表！）**（前提 $f > f_0$）：
     - **保持频率 $f$ 不变，光强加倍（$I \\to 2I$）**：每秒光子数翻倍 $\\implies$ **饱和光电流翻倍**，但单个光子能量 $hf$ 没变 $\\implies$ **$K_{\\max}$ 与遏止电压 $V_{\\text{stop}}$ 纹丝不动**！
     - **保持光子数不变，提高频率 $f$（换更短波长蓝紫外光）**：**$K_{\\max}$ 与 $V_{\\text{stop}}$ 线性增大**！画 $V_{\\text{stop}}$ 对 $f$ 的图像是一条斜率恒为普适常数 **$h/e$**、纵截距为 **$-\\phi/e$**、横截距为 **$f_0$** 的直线！
- **手把手英文例题演练**：*UV light of wavelength $250\\text{ nm}$ hits sodium (work function $\\phi = 2.28\\text{ eV}$). Find the threshold wavelength $\\lambda_0$, $K_{\\max}$ in $\\text{eV}$, and stopping potential $V_{\\text{stop}}$.*
  - $\\lambda_0 = \\frac{1240\\text{ eV}\\cdot\\text{nm}}{2.28\\text{ eV}} = \\mathbf{544\\text{ nm}}$（入射 $250\\text{ nm} < 544\\text{ nm}$，能打出光电子！）；
  - 入射光子能量 $hf = \\frac{1240}{250} = 4.96\\text{ eV} \\implies K_{\\max} = 4.96 - 2.28 = \\mathbf{2.68\\text{ eV}} \\implies V_{\\text{stop}} = \\frac{K_{\\max}}{e} = \\mathbf{2.68\\text{ V}}$（用 $\\text{eV}$ 算完数字直接换成 $\\text{V}$ 就是遏止电压！）。
`
  },

  "photons:2": {
    english: "de Broglie matter waves, Davisson-Germer diffraction & 40 kV Electron Microscopes",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Wave-particle duality\`（波粒二象性）· \`de Broglie wavelength\` $\\lambda = h/p$（德布罗意物质波波长）· \`Electron diffraction\`（电子晶体衍射）· \`Transmission Electron Microscope (TEM)\`（透射电子显微镜）。
- **物理原理彻底讲透**：
  1. **德布罗意大胆推广**：不仅光有粒子性，一切具有动量 $p$ 的实物粒子（电子、中子、原子）也具有波动性！对质量为 $m$、经电压 $V$ 从静止加速（动能 $K = |q|V = \\frac{p^2}{2m}$，非相对论 $K \\ll mc^2$）的带电粒子：
     $$
     p = \\sqrt{2mK} = \\sqrt{2m|q|V} \\implies \\mathbf{\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2m|q|V}}}
     $$
     *（为什么人走路看不出衍射？$60\\text{ kg}$ 人走 $1\\text{ m/s}$ 的 $\\lambda \\sim 10^{-35}\\text{ m}$，比原子核还小 20 个数量级；而 $54\\text{ V}$ 电子的 $\\lambda = 0.167\\text{ nm}$ 恰好与镍晶体原子间距相当，戴维森-革末实验测出了清晰的衍射峰！）*
  2. **生物医学透射电子显微镜（TEM）为什么能看清病毒衣壳和单个蛋白质？（KEATS Atomic Tutorial 3 Q2 原题！）**
     光学显微镜受可见光波长（$\\sim 500\\text{ nm}$）衍射极限束缚，最细只能分辨 $\\sim 200\\text{ nm}$；而 $40\\text{ kV}$ 电子显微镜把电子波长压缩到 $\\sim 6\\text{ pm}$（短了 8 万倍，比单个原子 $100\\text{ pm}$ 还小！），用磁透镜聚焦即可实现亚纳米原子级成像！
- **手把手英文例题演练**：*Calculate the non-relativistic de Broglie wavelength of electrons accelerated through $V = 40,000\\text{ V}$ in an electron microscope.*
  - $K = eV = (1.602\\times 10^{-19})(4.0\\times 10^4) = 6.408\\times 10^{-15}\\text{ J}$；
  - $\\lambda = \\frac{6.626\\times 10^{-34}}{\\sqrt{2(9.109\\times 10^{-31})(6.408\\times 10^{-15})}} = \\frac{6.626\\times 10^{-34}}{1.080\\times 10^{-22}} = \\mathbf{6.13\\times 10^{-12}\\text{ m} = 6.13\\text{ pm}}$。
`
  },

  "photons:3": {
    english: "Compton X-ray scattering, Compton wavelength & particle billiard-ball collision",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Compton scattering\`（康普顿散射：X 射线光子与自由静止电子的弹性台球碰撞——光子具有动量 $p=h/\\lambda$ 的决定性铁证！）· \`Compton wavelength of the electron\` $\\lambda_C = \\frac{h}{m_e c} = 2.426\\text{ pm}$ · \`Recoil electron\`（反冲电子）。
- **物理原理彻底讲透**：
  经典电磁波理论认为电磁波摇晃电子只会辐射出**完全相同波长**的散射波（$\\lambda' = \\lambda$）；而康普顿把 X 光子当作动量为 $h/\\lambda$ 的粒子与静止电子联立相对论能量守恒 + 二维动量矢量守恒，严格导出散射角 $\\theta$ 处的散射光子**因为把一部分能量传给了反冲电子，能量减小、波长必然变长**：
  $$
  \\mathbf{\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)}, \\qquad \\lambda_C = \\frac{h}{m_e c} = 2.426\\times 10^{-12}\\text{ m}
  $$
  - **三个必考特殊角度**：① $\\theta = 0^\\circ$（擦肩直穿）：$\\Delta\\lambda = 0$；② $\\theta = 90^\\circ$（直角散射）：$\\Delta\\lambda = \\lambda_C = 2.43\\text{ pm}$；③ **$\\theta = 180^\\circ$（正面反弹回散射 Backscatter，注意 $\\cos 180^\\circ = -1$！）**：**最大波长偏移 $\\Delta\\lambda_{\\max} = 2\\lambda_C = 4.85\\text{ pm}$**！而且注意 $\\Delta\\lambda$ **只与散射角 $\\theta$ 有关，与入射 X 射线原波长无关**！
- **手把手英文例题演练**：*An X-ray photon of $\\lambda = 20.00\\text{ pm}$ scatters off a free electron through $\\theta = 120^\\circ$. Find the scattered photon wavelength $\\lambda'$ and the kinetic energy gained by the recoil electron.*
  - $\\Delta\\lambda = 2.426\\text{ pm}\\times(1 - \\cos 120^\\circ) = 2.426(1 - (-0.5)) = 3.64\\text{ pm} \\implies \\lambda' = 20.00 + 3.64 = \\mathbf{23.64\\text{ pm}}$；
  - 电子获得的反冲动能等于光子损失的能量：$K_e = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda'}\\right) = 1240\\text{ eV}\\cdot\\text{nm}\\left(\\frac{1}{0.02000} - \\frac{1}{0.02364}\\right) = 62.0\\text{ keV} - 52.45\\text{ keV} = \\mathbf{9.55\\text{ keV}}$。
`
  },

  // ==================== LECTURE 10 / WEEK 11: SCHRÖDINGER EQUATION & POTENTIAL WELLS (4 points) ====================
  "quantum:0": {
    english: "Wavefunction psi(x), Born probability density, normalization & Heisenberg Uncertainty",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Wavefunction\` $\\psi(x)$ · \`Born's probability density\` $|\\psi(x)|^2 = \\psi^*(x)\\psi(x)$（玻恩概率密度：注意一维下 $|\\psi|^2$ 的单位是 **$\\text{m}^{-1}$（每米概率）**，所以 $\\psi$ 本身的单位是 $\\text{m}^{-1/2}$！）· \`Normalization\` $\\int_{-\\infty}^{\\infty}|\\psi(x)|^2\\,dx = 1$（归一化）· \`Heisenberg Uncertainty Principle\` $\\Delta x\\,\\Delta p_x \\ge \\hbar/2,\\ \\Delta E\\,\\Delta t \\ge \\hbar/2$。
- **物理原理彻底讲透**：
  1. **波函数本身不是物理可观测量，它的模平方 $|\\psi(x)|^2$ 才有直接概率意义**：
     在微小区间 $[x, x+dx]$ 找到粒子的概率是 $dP = |\\psi(x)|^2\\,dx$；在有限区间 $[a, b]$ 内找到粒子的概率必须做定积分 **$P(a \\le x \\le b) = \\int_a^b |\\psi(x)|^2\\,dx$**（特别注意：连续区间上“恰好在单个几何点 $x = a$”的概率 $\\int_a^a |\\psi|^2\\,dx = 0$，但那一点的概率**密度** $|\\psi(a)|^2$ 可以最大！）。因为粒子在整个宇宙某处被找到的总概率必为 $100\\%$，所以必须先由 $\\int_{-\\infty}^\\infty |\\psi|^2\\,dx = 1$ 解出归一化常数 $A$！
  2. **海森堡不确定性原理的真实本质（KEATS Tutorial 3 Q4–Q5 重点！）**：
     **它绝不是显微镜不准或测量动作撞歪了电子的“仪器误差”，而是物质波傅里叶叠加的内禀属性**！单一确定动量的平面波 $\\psi = A e^{ik_0 x}$ 在全空间 $|\\psi|^2 = |A|^2$ 处处均匀（$\\Delta p_x = 0 \\implies \\Delta x = \\infty$）；要想把波包在空间上聚拢变窄（$\\Delta x \\downarrow$），就必须叠加越来越多不同波数 $k$ 的余弦波（$\\Delta p_x = \\hbar\\Delta k \\uparrow$），两者乘积永远 $\\ge \\hbar/2$！
- **手把手英文例题演练**：*Normalize $\\psi(x) = A e^{-\\alpha |x|}$ ($\\alpha > 0$) on $(-\\infty, \\infty)$, and find the minimum momentum uncertainty $\\Delta p_x$ of an electron confined within $\\Delta x = 0.10\\text{ nm}$.*
  - 偶函数对称性：$1 = \\int_{-\\infty}^\\infty A^2 e^{-2\\alpha|x|}\\,dx = 2A^2\\int_0^\\infty e^{-2\\alpha x}\\,dx = 2A^2\\left(\\frac{1}{2\\alpha}\\right) = \\frac{A^2}{\\alpha} \\implies \\mathbf{A = \\sqrt{\\alpha}}$；
  - $\\Delta p_x \\ge \\frac{\\hbar}{2\\Delta x} = \\frac{1.055\\times 10^{-34}}{2(1.0\\times 10^{-10})} = \\mathbf{5.28\\times 10^{-25}\\text{ kg}\\cdot\\text{m/s}}$。
`
  },

  "quantum:1": {
    english: "1D Time-Independent Schrödinger Equation (TISE), kinetic curvature & continuity rules",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Time-Independent Schrödinger Equation (TISE)\`（一维定态薛定谔方程）· \`Hamiltonian energy operator\` $\\hat{H} = -\\frac{\\hbar^2}{2m}\\frac{d^2}{dx^2} + V(x)$ · \`Energy eigenvalue\` $E$（能量本征值）· \`Oscillatory vs Exponentially decaying curvature\`（振荡弯曲 vs 指数衰减弯曲）。
- **物理原理彻底讲透**：
  经典总能量守恒是“动能 $+$ 势能 $=$ 总能量”：$\\frac{p^2}{2m} + V(x) = E$。在量子力学中把动量平方换成二阶空间导数算符 $\\hat{p}_x^2 = -\\hbar^2\\frac{d^2}{dx^2}$ 作用到 $\\psi(x)$ 上，就得到了整个量子力学的核心方程：
  $$
  \\mathbf{-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi(x)}{dx^2} + V(x)\\psi(x) = E\\,\\psi(x)} \\quad \\Longleftrightarrow \\quad \\frac{d^2\\psi}{dx^2} = -\\frac{2m}{\\hbar^2}\\big(E - V(x)\\big)\\psi(x)
  $$
  - **看右边形式一秒读懂波函数图像长相（量子看图题神技！）**：
    1. **经典允许区 $E > V(x)$**：$\\psi'' = -k^2\\psi$（二阶导与 $\\psi$ 异号，曲线**永远弯向横轴 $x$**），解为正余弦**驻波/行波振荡** $\\sin(kx), \\cos(kx)$，动能 $E - V$ 越大波长越短、摆动越密集！
    2. **经典禁区 $E < V(x)$（势垒内部！）**：$\\psi'' = +\\kappa^2\\psi$（二阶导与 $\\psi$ 同号，曲线**背离横轴撇开**），解为实指数衰减 **$e^{-\\kappa x}$**！
  - **边界连续性条件**：只要势能 $V(x)$ 有限，$\\psi(x)$ **和它的一阶导数 $\\psi'(x)$ 在界面处都必须连续平滑衔接**（只有在无限高硬墙 $V=\\infty$ 处 $\\psi$ 连续归零而斜率 $\\psi'$ 允许折角跳变）。
- **手把手英文例题演练**：*Verify by direct substitution that $\\psi(x) = A\\sin(kx)$ satisfies the free-particle TISE ($V(x)=0$) and find total energy $E$ in terms of $k$.*
  - 求两次导：$\\psi'(x) = Ak\\cos(kx) \\implies \\psi''(x) = -k^2 A\\sin(kx) = -k^2\\psi(x)$；
  - 代入 TISE：$-\\frac{\\hbar^2}{2m}(-k^2\\psi) + 0 = \\left(\\frac{\\hbar^2 k^2}{2m}\\right)\\psi = E\\psi \\implies \\mathbf{E = \\frac{\\hbar^2 k^2}{2m}}$（恰与 $p = \\hbar k \\implies E = p^2/(2m)$ 完全一致！）。
`
  },

  "quantum:2": {
    english: "1D Infinite Potential Well (Particle in a Box), zero-point energy & probability integrals",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`1D Infinite Square Potential Well / Particle in a Box\`（一维无限深方势阱：$0 < x < L$ 内 $V=0$，壁外 $V=\\infty$）· \`Boundary conditions\` $\\psi(0) = \\psi(L) = 0$ · \`Zero-point energy\` $E_1 > 0$（基态零点能）· \`Internal nodes\`（阱内波节零点数 $= n - 1$）。
- **物理原理彻底讲透（Week 11 最核心必考大题！）**：
  1. **边界条件如何逼出能量量子化**：壁外 $V=\\infty$ 迫使 $\\psi(0)=0$（淘汰掉 $\\cos(kx)$ 项，只剩 $A\\sin(kx)$）和 $\\psi(L)=0 \\implies \\sin(kL)=0 \\implies k_n L = n\\pi$（**正好在盒宽 $L$ 里塞进 $n$ 个半波长 $L = n\\frac{\\lambda_n}{2}$！注意 $n$ 从 $1$ 起算，$n=0$ 会让 $\\psi\\equiv 0$ 代表盒里根本没粒子！**）：
     $$
     \\mathbf{\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)}, \\qquad \\mathbf{E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2 m L^2} = \\frac{n^2 h^2}{8 m L^2} = n^2 E_1} \\qquad (n = 1, 2, 3, \\dots)
     $$
  2. **跟玻尔氢原子能级的三大核心反差（极易考对比！）**：
     - 势阱能级全为正且间距随 $n^2$ **越来越宽**（$E_1, 4E_1, 9E_1, 16E_1\\dots$），而氢原子 $E_n \\propto -1/n^2$ 越高越密；
     - 势阱宽度缩小一半（$L \\to L/2$），所有能级**暴涨 $4$ 倍**（量子点荧光纳米探针尺寸越小发光越偏蓝紫光的原理！）；
     - **零点能 $E_1 = \\frac{h^2}{8mL^2} > 0$**：粒子绝不可能静止在盒底（若 $E=0$ 则 $\\Delta p = 0$，违背海森堡不确定性原理 $\\Delta x \\le L$！）。
  3. **基态 $n=1$ vs 第一激发态 $n=2$ 概率分布秒判**：$n=1$ 在正中央 $x=L/2$ 处概率密度最大；**$n=2$ 在正中央 $x=L/2$ 处恰好是个波节 $|\\psi_2(L/2)|^2 = 0$**，两个峰值在 $L/4$ 和 $3L/4$！
- **手把手英文例题演练**：*An electron is trapped in a $1\\text{D}$ infinite well of width $L = 0.50\\text{ nm}$ (conjugated dye molecule model). Find $E_1$, $E_2$ (in $\\text{eV}$), the photon wavelength emitted in the $n=2 \\to 1$ transition, and $P(0 \\le x \\le L/4)$ in the ground state $n=1$.*
  - $E_1 = \\frac{(6.626\\times 10^{-34})^2}{8(9.109\\times 10^{-31})(0.50\\times 10^{-9})^2} = 2.410\\times 10^{-19}\\text{ J} = \\mathbf{1.50\\text{ eV}}$；$E_2 = 2^2 E_1 = \\mathbf{6.02\\text{ eV}}$；
  - 跃迁光子 $\\Delta E = 3E_1 = 4.51\\text{ eV} \\implies \\lambda = \\frac{1240}{4.51} = \\mathbf{275\\text{ nm}}$（紫外）；
  - 基态前 $1/4$ 盒宽概率（用二倍角降幂 $\\sin^2 u = \\frac{1-\\cos 2u}{2}$）：
    $$
    P\\!\\left(0 \\le x \\le \\frac{L}{4}\\right) = \\frac{2}{L}\\int_0^{L/4}\\sin^2\\!\\left(\\frac{\\pi x}{L}\\right)dx = \\frac{1}{L}\\left[x - \\frac{L}{2\\pi}\\sin\\!\\left(\\frac{2\\pi x}{L}\\right)\\right]_0^{L/4} = \\frac{1}{4} - \\frac{1}{2\\pi}\\sin\\!\\left(\\frac{\\pi}{2}\\right) = \\frac{1}{4} - \\frac{1}{2\\pi} \\approx \\mathbf{0.0908\\ (9.1\\%)}
    $$
`
  },

  "quantum:3": {
    english: "Finite potential barriers, evanescent decay constant kappa & Quantum Tunnelling (STM)",
    md: `
- **英文核心术语 (\`English Terms\`)**：\`Finite potential barrier\`（有限高势垒：高 $V_0$，宽 $w$）· \`Classically forbidden region\` ($E < V_0$) · \`Decay constant\` $\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}$ · \`Quantum tunnelling\`（量子隧穿效应）· \`Transmission probability\` $T \\propto e^{-2\\kappa w}$ · \`Scanning Tunnelling Microscope (STM)\`（扫描隧道显微镜）。
- **物理原理彻底讲透**：
  当能量为 $E$ 的粒子撞向比它能量更高的势垒 $V_0 > E$ 时，经典小球动能不足 $100\\%$ 被弹回；但在量子力学中，势垒内部（$0 < x < w$）波函数不会突变断成 $0$，而是满足 $\\psi'' = +\\kappa^2\\psi$，呈**无振荡的实指数衰减尾巴（Evanescent wave）** $\\psi(x) \\sim e^{-\\kappa x}$：
  $$
  \\mathbf{\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}}, \\qquad \\mathbf{T_{\\text{tunnel}} \\approx G\\,e^{-2\\kappa w}} \\quad (\\text{宽/高势垒 } \\kappa w \\gg 1)
  $$
  只要势垒宽度 $w$ 足够薄，波函数衰减到右边界 $x = w$ 时仍不为零，就能穿透势垒在右侧恢复成自由振荡行波（注意：**穿过去之后右侧还是 $V=0$，粒子的动能和波长与入射前完全相同，绝不会因为隧穿而“减速掉能量”**！变小的只是穿过去的**振幅和概率 $T$**！）。
  - **谁最影响隧穿率？（指数级极端敏感！）**：① **势垒宽度 $w$**：探针与生物样品表面间隙仅变化 $0.1\\text{ nm}$（1 个原子直径），STM 隧穿电流就巨变 10 倍，由此绘出原子表面形貌；② **粒子质量 $m$**：质子质量是电子的 $1836$ 倍，$\\kappa \\propto \\sqrt{m}$ 大 $43$ 倍，故**电子极易发生量子隧穿，重粒子极难隧穿**！
- **手把手英文例题演练**：*An electron of energy $E = 3.0\\text{ eV}$ encounters a barrier of height $V_0 = 5.0\\text{ eV}$ and width $w = 0.40\\text{ nm}$. Calculate $\\kappa$ and the exponential attenuation factor $e^{-2\\kappa w}$.*
  - $V_0 - E = 2.0\\text{ eV} = 3.204\\times 10^{-19}\\text{ J}$；
  - $\\kappa = \\frac{\\sqrt{2(9.109\\times 10^{-31})(3.204\\times 10^{-19})}}{1.055\\times 10^{-34}} = \\frac{7.640\\times 10^{-25}}{1.055\\times 10^{-34}} = \\mathbf{7.24\\times 10^9\\text{ m}^{-1} = 7.24\\text{ nm}^{-1}}$；
  - 隧穿衰减因子 $e^{-2\\kappa w} = e^{-2(7.24)(0.40)} = e^{-5.79} = \\mathbf{3.05\\times 10^{-3}\\ (\\approx 0.31\\%)}$。
`
  }
};
