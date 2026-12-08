# 4CCYB050 Physics for Biomedical Engineering — 一等学位（First-Class Honours）全考点精讲与真题解析笔记

> **Module Code**: `4CCYB050` (`2026–27 SEM1`, 15 Credits)
> **Lecturers**: Prof. Oleg Aslanidi (Module Lead) · Prof. Martin Bishop (Electromagnetism) · Prof. Andrew J. Reader (Intro, Optics & Atomic/Quantum Physics)
> **Target Grade**: **First-Class Honours (70%+ / 冲刺 85%+)**

---

## 0. 官方考核信息、物理常数表与 SI 换算铁律（KEATS 2026–27 核准）

### 0.1 成绩构成与备考要点
- **期末笔试（80%，Exam Period 1，2027 年 1 月）**：**2 小时线下监考笔试（In-Person Invigilated Exam）**。
- **平时考核（20%）**：Coursework 1 & 2（含 Week 8 电磁学大作业）。
- **课程覆盖纠正说明（对比旧版复习站）**：
  - 旧版复习网站第 4–10 讲按通用教材编写（例如误将第 7 讲做成放射性半衰期核衰变），而 **2026–27 KEATS 官方真实授课大纲** 严格分为 **三大模块 10 讲**：
    1. **导论与光学（Weeks 1–4）**：力学量纲导论 $\to$ 几何光学 I（反射折射与光纤内窥镜） $\to$ 几何光学 II（薄透镜与人眼屈光矫正） $\to$ 波动光学（干涉、双缝与薄膜相移）。
    2. **电磁学（Weeks 5, 7, 8，Prof. Martin Bishop）**：静电场（库仑、电偶极子、高斯定律、电势） $\to$ 静磁场（洛伦兹力、质谱/速度选择器、安培定律、毕奥-萨伐尔定律、平行导线与磁偶极矩） $\to$ 电磁学应用（电容器储能、法拉第电磁感应、楞次定律、环状螺线管自感 $L$、RL 瞬态电路、MRI/TMS 医学应用）。
    3. **原子与量子物理（Weeks 9–11，2026 新版讲义）**：Atomic 1（电子发现 $e/m$、卢瑟福 $\alpha$ 散射最近距离、光电效应与 X 射线） $\to$ Atomic 2（黑体辐射 Stefan-Boltzmann & Wien、线状光谱 Rydberg、玻尔氢原子推导） $\to$ Quantum Mechanics（德布罗意物质波与电镜分辨率、电子衍射、海森堡不确定性原理、一维定态薛定谔方程、无限深势阱与量子隧穿）。

### 0.2 必背物理常数与考场秒算捷径

| 物理量名称 | 符号 | 精确 / 常用数值（SI 单位） | 考场秒算捷径（一等学位提速关键！） |
| :--- | :---: | :--- | :--- |
| 真空光速 | $c$ | $2.998 \times 10^8 \approx 3.00 \times 10^8\text{ m}\cdot\text{s}^{-1}$ | $c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}}$ |
| 基本电荷 | $e$ | $1.602 \times 10^{-19}\text{ C}$ | $1\text{ eV} = 1.602 \times 10^{-19}\text{ J}$ |
| 普朗克常数 / 约化常数 | $h,\ \hbar$ | $h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}$，$\hbar = \frac{h}{2\pi} = 1.055 \times 10^{-34}\text{ J}\cdot\text{s}$ | **$hc \approx 1240\text{ eV}\cdot\text{nm}$**（光子能量与波长 3 秒互算！） |
| 电子 / 质子静止质量 | $m_e,\ m_p$ | $m_e = 9.109 \times 10^{-31}\text{ kg}$，$m_p = 1.673 \times 10^{-27}\text{ kg}$ | $m_e c^2 \approx 0.511\text{ MeV}$（判断电子是否需相对论修正） |
| 真空介电常数 / 库仑常数 | $\varepsilon_0,\ k_e$ | $\varepsilon_0 = 8.854 \times 10^{-12}\text{ F}\cdot\text{m}^{-1}$，$k_e = \frac{1}{4\pi\varepsilon_0} = 8.988 \times 10^9\text{ N}\cdot\text{m}^2\text{C}^{-2}$ | $k_e \approx 9.0 \times 10^9$ |
| 真空磁导率 | $\mu_0$ | $4\pi \times 10^{-7} \approx 1.257 \times 10^{-6}\text{ T}\cdot\text{m}\cdot\text{A}^{-1}$ | $\frac{\mu_0}{2\pi} = 2 \times 10^{-7}$（长直导线磁场秒算系数！） |
| 玻尔半径 / 氢基态能量 | $a_0,\ E_1$ | $a_0 = 0.529\text{ \AA} = 5.29 \times 10^{-11}\text{ m}$，$E_1 = -13.6\text{ eV}$ | 里德伯常数 $R_H = 1.097 \times 10^7\text{ m}^{-1}$ |
| 黑体辐射常数 | $\sigma,\ b_{\text{Wien}}$ | $\sigma = 5.670 \times 10^{-8}\text{ W}\cdot\text{m}^{-2}\text{K}^{-4}$，$b = 2.898 \times 10^{-3}\text{ m}\cdot\text{K}$ | 人体皮温 $T \approx 306\text{ K} \implies \lambda_{\max} \approx 9.5\ \mu\text{m}$（远红外体温计原理） |

> [!IMPORTANT]
> **五大 SI 单位换算“血泪陷阱”**：
> 1. **面积与体积必带次幂**：$1\text{ cm}^2 = (10^{-2}\text{ m})^2 = \mathbf{10^{-4}\text{ m}^2}$；$1\text{ mm}^2 = \mathbf{10^{-6}\text{ m}^2}$（如导线直径 $d = 0.2\text{ mm}$，先折算半径 $r = 0.1\text{ mm} = 10^{-4}\text{ m}$，截面积 $A = \pi r^2 = \pi \times 10^{-8}\text{ m}^2$，忘除 $2$ 会错 $4$ 倍！）。
> 2. **光焦度（Dioptre, D）**：$P = 1/f$ 中焦距 **$f$ 必须先换算成米（m）**！（$f = -50\text{ cm} = -0.50\text{ m} \implies P = -2.0\text{ D}$）。
> 3. **eV 与 J 混用陷阱**：凡代入含 $m_e$（kg）、$v$（m/s）或 $\sqrt{2mE}$ 的公式（如德布罗意波长 $\lambda = h/\sqrt{2m_e K}$），**动能 $K$ 必须先乘 $1.602\times 10^{-19}$ 化为焦耳（J）**！若用电压 $V$ 加速电子，直接写 $K = eV$ 最安全。
> 4. **角度制陷阱**：光学法线夹角、磁通量 $\Phi = BA\cos\theta$ 中看清题面给的是“与法线/轴线的夹角（angle with the axis）”还是“与线圈平面的夹角（angle with the plane）”（两者互余！）。

---

## 1. 模块一：力学量纲导论与生物医学光学（Weeks 1 – 4）

