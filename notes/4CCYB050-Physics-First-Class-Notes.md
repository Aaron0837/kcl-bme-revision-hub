# 4CCYB050 Physics for Biomedical Engineering — First-Class Bilingual Textbook, Derivations & KEATS Problem Classes

> **Module Code & Title**: `4CCYB050` *Physics for Biomedical Engineering* (`2026–27 SEM1`, 15 Credits)
> **Lecturers**: Prof. Oleg Aslanidi (Module Lead) · Prof. Martin Bishop (Weeks 5, 7, 8 Electromagnetism) · Prof. Andrew J. Reader (Week 1 Intro, Weeks 2–4 Optics & Weeks 9–11 Atomic/Quantum Physics)
> **Assessment Structure**: **80% Period 1 In-Person Invigilated Exam (2 hours)** + **20% Coursework**.

---

## 0. English Physics Exam Stem Decoder, Constants & Standard Derivation Assumptions (物理英文审题词典与推导必写英文假设句)

### 0.1 Lethal English Wording Traps on KCL Physics Papers (考场最易读错导致整题归零的 14 组英文表述)

| Exact English Wording in Question | 中文精准破译 | Critical Mathematical Consequence (代数符号与角度后果！) |
| :--- | :--- | :--- |
| **`Angle of incidence / refraction`** | 入射角 / 折射角 | **永远是光线与界面法线（`Normal to the interface`）的夹角**！若题目给 *"makes an angle of $20^\circ$ with the surface/mirror"*，入射角是 **$90^\circ - 20^\circ = 70^\circ$**！ |
| **`Axis of the coil/loop makes an angle θ with B`** vs **`Plane of the loop makes an angle α with B`** | **线圈轴线（即法线！）与磁场成 $\theta$ 角** vs **线圈平面与磁场成 $\alpha$ 角** | 通量公式 $\Phi = BA\cos\theta$ 中的 $\theta$ 是**轴线/法线夹角**！若给 `axis makes 30°` 直接代 $\cos 30^\circ$；若给 `plane makes 30°` 必须代 $\cos(90^\circ - 30^\circ) = \cos 60^\circ$！ |
| **`Converging` (`Convex`) vs `Diverging` (`Concave`) `lens`** | 会聚（凸）透镜 vs 发散（凹）透镜 | 会聚透镜 **$f > 0,\ P > 0$**；发散透镜 **$f < 0,\ P < 0$**（配近视眼镜 `Myopia` 必为负光焦度！） |
| **`Real, inverted image` vs `Virtual, upright (erect) image`** | 倒立实像（可投到光屏 `Screen` 上） vs 正立虚像（无法投到光屏上） | 实像 **$v > 0,\ m < 0$**；虚像 **$v < 0,\ m > 0$**（看到 `virtual` 或 `upright` 或眼镜矫正，写方程前先给 $v$ 加**负号**！） |
| **`Near point` vs `Far point` (of the human eye)** | 人眼近点（正常 $25\text{ cm}$） vs 远点（正常 $\infty$） | **近视 `Myopia`**：远点缩至有限距离 $d_{\text{far}}$（把 $u=\infty$ 成像在 $v = -d_{\text{far}}$）；**远视 `Hyperopia`**：近点退至 $d_{\text{near}} > 0.25\text{ m}$（把 $u = 0.25\text{ m}$ 成像在 $v = -d_{\text{near}}$） |
| **`Constructive` vs `Destructive interference`** | 相长干涉（亮纹 `Bright fringe / Maximum`） vs 相消干涉（暗纹 `Dark fringe / Minimum`） | 相长总相位差 $\Delta\phi = 2m\pi$；相消 $\Delta\phi = (2m+1)\pi$（薄膜干涉必先查上下两表面反射是否有 $\pi$ 半波损失！） |
| **`Force exerted BY charge 1 ON charge 2`** | 电荷 1 **施加在** 电荷 2 上的力 | 受力主体是 **Charge 2**，方向从 Charge 1 指向 Charge 2（同号排斥）或从 Charge 2 指向 Charge 1（异号吸引） |
| **`Conducting sphere/shell` vs `Uniformly charged insulating solid sphere`** | **导体球/球壳**（电荷全在表面！） vs **均匀带电绝缘体实心球** | 球外 $r > R$ 两者完全一样 $E = \frac{Q}{4\pi\varepsilon_0 r^2}$；**球内 $r < R$：导体球内 $E \equiv 0$（电势恒等于表面电势），绝缘实心球内 $E = \frac{Qr}{4\pi\varepsilon_0 R^3} \propto r$**！ |
| **`Magnetic flux` $\Phi_B$ vs `Total flux linkage` $N\Phi_B$** | 单匝磁通量 vs $N$ 匝总磁链 | 单位均为韦伯 `Weber` ($\text{Wb} = \text{T}\cdot\text{m}^2$)；$N$ 匝紧密线圈感应电动势必须乘 $N$：$\mathcal{E} = -N\frac{d\Phi_B}{dt}$ |
| **`Distance of closest approach` ($d_{\min}$)** | 卢瑟福 $\alpha$ 粒子对心散射**最近接近距离** | 在折返点瞬时动能 $K = 0$，初动能 $K_\alpha$ 100% 转化为库仑势能 $\frac{(2e)(Ze)}{4\pi\varepsilon_0 d_{\min}}$ |
| **`Work function` ($\phi$) & `Stopping potential` ($V_{\text{stop}}$)** | 金属逸出功与光电效应截止（遏止）电压 | $e V_{\text{stop}} = K_{\max} = hf - \phi$；当入射频率低于**截止频率 `Threshold frequency` $f_0 = \phi/h$** 时，增大光强 `Intensity` 仍**零光电子**！ |
| **`Ground state` vs `First excited state` vs `Second excited state`** | **基态 vs 第一激发态 vs 第二激发态（超高频翻车点！）** | 在玻尔氢原子与一维无限深势阱中：**`Ground state` $\implies n = 1$**；**`First excited state` $\implies n = 2$**；**`Second excited state` $\implies n = 3$**！ |
| **`Ionization energy` vs `Excitation energy`** | 电离能（跃迁至 $n = \infty,\ E_\infty = 0$） vs 激发能（跃迁至某激发态 $n > 1$） | 氢原子从态 $n$ 电离所需最小能量 $= 0 - E_n = +\frac{13.6}{n^2}\text{ eV}$ |
| **`Probability density` $|\psi(x)|^2$ vs `Probability` $P(a \le x \le b)$** | 概率密度（单位 $\text{m}^{-1}$） vs 区间概率（无量纲 $\in [0,1]$） | 问某点概率密度直接代 $|\psi(x_0)|^2$；问落在有限区间内的概率必须定积分 $\int_a^b |\psi(x)|^2\,dx$！ |

### 0.2 Fundamental Constants & Copy-Ready English Symmetry Assumptions
- **Constants**: $c = 3.00\times 10^8\text{ m/s}$, $e = 1.602\times 10^{-19}\text{ C}$, $h = 6.626\times 10^{-34}\text{ J}\cdot\text{s}$, $\hbar = 1.055\times 10^{-34}\text{ J}\cdot\text{s}$, **$hc \approx 1240\text{ eV}\cdot\text{nm}$**, $m_e = 9.109\times 10^{-31}\text{ kg}$, $m_p = 1.673\times 10^{-27}\text{ kg}$, $\varepsilon_0 = 8.854\times 10^{-12}\text{ F/m}$, $k_e = \frac{1}{4\pi\varepsilon_0} = 8.99\times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$, $\mu_0 = 4\pi\times 10^{-7}\text{ T}\cdot\text{m/A}$, $\sigma = 5.67\times 10^{-8}\text{ W}\cdot\text{m}^{-2}\text{K}^{-4}$, $b_{\text{Wien}} = 2.898\times 10^{-3}\text{ m}\cdot\text{K}$, $a_0 = 0.0529\text{ nm}$, $R_H = 1.097\times 10^7\text{ m}^{-1}$.
- **English Sentences Required When Deriving Fields via Gauss's Law or Ampère's Law** (直接背下考场默写拿满推理分！):
  - *Gauss's Law (Spherical symmetry)*: `"Choose a concentric spherical Gaussian surface of radius r. By spherical symmetry, the electric field E is directed radially everywhere parallel to the outward area normal dA, and its magnitude |E| is constant over the entire Gaussian surface. Therefore,"` $\oint \mathbf{E}\cdot d\mathbf{A} = E(4\pi r^2) = \frac{Q_{\text{enc}}}{\varepsilon_0}$.
  - *Ampère's Law (Long straight wire)*: `"Assume an infinitely long, straight wire carrying a steady current I (negligible end effects and zero displacement current). Choose a concentric circular Amperian loop of radius r perpendicular to the wire. By cylindrical symmetry and the right-hand grip rule, B is tangential (parallel to dl) everywhere along the loop with constant magnitude |B|. Hence,"` $\oint \mathbf{B}\cdot d\mathbf{l} = B(2\pi r) = \mu_0 I$.

---

## Week 1: Introduction to Physics — Units, Dimensional Analysis, Vectors & Mechanics

### 1.1 Bilingual Terminology & SI Dimensional Checks
- **7 SI Base Units**: Length `metre (m)` $[L]$, Mass `kilogram (kg)` $[M]$, Time `second (s)` $[T]$, Electric current `ampere (A)` $[I]$, Thermodynamic temperature `kelvin (K)` $[\Theta]$, Amount of substance `mole (mol)`, Luminous intensity `candela (cd)`.
- **Key Derived Units in Base SI**:
  - Force `Newton`: $1\text{ N} = 1\text{ kg}\cdot\text{m}\cdot\text{s}^{-2}$ · Energy/Work `Joule`: $1\text{ J} = 1\text{ N}\cdot\text{m} = 1\text{ kg}\cdot\text{m}^2\text{s}^{-2}$ · Power `Watt`: $1\text{ W} = 1\text{ J/s} = 1\text{ kg}\cdot\text{m}^2\text{s}^{-3}$
  - Pressure `Pascal`: $1\text{ Pa} = 1\text{ N/m}^2 = 1\text{ kg}\cdot\text{m}^{-1}\text{s}^{-2}$ · Voltage `Volt`: $1\text{ V} = 1\text{ J/C}$ · Electric field: $1\text{ N/C} = 1\text{ V/m}$ · Magnetic field `Tesla`: $1\text{ T} = 1\text{ N}\cdot\text{A}^{-1}\text{m}^{-1} = 1\text{ Wb/m}^2$.
- **Free-Body Diagrams (`FBD`), Newton's Three Laws & Work-Energy Theorem**：
  - $\sum\mathbf{F} = m\mathbf{a}$（仅画**作用在所选研究对象上**的外力！切勿把该物体施加给地面的反作用力画在同一个 FBD 上！）。
  - 升降机/人体步态测力台支持力（`Normal contact force` $N$, 即秤显示视重 `Apparent weight`）：向上为正 $N - mg = ma_y \implies N = m(g + a_y)$。
  - 动能定理（`Work-Kinetic Energy Theorem`）：合外力所做的总功 $W_{\text{net}} = \sum \mathbf{F}_i \cdot \Delta\mathbf{r} = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$；保守力场（重力、静电力）机械能守恒 $K_i + U_i = K_f + U_f$。

---

## Week 2 (Lecture 1): Geometric Optics I — Reflection, Refraction, TIR & Optical Fibres

### 2.1 Bilingual Terminology & Core Laws
- **`Wavefront` (波前)** vs **`Ray` (光线，处处垂直于波前)** · **`Specular reflection` (镜面反射)** vs **`Diffuse reflection` (漫反射)** · **`Index of refraction / Refractive index` $n = c/v$ (折射率)** · **`Optical path length` $\text{OPL} = n\cdot L$ (光程)** · **`Total Internal Reflection (TIR)` (全内反射)** · **`Critical angle` $\theta_c$ (临界角)** · **`Step-index optical fibre` (`Core` $n_1$ 纤芯 + `Cladding` $n_2$ 包层)** · **`Acceptance angle` $\theta_{\max}$ & `Numerical Aperture (NA)` (最大接受半角与数值孔径)** · **`Chromatic dispersion` (色散：同介质对短波蓝紫光折射率 $n_{\text{violet}} > n_{\text{red}}$，故蓝光偏折更大！)**

### 2.2 Complete Step-by-Step Derivation of Optical Fibre Endoscope `NA` (必背完整推导)
Consider a straight step-index biomedical endoscope fibre with **core refractive index $n_1$**, **cladding refractive index $n_2$ ($n_1 > n_2$)**, and **external medium refractive index $n_0$** (air $n_0 = 1.00$, tissue fluid/water $n_0 = 1.33$):
1. **Step 1 (TIR Condition at the Core–Cladding Sidewall)**:
   For a guided meridional ray inside the core striking the cylindrical core–cladding boundary at incidence angle $\theta_w$ (measured from the **sidewall normal**), Total Internal Reflection requires:
   $$
   \theta_w \ge \theta_c, \qquad \text{where } n_1\sin\theta_c = n_2\sin 90^\circ \implies \sin\theta_c = \frac{n_2}{n_1}
   $$
2. **Step 2 (Geometry Inside the Right-Angled Triangle between End-Face & Sidewall)**:
   Let $r$ be the angle of refraction at the flat entrance end-face (measured from the **fibre axis**). Since the fibre axis is perpendicular to the sidewall normal, $r + \theta_w = 90^\circ \implies r_{\max} = 90^\circ - \theta_c$:
   $$
   \cos r_{\max} = \sin\theta_c = \frac{n_2}{n_1} \implies \sin r_{\max} = \sqrt{1 - \cos^2 r_{\max}} = \sqrt{1 - \frac{n_2^2}{n_1^2}} = \frac{\sqrt{n_1^2 - n_2^2}}{n_1}
   $$
3. **Step 3 (Snell's Law at the Entrance End-Face)**:
   Applying Snell's Law between external medium $n_0$ (maximum half-angle $\theta_{\max}$) and core $n_1$:
   $$
   n_0 \sin\theta_{\max} = n_1 \sin r_{\max} = \sqrt{n_1^2 - n_2^2} \equiv \text{NA} \implies \theta_{\max} = \arcsin\left(\frac{\sqrt{n_1^2 - n_2^2}}{n_0}\right)
   $$
- **Worked English Exam Problem**: *An endoscopic optical fibre has core index $n_1 = 1.62$ and cladding index $n_2 = 1.52$. Find (a) the critical angle at the core–cladding interface; (b) the numerical aperture and maximum entrance half-angle in air; (c) the maximum entrance half-angle when the endoscope tip is immersed in blood plasma ($n_0 = 1.35$).*
  - (a) $\theta_c = \arcsin(1.52/1.62) = \arcsin(0.9383) = \mathbf{69.76^\circ}$ (from sidewall normal).
  - (b) $\text{NA} = \sqrt{1.62^2 - 1.52^2} = \sqrt{2.6244 - 2.3104} = \sqrt{0.3140} = \mathbf{0.5604}$. In air ($n_0 = 1.00$), $\theta_{\max} = \arcsin(0.5604) = \mathbf{34.08^\circ}$ (full acceptance cone angle $2\theta_{\max} = 68.16^\circ$).
  - (c) In blood plasma ($n_0 = 1.35$), $\theta_{\max} = \arcsin(0.5604 / 1.35) = \arcsin(0.4151) = \mathbf{24.52^\circ}$.

---

## Week 3 (Lecture 2): Geometric Optics II — Thin Lenses, Optical Instruments & The Human Eye

### 3.1 Complete Thin-Lens & Two-Lens System Rules
- **Gaussian Thin Lens & Lateral Magnification**: $\frac{1}{u} + \frac{1}{v} = \frac{1}{f} = P$, $\quad m = \frac{h_i}{h_o} = -\frac{v}{u}$.
- **Five Standard Object Positions for a Converging Lens ($f > 0$)** (画光路图 `Ray diagram` 三条主光线：① 平行主光轴入射 $\to$ 过像方焦点 $F'$；② 过光心 $O$ $\to$ 方向不变直线穿过；③ 过物方焦点 $F$ $\to$ 出射平行于主光轴)：
  1. $u > 2f$: Image at $f < v < 2f$ — **Real, inverted, diminished** ($|m| < 1$, 照相机与正常人眼看景物模型！)；
  2. $u = 2f$: Image at $v = 2f$ — **Real, inverted, same size** ($m = -1$, 实像物屏最小总距离 $D_{\min} = 4f$！)；
  3. $f < u < 2f$: Image at $v > 2f$ — **Real, inverted, magnified** ($|m| > 1$, 显微镜物镜 `Objective lens` 第一级实像放大模型！)；
  4. $u = f$: $v \to \infty$ — Emerging rays parallel (准直光源)；
  5. **$0 < u < f$**: **$v < 0$** (same side as object!) — **Virtual, upright, magnified** ($m > +1$, 放大镜 `Simple magnifier` 与显微镜/望远镜目镜 `Eyepiece` 模型！角放大率 $M = \frac{25\text{ cm}}{f}$ [虚像在无穷远放松眼] 至 $1 + \frac{25\text{ cm}}{f}$ [虚像在 $25\text{ cm}$ 近点]）。
- **Diverging Lens ($f < 0$) Universal Rule**: 对任何实物（$u > 0$），发散透镜**永远且只能成缩小的正立虚像**（$v < 0,\ |v| < |f|,\ 0 < m < 1$）！
- **Two-Lens Cascade (`Compound Microscope` 复式光学显微镜分步计算法)**：
  - 物镜 $L_1$ ($f_1$) 与目镜 $L_2$ ($f_2$) 相距 $L$：
    1. 对物镜解 $\frac{1}{u_1} + \frac{1}{v_1} = \frac{1}{f_1}$ 得中间实像位置 $v_1$ 及第一级放大率 $m_1 = -\frac{v_1}{u_1}$；
    2. **把第一级像当成第二透镜的物**：**$u_2 = L - v_1$**（若 $v_1 > L$ 则 $u_2 < 0$ 为虚物！）；
    3. 对目镜解 $\frac{1}{u_2} + \frac{1}{v_2} = \frac{1}{f_2}$ 得 $v_2$ 及 $m_2 = -\frac{v_2}{u_2}$；**总横向放大率是乘积 $m_{\text{total}} = m_1 \times m_2$**！

### 3.2 Worked Human Eye Accommodation & Spectacle/Contact Lens Problems
- **Accommodation (人眼调节)**: 正常眼视网膜距晶状体像距固定（约 $d_{\text{eye}} \approx 1.7\text{–}2.0\text{ cm}$）。假设简化单透镜眼模型眼轴长 $v = 2.0\text{ cm} = 0.020\text{ m}$：
  - 看无穷远放松态（`Relaxed eye`, $u = \infty$）：$\frac{1}{f_{\max}} = \frac{1}{\infty} + \frac{1}{0.020} = \mathbf{50.0\text{ D}}$；
  - 看 $25\text{ cm}$ 近点最大调节态（`Fully accommodated`, $u = 0.25\text{ m}$）：$\frac{1}{f_{\min}} = \frac{1}{0.25} + \frac{1}{0.020} = 4.0 + 50.0 = \mathbf{54.0\text{ D}}$（**正常年轻眼调节幅度 `Amplitude of accommodation` $= +4.0\text{ D}$**！老视 `Presbyopia` 因晶状体硬化丧失这 $4.0\text{ D}$ 调节幅度）。
- **Worked English Exam Problem (Myopia & Hyperopia Contact Lens vs Spectacles 2 cm from Eye)**：
  1. *Patient A (Myopic) has a far point of $82\text{ cm}$ in front of the eye. Find the required power for (i) contact lenses; (ii) spectacles worn $2.0\text{ cm}$ in front of the eye.*
     - (i) Contact lens ($u = \infty,\ v = -0.82\text{ m}$): $P = \frac{1}{\infty} + \frac{1}{-0.82} = \mathbf{-1.22\text{ D}}$.
     - (ii) Spectacles $2.0\text{ cm}$ from eye: the virtual image must still form at the patient's far point ($82\text{ cm}$ from eye = **$80\text{ cm} = 0.80\text{ m}$ in front of the spectacle lens**!), so $v = -0.80\text{ m} \implies P = -\frac{1}{0.80} = \mathbf{-1.25\text{ D}}$!
  2. *Patient B (Hyperopic) has a near point of $100\text{ cm}$ and wishes to read a book held $25\text{ cm}$ from their eyes using contact lenses.*
     - $u = +0.25\text{ m},\ v = -1.00\text{ m} \implies P = \frac{1}{0.25} + \frac{1}{-1.00} = 4.00 - 1.00 = \mathbf{+3.00\text{ D}}$.

---

## Week 4 (Lecture 3): Wave Optics — Superposition, Double-Slit & Thin-Film Interference

### 4.1 Wave Mathematics, Phasor Intensity & Coherence
- Travelling harmonic wave in $+x$-direction: $y(x,t) = A\cos(kx - \omega t + \phi_0)$ (若括号内是 $kx + \omega t$ 则向 **$-x$ 负方向**传播！波速 $v = \frac{\omega}{k} = f\lambda$，周期 $T = \frac{1}{f} = \frac{2\pi}{\omega}$)。
- **Coherent sources (相干光源)**：频率相同且**相位差 $\Delta\phi$ 随时间恒定不变**。两束等幅同频相干波叠加：
  $$
  \Delta\phi = \frac{2\pi}{\lambda}\Delta r + \Delta\phi_{\text{reflection}}, \qquad I(\Delta\phi) = 4 I_0 \cos^2\left(\frac{\Delta\phi}{2}\right)
  $$
  *(注意：相长干涉峰值光强是单束光强 $I_0$ 的 **$4$ 倍** [$4I_0$]，不是 $2I_0$，因为振幅加倍 $2A$ 平方后是 $4A^2$，能量从暗纹处重新分配到亮纹处，平均光强仍是 $2I_0$ 守恒！)*

### 4.2 Worked Thin-Film Anti-Reflection & Soap-Bubble Interference Problems
- **Worked English Exam Problem (Anti-Reflective Coating on Endoscope Lens)**：
  *A glass camera lens ($n_{\text{glass}} = 1.52$) is coated with a thin layer of magnesium fluoride ($\text{MgF}_2,\ n_{\text{film}} = 1.38$) in air ($n_{\text{air}} = 1.00$). Calculate the minimum non-zero film thickness that minimizes reflection for green light of vacuum wavelength $\lambda_0 = 550\text{ nm}$ at normal incidence.*
  - *Step 1 (Check reflection phase shifts at BOTH interfaces!)*:
    - Top surface (`air 1.00` $\to$ `MgF₂ 1.38`, low to high $n$): **$\pi$ phase shift** (equivalent to $\frac{1}{2}\lambda$);
    - Bottom surface (`MgF₂ 1.38` $\to$ `glass 1.52`, ALSO low to high $n$!): **$\pi$ phase shift**!
    - Net relative reflection phase shift between Ray 1 and Ray 2 $= \pi - \pi = \mathbf{0}$!
  - *Step 2 (Set optical path difference $2 n_{\text{film}} t$ equal to destructive half-integer wavelengths)*:
    $$
    2 n_{\text{film}} t = \left(m + \frac{1}{2}\right)\lambda_0 \quad (m = 0, 1, 2, \dots) \xrightarrow{m = 0 \text{ for } t_{\min}} t_{\min} = \frac{\lambda_0}{4 n_{\text{film}}} = \frac{550\text{ nm}}{4 \times 1.38} = \mathbf{99.6\text{ nm}}
    $$
  - *(Contrast: If the film were in air on BOTH sides — e.g. a soap film $1.00 \to 1.33 \to 1.00$ — ONLY the top reflection has a $\pi$ flip, so destructive reflection would be $2nt = m\lambda_0$ and constructive reflection $2nt = (m+\frac{1}{2})\lambda_0 \implies t_{\min,\text{bright}} = \frac{\lambda_0}{4n}$!)*

---

## Week 5 (Lecture 4): Electrostatic Fields — Full KEATS `Problem Class 4` Verbatim English Solutions

### Complete Solutions to KEATS `Problem Class 4 - Electrostatics` (Q1 – Q6)
1. **PC4 Question 1** (*$+4\text{ C}$ at $x = 0$ and $-3\text{ C}$ at $x = 0.5\text{ cm} = 5\times 10^{-3}\text{ m}$*):
   - **(i) Force exerted BY $q_1 (+4\text{ C})$ ON $q_2 (-3\text{ C})$**: Opposite signs attract, so $q_2$ is pulled **towards the origin (in the negative $x$-direction, $-\hat{\mathbf{i}}$)**:
     $$
     |\mathbf{F}_{1\to 2}| = \frac{1}{4\pi\varepsilon_0}\frac{|q_1 q_2|}{r^2} = \frac{(8.988\times 10^9)(4)(3)}{(5\times 10^{-3})^2} = \mathbf{4.31 \times 10^{15}\text{ N}} \quad \text{along } -\hat{\mathbf{i}}
     $$
   - **(ii) Electric field $\mathbf{E}_1$ created by $q_1$ at $x = 0.5\text{ cm}$**: $\mathbf{E}_1 = \frac{\mathbf{F}_{1\to 2}}{q_2} = \frac{-4.31\times 10^{15}\hat{\mathbf{i}}}{-3} = \mathbf{+1.44 \times 10^{15}\text{ N/C (or V/m)}}$ **in the $+x$-direction** (away from positive $q_1$).
   - **(iii) Electric potential $V_1$ at $x = 0.5\text{ cm}$**: $V_1 = \frac{k_e q_1}{r} = \frac{(8.988\times 10^9)(+4)}{5\times 10^{-3}} = \mathbf{+7.19 \times 10^{12}\text{ V}}$.
   - **(iv) Electrostatic potential energy $U$ of the two-charge system**:
     - Method A ($q_2$ sitting in $V_1$): $U = q_2 V_1 = (-3\text{ C})(+7.19\times 10^{12}\text{ V}) = \mathbf{-2.16 \times 10^{13}\text{ J}}$;
     - Method B ($q_1$ sitting in $V_2 = \frac{k_e(-3)}{5\times 10^{-3}} = -5.39\times 10^{12}\text{ V}$): $U = q_1 V_2 = (+4)(-5.39\times 10^{12}) = \mathbf{-2.16 \times 10^{13}\text{ J}}$ (identical, negative sign means bound attractive state!).
2. **PC4 Question 2** (*$+2q$ at $(0,0)$, $+q$ at $(a,0)$, $+3q$ at $(0,a)$ — resultant force on $+2q$*):
   - Repulsion from $+q$ at $(a,0)$ pushes $+2q$ along $-\hat{\mathbf{i}}$: $F_x = -\frac{2q^2}{4\pi\varepsilon_0 a^2}$.
   - Repulsion from $+3q$ at $(0,a)$ pushes $+2q$ along $-\hat{\mathbf{j}}$: $F_y = -\frac{6q^2}{4\pi\varepsilon_0 a^2}$.
   - Magnitude $|\mathbf{F}| = \sqrt{F_x^2 + F_y^2} = \frac{\sqrt{40}\,q^2}{4\pi\varepsilon_0 a^2} = \mathbf{\frac{\sqrt{10}\,q^2}{2\pi\varepsilon_0 a^2}}$; direction in Quadrant III at angle $\theta = 180^\circ + \arctan\left(\frac{6}{2}\right) = \mathbf{251.6^\circ}$ counter-clockwise from $+x$-axis (or $71.6^\circ$ below negative $x$-axis).
3. **PC4 Question 3** (*Uniform $\mathbf{E} = 5\hat{\mathbf{i}}\text{ V/m}$, circular loop radius $r = 2\text{ m}$*):
   - **(i) Axis parallel to $\mathbf{E}$ ($\theta = 0^\circ$)**: $\Phi_E = E(\pi r^2)\cos 0^\circ = 5 \times \pi(2)^2 \times 1 = 20\pi \approx \mathbf{62.8\text{ V}\cdot\text{m}}$.
   - **(ii) Axis rotated to $30^\circ$ to $\mathbf{E}$**: $\Phi_E = 20\pi\cos 30^\circ = 20\pi\left(\frac{\sqrt{3}}{2}\right) = 10\sqrt{3}\pi \approx \mathbf{54.4\text{ V}\cdot\text{m}}$.
4. **PC4 Question 4** (*Conducting metal sphere radius $R$, surface charge $+q$*):
   - **(i)** Spherical Gaussian surface of radius $r > R$: by spherical symmetry, $\mathbf{E}$ is radially outward ($\hat{\mathbf{r}}$) and constant in magnitude over $4\pi r^2$, so $E(4\pi r^2) = \frac{q}{\varepsilon_0} \implies \mathbf{\mathbf{E}(r) = \frac{q}{4\pi\varepsilon_0 r^2}\hat{\mathbf{r}}}$ for $r > R$.
   - **(ii)** Taking $V(\infty) = 0$: $V(r) = -\int_\infty^r \mathbf{E}\cdot d\mathbf{r}' = -\int_\infty^r \frac{q}{4\pi\varepsilon_0 r'^2}\,dr' = \left[\frac{q}{4\pi\varepsilon_0 r'}\right]_\infty^r = \mathbf{\frac{q}{4\pi\varepsilon_0 r}}$ for $r > R$.
   - **(iii)** **Outside ($r > R$), neither $\mathbf{E}(r)$ nor $V(r)$ changes at all** if all charge $+q$ is concentrated as a point charge at the centre (Shell Theorem)! *(Inside $r < R$, however, the metal sphere has $\mathbf{E} = \mathbf{0}$ and constant $V = \frac{q}{4\pi\varepsilon_0 R}$, whereas a point charge at the origin would have $E \propto 1/r^2 \to \infty$ as $r \to 0$!)*.