### Week 1: Introduction to Physics — 量纲分析、矢量与牛顿力学
1. **量纲齐次性原则（Dimensional Homogeneity）**：
   - 任何物理方程两端量纲必相同；指数、对数、三角函数的自变量（如 $e^{-t/\tau}, \cos(kx - \omega t)$）**必须无量纲（Dimensionless）**！由此立刻推出 $[k] = \text{L}^{-1}$（$\text{m}^{-1}$），$[\omega] = \text{T}^{-1}$（$\text{rad/s}$），$[RC] = [L/R] = \text{T}$（$\text{s}$）。
2. **受力分析与视重（Apparent Weight）**：
   - 台秤读数测量的是**接触支持力 $N$** 而非重力 $mg$。取向上为正方向：$N - mg = ma_y \implies N = m(g + a_y)$。向上减速（$a_y < 0$）或向下加速时失重（$N < mg$）；自由落体 $a_y = -g \implies N = 0$。
3. **动能定理与功率**：$W_{\text{net}} = \int \mathbf{F}_{\text{net}}\cdot d\mathbf{r} = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$；瞬时功率 $P = \mathbf{F}\cdot\mathbf{v}$。

---

### Week 2 (Lecture 1): Geometric Optics I — 反射、折射与医用光纤内窥镜
1. **折射率与界面不变量**：
   $$
   n = \frac{c}{v} \ge 1, \qquad \lambda_n = \frac{\lambda_0}{n}, \qquad f = \text{跨静止介质界面严格不变！}
   $$
2. **斯涅尔折射定律（Snell's Law）与视深**：
   $$
   n_1 \sin\theta_1 = n_2 \sin\theta_2 \quad \text{（}\theta_1, \theta_2 \text{ 一律从界面法线 Normal 量起！）}
   $$
   - 近法线小角度观察视深（Apparent Depth）：$d_{\text{apparent}} \approx d_{\text{real}} \frac{n_{\text{observer}}}{n_{\text{object}}}$（空气看水下：$d_{\text{app}} \approx d_{\text{real}}/1.33$）。
3. **全内反射（Total Internal Reflection, TIR）**：
   - **两个必要条件缺一不可**：① 光从**光密介质射向光疏介质**（$n_1 > n_2$）；② 入射角大于临界角 $\theta_1 > \theta_c$：
     $$
     \theta_c = \arcsin\left(\frac{n_2}{n_1}\right)
     $$
4. **阶跃折射率光纤（Step-Index Optical Fibre — 内窥镜 Endoscopy 核心推导！）**：
   - 设外界介质折射率 $n_0$（空气 $n_0=1$，体液 $n_0\approx 1.33$），纤芯（Core）$n_1$，包层（Cladding）$n_2\ (n_1 > n_2)$。
   - 光线以最大半接受角 $\theta_{\max}$ 从端面射入，端面折射角为 $r_{\max}$（端面法线沿光纤轴），打到侧壁时的**侧壁入射角**为 $\theta_{\text{wall}} = 90^\circ - r_{\max} \ge \theta_c$！
   - 联立端面折射与侧壁临界条件：
     $$
     \cos r_{\max} = \sin\theta_c = \frac{n_2}{n_1} \implies \sin r_{\max} = \sqrt{1 - \frac{n_2^2}{n_1^2}} = \frac{\sqrt{n_1^2 - n_2^2}}{n_1}
     $$
     $$
     \text{数值孔径 }\text{NA} = n_0 \sin\theta_{\max} = n_1 \sin r_{\max} = \sqrt{n_1^2 - n_2^2}
     $$
   - **考官必考陷阱**：端面浸入水/血液（$n_0 = 1.33$）时，$\text{NA} = \sqrt{n_1^2 - n_2^2}$ 不变，但**外界最大接受半角 $\theta_{\max} = \arcsin(\text{NA}/n_0)$ 变窄**！

---

### Week 3 (Lecture 2): Geometric Optics II — 薄透镜成像与人眼屈光矫正

#### 1. 薄透镜公式与 KCL 实正虚负符号约定（Sign Convention）
$$
\frac{1}{f} = \frac{1}{u} + \frac{1}{v}, \qquad m = \frac{h_i}{h_o} = -\frac{v}{u}, \qquad P = \frac{1}{f\text{ [in metres]}}\ \text{(Dioptres, D)}
$$
- **制镜者公式（Lensmaker's Equation）**：$\frac{1}{f} = \left(\frac{n_{\text{lens}}}{n_{\text{med}}} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$；紧贴双薄透镜组合光焦度直接相加：**$P_{\text{total}} = P_1 + P_2$**（即 $\frac{1}{f_{\text{eq}}} = \frac{1}{f_1} + \frac{1}{f_2}$）。

| 物理量 | 取正号（$+$）的物理意义 | 取负号（$-$）的物理意义 |
| :--- | :--- | :--- |
| **焦距 $f$ / 光焦度 $P$** | **会聚/凸透镜（Converging / Convex）** | **发散/凹透镜（Diverging / Concave）** |
| **物距 $u$** | 实物（光线实际发散自透镜入射侧） | 虚物（多透镜系统中前一级会聚光尚未成象即遇第二透镜） |
| **像距 $v$** | **实像（Real image**，在透镜出射侧，**可用光屏接住**） | **虚像（Virtual image**，在透镜入射同侧，光屏接不住） |
| **横向放大率 $m$** | **正立像（Upright / Erect**，单透镜下必对应虚像 $v<0$） | **倒立像（Inverted**，单透镜下必对应实像 $v>0$） |

- **贝塞尔共轭法（固定物屏距离 $D = u + v$ 成实像判据）**：由 $u(D-u) = fD \implies u^2 - Du + fD = 0$，判别式 $\Delta = D^2 - 4fD \ge 0 \implies$ **物屏间距必须满足 $D \ge 4f$** 才能在屏上成清晰实像！两共轭位置间距 $d = \sqrt{D(D-4f)} \implies f = \frac{D^2 - d^2}{4D}$。

#### 2. 人眼光学与近视/远视眼镜度数满分计算法（必考计算！）
- 正常眼（Emmetropia）：角膜提供约 $+40\text{ D}$ 固定屈光力，晶状体（Crystalline lens）由睫状肌调节变凸提供可变光焦度；**远点（Far Point）$= \infty$**，标准**近点（Near Point）$= 25\text{ cm} = 0.25\text{ m}$**。
- **核心万能原理**：**矫正镜片的作用，是把患者想看清的目标物（$u > 0$）成一正立虚像在患者自己裸眼能看清的极限点上（故像距 $v$ 必取负值 $v < 0$！）**：
  1. **近视眼（Myopia — 眼球过长或屈光力过强，平行光聚焦在视网膜前）**：
     - 症状：看不清远处，裸眼**远点有限** $d_{\text{far}}$（例如只能看清 $2.0\text{ m}$ 以内）。
     - 矫正计算：把无穷远处的物体（$u = \infty$）成虚像在患者远点（**$v = -d_{\text{far}}$**）：
       $$
       \frac{1}{f} = \frac{1}{\infty} + \frac{1}{-d_{\text{far}}} = -\frac{1}{d_{\text{far}}} \implies P = -\frac{1}{d_{\text{far}}\text{ [m]}} < 0 \quad \text{（配发散负透镜！）}
       $$
       *例*：远点 $2.0\text{ m} \implies P = -1/2.0 = \mathbf{-0.50\text{ D}}$（若镜眼距 $1.5\text{ cm}$，物像距相对镜片扣减 $0.015\text{ m}$，即 $v = -(2.0 - 0.015) = -1.985\text{ m}$）。
  2. **远视眼 / 老花眼（Hyperopia / Presbyopia — 眼球过短或调节力不足，聚焦在视网膜后）**：
     - 症状：看不清近处，裸眼**近点后退**至 $d_{\text{near}} > 0.25\text{ m}$（例如要拿远到 $75\text{ cm} = 0.75\text{ m}$ 才能看清书）。
     - 矫正计算：把标准阅读距离处的物体（**$u = +0.25\text{ m}$**）成虚像在患者实际近点（**$v = -d_{\text{near}}$**）：
       $$
       \frac{1}{f} = \frac{1}{0.25} + \frac{1}{-d_{\text{near}}} = 4.0 - \frac{1}{d_{\text{near}}} \implies P > 0 \quad \text{（配会聚正透镜！）}
       $$
       *例*：近点 $0.75\text{ m} \implies P = 4.0 - \frac{1}{0.75} = 4.0 - 1.33 = \mathbf{+2.67\text{ D}}$。

---

### Week 4 (Lecture 3): Wave Optics — 波函数、双缝干涉与薄膜干涉半波损失表
1. **谐波方程与相干叠加光强**：
   $$
   y(x,t) = A\cos(kx - \omega t + \phi_0), \qquad k = \frac{2\pi}{\lambda}, \qquad \omega = 2\pi f, \qquad v = \frac{\omega}{k} = f\lambda
   $$
   - 两相干波相位差 $\Delta\phi$ 叠加合成光强：$I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\Delta\phi$；当等强 $I_1 = I_2 = I_0$ 时：
     $$
     I = 4I_0 \cos^2\left(\frac{\Delta\phi}{2}\right) \implies \text{相长极大 } I_{\max} = 4I_0\ (\Delta\phi = 2m\pi),\quad \text{相消极小 } I_{\min} = 0\ (\Delta\phi = (2m+1)\pi)
     $$
2. **杨氏双缝干涉（Young's Double-Slit）**：
   - 几何光程差 $\Delta r = d\sin\theta$：
     - **亮纹（Constructive）**：$d\sin\theta = m\lambda\ (m = 0, \pm 1, \pm 2, \dots)$
     - **暗纹（Destructive）**：$d\sin\theta = \left(m + \frac{1}{2}\right)\lambda$
   - 屏坐标精确式 $y_m = L\tan\theta_m$；近轴小角度近似（$\theta \ll 1\text{ rad}$）：相邻条纹间距 $\Delta y \approx \frac{\lambda L}{d}$（若整套装置浸入折射率 $n$ 的液体，波长缩为 $\lambda_0/n$，条纹间距缩为 $\Delta y / n$！）。
3. **薄膜干涉（Thin-Film Interference — 半波损失 $\pi$ 相移零失误判据！）**：
   - 厚度为 $t$、折射率为 $n_{\text{film}}$ 的薄膜夹在 $n_{\text{top}}$ 与 $n_{\text{bottom}}$ 之间，近垂直入射时几何往返光程为 $2 n_{\text{film}} t$（因为膜内波长是 $\lambda_{\text{film}} = \lambda_0 / n_{\text{film}}$！）。
   - **反射相移铁律**：
     - 光从**低折射率射向高折射率界面反射**（$n_{\text{incident}} < n_{\text{reflector}}$）$\implies$ **产生 $\pi$ 相移（相当于半波长 $\lambda/2$ 半波损失）**！
     - 光从**高折射率射向低折射率界面反射**（$n_{\text{incident}} > n_{\text{reflector}}$）$\implies$ **无相移（$0$ 相移）**！
   - **两种情形直接套公式（$m = 0, 1, 2, \dots$）**：
     - **情形 A：上下两界面反射同有 $\pi$ 相移，或同无相移**（如镜片增透膜：$n_{\text{air}}(1.0) < n_{\text{coating}}(1.38) < n_{\text{glass}}(1.52)$，两次反射全都有 $\pi$ 相移，彼此抵消！）：
       - 反射相长（亮）：$2 n_{\text{film}} t = m\lambda_0\ (m=1,2,\dots)$
       - **反射相消（增透 Anti-reflection 最薄厚度）**：$2 n_{\text{film}} t = \left(m + \frac{1}{2}\right)\lambda_0 \implies \mathbf{t_{\min} = \frac{\lambda_0}{4 n_{\text{film}}}}$！
     - **情形 B：仅一个界面有 $\pi$ 相移**（如空气中的肥皂泡膜：$n_{\text{air}}(1.0) < n_{\text{soap}}(1.33) > n_{\text{air}}(1.0)$，仅上表面有 $\pi$ 相移！）：
       - **反射相长（亮）**：$2 n_{\text{film}} t = \left(m + \frac{1}{2}\right)\lambda_0$
       - 反射相消（暗，极薄处 $t\to 0$ 呈黑色！）：$2 n_{\text{film}} t = m\lambda_0$
4. **单缝衍射暗纹与马吕斯偏振定律**：单缝暗纹 $a\sin\theta = m\lambda\ (m = \pm 1, \pm 2, \dots)$；圆形孔径瑞利分辨角 $\theta_{\min} = 1.22\frac{\lambda}{D}$；线偏振光过检偏器 $I = I_0\cos^2\alpha$。

---

## 2. 模块二：电磁学与生医电磁应用（Weeks 5, 7, 8 — 含 KEATS Problem Class 4–6 真题全解）

### Week 5 (Lecture 4): Electrostatic Fields — 库仑、偶极子、高斯定律与电势

1. **库仑定律与矢量叠加（Problem Class 4 Q1 & Q2）**：
   $$
   \mathbf{F}_{1\to 2} = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r_{12}^2}\hat{\mathbf{r}}_{1\to 2}, \qquad \mathbf{E}(\mathbf{r}) = \frac{\mathbf{F}_{\text{on } q_0}}{q_0} = \sum_i \frac{1}{4\pi\varepsilon_0}\frac{q_i}{r_i^2}\hat{\mathbf{r}}_i
   $$
   - **真题示范（Problem Class 4 Q2）**：原点放 $+2q$，$(a,0)$ 放 $+q$，$(0,a)$ 放 $+3q$，求原点 $+2q$ 受合力：
     - $(a,0)$ 处的 $+q$ 排斥原点 $+2q$ 向**负 $x$ 方向**：$F_x = -\frac{2q^2}{4\pi\varepsilon_0 a^2}$；
     - $(0,a)$ 处的 $+3q$ 排斥原点 $+2q$ 向**负 $y$ 方向**：$F_y = -\frac{6q^2}{4\pi\varepsilon_0 a^2}$；
     - 合力大小 $|\mathbf{F}| = \sqrt{F_x^2 + F_y^2} = \frac{\sqrt{4 + 36}\,q^2}{4\pi\varepsilon_0 a^2} = \frac{\sqrt{10}\,q^2}{2\pi\varepsilon_0 a^2}$，方向位于**第三象限**，与负 $x$ 轴夹角 $\arctan(3) \approx 71.6^\circ$（即与正 $x$ 轴成 $180^\circ + 71.6^\circ = 251.6^\circ$）。