5. **PC4 Question 5** (*Dipole $+q$ at $(0, a/2)$ and $-q$ at $(0, -a/2)$, dipole moment $\mathbf{p} = qa\hat{\mathbf{j}}$*):
   - **(i)** At any point $(x, 0)$ on the $x$-axis, the distances to $(0, a/2)$ and $(0, -a/2)$ are equal: $r_+ = r_- = \sqrt{x^2 + (a/2)^2}$. By scalar superposition, $V(x,0) = \frac{+q}{4\pi\varepsilon_0 r_+} + \frac{-q}{4\pi\varepsilon_0 r_-} = \mathbf{0}$.
   - **(ii)** Using $\phi = \frac{1}{4\pi\varepsilon_0}\frac{\mathbf{p}\cdot\hat{\mathbf{r}}}{r^2}$: along the $x$-axis, $\hat{\mathbf{r}} = \pm\hat{\mathbf{i}}$, while $\mathbf{p} = qa\hat{\mathbf{j}} \perp \hat{\mathbf{i}}$, so $\mathbf{p}\cdot\hat{\mathbf{r}} = 0 \implies \phi = 0$.
   - **(iii)** Field line directions: (a) along $+y$ above $+q$: **upward ($+\hat{\mathbf{j}}$)** (closer $+q$ dominates over $-q$); (b) along $-y$ below $-q$: **upward ($+\hat{\mathbf{j}}$, pointing INTO $-q$!)** (closer $-q$ attraction dominates); (c & d) along BOTH $+x$ and $-x$ equatorial axes: **straight downward ($-\hat{\mathbf{j}}$, anti-parallel to $\mathbf{p}$!)** because horizontal $x$-components from $+q$ and $-q$ cancel by symmetry while both vertical $y$-components point in $-\hat{\mathbf{j}}$!
6. **PC4 Question 6** (*Finite line charge length $2a$ on $x \in [-a, a]$, linear density $\lambda$, find $\mathbf{E}$ at $(0, -a)$*):
   - By symmetry about the $y$-axis, horizontal components $dE_x$ from $+x$ and $-x$ cancel ($E_x = 0$).
   - Element $dq = \lambda\,dx$ at $(x, 0)$ is at distance $r = \sqrt{x^2 + a^2}$ from $(0, -a)$, pushing a positive test charge downward ($-\hat{\mathbf{j}}$) with $\cos\theta = \frac{a}{\sqrt{x^2+a^2}}$:
     $$
     E_y = -\int_{-a}^{a} \frac{\lambda\,dx}{4\pi\varepsilon_0 (x^2 + a^2)}\frac{a}{\sqrt{x^2 + a^2}} \xrightarrow{x = a\tan\theta,\ dx = a\sec^2\theta\,d\theta} -\frac{\lambda}{4\pi\varepsilon_0 a}\int_{-\pi/4}^{\pi/4}\cos\theta\,d\theta = \mathbf{-\frac{\sqrt{2}\,\lambda}{4\pi\varepsilon_0 a}\hat{\mathbf{j}}}
     $$


---

## Week 7 (Lecture 5): Magnetic Fields — Lorentz Force, Dipole Torque, Biot-Savart & Ampère's Law

### 7.1 Bilingual Terminology & Right-Hand Rule Mastery
- **`Magnetic flux density / Magnetic field` $\mathbf{B}$ (磁感应强度，单位 `Tesla` $\text{T} = \text{N}\cdot\text{A}^{-1}\text{m}^{-1} = \text{Wb/m}^2$，$1\text{ T} = 10^4\text{ Gauss}$)** · **`Magnetic flux` $\Phi_B = \int \mathbf{B}\cdot d\mathbf{A}$ (磁通量，单位 `Weber` $\text{Wb} = \text{T}\cdot\text{m}^2$)**
- **`Lorentz force` (洛伦兹力)** · **`Cyclotron radius / Larmor radius` $r_c$ (回旋半径)** · **`Cyclotron frequency` $f_c$ (回旋频率)** · **`Velocity selector` (`Crossed E and B fields` 正交电磁场速度选择器)** · **`Mass spectrometer` (质谱仪)** · **`Hall effect` & `Hall voltage` $V_H$ (霍尔效应与霍尔电压——可用于电磁血流量计 `Electromagnetic blood flowmeter`)**
- **`Conduction electron number density` $n$ (自由电子数密度，$\text{m}^{-3}$)** · **`Drift velocity / Drift speed` $v_d$ (电子漂移速度，$\sim 10^{-4}\text{ m/s}$)** · **`Magnetic dipole moment` $\boldsymbol{\mu} = NIA\hat{\mathbf{n}}$ (磁偶极矩，单位 $\text{A}\cdot\text{m}^2$ 或 $\text{J/T}$)** · **`Torque` $\boldsymbol{\tau} = \boldsymbol{\mu}\times\mathbf{B}$ (磁力矩)** · **`Permeability of free space` $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$ (真空磁导率)** · **`Biot-Savart Law` (毕奥-萨伐尔定律)** · **`Ampère's Circuital Law` (安培环路定理)** · **`Solenoid` (螺线管)** · **`Toroid` (环形螺线管)**

### 7.2 First-Principles Equations, Derivations & Biomedical Applications
1. **Lorentz Force & Zero-Work Theorem of Magnetic Fields**:
   $$
   \mathbf{F} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B}), \qquad |\mathbf{F}_B| = |q|vB\sin\theta
   $$
   - **Why $\mathbf{B}$ NEVER changes kinetic energy / speed**: Since $\mathbf{F}_B = q(\mathbf{v}\times\mathbf{B})$ is always strictly perpendicular to instantaneous velocity $\mathbf{v}$, the instantaneous power delivered by the magnetic field is $P_B = \mathbf{F}_B\cdot\mathbf{v} = 0 \implies dK/dt = 0$! Thus a pure magnetic field changes **direction** of $\mathbf{v}$ only, NEVER speed $|\mathbf{v}|$ or kinetic energy $K$.
   - **Right-Hand Rule (`RHR`) Trap for Negative Charges (Electrons $q = -e$)**: Point fingers of right hand along $\mathbf{v}$, curl toward $\mathbf{B}$: thumb gives $\mathbf{v}\times\mathbf{B}$ (force on a **positive** charge $+q$). For an **electron ($q = -e < 0$)**, you MUST **reverse** the thumb direction!
   - **Dot & Cross Page Convention**: $\odot$ = **Out of the page** (`towards the observer`, $+\hat{\mathbf{k}}$); $\otimes$ = **Into the page** (`away from the observer`, $-\hat{\mathbf{k}}$).
2. **Uniform Circular (Cyclotron) Motion & Helical Trajectories**:
   - When $\mathbf{v} \perp \mathbf{B}$, magnetic force supplies centripetal acceleration:
     $$
     |q|vB = \frac{mv^2}{r} \implies r = \frac{mv}{|q|B} = \frac{p}{|q|B}, \qquad T = \frac{2\pi r}{v} = \frac{2\pi m}{|q|B}, \qquad \omega_c = \frac{|q|B}{m}, \qquad f_c = \frac{|q|B}{2\pi m}
     $$
     Notice $T$ and $f_c$ are **independent of speed $v$ and radius $r$** (non-relativistically) — the operating principle of a medical **cyclotron** producing PET radioisotopes ($^{18}\text{F}$-FDG)!
   - If $\mathbf{v}$ makes an arbitrary angle $\theta$ ($0^\circ < \theta < 90^\circ$) with $\mathbf{B}$, decompose $v_\parallel = v\cos\theta$ (constant motion along $\mathbf{B}$) and $v_\perp = v\sin\theta$ (circular motion of radius $r = \frac{mv\sin\theta}{|q|B}$), producing a **helix (`helical path`)** with **pitch (`螺距`)** $p_{\text{helix}} = v_\parallel T = \frac{2\pi m v\cos\theta}{|q|B}$.
3. **Crossed Fields: Velocity Selector, Mass Spectrometer & Electromagnetic Blood Flowmeter**:
   - **Velocity Selector**: Undeflected straight-line beam requires $\mathbf{F}_E + \mathbf{F}_B = \mathbf{0} \implies q\mathbf{E} = -q(\mathbf{v}\times\mathbf{B}) \implies \mathbf{v = \frac{E}{B}}$ (independent of charge sign, charge magnitude, and mass!).
   - **Bainbridge Mass Spectrometer**: Ions accelerated through $V_{\text{acc}}$ ($\frac{1}{2}mv^2 = qV_{\text{acc}}$) or selected at $v = E/B_1$ enter deflection field $B_2$ and hit detector at diameter $D = 2r = \frac{2mv}{qB_2} \implies \frac{m}{q} = \frac{B_1 B_2 r}{E}$.
   - **Electromagnetic Blood Flowmeter (Hall Effect in Conductive Blood)**: Blood (containing $\text{Na}^+$ and $\text{Cl}^-$ ions) flowing at speed $v$ through an artery of internal diameter $d$ perpendicular to an external magnetic field $B$ develops a transverse Hall EMF across opposite vessel walls: $\varepsilon_H = B d v \implies Q_{\text{flow}} = \frac{\pi d^2}{4}v = \frac{\pi d\,\varepsilon_H}{4B}$.
4. **Microscopic Conduction Drift Speed & Magnetic Force on Current-Carrying Wires**:
   - In a conductor of cross-sectional area $A$ with $n$ free electrons per unit volume drifting at speed $v_d$, in time $\Delta t$ a charge $\Delta Q = (n A v_d \Delta t) e$ crosses a plane, giving:
     $$
     I = \frac{\Delta Q}{\Delta t} = n A v_d e \implies v_d = \frac{I}{n A e}
     $$
   - Force on a straight segment of length $L$ carrying conventional current $I$: $\mathbf{F} = I(\mathbf{L}\times\mathbf{B})$ (for curved wire: $\mathbf{F} = \int I\,d\mathbf{l}\times\mathbf{B}$; in a **uniform** $\mathbf{B}$, a closed current loop experiences **zero net translational force** $\oint d\mathbf{l} = \mathbf{0}$!).
5. **Magnetic Dipole Moment, Torque & Potential Energy (Compass / MRI Spin Analogy)**:
   - For a flat coil of $N$ turns, area $A$, current $I$: $\boldsymbol{\mu} = NIA\hat{\mathbf{n}}$ (curl right-hand fingers along current $I$; thumb points along unit normal $\hat{\mathbf{n}}$).
   - Torque & orientational potential energy in uniform $\mathbf{B}$:
     $$
     \boldsymbol{\tau} = \boldsymbol{\mu}\times\mathbf{B} \quad (|\tau| = NIAB\sin\theta), \qquad U(\theta) = -\boldsymbol{\mu}\cdot\mathbf{B} = -NIAB\cos\theta
     $$
     *(Exam Trap: $\theta$ is the angle between $\mathbf{B}$ and the **normal $\hat{\mathbf{n}}$** to the loop! When $\mathbf{B}$ lies **in the plane of the loop**, $\hat{\mathbf{n}} \perp \mathbf{B} \implies \theta = 90^\circ \implies \tau = \tau_{\max} = NIAB$ and $U = 0$! When the loop plane is **perpendicular** to $\mathbf{B}$, $\hat{\mathbf{n}} \parallel \mathbf{B} \implies \theta = 0^\circ \implies \tau = 0$, stable equilibrium $U_{\min} = -NIAB$; $\theta = 180^\circ$ is unstable equilibrium $U_{\max} = +NIAB$, requiring work $\Delta W = U_f - U_i = 2NIAB$ to flip from $0^\circ$ to $180^\circ$!)*