2. **电势（标量叠加）与系统电势能（Problem Class 4 Q1）**：
   $$
   V(\mathbf{r}) = \sum_i \frac{1}{4\pi\varepsilon_0}\frac{q_i}{r_i} \quad (\text{无穷远 } V(\infty)=0), \qquad U_{12} = q_2 V_1(r_{12}) = q_1 V_2(r_{12}) = \frac{q_1 q_2}{4\pi\varepsilon_0 r_{12}}, \qquad \mathbf{E} = -\nabla V
   $$
   - **必考概念对比**：$\mathbf{E} = \mathbf{0}$ 的点，$V$ **不一定为零**（如两等量正电荷连线中点 $\mathbf{E}=\mathbf{0}$ 但 $V = \frac{2kq}{a} > 0$）；反之 $V = 0$ 的点，$\mathbf{E}$ **不一定为零**（如电偶极子中垂面赤道面上处处 $V = 0$，但电场 $\mathbf{E}$ 非零且指向负电荷方向！）。
3. **电偶极子（Electric Dipole — 心电图 ECG 心脏电偶极向量物理基础！Problem Class 4 Q5）**：
   - 电偶极矩定义：**$\mathbf{p} = q\mathbf{d}$**（方向**从负电荷 $-q$ 指向正电荷 $+q$**！）。
   - 远场电势（$r \gg a$）：$\phi(\mathbf{r}) = \frac{1}{4\pi\varepsilon_0}\frac{\mathbf{p}\cdot\hat{\mathbf{r}}}{r^2}$。在垂直于偶极轴的中垂线上，$\mathbf{p} \perp \hat{\mathbf{r}} \implies \mathbf{p}\cdot\hat{\mathbf{r}} = 0 \implies \phi = 0$，与两点电荷电势直接相消严格一致！
   - 外匀强电场中受**力矩** $\boldsymbol{\tau} = \mathbf{p}\times\mathbf{E}$，**势能** $U = -\mathbf{p}\cdot\mathbf{E}$（$\mathbf{p} \parallel \mathbf{E}$ 时势能最低最稳定）。
4. **电通量与高斯定律（Gauss's Law — Problem Class 4 Q3 & Q4）**：
   $$
   \Phi_E = \int \mathbf{E}\cdot d\mathbf{A} = EA\cos\theta\ (\text{匀强场平面}), \qquad \oint_S \mathbf{E}\cdot d\mathbf{A} = \frac{Q_{\text{enclosed}}}{\varepsilon_0}
   $$
   - **四大对称模型结论表**：
     - **均匀带电导体球壳 / 金属球**（半径 $R$，电量 $Q$）：球内 $r < R \implies \mathbf{E} = \mathbf{0},\ V = \frac{Q}{4\pi\varepsilon_0 R}$（等势体！）；球外 $r > R \implies E = \frac{Q}{4\pi\varepsilon_0 r^2},\ V = \frac{Q}{4\pi\varepsilon_0 r}$（等效于全部电荷集中在球心！）。
     - **均匀带电绝缘实心球**（半径 $R$，总电量 $Q$）：球内 $r < R$ 包围电荷 $Q_{\text{enc}} = Q\frac{r^3}{R^3} \implies E = \frac{Qr}{4\pi\varepsilon_0 R^3}$（**正比于 $r$ 线性增长**！）；球外 $r \ge R \implies E = \frac{Q}{4\pi\varepsilon_0 r^2}$。
     - **无限长直均匀线电荷**（线电荷密度 $\lambda$）：圆柱高斯面 $E(2\pi r L) = \frac{\lambda L}{\varepsilon_0} \implies E = \frac{\lambda}{2\pi\varepsilon_0 r}$。
       - *有限长线电荷（Problem Class 4 Q6）*：长 $2a$ 沿 $x\in[-a,a]$，在 $(0,-a)$ 处积分 $dE_y = -\frac{\lambda\,dx}{4\pi\varepsilon_0(x^2+a^2)}\frac{a}{\sqrt{x^2+a^2}}$，令 $x = a\tan\theta\ (\theta\in[-\pi/4, \pi/4])$ 秒积出 $E_y = -\frac{\lambda}{4\pi\varepsilon_0 a}\int_{-\pi/4}^{\pi/4}\cos\theta\,d\theta = -\frac{\sqrt{2}\lambda}{4\pi\varepsilon_0 a}$！
     - **无限大带电平面 / 平行板电容器**：单块大平面两侧场强 $E_{\text{single}} = \frac{\sigma}{2\varepsilon_0}$；两块异号平行金属板（$\pm\sigma$）内部两场同向叠加：**$E_{\text{between}} = \frac{\sigma}{\varepsilon_0}$**，板外抵消为零。

---

### Week 7 (Lecture 5): Magnetic Fields — 洛伦兹力、毕奥-萨伐尔与安培环路定律

1. **磁通量与磁偶极矩（Problem Class 5 Q1 & Q2）**：
   - 单匝面积 $A$ 在匀强磁场 $B$ 中的磁通量 $\Phi_{\text{1-turn}} = BA\cos\theta$；$N$ 匝紧密线圈的总磁链（Flux linkage）为 $N\Phi = NBA\cos\theta$（旋转至轴线与 $\mathbf{B}$ 垂直 $\theta = 90^\circ$ 时磁通为零）。
   - **磁偶极矩（Magnetic Dipole Moment）**：$\boldsymbol{\mu} = NIA\hat{\mathbf{n}}$（单位 $\text{A}\cdot\text{m}^2$，右手四指顺电流弯曲，大拇指即 $\hat{\mathbf{n}}$）。外场力矩 $\boldsymbol{\tau} = \boldsymbol{\mu}\times\mathbf{B}$，势能 $U = -\boldsymbol{\mu}\cdot\mathbf{B}$（MRI 核自旋磁矩进动与线圈受力的核心方程）。
2. **洛伦兹力、回旋运动与速度选择器（Problem Class 5 Q5）**：
   $$
   \mathbf{F} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})
   $$
   - 磁场力 $\mathbf{F}_B = q\mathbf{v}\times\mathbf{B}$ **恒垂直于速度 $\mathbf{v}$，故磁场力对点电荷永不做功（动能与速率 $|\mathbf{v}|$ 恒定）**！注意 $q < 0$（电子）时受力方向与右手叉积方向**相反**！
   - **回旋半径与回旋频率**（$\mathbf{v} \perp \mathbf{B}$）：
     $$
     |q|vB = \frac{mv^2}{r} \implies r = \frac{mv}{|q|B}, \qquad T = \frac{2\pi r}{v} = \frac{2\pi m}{|q|B}, \qquad f_c = \frac{|q|B}{2\pi m}\ (\text{与速率 } v \text{ 无关！})
     $$
   - **正交电磁场速度选择器（Velocity Selector — Problem Class 5 Q5 iv）**：要使粒子沿直线匀速通过，需电力与磁力等大反向 $\mathbf{F}_E + \mathbf{F}_B = \mathbf{0} \implies q\mathbf{E} = -q(\mathbf{v}\times\mathbf{B}) \implies \mathbf{E = vB}$ $\implies$ 只有速率恰为 $v = E/B$ 的粒子不偏转！
3. **载流导线电子漂移速度与安培力（Problem Class 5 Q6）**：
   - 微观电流公式：**$I = n A e v_d$** $\implies$ 漂移速度 $v_d = \frac{I}{n A e}$（例如 $d=1\text{ mm}$ 铜线通 $10\text{ A}$，$n = 5\times 10^{28}\text{ m}^{-3}$，$A = \pi(0.5\times 10^{-3})^2 \approx 7.854\times 10^{-7}\text{ m}^2 \implies v_d \approx 1.59\times 10^{-3}\text{ m/s}$！）。
   - 载流直导线安培力：$\mathbf{F} = I\mathbf{L}\times\mathbf{B}$（单位长度受力 $F/L = IB\sin\theta$）。
4. **安培环路定律与毕奥-萨伐尔定律（Problem Class 5 Q3, Q4, Q7）**：
   - **安培环路定律（Ampère's Law）**：$\oint_C \mathbf{B}\cdot d\mathbf{l} = \mu_0 I_{\text{enclosed}}$。
     - **无限长直载流导线**：同心圆环路 $B(2\pi r) = \mu_0 I \implies B(r) = \frac{\mu_0 I}{2\pi r}$。
     - *Problem Class 5 Q3(iii) 经典积分真题*：长直导线旁矩形面（宽从 $r_1$ 到 $r_2 = r_1 + b$，长 $a$）的磁通量——**因 $B(r)$ 随 $r$ 变化，绝不能直接写 $BA$，必须切片积分 $dA = a\,dr$**：
       $$
       \Phi_B = \int_{r_1}^{r_2} \frac{\mu_0 I}{2\pi r}(a\,dr) = \frac{\mu_0 I a}{2\pi}\ln\left(\frac{r_2}{r_1}\right) = \frac{\mu_0 I a}{2\pi}\ln\left(1 + \frac{b}{r_1}\right) \xrightarrow{b \ll r_1} \approx \frac{\mu_0 I a b}{2\pi r_1}
       $$
     - **两平行长直导线单位长度相互作用力（Problem Class 5 Q7）**：
       $$
       \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d} \quad \text{（**同向电流相吸，反向电流相斥**！由牛顿第三定律，两线受力大小必相等！）}
       $$
       同向电流 $I_1, I_2$ 连线之间磁场反向，净磁场为零点距导线 1 的距离满足 $\frac{I_1}{x} = \frac{I_2}{d - x} \implies x = \frac{I_1}{I_1 + I_2}d$。
     - **理想长直螺线管（Solenoid，MRI 主磁体 $B_0$ 模型）**：管内匀强 $B = \mu_0 n I = \mu_0 \frac{N}{\ell}I$，管外 $B \approx 0$。
   - **毕奥-萨伐尔定律（Biot-Savart Law）**：$d\mathbf{B} = \frac{\mu_0 I}{4\pi}\frac{d\mathbf{l}\times\hat{\mathbf{r}}}{r^2}$。
     - 圆形电流环圆心：$B = \frac{\mu_0 I}{2R}$；
     - *Problem Class 5 Q4 正方形单匝线圈（边长 $2a$）中心磁场*：4 条有限长直边叠加，每条边距中心垂直距离 $a$，两端张角均为 $\pm 45^\circ$，单边贡献 $\frac{\mu_0 I}{4\pi a}(\sin 45^\circ + \sin 45^\circ) = \frac{\sqrt{2}\mu_0 I}{4\pi a}$，四边同向相加得 **$B_{\text{centre}} = \frac{\sqrt{2}\mu_0 I}{\pi a}$**！

---

### Week 8 (Lecture 6): Applications of Electromagnetism — 电容储能、电磁感应、自感与 RL 电路

1. **平行板与同心球壳电容器推导（Problem Class 6 Q1 & Q2 — 完整 6 问推导模板！）**：
   - **平行板电容器**：$E = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}$，且 $V = Ed \implies C = \frac{Q}{V} = \frac{\varepsilon_0 A}{d}$（填充电介质 $\varepsilon_r$ 则 $C = \frac{\varepsilon_r\varepsilon_0 A}{d}$；神经轴突细胞膜厚度 $d\approx 7\text{ nm}, \varepsilon_r\approx 7 \implies c_m = C/A \approx 0.9\ \mu\text{F/cm}^2$！）。
   - **同心球壳电容器（内半径 $a$ 带 $+Q$，外半径 $b$ 带 $-Q$，Problem Class 6 Q2）**：
     - $r < a$（包围电荷 $0$）与 $r > b$（包围净电荷 $+Q - Q = 0$）：**$E = 0$**；
     - $a < r < b$：高斯定律得 $\mathbf{E} = \frac{Q}{4\pi\varepsilon_0 r^2}\hat{\mathbf{r}}$；
     - 两壳电势差：$\Delta V = \int_a^b E\,dr = \frac{Q}{4\pi\varepsilon_0}\left(\frac{1}{a} - \frac{1}{b}\right) = \frac{Q(b - a)}{4\pi\varepsilon_0 ab}$；
     - **电容**：$C = \frac{Q}{\Delta V} = 4\pi\varepsilon_0 \frac{ab}{b - a}$；
     - **电场能量密度** $u_E = \frac{1}{2}\varepsilon_0 E^2 = \frac{Q^2}{32\pi^2\varepsilon_0 r^4}$；积分体积元 $4\pi r^2\,dr$ 从 $a$ 到 $b$（或直接用 $U = \frac{Q^2}{2C}$）得总储能：
       $$
       U = \frac{Q^2}{2C} = \frac{1}{2}\frac{Q^2}{4\pi\varepsilon_0}\left(\frac{b - a}{ab}\right)
       $$
2. **法拉第电磁感应定律与楞次定律（Faraday's & Lenz's Laws — Problem Class 6 Q3 & Q4）**：
   $$
   \mathcal{E} = -N\frac{d\Phi_B}{dt}, \qquad I_{\text{induced}} = \frac{|\mathcal{E}|}{R_{\text{coil}}}
   $$
   - *Problem Class 6 Q4 导线电阻细节*：$N=50$ 匝圆线圈（线圈直径 $D_{\text{coil}} = 4\text{ cm}$）用直径 $d_{\text{wire}} = 0.2\text{ mm}$、电导率 $\sigma_c = 5.9\times 10^7\ (\Omega\cdot\text{m})^{-1}$ 的铜丝绕成：
     - 铜丝**总长度** $\ell = N(\pi D_{\text{coil}}) = 50\pi(0.04) = 2\pi\text{ m}$，铜丝**横截面积** $A_{\text{wire}} = \pi(d_{\text{wire}}/2)^2 = \pi(10^{-4})^2\text{ m}^2$，故线圈总电阻 $R = \frac{\ell}{\sigma_c A_{\text{wire}}} \approx 3.39\ \Omega$；
     - 磁通截面积则是**线圈圆面积** $A_{\text{coil}} = \pi(D_{\text{coil}}/2)^2 = \pi(0.02)^2\text{ m}^2$（**千万别把铜丝截面积和线圈磁通面积混为一谈！**）；$|\mathcal{E}| = N A_{\text{coil}}\frac{\Delta B}{\Delta t} = 50\pi(0.02)^2 \frac{0.4}{4} \approx 6.28\times 10^{-3}\text{ V} \implies I \approx 1.85\text{ mA}$。该微小感应电流产生的自磁场 $B_{\text{self}} \sim \frac{\mu_0 N I}{D_{\text{coil}}} \sim 2.9\times 10^{-6}\text{ T} \ll 0.4\text{ T}$，故完全可忽略自感磁通！
   - **楞次定律 4 步判向法**：① 定原磁场 $\mathbf{B}_{\text{ext}}$ 方向 $\to$ ② 看磁通是**增加**还是**减少** $\to$ ③ 增反减同定感应磁场 $\mathbf{B}_{\text{ind}}$ 方向 $\to$ ④ 右手螺旋定感应电流方向。
   - 动生电动势：导体棒以速率 $v$ 垂直切割匀强磁场 $B$：$|\mathcal{E}| = B\ell v$。