6. **Sources of Magnetic Field: Biot-Savart Law & Ampère's Law**:
   - **Biot-Savart Law**:
     $$
     d\mathbf{B} = \frac{\mu_0 I}{4\pi}\frac{d\mathbf{l}\times\hat{\mathbf{r}}}{r^2} = \frac{\mu_0 I}{4\pi}\frac{d\mathbf{l}\times\mathbf{r}}{r^3}
     $$
     - **Finite Straight Wire Segment** at perpendicular distance $R$ subtending angles $\alpha_1, \alpha_2$ from the perpendicular foot:
       $$
       B = \frac{\mu_0 I}{4\pi R}(\sin\alpha_1 + \sin\alpha_2) \xrightarrow{\text{infinite wire }\alpha_1=\alpha_2=\pi/2} \frac{\mu_0 I}{2\pi R}
       $$
     - **Centre of Circular Loop** of radius $R$ ($N$ turns): $B_{\text{centre}} = \frac{\mu_0 N I}{2R}$ (on axis at height $z$: $B_z = \frac{\mu_0 N I R^2}{2(R^2 + z^2)^{3/2}}$).
   - **Ampère's Circuital Law**: $\oint_C \mathbf{B}\cdot d\mathbf{l} = \mu_0 I_{\text{enc}}$ (valid for steady currents when symmetry allows $|\mathbf{B}|$ to be factored out of the line integral):
     - **Long Straight Wire** ($r \ge R_{\text{wire}}$): $B(2\pi r) = \mu_0 I \implies B = \frac{\mu_0 I}{2\pi r}$; **Inside uniform solid wire** ($r < R_{\text{wire}}$): $I_{\text{enc}} = I\frac{\pi r^2}{\pi R_{\text{wire}}^2} \implies B = \frac{\mu_0 I r}{2\pi R_{\text{wire}}^2} \propto r$.
     - **Ideal Long Solenoid** ($n = N/L$ turns per unit length): $B_{\text{inside}} = \mu_0 n I$, $B_{\text{outside}} \approx 0$.
     - **Toroid** ($N$ total turns, radial distance $r$ inside core): $B(2\pi r) = \mu_0 N I \implies B(r) = \frac{\mu_0 N I}{2\pi r}$ ($B = 0$ outside core).
   - **Force per Unit Length Between Two Parallel Wires** separated by distance $d$:
     $$
     \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d} \quad (\text{Parallel currents ATTRACT; Anti-parallel currents REPEL!})
     $$

### 7.3 Verbatim KEATS `Problem Class 5 - Magnetism` — Complete English Exam Solutions (Q1–Q7)
1. **PC5 Question 1** (*A uniform magnetic field $\mathbf{B} = 4\hat{\mathbf{k}}\text{ T}$ points along $+z$. Find the magnetic flux through a circular loop of radius $r = 1.5\text{ m}$ lying in the $xy$-plane: (i) single turn; (ii) 10 turns; (iii) single turn rotated so its normal points along the $y$-axis.*):
   - **(i)** Area $A = \pi r^2 = \pi(1.5)^2 = 2.25\pi \approx 7.069\text{ m}^2$. Normal $\hat{\mathbf{n}} = \hat{\mathbf{k}} \parallel \mathbf{B} \implies \theta = 0^\circ$: $\Phi_B = BA\cos 0^\circ = 4 \times 2.25\pi = 9\pi \approx \mathbf{28.3\text{ Wb}}$.
   - **(ii)** Flux linkage for $N = 10$ turns: $\Phi_{\text{total}} = N B A = 10 \times 9\pi = 90\pi \approx \mathbf{283\text{ Wb}}$.
   - **(iii)** Normal $\hat{\mathbf{n}} = \hat{\mathbf{j}} \perp \hat{\mathbf{k}} \implies \theta = 90^\circ \implies \cos 90^\circ = 0 \implies \mathbf{\Phi_B = 0\text{ Wb}}$.
2. **PC5 Question 2** (*The circular loop of Q1 ($R = 1.5\text{ m}$) carries a steady current $I = 3\text{ A}$. (i) Calculate its magnetic dipole moment $\mu$. (ii) Suppose the single loop is replaced by $x$ smaller circular loops carrying the same current $I$ and having the SAME TOTAL AREA as the original single loop. What is the new total magnetic dipole moment?*):
   - **(i)** Single loop ($N = 1$): $\mu = I A = (3\text{ A})(\pi \times 1.5^2\text{ m}^2) = 6.75\pi \approx \mathbf{21.2\text{ A}\cdot\text{m}^2}$.
   - **(ii) Trick Question Check!** Read carefully: *"having the same total area"*, NOT *"made from the same length of wire"*!
     - Same total area means $x \cdot A_{\text{small}} = A_{\text{orig}} \implies x(\pi r_{\text{small}}^2) = \pi R^2 \implies r_{\text{small}} = \frac{R}{\sqrt{x}}$ and $A_{\text{small}} = \frac{A_{\text{orig}}}{x}$.
     - Each small loop has dipole moment $\mu_{\text{small}} = I A_{\text{small}} = \frac{I A_{\text{orig}}}{x}$.
     - Summing over all $x$ aligned loops: $\mu_{\text{total}} = x \cdot \mu_{\text{small}} = x \cdot \frac{I A_{\text{orig}}}{x} = I A_{\text{orig}} = \mathbf{21.2\text{ A}\cdot\text{m}^2}$ (**unchanged!**). *(Contrast: if instead a fixed wire length $L = 2\pi R$ were wound into $x$ turns, then $r_{\text{new}} = R/x$, $A_{\text{new}} = A_{\text{orig}}/x^2$, and $\mu_{\text{new}} = x I (A_{\text{orig}}/x^2) = \mu_{\text{orig}}/x$!)*