3. **环形螺线管自感推导与 RL 瞬态衰减（Problem Class 6 Q5 & Q6）**：
   - **自感定义**：$N\Phi_B = L I \implies \mathcal{E}_L = -L\frac{dI}{dt}$，磁场储能 $U_B = \frac{1}{2}LI^2$（磁场能量密度 $u_B = \frac{B^2}{2\mu_0}$）。
   - *Problem Class 6 Q5 大半径环状螺线管（Toroid，$n$ 匝，大半径 $a \gg \Delta a$，截面 $\Delta a \times b$）*：
     - 由安培定律在环内 $B(2\pi a) \approx \mu_0 n I \implies B \approx \frac{\mu_0 n I}{2\pi a}$；
     - 单匝磁通 $\Phi_1 = B(b\,\Delta a)$，总磁链 $n\Phi_1 = \frac{\mu_0 b n^2 \Delta a}{2\pi a}I \implies \mathbf{L \approx \frac{\mu_0 b n^2 \Delta a}{2\pi a}}$！
   - *Problem Class 6 Q6 电感 $L$ 与电阻 $R$ 并联断电瞬态衰减*：
     - $t=0$ 断开外电源后，$L$ 与 $R$ 构成闭合回路，基尔霍夫电压定律 $L\frac{dI}{dt} + IR = 0$，初值 $I(0) = I_0$；
     - 分离变量 $\int_{I_0}^{I(t)}\frac{dI}{I} = -\frac{R}{L}\int_0^t dt \implies \mathbf{I(t) = I_0 e^{-(R/L)t}}$（时间常数 $\tau_L = L/R$；对比 RC 电路时间常数 $\tau_C = RC$！）。
4. **麦克斯韦方程组、电磁波与医学电磁技术**：
   - 真空电磁波：$\mathbf{E} \perp \mathbf{B} \perp \mathbf{k}$，$E_0 = c B_0$，$c = \frac{1}{\sqrt{\mu_0\varepsilon_0}}$。
   - **生医应用**：**TMS（经颅磁刺激）** 利用头皮外脉冲大电流线圈产生快速变化的 $\frac{d\mathbf{B}}{dt}$，依拉第定律在大脑皮层诱发感应电场刺激神经元；**MRI** 利用超导螺线管产生 $1.5\text{–}3\text{ T}$ 主磁场 $B_0$、梯度线圈编码空间位置、射频（RF）线圈接收磁化矢量进动产生的法拉第感应电动势信号。

---

## 3. 模块三：原子物理与量子力学基础（Weeks 9 – 11 — 2026 新版讲义全对齐）

### Week 9 (Atomic Physics 1): 电子荷质比、卢瑟福散射、光电效应与 X 射线
1. **J.J. Thomson 阴极射线测荷质比 $e/m_e$ 与 Millikan 油滴实验**：
   - Thomson：先用正交场平衡 $eE = evB \implies v = E/B$，再撤去磁场（或仅留单场偏转）测偏转量定出 $e/m_e = 1.76\times 10^{11}\text{ C/kg}$；Millikan 悬浮带电油滴 $qE = mg$ 证明电荷量子化 $q = Ne$。
2. **卢瑟福 $\alpha$ 粒子金箔散射与最近接近距离（Distance of Closest Approach $d_{\min}$）**：
   - 绝大多数 $\alpha$ 粒子直线穿过，极少数发生 $>90^\circ$ 大角度背散射 $\implies$ 推翻汤姆孙葡萄干布丁模型，证明原子正电荷与几乎全部质量集中在半径 $\sim 10^{-15}\text{–}10^{-14}\text{ m}$ 的**原子核**中！
   - **对心碰撞最近距离 $d_{\min}$ 推导（能量守恒必考！）**：动能为 $K_\alpha$ 的 $\alpha$ 粒子（电荷 $+2e$）正对原子序数 $Z$ 的靶核（电荷 $+Ze$，金核 $Z=79$）飞去，在最近点瞬时速度为零，全部初动能转化为库仑电势能：
     $$
     K_\alpha = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{d_{\min}} \implies d_{\min} = \frac{2 Z e^2}{4\pi\varepsilon_0 K_\alpha}
     $$
     *（给出核半径的实验上界！）*
3. **爱因斯坦光电效应方程（Photoelectric Effect）**：
   $$
   E_\gamma = hf = \frac{hc}{\lambda}, \qquad K_{\max} = hf - \phi = e V_{\text{stop}} \implies V_{\text{stop}} = \left(\frac{h}{e}\right)f - \frac{\phi}{e}
   $$
   - **经典波动论无法解释的三大实验事实**（必考简答/选择！）：
     1. 存在**截止频率（Threshold frequency $f_0 = \phi/h$）**：当 $f < f_0$ 时，**无论光强多大，绝对没有光电子逸出**；
     2. 光电子最大初动能 $K_{\max}$（即截止电压 $V_{\text{stop}}$）**只与入射光频率 $f$ 线性相关，与光强无关**（增大光强只增加每秒光子数，从而增大饱和光电流！）；
     3. 光电子发射**瞬时发生**（响应时间 $<10^{-9}\text{ s}$），无需经典波的能量积累时间。
4. **医用 X 射线管轫致辐射与 Duane-Hunt 最短截止波长**：
   - 高压 $V$ 加速电子轰击钨/钼阳极靶，当单个电子在一次碰撞中将全部动能 $eV$ 转化为一个 X 射线光子时，波长最短、频率最高：
     $$
     eV = hf_{\max} = \frac{hc}{\lambda_{\min}} \implies \lambda_{\min} = \frac{hc}{eV} \approx \frac{1240\text{ eV}\cdot\text{nm}}{eV} = \frac{1.24\text{ nm}}{V\text{ [in kV]}}
     $$

---

### Week 10 (Atomic Physics 2): 黑体辐射、氢原子光谱与玻尔模型完整推导
1. **黑体辐射三大定律（Blackbody Radiation）**：
   - **斯特藩-玻尔兹曼定律（Stefan-Boltzmann Law）**：总辐射功率 $P = A \varepsilon \sigma T^4$（$T$ 必用**开尔文 K**！）。
   - **维恩位移定律（Wien's Displacement Law）**：峰值辐射波长 $\lambda_{\max} T = 2.898 \times 10^{-3}\text{ m}\cdot\text{K}$。
   - **紫外灾难与普朗克能量子假说**：经典瑞利-金斯公式 $I(\lambda)\propto T/\lambda^4$ 在短波紫外端发散为无穷大（Ultraviolet catastrophe）；Planck 假设谐振子能量量子化 $E_n = nhf$，导出普朗克黑体谱公式 $u(\lambda,T) = \frac{8\pi hc}{\lambda^5}\frac{1}{e^{hc/(\lambda k_B T)} - 1}$ 完美吻合全波段实验。
2. **氢原子线状光谱与里德伯公式（Rydberg Formula）**：
   $$
   \frac{1}{\lambda} = R_H Z^2 \left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right) \qquad (n_i > n_f \text{ 为发射光谱})
   $$
   - **三大谱系速记**：**Lyman 莱曼系**（跃迁至 $n_f = 1$，紫外区 UV）；**Balmer 巴耳末系**（跃迁至 $n_f = 2$，含 4 条可见光如 $3\to 2$ 红光 $656\text{ nm}$，$4\to 2$ 蓝绿光 $486\text{ nm}$）；**Paschen 帕邢系**（跃迁至 $n_f = 3$，红外区 IR）。
   - **多级跃迁波长关系**：能量可加 $E_{4\to 2} = E_{4\to 3} + E_{3\to 2} \implies$ **倒波长可加** $\frac{1}{\lambda_{4\to 2}} = \frac{1}{\lambda_{4\to 3}} + \frac{1}{\lambda_{3\to 2}}$（绝不能直接把波长相加！）。
3. **玻尔模型（Bohr Model）三大假设与两步满分推导**：
   - **假设**：① 定态轨道不辐射；② **轨道角动量量子化 $L = m_e v r = n\hbar\ (n=1,2,3,\dots)$**；③ 跃迁辐射/吸收光子 $hf = |E_i - E_f|$。
   - **推导轨道半径 $r_n$ 与能级 $E_n$**（类氢离子核电荷 $+Ze$，氢原子取 $Z=1$）：
     1. 库仑引力提供向心力：$\frac{Z e^2}{4\pi\varepsilon_0 r^2} = \frac{m_e v^2}{r} \implies m_e v^2 r = \frac{Z e^2}{4\pi\varepsilon_0}$；
     2. 联立 $v = \frac{n\hbar}{m_e r}$ 代入消去 $v$：
        $$
        r_n = \frac{4\pi\varepsilon_0 \hbar^2}{m_e e^2}\frac{n^2}{Z} = \frac{n^2}{Z} a_0 \qquad (a_0 = 0.0529\text{ nm})
        $$
     3. 总能量 $E_n = K + U = \frac{1}{2}m_e v^2 - \frac{Ze^2}{4\pi\varepsilon_0 r_n} = -\frac{1}{2}\frac{Ze^2}{4\pi\varepsilon_0 r_n}$（注意：**$K = -E_n > 0,\ U = 2E_n < 0$**！）：
        $$
        E_n = -\left(\frac{m_e e^4}{8\varepsilon_0^2 h^2}\right)\frac{Z^2}{n^2} = -\frac{13.6\text{ eV}\cdot Z^2}{n^2}
        $$
     - **电离能（Ionization energy）**：从态 $n$ 跃迁至自由态 $E_\infty = 0$ 所需最小能量 $\Delta E_{\text{ion}} = 0 - E_n = +\frac{13.6\text{ eV}\cdot Z^2}{n^2}$（基态氢电离能为 $+13.6\text{ eV}$，$n=2$ 态电离能为 $+3.40\text{ eV}$）。

---

### Week 11 (Atomic Physics 3): Quantum Mechanics — 物质波、不确定性原理与薛定谔势阱（含 2026 Tutorial 3 真题全解）

1. **德布罗意物质波（de Broglie Wavelength）与电子显微镜 / 电子衍射（2026 Tutorial 3 Q1–Q4 真题！）**：
   $$
   \lambda_{\text{dB}} = \frac{h}{p} = \frac{h}{mv}, \qquad p = \hbar k \quad \left(k = \frac{2\pi}{\lambda} = 2\pi\xi,\ \xi = \frac{1}{\lambda} \text{ 为空间频率}\right)
   $$
   - **经电压 $V$ 加速的电子（非相对论近似 $eV \ll m_e c^2 = 511\text{ keV}$）**：
     $$
     K = eV = \frac{p^2}{2m_e} \implies v = \sqrt{\frac{2eV}{m_e}}, \qquad \lambda_{\text{dB}} = \frac{h}{\sqrt{2 m_e e V}} \approx \frac{1.226\text{ nm}}{\sqrt{V\text{ [in Volts]}}}
     $$
   - **真题精解（2026 Tutorial 3 Q1 — Davisson-Germer 镍晶体电子衍射）**：
     - 加速电压 $V = 54\text{ V}$ $\implies$ 理论德布罗意波长 $\lambda = \frac{6.626\times 10^{-34}}{\sqrt{2(9.109\times 10^{-31})(1.602\times 10^{-19})(54)}} \approx \mathbf{0.167\text{ nm}}$；由镍表面原子间距 $D = 0.218\text{ nm}$、一阶衍射极大角 $\theta = 50^\circ$，表面光栅方程 $D\sin\theta = 0.218\sin 50^\circ \approx \mathbf{0.167\text{ nm}}$，实验与德布罗意公式惊人吻合！
   - **真题精解（2026 Tutorial 3 Q2 — $40,000\text{ V}$ 电子显微镜分辨率）**：
     - $V = 40\text{ kV}$：$v = \sqrt{\frac{2(1.602\times 10^{-19})(4\times 10^4)}{9.109\times 10^{-31}}} \approx 1.19 \times 10^8\text{ m/s}$（约 $0.396c$；非相对论 $\lambda = \frac{h}{m_e v} \approx \mathbf{6.13 \times 10^{-12}\text{ m} = 6.13\text{ pm}}$，若计入相对论修正为 $6.02\text{ pm}$）。
     - **满分评述（4 marks 给分点）**：① 相比可见光波长（$\sim 400\text{–}700\text{ nm}$），该电子波长**短约 $10^5$ 倍**，突破光学衍射极限实现纳米/亚纳米细胞超微结构成像；② 相比原子尺寸（$\sim 0.1\text{–}0.2\text{ nm} = 100\text{–}200\text{ pm}$），该波长**比单个原子直径还小约 $20\text{–}30$ 倍**，足以分辨晶体原子晶格！
   - **真题精解（2026 Tutorial 3 Q3 — 玻尔轨道驻波解释）**：
     - 氢原子 $n=1$：$v_1 = \frac{\hbar}{m_e a_0} \approx 2.19\times 10^6\text{ m/s}$，$\lambda_1 = \frac{h}{m_e v_1} = 2\pi a_0 \approx 0.332\text{ nm}$；$n=2$：$v_2 = v_1/2 \approx 1.09\times 10^6\text{ m/s}$，$\lambda_2 = 2\lambda_1 = 4\pi a_0 \approx 0.665\text{ nm}$。
     - 第 $n$ 轨道周长 $2\pi r_n = 2\pi (n^2 a_0)$，而 $\lambda_n = \frac{h}{m_e(v_1/n)} = 2\pi n a_0 \implies$ **周长与波长之比 $\frac{2\pi r_n}{\lambda_n} = n$**！即第 $n$ 玻尔轨道恰好容纳**整数 $n$ 个德布罗意波长**形成闭合环形驻波（$2\pi r_n = n\lambda_n \iff m_e v_n r_n = n\hbar$）！
   - **真题精解（2026 Tutorial 3 Q4 — 单一动量波函数）**：注意实余弦波 $\cos(kx) = \frac{e^{ikx}+e^{-ikx}}{2}$ 实际上是 $+p$ 与 $-p$ 两个相反动量的叠加；严格具有单一确定动量 $p = +\hbar k$ 的空间波函数可写为 $A e^{ikx}$、$A(\cos kx + i\sin kx)$、$A e^{i(kx + \phi_0)}$（乘任意常数相位因子 $e^{i\phi_0}$ 不改变动量与概率密度 $|\psi|^2 = |A|^2$）。