3. **PC5 Question 3** (*An infinitely long straight wire along the $z$-axis carries current $I$. (i) Derive $B(r)$ using Ampère's Law, stating all symmetry assumptions explicitly in English. (ii) Calculate the magnetic flux $\Phi_B$ through a coplanar rectangular sheet of height $a$ (parallel to wire) and width $b$ extending radially from $r_1$ to $r_2 = r_1 + b$, and verify the limit $b \ll r_1$.*):
   - **(i) Explicit Symmetry Argument (Full Marks in KCL Exam)**:
     - Choose cylindrical coordinates $(r, \phi, z)$ coaxial with the wire. By **translational invariance** along $z$ and **rotational invariance** around $\phi$, $|\mathbf{B}|$ can depend only on radial distance $r$.
     - Why is $B_r = 0$? If $B_r \ne 0$, magnetic flux through a closed cylinder around the wire would be non-zero, violating Gauss's Law for magnetism ($\oint \mathbf{B}\cdot d\mathbf{A} = 0$, no magnetic monopoles); equivalently, reversing current $I \to -I$ reverses $\mathbf{B}$, which matches flipping the wire upside down (rotating $180^\circ$ about a perpendicular axis leaves radial direction unchanged, forcing $B_r = -B_r = 0$).
     - Why is $B_z = 0$? A mirror reflection in a plane containing the wire leaves $I$ unchanged, which reverses pseudo-vector components parallel to the plane ($B_z \to -B_z \implies B_z = 0$), leaving only azimuthal $\mathbf{B} = B(r)\hat{\boldsymbol{\phi}}$.
     - Applying Ampère's Law around a circular loop of radius $r$: $\oint \mathbf{B}\cdot d\mathbf{l} = B(r)(2\pi r) = \mu_0 I \implies \mathbf{B(r) = \frac{\mu_0 I}{2\pi r}\hat{\boldsymbol{\phi}}}$.
   - **(ii) Flux Through Rectangular Sheet ($r \in [r_1, r_2]$, $r_2 = r_1 + b$)**:
     - Since $B(r)$ varies with $r$, we **cannot** multiply $B \times ab$! Slice the rectangle into thin vertical strips parallel to the wire of width $dr$ and height $a$, area $dA = a\,dr$, perpendicular to $\mathbf{B}$:
       $$
       \Phi_B = \int_{r_1}^{r_2} B(r)\,a\,dr = \frac{\mu_0 I a}{2\pi}\int_{r_1}^{r_2}\frac{dr}{r} = \mathbf{\frac{\mu_0 I a}{2\pi}\ln\left(\frac{r_2}{r_1}\right) = \frac{\mu_0 I a}{2\pi}\ln\left(1 + \frac{b}{r_1}\right)}
       $$
     - **Small-Width Limit ($b \ll r_1$)**: Using first-order Taylor expansion $\ln(1 + \epsilon) \approx \epsilon$ for $\epsilon = b/r_1 \ll 1$:
       $$
       \Phi_B \approx \frac{\mu_0 I a}{2\pi}\left(\frac{b}{r_1}\right) = \left(\frac{\mu_0 I}{2\pi r_1}\right)(ab) = B(r_1)\,A_{\text{sheet}}
       $$
       which recovers the uniform-field approximation $B \times \text{Area}$ when the strip is very narrow compared to its distance from the wire!
4. **PC5 Question 4** (*Use the Biot-Savart Law to derive the magnetic field at the centre of a square current loop of side length $2a$ carrying steady current $I$.*):
   - By 4-fold symmetry, all 4 sides contribute equal magnetic field vectors pointing in the same direction (out of page $\odot$ for counter-clockwise $I$), so $B_{\text{total}} = 4 B_{\text{one side}}$.
   - Consider the bottom horizontal side at $y = -a$, extending from $x = -a$ to $x = +a$, with $d\mathbf{l} = dx\,\hat{\mathbf{i}}$ at $(x, -a)$ and displacement to centre $(0,0)$ given by $\mathbf{r} = -x\hat{\mathbf{i}} + a\hat{\mathbf{j}}$, $r = \sqrt{x^2 + a^2}$.
   - Cross product: $d\mathbf{l}\times\mathbf{r} = (dx\,\hat{\mathbf{i}})\times(-x\hat{\mathbf{i}} + a\hat{\mathbf{j}}) = a\,dx\,\hat{\mathbf{k}}$.
   - Integrating along one side:
     $$
     B_{\text{one side}} = \frac{\mu_0 I}{4\pi}\int_{-a}^{a}\frac{a\,dx}{(x^2 + a^2)^{3/2}} \xrightarrow{x = a\tan\theta} \frac{\mu_0 I}{4\pi a}\int_{-\pi/4}^{\pi/4}\cos\theta\,d\theta = \frac{\mu_0 I}{4\pi a}\left[\sin\frac{\pi}{4} - \sin\left(-\frac{\pi}{4}\right)\right] = \frac{\sqrt{2}\,\mu_0 I}{4\pi a}
     $$
   - Multiplying by 4 sides:
     $$
     \mathbf{B_{\text{centre}} = 4 B_{\text{one side}} = \frac{\sqrt{2}\,\mu_0 I}{\pi a}}
     $$
5. **PC5 Question 5** (*A positively charged particle ($q > 0$, mass $m$) travels at speed $v$ in the $+y$-direction ($\mathbf{v} = v\hat{\mathbf{j}}$) into a uniform magnetic field pointing in the $-z$-direction ($\mathbf{B} = -B\hat{\mathbf{k}}$). (i) Describe its trajectory and sense of rotation; (ii) find the electric field $\mathbf{E}$ required to keep the particle moving in an undeflected straight line.*):
   - **(i)** Initial magnetic force: $\mathbf{F}_B = q(\mathbf{v}\times\mathbf{B}) = q(v\hat{\mathbf{j}})\times(-B\hat{\mathbf{k}}) = -qvB(\hat{\mathbf{j}}\times\hat{\mathbf{k}}) = \mathbf{-qvB\,\hat{\mathbf{i}}}$ (towards $-x$, i.e., **to the left** in the standard $xy$-plane). Since $\mathbf{F}_B \perp \mathbf{v}$ always lies in the $xy$-plane, the particle executes **counter-clockwise uniform circular motion** in the $xy$-plane (viewed from $+z$) of radius $r = \frac{mv}{qB}$, passing initially from $+y$ curving into Quadrant II ($-x$).
   - **(ii)** For straight-line undeflected motion: $q\mathbf{E} + \mathbf{F}_B = \mathbf{0} \implies q\mathbf{E} = +qvB\,\hat{\mathbf{i}} \implies \mathbf{\mathbf{E} = +vB\,\hat{\mathbf{i}}}$ (pointing in the **$+x$-direction**).
6. **PC5 Question 6** (*A straight copper wire of diameter $d = 1.0\text{ mm}$ carries a current $I = 10\text{ A}$. Given conduction electron density $n = 5.0 \times 10^{28}\text{ m}^{-3}$: (i) calculate the electron drift speed $v_d$; (ii) calculate the magnetic force per metre of wire when placed perpendicular to a $1.0\text{ T}$ magnetic field.*):
   - **(i)** Cross-sectional area $A = \pi(d/2)^2 = \pi(0.5\times 10^{-3}\text{ m})^2 = 7.854\times 10^{-7}\text{ m}^2$.
     $$
     v_d = \frac{I}{n A e} = \frac{10}{(5.0\times 10^{28})(7.854\times 10^{-7})(1.602\times 10^{-19})} = \mathbf{1.59 \times 10^{-3}\text{ m/s} \approx 1.6\text{ mm/s}}
     $$
   - **(ii)** Force per unit length ($L = 1.0\text{ m}, \theta = 90^\circ$): $F/L = I B \sin 90^\circ = (10\text{ A})(1.0\text{ T})(1) = \mathbf{10\text{ N/m}}$ (verify microscopically: $N_e \cdot e v_d B = (n A L) e v_d B = I L B = 10\text{ N}$!).
7. **PC5 Question 7** (*Two long parallel wires separated by distance $d$ carry currents $I_1 = I$ and $I_2 = 2I$ in the SAME direction. (i) Compare the magnetic forces on each wire; (ii) find the locus of points where the total magnetic field $\mathbf{B}_{\text{tot}} = \mathbf{0}$.*):
   - **(i)** Because currents are parallel, the wires **attract each other** with **strictly equal and opposite forces per unit length** (Newton's Third Law!):
     $$
     \frac{F_{1\text{ on }2}}{L} = \frac{F_{2\text{ on }1}}{L} = \frac{\mu_0 I_1 I_2}{2\pi d} = \mathbf{\frac{\mu_0 I^2}{\pi d}}
     $$
     *(Never fall into the MCQ trap of saying Wire 2 feels twice the force of Wire 1!)*
   - **(ii)** By the Right-Hand Rule, between the two parallel wires ($0 < x < d$, measured from Wire 1 towards Wire 2), the magnetic fields from $I_1$ and $I_2$ point in **opposite** directions (outside the pair they point in the same direction and cannot cancel). Setting $|\mathbf{B}_1| = |\mathbf{B}_2|$:
     $$
     \frac{\mu_0 I}{2\pi x} = \frac{\mu_0 (2I)}{2\pi (d - x)} \implies d - x = 2x \implies \mathbf{x = \frac{d}{3}} \quad \text{from Wire 1 (and } \frac{2d}{3} \text{ from Wire 2)}
     $$

---

## Week 8 (Lecture 6): Applications of Electromagnetism — Capacitance, Induction, Inductance & Maxwell

### 8.1 Bilingual Terminology & Fundamental Equations
- **`Capacitance` $C = Q/|\Delta V|$ (电容，单位 `Farad` $\text{F} = \text{C/V}$)** · **`Dielectric constant / Relative permittivity` $\varepsilon_r$ (相对介电常数，$C = \varepsilon_r C_0$)** · **`Electric energy density` $u_E = \frac{1}{2}\varepsilon_0 E^2$ (电场能量密度，$\text{J/m}^3$)**
- **`Electromagnetic induction` (电磁感应)** · **`Induced EMF` $\varepsilon$ (感应电动势，单位 $\text{V}$)** · **`Flux linkage` $N\Phi_B$ (磁链)** · **`Faraday's Law` $\varepsilon = -N\frac{d\Phi_B}{dt}$ (法拉第电磁感应定律)** · **`Lenz's Law` (楞次定律——负号的物理意义：感应电流的磁场总是阻碍引起感应电流的原磁通量的变化 `opposes the CHANGE in magnetic flux`)** · **`Motional EMF` $\varepsilon = B\ell v$ (动生电动势)** · **`Eddy currents` (涡流)**
- **`Self-inductance` $L = \frac{N\Phi_B}{I}$ (自感系数，单位 `Henry` $\text{H} = \text{Wb/A} = \text{V}\cdot\text{s/A} = \Omega\cdot\text{s}$)** · **`Mutual inductance` $M$ (互感)** · **`Back-EMF` $\varepsilon_L = -L\frac{dI}{dt}$ (自感反电动势)** · **`Magnetic energy density` $u_B = \frac{B^2}{2\mu_0}$ (磁场能量密度，$\text{J/m}^3$)** · **`Time constant` $\tau_{RC} = RC$ and $\tau_{RL} = L/R$ (时间常数)** · **`Displacement current` $I_d = \varepsilon_0\frac{d\Phi_E}{dt}$ (麦克斯韦位移电流)**

### 8.2 Core Derivations & Clinical Devices (Defibrillator, TMS, Pacemaker Wireless Charging, MRI)
1. **Capacitors, Combinations & Stored Electrostatic Energy**:
   - **Parallel**: $C_{\text{eq}} = C_1 + C_2 + \dots$ (same $\Delta V$, charges add); **Series**: $\frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots$ (same $Q$, voltages add).
   - **Stored Energy** (defibrillator discharge energy):
     $$
     U_E = \frac{Q^2}{2C} = \frac{1}{2}C(\Delta V)^2 = \frac{1}{2}Q\,\Delta V, \qquad u_E = \frac{U_E}{\text{Volume}} = \frac{1}{2}\varepsilon_0 E^2
     $$
   - **Isolated vs Battery-Connected Dielectric Insertion Trap**:
     - **Battery DISCONNECTED (`Isolated`, $Q = \text{const}$)**: Inserting dielectric $\varepsilon_r > 1 \implies C' = \varepsilon_r C_0 \uparrow$, $\Delta V' = \frac{Q}{\varepsilon_r C_0} \downarrow$, $E' = E_0/\varepsilon_r \downarrow$, $U' = \frac{Q^2}{2\varepsilon_r C_0} = \frac{U_0}{\varepsilon_r} \downarrow$ (slab is pulled into capacitor!).
     - **Battery CONNECTED ($\Delta V = \text{const}$)**: Inserting dielectric $\varepsilon_r > 1 \implies C' = \varepsilon_r C_0 \uparrow$, $Q' = \varepsilon_r Q_0 \uparrow$, $E' = \Delta V/d$ unchanged, $U' = \frac{1}{2}(\varepsilon_r C_0)(\Delta V)^2 = \varepsilon_r U_0 \uparrow$ (battery supplies extra charge and work!).
2. **Three Ways to Induce an EMF via Faraday's Law** ($\Phi_B(t) = B(t) A(t) \cos\theta(t)$):
   - **Time-varying field $dB/dt \ne 0$**: e.g., **Transcranial Magnetic Stimulation (`TMS`)** or **MRI gradient switching (`dB/dt` peripheral nerve stimulation safety limit)** — $\varepsilon = -NA\cos\theta\frac{dB}{dt}$.
   - **Changing area $dA/dt \ne 0$ (Slidewire / Motional EMF)**: Rod of length $\ell$ sliding at speed $v$ on rails in perpendicular $B$:
     $$
     |\varepsilon| = B\ell v, \qquad I = \frac{B\ell v}{R}, \qquad F_{\text{mag, braking}} = I\ell B = \frac{B^2\ell^2 v}{R}, \qquad P_{\text{mech}} = Fv = \frac{B^2\ell^2 v^2}{R} = I^2 R = P_{\text{Joule}}
     $$
   - **Rotating coil $\theta(t) = \omega t$ (AC Generator)**: $\Phi_B(t) = BA\cos(\omega t) \implies \varepsilon(t) = -N\frac{d\Phi_B}{dt} = \mathbf{NBA\omega\sin(\omega t)}$.
3. **Inductors, Stored Magnetic Energy & $RC$ / $RL$ Transients**:
   - **Solenoid Inductance** (length $\ell$, area $A$, $N$ turns, $n = N/\ell$): $B = \mu_0 \frac{N}{\ell}I \implies L = \frac{N(BA)}{I} = \frac{\mu_0 N^2 A}{\ell} = \mu_0 n^2 (A\ell)$.
   - **Stored Magnetic Energy**: $U_B = \int_0^I L i\,di = \frac{1}{2}LI^2$; dividing by volume $A\ell$ gives $u_B = \frac{B^2}{2\mu_0}$.
   - **Transients**:
     - $RC$ charging: $q(t) = C\mathcal{E}(1 - e^{-t/(RC)})$, $I(t) = \frac{\mathcal{E}}{R}e^{-t/(RC)}$; discharging: $V_C(t) = V_0 e^{-t/(RC)}$.
     - $RL$ current growth: $I(t) = \frac{\mathcal{E}}{R}(1 - e^{-(R/L)t})$; current decay: $I(t) = I_0 e^{-(R/L)t}$ ($\tau = L/R$; at $t = \tau$, decaying quantity drops to $e^{-1} \approx 36.8\%$, growing quantity reaches $1 - e^{-1} \approx 63.2\%$).
4. **Maxwell's Four Equations in Integral Form & Electromagnetic Waves**:
   1. $\oint_S \mathbf{E}\cdot d\mathbf{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}$ (Gauss's Law for Electricity — electric charges are sources/sinks of $\mathbf{E}$);
   2. $\oint_S \mathbf{B}\cdot d\mathbf{A} = 0$ (Gauss's Law for Magnetism — no magnetic monopoles; $\mathbf{B}$-lines always form closed loops);
   3. $\oint_C \mathbf{E}\cdot d\mathbf{l} = -\frac{d\Phi_B}{dt}$ (Faraday's Law — time-varying magnetic flux induces non-conservative circulating $\mathbf{E}$);
   4. $\oint_C \mathbf{B}\cdot d\mathbf{l} = \mu_0 I_{\text{enc}} + \mu_0\varepsilon_0\frac{d\Phi_E}{dt}$ (Ampère–Maxwell Law — conduction current OR time-varying electric flux creates circulating $\mathbf{B}$, predicting vacuum EM waves travelling at $c = \frac{1}{\sqrt{\mu_0\varepsilon_0}} = 3.00\times 10^8\text{ m/s}$ with $E_0 = c B_0$ and $\mathbf{E} \perp \mathbf{B} \perp \mathbf{k}$).

### 8.3 Verbatim KEATS `Problem Class 6 - Induction, Capacitance & Inductance` — Complete Solutions (Q1–Q6)
1. **PC6 Question 1** (*Derive the capacitance of a parallel-plate capacitor of plate area $A$ and plate separation $d \ll \sqrt{A}$ in vacuum.*):
   - Place $+Q$ and $-Q$ on the plates ($\sigma = Q/A$). Using a cylindrical Gaussian pillbox straddling the inner face of the positive plate (with one end inside the conducting plate where $\mathbf{E} = \mathbf{0}$ and the other in the gap), $E A_{\text{cap}} = \frac{\sigma A_{\text{cap}}}{\varepsilon_0} \implies E = \frac{\sigma}{\varepsilon_0} = \frac{Q}{\varepsilon_0 A}$ (uniform between plates).
   - Potential difference $|\Delta V| = \int_0^d E\,dx = E d = \frac{Qd}{\varepsilon_0 A} \implies \mathbf{C = \frac{Q}{|\Delta V|} = \frac{\varepsilon_0 A}{d}}$.
2. **PC6 Question 2** (*Two concentric thin spherical conducting shells of radii $a$ and $b$ ($a < b$) carry charges $+Q$ (inner) and $-Q$ (outer). Derive: (i) $\mathbf{E}(r)$ in all regions; (ii) potential difference $\Delta V = V_a - V_b$; (iii) capacitance $C$; (iv) stored energy $U$ by BOTH $Q^2/(2C)$ AND integrating energy density $u_E = \frac{1}{2}\varepsilon_0 E^2$ over space.*):
   - **(i) Gauss's Law on concentric sphere of radius $r$**:
     - $r < a$: $Q_{\text{enc}} = 0 \implies \mathbf{E} = \mathbf{0}$;
     - $a < r < b$: $Q_{\text{enc}} = +Q \implies E(4\pi r^2) = \frac{Q}{\varepsilon_0} \implies \mathbf{\mathbf{E}(r) = \frac{Q}{4\pi\varepsilon_0 r^2}\hat{\mathbf{r}}}$;
     - $r > b$: $Q_{\text{enc}} = +Q + (-Q) = 0 \implies \mathbf{E} = \mathbf{0}$.
   - **(ii) Potential Difference**:
     $$
     V_a - V_b = \int_a^b \mathbf{E}\cdot d\mathbf{r} = \frac{Q}{4\pi\varepsilon_0}\int_a^b \frac{dr}{r^2} = \frac{Q}{4\pi\varepsilon_0}\left(\frac{1}{a} - \frac{1}{b}\right) = \mathbf{\frac{Q(b - a)}{4\pi\varepsilon_0 ab}}
     $$
   - **(iii) Capacitance**:
     $$
     \mathbf{C = \frac{Q}{V_a - V_b} = 4\pi\varepsilon_0\frac{ab}{b - a}}
     $$
     *(Sanity check limits: as $b \to \infty$, $C \to 4\pi\varepsilon_0 a$ = isolated sphere capacitance; if gap $d = b - a \ll a$, $ab \approx a^2$ and $A = 4\pi a^2 \implies C \approx \frac{\varepsilon_0 A}{d}$ = parallel-plate limit!)*
   - **(iv) Stored Energy Verification**:
     - Direct formula: $U = \frac{Q^2}{2C} = \mathbf{\frac{Q^2(b - a)}{8\pi\varepsilon_0 ab}}$.
     - Volume integral of $u_E = \frac{1}{2}\varepsilon_0 E^2 = \frac{Q^2}{32\pi^2\varepsilon_0 r^4}$ over spherical shells $dV = 4\pi r^2\,dr$ for $r \in [a, b]$:
       $$
       U = \int_a^b u_E (4\pi r^2\,dr) = \int_a^b \frac{Q^2}{32\pi^2\varepsilon_0 r^4}(4\pi r^2\,dr) = \frac{Q^2}{8\pi\varepsilon_0}\int_a^b \frac{dr}{r^2} = \frac{Q^2}{8\pi\varepsilon_0}\left(\frac{1}{a} - \frac{1}{b}\right) = \mathbf{\frac{Q^2(b - a)}{8\pi\varepsilon_0 ab}} \quad \checkmark
       $$
3. **PC6 Question 3** (*A uniform $5.0\text{ T}$ magnetic field passes through a single circular wire loop of radius $r = 0.15\text{ m}$ whose normal makes an angle of $30^\circ$ with $\mathbf{B}$. If the magnetic field is linearly switched off to zero over $\Delta t = 10\text{ s}$, calculate the magnitude of the induced EMF.*):
   - Initial flux: $\Phi_i = B(\pi r^2)\cos 30^\circ = (5.0)\pi(0.15)^2(\frac{\sqrt{3}}{2}) = 0.3060\text{ Wb}$; final flux $\Phi_f = 0$.
   - Induced EMF: $|\varepsilon| = \left|\frac{\Delta\Phi_B}{\Delta t}\right| = \frac{0.3060\text{ Wb}}{10\text{ s}} = \mathbf{3.06 \times 10^{-2}\text{ V} = 30.6\text{ mV}}$.
4. **PC6 Question 4** (*A tight circular coil of $N = 50$ turns and coil radius $R = 2.0\text{ cm}$ (diameter $4.0\text{ cm}$) is wound from copper wire of wire diameter $d_w = 0.20\text{ mm}$ and electrical conductivity $\sigma = 5.9 \times 10^7\ (\Omega\cdot\text{m})^{-1}$. It sits perpendicular to an external magnetic field decreasing at $|dB/dt| = 0.10\text{ T/s}$ (e.g., $1.0\text{ T} \to 0$ in $10\text{ s}$). (i) Calculate the induced current $I_{\text{ind}}$; (ii) quantitatively justify why the self-induced magnetic field of $I_{\text{ind}}$ can be neglected compared to the external field.*):
   - **(i) Induced EMF, Wire Resistance & Induced Current**:
     - Coil cross-sectional area $A_{\text{coil}} = \pi R^2 = \pi(0.020)^2 = 1.257\times 10^{-3}\text{ m}^2$.
     - $|\varepsilon| = N A_{\text{coil}} \left|\frac{dB}{dt}\right| = 50 \times (1.257\times 10^{-3}) \times 0.10 = \mathbf{6.283\times 10^{-3}\text{ V} = 6.28\text{ mV}}$.
     - Total copper wire length $\ell_w = N(2\pi R) = 50 \times 2\pi(0.020) = 6.283\text{ m}$; wire cross-sectional area $A_w = \pi(d_w/2)^2 = \pi(1.0\times 10^{-4})^2 = 3.142\times 10^{-8}\text{ m}^2$.
     - Coil resistance: $R_{\text{coil}} = \frac{\ell_w}{\sigma A_w} = \frac{6.283}{(5.9\times 10^7)(3.142\times 10^{-8})} = \mathbf{3.390\ \Omega}$.
     - Induced current: $I_{\text{ind}} = \frac{|\varepsilon|}{R_{\text{coil}}} = \frac{6.283\times 10^{-3}\text{ V}}{3.390\ \Omega} = \mathbf{1.85\times 10^{-3}\text{ A} = 1.85\text{ mA}}$. *(Note: if the exam states coil radius $R = 4.0\text{ cm}$ instead of diameter $4.0\text{ cm}$, $A_{\text{coil}} \propto R^2$ quadruples while $\ell_w \propto R$ doubles, so $|\varepsilon|$ quadruples, $R_{\text{coil}}$ doubles, and $I_{\text{ind}}$ doubles to $3.71\text{ mA}$ — always check `radius` vs `diameter`!)*
   - **(ii) Quantitative Self-Field Check**:
     - Self-field at coil centre: $B_{\text{self}} = \frac{\mu_0 N I_{\text{ind}}}{2R} = \frac{(4\pi\times 10^{-7})(50)(1.85\times 10^{-3})}{2(0.020)} \approx \mathbf{2.9\times 10^{-6}\text{ T} = 2.9\ \mu\text{T}}$, which is $\sim 10^{-6}$ times smaller than the $\sim 1\text{ T}$ external field (and even if $B_{\text{self}}$ changes over $10\text{ s}$, $dB_{\text{self}}/dt \sim 3\times 10^{-7}\text{ T/s} \ll 0.10\text{ T/s}$), fully justifying neglecting self-inductance!
5. **PC6 Question 5** (*A toroidal coil of $n$ turns ($N$ total turns) has a rectangular cross-section of height $b$, inner radius $a$, and outer radius $a + \Delta a$. Derive its exact self-inductance $L$, and simplify in the thin-toroid limit $a \gg \Delta a$.*):
   - By Ampère's Law inside the toroid core ($a \le r \le a + \Delta a$): $B(2\pi r) = \mu_0 n I \implies B(r) = \frac{\mu_0 n I}{2\pi r}$.
   - Flux through ONE turn (integrating over radial strips $dA = b\,dr$):
     $$
     \Phi_1 = \int_a^{a+\Delta a} B(r)\,b\,dr = \frac{\mu_0 n I b}{2\pi}\int_a^{a+\Delta a}\frac{dr}{r} = \frac{\mu_0 n I b}{2\pi}\ln\left(1 + \frac{\Delta a}{a}\right)
     $$
   - Exact self-inductance ($L = \frac{n\Phi_1}{I}$):
     $$
     L_{\text{exact}} = \frac{\mu_0 n^2 b}{2\pi}\ln\left(1 + \frac{\Delta a}{a}\right)
     $$
   - Thin-toroid limit ($a \gg \Delta a \implies \ln(1 + \frac{\Delta a}{a}) \approx \frac{\Delta a}{a}$):
     $$
     \mathbf{L \approx \frac{\mu_0 b n^2 \Delta a}{2\pi a}}
     $$
     *(Notice this equals $\frac{\mu_0 n^2 A_{\text{cross}}}{\ell_{\text{circum}}}$ with $A_{\text{cross}} = b\,\Delta a$ and $\ell_{\text{circum}} = 2\pi a$ — identical to a straight solenoid bent into a ring!)*
6. **PC6 Question 6** (*An inductor $L$ carrying steady current $I_0$ is connected in a closed loop with resistor $R$ when an external battery switch opens at $t = 0$. Derive $I(t)$ and prove energy conservation.*):
   - Applying Kirchhoff's Voltage Law around the $L$-$R$ loop for $t > 0$:
     $$
     -L\frac{dI}{dt} - I R = 0 \implies \frac{dI}{I} = -\frac{R}{L}\,dt \implies \ln\left(\frac{I(t)}{I_0}\right) = -\frac{R}{L}t \implies \mathbf{I(t) = I_0 e^{-(R/L)t}}
     $$
   - Total Joule heat dissipated in $R$ from $t = 0$ to $\infty$:
     $$
     E_{\text{heat}} = \int_0^\infty I^2(t)R\,dt = I_0^2 R \int_0^\infty e^{-(2R/L)t}\,dt = I_0^2 R \left[\frac{L}{2R}\right] = \mathbf{\frac{1}{2}LI_0^2}
     $$
     which equals 100% of the initial magnetic energy stored in the inductor!

---

## Week 9: Atomic Physics 1 — Electron $e/m$, Rutherford Nucleus, Photoelectric Effect & X-Rays

### 9.1 Bilingual Terminology & Historical Experiments
- **`Cathode rays` (阴极射线 = 电子束)** · **`Charge-to-mass ratio / Specific charge` $e/m_e$ (电子荷质比)** · **`Millikan oil-drop experiment` (密立根油滴实验——证明电荷量子化 `Charge quantization` $q = N e$)**
- **`Plum-pudding model` (J.J. Thomson 葡萄干布丁模型)** vs **`Rutherford alpha-particle gold-foil scattering` (卢瑟福 $\alpha$ 粒子金箔散射实验)** · **`Impact parameter` $b$ (瞄准距离/碰撞参数)** · **`Head-on collision` ($b = 0$, $\theta = 180^\circ$ 对心正碰)** · **`Distance of closest approach` $d_{\min}$ (最近接近距离——估算原子核半径上限 $\sim 10^{-14}\text{ m}$)**
- **`Photoelectric effect` (光电效应)** · **`Photoelectrons` (光电子)** · **`Work function` $\phi$ (金属逸出功)** · **`Threshold / Cutoff frequency` $f_0 = \phi/h$ (截止频率/极限频率)** · **`Threshold wavelength` $\lambda_0 = hc/\phi$ (极限波长——注意 $\lambda \le \lambda_0$ 才能打出电子！)** · **`Stopping potential` $V_{\text{stop}}$ (遏止电压)**
- **`Bremsstrahlung` ("Braking radiation" 轫致辐射——连续 X 射线谱)** · **`Characteristic X-rays` ($K_\alpha, K_\beta$ 特征 X 射线峰)** · **`Duane-Hunt cutoff wavelength` $\lambda_{\min} = \frac{hc}{eV}$ (最短截止波长)** · **`Compton scattering` (康普顿散射——光子动量 $p = h/\lambda$ 的铁证)**

### 9.2 Complete First-Principles Derivations & Exam Graphs
1. **J.J. Thomson's $e/m_e$ Measurement (1897) & Millikan's Oil Drop (1909)**:
   - **Thomson**: Method A (accelerate through $V_{\text{acc}} \implies \frac{1}{2}m_e v^2 = e V_{\text{acc}}$, bend in $B$ to radius $r = \frac{m_e v}{eB}$) gives $\mathbf{\frac{e}{m_e} = \frac{2 V_{\text{acc}}}{B^2 r^2}}$; Method B (crossed $E$ and $B$ give $v = E/B$, then turn off $B$ over plate length $L$, vertical deflection $y = \frac{1}{2}\frac{eE}{m_e}(L/v)^2$) gives $\mathbf{\frac{e}{m_e} = \frac{2 y E}{B^2 L^2}} \approx 1.759\times 10^{11}\text{ C/kg}$.
   - **Millikan**: Charged oil drop of mass $m$ suspended stationary between horizontal plates separated by $d$ at voltage $\Delta V$: $q E = mg \implies q\frac{\Delta V}{d} = mg \implies q = \frac{mgd}{\Delta V} = N e$, yielding $e = 1.602\times 10^{-19}\text{ C}$ and hence $m_e = 9.109\times 10^{-31}\text{ kg}$.
2. **Rutherford $\alpha$-Particle Scattering & Distance of Closest Approach $d_{\min}$**:
   - **Experimental Observations**: Most $\alpha$ particles ($q_\alpha = +2e$, $m_\alpha \approx 4\text{ u}$) pass straight through thin gold foil ($Z = 79$) undeflected ($\implies$ atom is mostly empty space); a tiny fraction ($\sim 1$ in $8000$) scatter through $> 90^\circ$ or rebound at $180^\circ$ ($\implies$ all positive charge $+Ze$ and $>99.9\%$ of atomic mass are concentrated in a tiny dense **nucleus** of radius $\sim 10^{-15}\text{–}10^{-14}\text{ m}$, $10^4\text{–}10^5$ times smaller than the $\sim 10^{-10}\text{ m}$ atom!).
   - **Derivation of $d_{\min}$ (`Head-on collision` $b = 0$)**: Far from the heavy stationary gold nucleus ($M_{\text{Au}} \gg m_\alpha$, recoil neglected), the $\alpha$ particle has kinetic energy $K_\alpha$ and $U_i = 0$. At the turning point $r = d_{\min}$, instantaneous speed $v = 0$ ($K_f = 0$), so all kinetic energy converts into Coulomb potential energy:
     $$
     K_\alpha = U(d_{\min}) = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{d_{\min}} \implies \mathbf{d_{\min} = \frac{2 Z e^2}{4\pi\varepsilon_0 K_\alpha}}
     $$
     *(Worked Check: For a $5.0\text{ MeV}$ $\alpha$ particle hitting Gold $Z = 79$: $K_\alpha = 5.0\times 10^6 \times 1.602\times 10^{-19} = 8.01\times 10^{-13}\text{ J}$, giving $d_{\min} = \frac{2(79)(1.602\times 10^{-19})^2 (8.988\times 10^9)}{8.01\times 10^{-13}} = \mathbf{4.55\times 10^{-14}\text{ m} = 45.5\text{ fm}}$ — upper bound on the Au nuclear radius!)*
3. **Einstein's Photoelectric Equation & Why Classical Wave Theory Failed Completely**:
   $$
   K_{\max} = \frac{1}{2}m_e v_{\max}^2 = e V_{\text{stop}} = hf - \phi = \frac{hc}{\lambda} - \phi, \qquad f_0 = \frac{\phi}{h}, \qquad \lambda_0 = \frac{hc}{\phi}
   $$
   - **Three Classical Wave Failures vs Einstein's Photon Explanation** (High-Frequency SAQ!):

| Experimental Observation | Classical EM Wave Prediction (WRONG) | Einstein Photon Theory ($E = hf$) (CORRECT) |
| :--- | :--- | :--- |
| **1. Existence of threshold frequency $f_0$** | Any frequency should eject electrons if intensity $I$ is bright enough. | One electron absorbs **one single photon** ($hf$). If $hf < \phi$, zero electrons escape regardless of intensity! |
| **2. $K_{\max}$ (and $V_{\text{stop}}$) independent of light intensity $I$** | Higher intensity $\implies$ larger electric field amplitude $E_0 \implies$ larger $K_{\max}$. | Higher intensity at fixed $f$ means **more photons per second** ($\implies$ larger saturation photocurrent $I_{\text{photo}}$), while each photon still has the same $hf \implies K_{\max}$ unchanged! |
| **3. Instantaneous emission ($\Delta t < 10^{-9}\text{ s}$) even at ultra-low intensity** | Dim wave spreads energy uniformly over wavefront; an atom would need minutes/hours to soak up $\phi$. | Energy arrives in localized quanta (`photons`); the instant a single photon hits an electron with $hf \ge \phi$, emission occurs immediately! |

   - **Graph Analysis Trap**: Plotting **$V_{\text{stop}}$ against frequency $f$** for ANY metal yields a **straight line** $V_{\text{stop}} = \left(\frac{h}{e}\right)f - \frac{\phi}{e}$ with:
     - **Universal slope** $= \frac{h}{e} = 4.136\times 10^{-15}\text{ V}\cdot\text{s}$ (identical parallel lines for all metals!);
     - **Horizontal $f$-intercept** $= f_0 = \phi/h$; **Vertical $V$-intercept** $= -\phi/e$.
4. **Medical X-Ray Tube Production (`Bremsstrahlung` Cutoff) & Compton Scattering**:
   - In a clinical diagnostic X-ray tube, electrons accelerated across anode voltage $V_{\text{tube}}$ (e.g., $80\text{ kVp}$) gain $K_e = e V_{\text{tube}}$ and slam into a heavy tungsten target. When an electron loses **100% of its kinetic energy in a single decelerating collision** to create one X-ray photon:
     $$
     e V_{\text{tube}} = hf_{\max} = \frac{hc}{\lambda_{\min}} \implies \mathbf{\lambda_{\min} = \frac{hc}{e V_{\text{tube}}} \approx \frac{1240\text{ nm}}{V_{\text{tube}}\text{ (in Volts)}}}
     $$
     *(Note: $\lambda_{\min}$ depends ONLY on accelerating voltage $V_{\text{tube}}$, NOT on target metal $Z$! Characteristic $K_\alpha, K_\beta$ spikes depend ONLY on target metal $Z$ via inner-shell transitions!)*
   - **Compton Wavelength Shift** (X-ray photon scattering off a free electron at angle $\theta$):
     $$
     \Delta\lambda = \lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \lambda_C = \frac{h}{m_e c} = 2.426\times 10^{-12}\text{ m} = 2.43\text{ pm}
     $$
     Maximum shift occurs at backscattering $\theta = 180^\circ$ ($\cos 180^\circ = -1 \implies \Delta\lambda_{\max} = 2\lambda_C = 4.85\text{ pm}$).

---

## Week 10: Atomic Physics 2 — Blackbody Radiation, Atomic Line Spectra & The Bohr Model

### 10.1 Bilingual Terminology & Radiation Laws
- **`Blackbody` (黑体——理想完全吸收体 $\varepsilon = 1$，也是同温度下辐射本领最强的热辐射体)** · **`Spectral radiance / Spectral exitance` $R(\lambda, T)$ (单色辐出度)** · **`Emissivity` $\varepsilon \in [0,1]$ (发射率；人体皮肤在中红外波段 $\varepsilon \approx 0.98$，这是红外额温枪/热成像仪的物理基础！)**
- **`Stefan-Boltzmann Law` (斯特藩-玻尔兹曼定律)** · **`Wien's Displacement Law` (维恩位移定律)** · **`Rayleigh-Jeans Law` & `Ultraviolet Catastrophe` (瑞利-金斯公式与紫外灾难)** · **`Planck's Quantum Hypothesis` $E_n = n h f$ (普朗克能量子假说)**
- **`Emission line spectrum` (发射明线光谱)** vs **`Absorption line spectrum` (吸收暗线光谱)** · **`Rydberg constant` $R_H = 1.097 \times 10^7\text{ m}^{-1}$ (里德伯常数)** · **`Lyman` (UV, $n_l=1$), `Balmer` (Visible, $n_l=2$), `Paschen` (IR, $n_l=3$) series**
- **`Stationary states` (定态)** · **`Quantization of orbital angular momentum` $L = m_e v r = n\hbar$ (轨道角动量量子化)** · **`Bohr radius` $a_0 = 0.529\text{ \AA} = 5.29\times 10^{-11}\text{ m}$ (玻尔半径)** · **`Ground state` ($n=1$, 基态)** · **`Excited states` ($n \ge 2$, 激发态)** · **`Ionization energy` ($n \to \infty$, 电离能)** · **`Hydrogenic / Hydrogen-like ions` ($\text{He}^+, \text{Li}^{2+}$, 类氢离子——仅有 1 个核外电子！)**

### 10.2 Blackbody Radiation Equations & Clinical Thermography
1. **Stefan-Boltzmann Total Radiated Power & Net Heat Transfer**:
   $$
   P_{\text{rad}} = A \varepsilon \sigma T^4, \qquad P_{\text{net}} = A \varepsilon \sigma (T_{\text{body}}^4 - T_{\text{ambient}}^4) \qquad (\sigma = 5.670\times 10^{-8}\text{ W}\cdot\text{m}^{-2}\text{K}^{-4})
   $$
   *(CRITICAL: $T$ MUST be in **Kelvin** $T(\text{K}) = T(^\circ\text{C}) + 273.15$! Never compute $(T_1 - T_2)^4$ — it is $(T_1^4 - T_2^4)$!)*
2. **Wien's Displacement Law**:
   $$
   \lambda_{\max} T = 2.898 \times 10^{-3}\text{ m}\cdot\text{K}
   $$
   - *Human body check*: Skin temperature $T \approx 33^\circ\text{C} = 306\text{ K} \implies \lambda_{\max} = \frac{2.898\times 10^{-3}}{306} \approx \mathbf{9.47\ \mu\text{m}}$ (mid-infrared, which is why human bodies glow brightly in IR thermal cameras but emit zero visible light!).
3. **Ultraviolet Catastrophe & Planck's Resolution (1900)**:
   - Classical equipartition (`Rayleigh-Jeans Law`) assigned $k_B T$ to every electromagnetic mode, giving $I(\lambda, T) = \frac{2\pi c k_B T}{\lambda^4} \to \infty$ as $\lambda \to 0$ (`Ultraviolet Catastrophe`, predicting infinite total power!).
   - **Planck** postulated that cavity wall oscillators of frequency $f$ can only exchange energy in discrete multiples of $hf$, yielding:
     $$
     I(\lambda, T) = \frac{2\pi h c^2}{\lambda^5 \left(e^{\frac{hc}{\lambda k_B T}} - 1\right)}
     $$
     At long $\lambda$ ($hc \ll \lambda k_B T$), $e^x - 1 \approx x$ recovers Rayleigh-Jeans; at short $\lambda$ ($hc \gg \lambda k_B T$), the exponential denominator suppresses high-frequency modes to zero, resolving the UV catastrophe!

### 10.3 Complete Two-Equation First-Principles Derivation of the Bohr Model (必考推导满分模板)
Consider a single electron (charge $-e$, mass $m_e$) in a circular orbit of radius $r$ at speed $v$ around a stationary nucleus of charge $+Ze$ ($Z=1$ for $\text{H}$, $Z=2$ for $\text{He}^+$, $Z=3$ for $\text{Li}^{2+}$):
1. **Bohr's Three Postulates**:
   - **(P1) Stationary Orbits**: Electrons move in discrete circular `stationary states` without radiating electromagnetic energy (defying classical Larmor radiation collapse).
   - **(P2) Quantization of Angular Momentum**: $L = m_e v r = n\hbar = \frac{nh}{2\pi}$ for principal quantum number $n = 1, 2, 3, \dots$
   - **(P3) Photon Emission/Absorption on Quantum Jumps**: Radiation is emitted/absorbed ONLY when transitioning between states $n_i \to n_f$: $hf = |E_i - E_f|$.
2. **Step 1 — Quantized Radii $r_n$**:
   - Coulomb attraction provides centripetal force:
     $$
     \frac{1}{4\pi\varepsilon_0}\frac{Z e^2}{r^2} = \frac{m_e v^2}{r} \implies m_e v^2 r = \frac{Z e^2}{4\pi\varepsilon_0} \qquad \text{(Eq. 1)}
     $$
   - From Postulate P2, $v = \frac{n\hbar}{m_e r}$. Substitute $v$ into Eq. 1:
     $$
     m_e \left(\frac{n^2 \hbar^2}{m_e^2 r^2}\right) r = \frac{Z e^2}{4\pi\varepsilon_0} \implies \mathbf{r_n = \frac{4\pi\varepsilon_0 \hbar^2}{m_e e^2}\frac{n^2}{Z} = \frac{n^2}{Z}a_0}, \qquad a_0 \equiv \frac{4\pi\varepsilon_0 \hbar^2}{m_e e^2} = 0.529\times 10^{-10}\text{ m}
     $$
   - Orbital speed: $v_n = \frac{n\hbar}{m_e r_n} = \frac{Z e^2}{4\pi\varepsilon_0 \hbar}\frac{1}{n} \approx \frac{Z}{n}(2.19\times 10^6\text{ m/s})$ ($v_1/c = \alpha \approx \frac{1}{137} \ll 1$, justifying non-relativistic mechanics!).
3. **Step 2 — Quantized Total Energy $E_n$ (Virial Ratio $K = -\frac{1}{2}U = -E$)**:
   - From Eq. 1, kinetic energy is $K_n = \frac{1}{2}m_e v_n^2 = +\frac{1}{2}\left(\frac{Z e^2}{4\pi\varepsilon_0 r_n}\right)$, while potential energy is $U_n = -\frac{Z e^2}{4\pi\varepsilon_0 r_n}$.
   - Summing $E_n = K_n + U_n$:
     $$
     E_n = \frac{1}{2}U_n = -\frac{Z e^2}{8\pi\varepsilon_0 r_n} = -\left(\frac{m_e e^4}{32\pi^2\varepsilon_0^2 \hbar^2}\right)\frac{Z^2}{n^2} = \mathbf{-\frac{13.6\ Z^2}{n^2}\text{ eV}}
     $$
   - **Hydrogen Energy Ladder ($Z=1$)**: $E_1 = -13.6\text{ eV}$ (ground state; **ionization energy** $= +13.6\text{ eV}$), $E_2 = -3.40\text{ eV}$, $E_3 = -1.51\text{ eV}$, $E_4 = -0.85\text{ eV}$, $E_\infty = 0\text{ eV}$.
4. **Step 3 — Recovering the Empirical Rydberg Formula & Spectral Series**:
   - For emission from $n_u > n_l$:
     $$
     \frac{1}{\lambda} = \frac{\Delta E}{hc} = \frac{13.6\text{ eV}}{hc} Z^2 \left(\frac{1}{n_l^2} - \frac{1}{n_u^2}\right) = R_H Z^2 \left(\frac{1}{n_l^2} - \frac{1}{n_u^2}\right), \qquad R_H = \frac{m_e e^4}{8\varepsilon_0^2 h^3 c} = 1.097\times 10^7\text{ m}^{-1}
     $$
   - **Series Limit ($\lambda_{\min}$ of a series)** occurs at $n_u \to \infty$; **Longest Wavelength ($\lambda_{\max}$ of a series)** occurs at the adjacent jump $n_u = n_l + 1$:
     - **Lyman ($n_l = 1$, Ultraviolet)**: $n=2\to 1$ ($\text{Ly-}\alpha$: $\Delta E = 10.2\text{ eV}$, $\lambda = 121.6\text{ nm}$); series limit $\infty\to 1$ ($13.6\text{ eV}$, $91.2\text{ nm}$).
     - **Balmer ($n_l = 2$, Visible)**: $3\to 2$ ($H_\alpha$ red $656.3\text{ nm}$), $4\to 2$ ($H_\beta$ cyan $486.1\text{ nm}$), $5\to 2$ ($H_\gamma$ blue $434.0\text{ nm}$), $6\to 2$ ($H_\delta$ violet $410.2\text{ nm}$), limit $\infty\to 2$ ($364.6\text{ nm}$ UV).
     - **Paschen ($n_l = 3$, Infrared)**: $4\to 3$ ($1875\text{ nm}$), limit $\infty\to 3$ ($820.4\text{ nm}$).

---

## Week 11: Atomic Physics 3 — Quantum Mechanics: de Broglie Waves, Uncertainty & 1D Schrödinger Equation

### 11.1 Bilingual Terminology & Quantum Principles
- **`Wave-particle duality` (波粒二象性)** · **`de Broglie matter wavelength` $\lambda = h/p$ (德布罗意物质波波长)** · **`Davisson-Germer electron diffraction` (戴维森-革末镍单晶电子衍射实验)** · **`Transmission / Scanning Electron Microscope (TEM/SEM)` (电子显微镜——用磁透镜聚焦高能电子束，突破可见光阿贝衍射极限！)**
- **`Wavefunction` $\Psi(x,t)$ & `Spatial wavefunction` $\psi(x)$ (波函数)** · **`Born's probability density` $|\psi(x)|^2$ (玻恩概率密度，单位 $\text{m}^{-1}$ in 1D!)** · **`Normalization condition` $\int_{-\infty}^\infty |\psi(x)|^2\,dx = 1$ (归一化条件)** · **`Nodes` (波节：$|\psi|^2 = 0$ 的内部零点，第 $n$ 能级有 $n-1$ 个内部波节！)**
- **`Heisenberg Uncertainty Principle` (海森堡不确定性原理——量子波动性的内禀极限，绝非仪器测量误差！)** · **`Superposition` & `Wave packet` (量子态叠加与波包)**
- **`Time-Independent Schrödinger Equation (TISE)` (定态薛定谔方程)** · **`1D Infinite Square Potential Well / Particle in a Box` (一维无限深势阱)** · **`Zero-point energy` $E_1 > 0$ (零点能——基态能量绝不为零！)** · **`Potential barrier` & `Quantum tunnelling` (势垒与量子隧穿效应——扫描隧道显微镜 `STM` 与放射性 $\alpha$ 衰变的物理机制)** · **`Evanescent decaying tail` (势垒内指数衰减波)**

### 11.2 Core Equations & Complete 1D Infinite Potential Well Derivation
1. **de Broglie Matter Wavelength (Photons vs Non-Relativistic Particles)**:
   - General: $\lambda = \frac{h}{p}$ (equivalently $p = \hbar k$ where wavenumber $k = \frac{2\pi}{\lambda}$, and $E = \hbar\omega$).
   - For a particle of mass $m$ and kinetic energy $K = \frac{p^2}{2m}$ (or charge $q$ accelerated from rest across voltage $V$, so $K = |q|V$):
     $$
     p = \sqrt{2mK} = \sqrt{2m|q|V} \implies \mathbf{\lambda = \frac{h}{\sqrt{2mK}} = \frac{h}{\sqrt{2m|q|V}}}
     $$
     *(Shortcut for electrons: $\lambda_e \approx \frac{1.226\text{ nm}}{\sqrt{V\text{ (in Volts)}}}$, as LONG as $eV \ll m_e c^2 = 511\text{ keV}$!)*
2. **Heisenberg Uncertainty Principle**:
   $$
   \Delta x\,\Delta p_x \ge \frac{\hbar}{2}, \qquad \Delta E\,\Delta t \ge \frac{\hbar}{2} \qquad \left(\hbar = \frac{h}{2\pi} = 1.055\times 10^{-34}\text{ J}\cdot\text{s}\right)
   $$
   *(Why electrons cannot exist permanently inside an atomic nucleus of width $\Delta x \sim 10^{-14}\text{ m}$: $\Delta p_x \gtrsim \frac{\hbar}{2\Delta x} \sim 5\times 10^{-21}\text{ kg}\cdot\text{m/s} \implies E \sim pc \gtrsim 10\text{ MeV}$, far larger than typical nuclear binding/Coulomb energies!)*
3. **1D Time-Independent Schrödinger Equation (`TISE`) & Infinite Potential Well ($0 \le x \le L$)**:
   - General 1D TISE:
     $$
     -\frac{\hbar^2}{2m}\frac{d^2\psi(x)}{dx^2} + V(x)\psi(x) = E\psi(x)
     $$
   - **Particle in a 1D Infinite Box**: $V(x) = 0$ for $0 < x < L$, and $V(x) = +\infty$ for $x \le 0$ or $x \ge L$.
     - Outside ($V = \infty$), $\psi(x) = 0$. Continuity of $\psi(x)$ requires **boundary conditions** $\psi(0) = 0$ and $\psi(L) = 0$.
     - Inside ($0 < x < L$, $V = 0$): $\frac{d^2\psi}{dx^2} = -k^2\psi$ where $k = \frac{\sqrt{2mE}}{\hbar}$.
     - General solution: $\psi(x) = A\sin(kx) + B\cos(kx)$.
     - Applying $\psi(0) = 0 \implies B = 0$. Applying $\psi(L) = 0$ with $A \ne 0$ (non-trivial particle!) forces $\sin(kL) = 0 \implies k_n L = n\pi$ ($n = 1, 2, 3, \dots$; note $n=0$ gives $\psi \equiv 0$ everywhere, i.e. no particle, and $-n$ gives the same state up to sign!):
       $$
       k_n = \frac{n\pi}{L} \quad \left(\Longleftrightarrow L = n\frac{\lambda_n}{2}\text{ standing half-wavelengths!}\right)
       $$
     - **Quantized Energy Eigenvalues**:
       $$
       \mathbf{E_n = \frac{\hbar^2 k_n^2}{2m} = \frac{n^2 \pi^2 \hbar^2}{2 m L^2} = \frac{n^2 h^2}{8 m L^2} = n^2 E_1} \qquad (n = 1, 2, 3, \dots)
       $$
       *(Notice: $E_1 = \frac{h^2}{8mL^2} > 0$ **Zero-Point Energy** — required by Heisenberg uncertainty because confining $\Delta x \le L$ forces $\Delta p > 0$; also level spacing **grows** with $n$ as $E_n \propto n^2$, unlike Bohr's $E_n \propto -1/n^2$!)*
     - **Normalization**: $\int_0^L A^2\sin^2\left(\frac{n\pi x}{L}\right)dx = A^2 \cdot \frac{L}{2} = 1 \implies A = \sqrt{\frac{2}{L}}$:
       $$
       \mathbf{\psi_n(x) = \sqrt{\frac{2}{L}}\sin\left(\frac{n\pi x}{L}\right)}, \qquad |\psi_n(x)|^2 = \frac{2}{L}\sin^2\left(\frac{n\pi x}{L}\right)
       $$
     - **Probability of finding particle in $[x_1, x_2]$**:
       $$
       P(x_1 \le x \le x_2) = \int_{x_1}^{x_2} |\psi_n(x)|^2\,dx = \frac{1}{L}\int_{x_1}^{x_2}\left[1 - \cos\left(\frac{2n\pi x}{L}\right)\right]dx
       $$
       *(Quick symmetry shortcuts: in ground state $n=1$, peak $|\psi_1|^2$ is at centre $x = L/2$; in first excited state $n=2$, $x = L/2$ is a **node** $|\psi_2(L/2)|^2 = 0$, while peaks are at $x = L/4$ and $3L/4$, with $P(0 \le x \le L/2) = 0.5$ for every $n$!)*
4. **Finite Potential Barrier & Quantum Tunnelling**:
   - When a particle of energy $E < V_0$ hits a barrier of height $V_0$ and width $w$, classically it is 100% reflected ($K = E - V_0 < 0$ forbidden).
   - Quantum mechanically, inside the barrier ($0 < x < w$), TISE becomes:
     $$
     \frac{d^2\psi}{dx^2} = +\kappa^2 \psi, \qquad \mathbf{\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}}
     $$
     giving an exponentially decaying (`evanescent`) wavefunction $\psi_{\text{barrier}}(x) \sim e^{-\kappa x}$ with non-zero transmission probability $T \propto e^{-2\kappa w}$ emerging as an oscillating travelling wave on the far side $x > w$! Because $\kappa w \propto \sqrt{m(V_0 - E)}\,w$, tunnelling probability is **extremely sensitive** to barrier width $w$ (enabling sub-Ångström atomic imaging in a **Scanning Tunnelling Microscope `STM`**) and particle mass $m$ (electrons tunnel vastly more easily than protons!).

### 11.3 Verbatim KEATS `Atomic_Physics_Tutorial_3_2026.pdf` — Complete Solutions (Q1–Q5)
1. **Tutorial 3 Question 1 (Davisson-Germer Electron Diffraction)**: *Calculate the de Broglie wavelength of electrons accelerated from rest through a potential difference of $V = 54\text{ V}$, and explain why they exhibit strong diffraction from a nickel crystal (atomic spacing $d \approx 0.215\text{ nm}$).*
   - Kinetic energy $K = eV = (1.602\times 10^{-19}\text{ C})(54\text{ V}) = 8.651\times 10^{-18}\text{ J}$ ($\ll m_e c^2$, non-relativistic).
   - Momentum $p = \sqrt{2 m_e K} = \sqrt{2(9.109\times 10^{-31})(8.651\times 10^{-18})} = 3.970\times 10^{-24}\text{ kg}\cdot\text{m/s}$.
   - Wavelength:
     $$
     \lambda = \frac{h}{p} = \frac{6.626\times 10^{-34}}{3.970\times 10^{-24}} = \mathbf{1.67 \times 10^{-10}\text{ m} = 0.167\text{ nm} = 1.67\text{ \AA}}
     $$
   - Since $\lambda = 0.167\text{ nm}$ is comparable to the interatomic lattice spacing of crystalline Nickel ($\sim 0.215\text{ nm}$), the crystal planes act as a natural 3D Bragg diffraction grating ($n\lambda = 2d\sin\theta$), producing sharp constructive interference peaks!
2. **Tutorial 3 Question 2 (Biomedical Electron Microscope at $40\text{ kV}$)**: *In an electron microscope, electrons are accelerated through $V = 40,000\text{ V}$ ($40\text{ kV}$). Calculate (i) their speed $v$ (commenting on relativistic effects); (ii) their de Broglie wavelength $\lambda$; and (iii) compare their resolving power against a visible-light optical microscope ($\lambda_{\text{vis}} \approx 500\text{ nm}$) and atomic dimensions ($\sim 0.1\text{ nm}$).*
   - **(i)** Classical kinetic energy $K = eV = (1.602\times 10^{-19})(4.0\times 10^4) = 6.408\times 10^{-15}\text{ J}$ ($40\text{ keV}$, which is $\sim 7.8\%$ of rest energy $m_e c^2 = 511\text{ keV}$, so non-relativistic calculation is accurate to $\sim 4\%$, though mildly relativistic corrections begin here):
     $$
     v = \sqrt{\frac{2 e V}{m_e}} = \sqrt{\frac{2(6.408\times 10^{-15})}{9.109\times 10^{-31}}} = \mathbf{1.186 \times 10^8\text{ m/s} \approx 0.395\,c}
     $$
   - **(ii)** Non-relativistic de Broglie wavelength:
     $$
     \lambda = \frac{h}{m_e v} = \frac{6.626\times 10^{-34}}{(9.109\times 10^{-31})(1.186\times 10^8)} = \mathbf{6.13 \times 10^{-12}\text{ m} = 6.13\text{ pm} = 0.00613\text{ nm}}
     $$
     *(Relativistic refinement $p = \frac{1}{c}\sqrt{K^2 + 2 K m_e c^2}$ gives $\lambda_{\text{rel}} = 6.02\text{ pm}$.)*
   - **(iii) Comparison**: Because diffraction-limited spatial resolution scales with $\lambda$ ($d_{\min} \sim \frac{0.61\lambda}{\text{NA}}$), $6.13\text{ pm}$ is **$\sim 80,000$ times shorter than visible green light ($500\text{ nm}$)** and **$\sim 16$ times smaller than a single atom ($0.1\text{ nm}$)**, enabling TEM imaging of viral capsids, protein complexes, and individual atomic columns!
3. **Tutorial 3 Question 3 (de Broglie Standing-Wave Interpretation of Bohr's Quantization)**: *Show that Bohr's angular momentum quantization $m_e v_n r_n = n\hbar$ is equivalent to fitting an integer number $n$ of de Broglie wavelengths around the circular orbit circumference $2\pi r_n = n\lambda_n$, and verify numerically for $n = 1$ and $n = 2$ in Hydrogen.*
   - **Algebraic Proof**: Substituting $\lambda_n = \frac{h}{m_e v_n}$ into $m_e v_n r_n = n\frac{h}{2\pi}$ and rearranging gives:
     $$
     2\pi r_n = n\left(\frac{h}{m_e v_n}\right) = \mathbf{n\lambda_n} \qquad (n = 1, 2, 3, \dots)
     $$
     A non-integer number of wavelengths would interfere destructively with itself upon completing orbits; only standing-wave integer multiples survive!
   - **Numerical Verification in Hydrogen ($a_0 = 5.29\times 10^{-11}\text{ m}, v_1 = 2.188\times 10^6\text{ m/s}$)**:
     - **$n = 1$**: $r_1 = a_0 = 5.29\times 10^{-11}\text{ m} \implies$ circumference $2\pi r_1 = \mathbf{3.32\times 10^{-10}\text{ m}}$; $\lambda_1 = \frac{h}{m_e v_1} = \mathbf{3.32\times 10^{-10}\text{ m}} = 1 \cdot \lambda_1$ $\checkmark$.
     - **$n = 2$**: $r_2 = 4a_0 = 2.116\times 10^{-10}\text{ m} \implies$ circumference $2\pi r_2 = \mathbf{1.33\times 10^{-9}\text{ m}}$; $v_2 = v_1/2 = 1.094\times 10^6\text{ m/s} \implies \lambda_2 = 2\lambda_1 = 6.65\times 10^{-10}\text{ m}$, and $2\lambda_2 = \mathbf{1.33\times 10^{-9}\text{ m}} = 2\pi r_2$ $\checkmark$.
4. **Tutorial 3 Question 4 (Definite-Momentum Wavefunctions vs Standing Waves)**: *Consider three spatial wavefunctions: (a) $\psi_a(x) = A e^{i k_0 x}$, (b) $\psi_b(x) = A e^{-i k_0 x}$, and (c) $\psi_c(x) = A\cos(k_0 x)$. Which of these represent a state of a SINGLE definite momentum vector $p_x$, and what is $|\psi(x)|^2$ for each?*
   - Using the momentum operator $\hat{p}_x = -i\hbar\frac{d}{dx}$:
     - **(a) $\psi_a(x) = A e^{ik_0 x}$**: $\hat{p}_x \psi_a = -i\hbar(ik_0)\psi_a = \mathbf{+\hbar k_0\,\psi_a}$ $\implies$ eigenstate of **single definite momentum $p_x = +\hbar k_0$** (travelling right). Position probability density $|\psi_a(x)|^2 = |A|^2 e^{ik_0 x}e^{-ik_0 x} = |A|^2 = \text{constant}$ everywhere ($\Delta p_x = 0 \implies \Delta x = \infty$!).
     - **(b) $\psi_b(x) = A e^{-ik_0 x}$**: $\hat{p}_x \psi_b = -i\hbar(-ik_0)\psi_b = \mathbf{-\hbar k_0\,\psi_b}$ $\implies$ eigenstate of **single definite momentum $p_x = -\hbar k_0$** (travelling left), with uniform $|\psi_b(x)|^2 = |A|^2$.
     - **(c) $\psi_c(x) = A\cos(k_0 x) = \frac{A}{2}\left(e^{ik_0 x} + e^{-ik_0 x}\right)$**: $\hat{p}_x \psi_c = +i\hbar k_0 A\sin(k_0 x) \ne \text{const}\cdot\psi_c$! Thus $\psi_c(x)$ is **NOT** a single-momentum state — it is an **equal-weight quantum superposition of TWO opposite momenta $+\hbar k_0$ and $-\hbar k_0$** (mean $\langle p_x\rangle = 0$, spread $\Delta p_x = \hbar k_0$, kinetic energy $E = \frac{\hbar^2 k_0^2}{2m}$ still definite!), producing standing-wave interference fringes $|\psi_c(x)|^2 = |A|^2\cos^2(k_0 x)$!
5. **Tutorial 3 Question 5 (Wave Packet Superposition & Heisenberg Trade-off)**: *Suppose we superpose $N$ cosine waves with closely spaced wavenumbers $k_j \in [k_0 - \Delta k/2,\, k_0 + \Delta k/2]$: $\psi(x) = \sum_{j=1}^N A\cos(k_j x)$ (or integral $\int_{k_0-\Delta k/2}^{k_0+\Delta k/2} \cos(kx)\,dk$). Explain physically and mathematically how $\Delta x$ changes as $\Delta k$ increases.*
   - Evaluating the continuous superposition around $k_0$:
     $$
     \psi(x) = \int_{k_0 - \Delta k/2}^{k_0 + \Delta k/2} \cos(kx)\,dk = \left[\frac{\sin(kx)}{x}\right]_{k_0-\Delta k/2}^{k_0+\Delta k/2} = 2\cos(k_0 x)\frac{\sin\left(\frac{\Delta k}{2}x\right)}{x} = \Delta k \cos(k_0 x)\,\text{sinc}\left(\frac{\Delta k\,x}{2}\right)
     $$
   - **Physical & Mathematical Interpretation**:
     - At $x = 0$, all $N$ cosine components are **in phase** ($\cos 0 = 1$) and interfere **constructively** to create a sharp localized wave-packet peak.
     - Moving away from $x = 0$, the different wavelengths drift out of phase and cancel completely at the first zero of the envelope: $\frac{\Delta k}{2}x_1 = \pi \implies \Delta x \sim \frac{2\pi}{\Delta k}$.
     - Multiplying by $\Delta p_x = \hbar\,\Delta k$:
       $$
       \Delta x\,\Delta p_x \sim \left(\frac{2\pi}{\Delta k}\right)(\hbar\,\Delta k) = h > \frac{\hbar}{2}
       $$
       **The wider the spread of wavenumbers/momenta ($\Delta k \uparrow$), the narrower the localized spatial wave packet ($\Delta x \downarrow$)**; conversely, a pure monochromatic wave ($\Delta k \to 0$) spreads over all space ($\Delta x \to \infty$)!