2. **海森堡不确定性原理（Heisenberg Uncertainty Principle — 2026 Tutorial 3 Q5）**：
   $$
   \Delta x \,\Delta p_x \ge \frac{\hbar}{2}, \qquad \Delta E \,\Delta t \ge \frac{\hbar}{2}
   $$
   - 物理本质（傅里叶波包叠加）：单一余弦波（$\Delta p_x = 0$）在全空间无限延展（$\Delta x = \infty$）；叠加越来越多不同空间频率 $k$ 的余弦波（动量展宽 $\Delta p_x$ 增大）时，波包在空间上越来越窄（位置不确定度 $\Delta x$ 缩小）！这也是量子势阱基态零点能 $E_1 > 0$ 绝不可能为零的根本原因。
3. **一维薛定谔方程、无限深方势阱与量子隧穿**：
   - **玻恩概率诠释与归一化**：粒子出现在 $[a,b]$ 内的概率为 $P(a\le x\le b) = \int_a^b |\Psi(x,t)|^2\,dx$（一维概率密度 $|\Psi|^2$ 的单位为 $\text{m}^{-1}$！）；全空间归一化条件 $\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1$。
   - **一维定态（时间无关）薛定谔方程（TISE）**：
     $$
     -\frac{\hbar^2}{2m}\frac{d^2\psi(x)}{dx^2} + V(x)\psi(x) = E\psi(x)
     $$
   - **一维无限深势阱（1D Infinite Potential Well：$0 < x < L$ 内 $V=0$，壁外 $V=\infty$）**：
     - 边界条件 $\psi(0) = 0,\ \psi(L) = 0$ + 归一化 $\int_0^L \psi_n^2\,dx = 1$ 给出：
       $$
       \psi_n(x) = \sqrt{\frac{2}{L}}\sin\left(\frac{n\pi x}{L}\right), \qquad E_n = \frac{n^2 \pi^2 \hbar^2}{2 m L^2} = \frac{n^2 h^2}{8 m L^2} = n^2 E_1 \qquad (n = 1, 2, 3, \dots)
       $$
     - **三大必考性质**：
       1. **零点能非零**：最低基态为 **$n = 1$**（$n=0$ 会导致 $\psi\equiv 0$ 无粒子存在，严禁取 $n=0$！），$E_1 = \frac{h^2}{8mL^2} > 0$；且 **$E_n \propto n^2 / L^2$**（阱宽 $L$ 加倍，同量子数能量变为 **$1/4$**！）。
       2. **内部节点数（Internal Nodes，不含两端墙）** $= \mathbf{n - 1}$。
       3. **区间概率万能积分公式**：利用 $\sin^2\theta = \frac{1 - \cos(2\theta)}{2}$：
          $$
          P(a \le x \le b) = \frac{2}{L}\int_a^b \sin^2\left(\frac{n\pi x}{L}\right)dx = \left[\frac{x}{L} - \frac{\sin(2n\pi x/L)}{2n\pi}\right]_a^b
          $$
          *(秒杀特例：任意对称半阱 $[0, L/2]$ 概率恒为 $1/2$；前四分之一阱 $[0, L/4]$ 概率为 $\frac{1}{4} - \frac{\sin(n\pi/2)}{2n\pi}$——故 $n=1$ 时为 $\frac{1}{4} - \frac{1}{2\pi} \approx 0.0908$，而 $n=2$ 时 $\sin\pi=0$ 恰为 $0.25$！)*
   - **有限高势垒与量子隧穿（Quantum Tunnelling）**：
     - 当粒子能量低于势垒高度 $E < V_0$ 时，经典禁阻区内波函数不突变归零，而是呈实指数衰减 $\psi(x) \propto e^{-\kappa x}$，衰减常数：
       $$
       \kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}
       $$
     - 厚为 $w$ 的势垒透射隧穿概率 $T \propto e^{-2\kappa w}$（对质量 $m$、势垒宽度 $w$ 和能差 $\sqrt{V_0-E}$ 呈指数极端敏感——扫描隧道显微镜 STM 原子级表面成像与生物酶催化质子/电子转移的核心物理机制！）。

---

## 4. 冲刺一等学位（80%+）物理考场高频失分警示清单

1. **透镜与球面镜虚像符号**：看到 **“virtual image / upright image / myopia / hyperopia”**，立刻确认像距 **$v < 0$**！
2. **光纤接受角基准线**：端面折射角相对**轴线（端面法线）**，侧壁全反射角相对**侧壁法线**（两者加起来等于 $90^\circ$，千万别把轴线夹角直接代入 $\theta > \theta_c$！）。
3. **双缝条纹计数陷阱**：从第 $-3$ 级亮纹量到第 $+3$ 级亮纹之间有 **$6$ 个条纹间距**（$3 - (-3) = 6$），虽然肉眼数出 $7$ 条亮线，除数必须是 **$6$**！
4. **电场 vs 电势矢量标量混淆**：求电场 $\mathbf{E}$ 或库仑力 $\mathbf{F}$ 必须先画箭头分解 $x, y$ 分量再勾股定理合成；求电势 $V$ 则是直接带正负号代数相加，绝不能分解分量！
5. **负电荷磁洛伦兹力反转**：电子（$q = -e < 0$）做 $\mathbf{v}\times\mathbf{B}$ 时，右手定则比划完后**必须反向**！
6. **磁通量非均匀场积分**：长直导线周围磁场 $B(r) = \frac{\mu_0 I}{2\pi r}$ 不是匀强场，穿过旁边矩形框的磁通必须对 $dr/r$ 积分得 $\ln(r_2/r_1)$！
7. **氢原子跃迁波长**：先算能级差 $\Delta E = |E_f - E_i|$（单位 $\text{eV}$），再用 $\lambda = \frac{1240\text{ eV}\cdot\text{nm}}{\Delta E}$ 一步到位，比代 $R_H$ 倒数少按 5 次计算器，错误率直降 90%！
8. **无限深势阱基态与缩放**：基态是 $n=1$（不是 $n=0$），第 1 激发态（first excited state）是 **$n=2$**（不是 $n=1$）！看清题目说的是 *ground state ($n=1$)* 还是 *first excited state ($n=2$)*！
