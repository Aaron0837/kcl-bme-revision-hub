# 4CCYB040 Computer Programming (MATLAB) — 开卷机考实战宝典（Open-Book Lab Exam Bible）

> **Module Code**: `4CCYB040` (`2026–27 SEM1`, 15 Credits)
> **Teaching Team**: Dr. Elsa-Marie Otoo · Prof. Andrew King · Dr. Antonios Pouliopoulos · Dr. Julia Schubert
> **Target Grade**: **First-Class Honours (70%+ / 冲刺 90%+)**
> **适用场景**：**Wed 27 Jan 2027 `CW4` 2 小时线下开卷机考（60%）现场直接打开查阅** + **Thu 17 Dec 2026 `CW3` 编程大作业（40%）自检**

---

## 0. KCL 官方开卷机考生存铁律与评分细则（2026–27 Week 8 Handout 核准）

### 0.1 考场允许 vs 严禁事项（红线必读！）
| 允许使用（Allowed — 需全程置于桌面可见处） | 严禁使用（Strictly Prohibited — 违者按学术不端 0 分处理） |
| :--- | :--- |
| **本静态复习网站与本份开卷笔记**（提前打开或打印） | **任何 AI 工具**（ChatGPT、Gemini、Claude、Copilot 等） |
| KEATS 课件、2026–27 Laboratory Manual PDF、往年真题代码 | **MATLAB Online Predictive Programming（预测自动补全代码）** |
| MathWorks 官方文档（`doc` / `help` 命令最快，无需联网！） | 带 AI 摘要功能的搜索引擎（若用搜索需用 `noai.duckduckgo.com`） |
| 纸质或在线**逐词查词词典**（仅限查单个英文生词） | **整句/整题翻译器**、通讯软件（Outlook、微信、WhatsApp）、手机与智能眼镜 |

### 0.2 官方给分权重拆解与 120 分钟黄金时间表
- **官方三大评分维度**（源自 2026–27 `Coursework 2` 与 `CW4` 卷首 Rubric）：
  1. **功能完整性与隐藏边界测试（80% – 85%）**：正常输入正确 + 边界输入（`n=1`、空数组、阈值等号、`x=0` 奇点）+ 非法输入防御（`error(...)` 或指定返回值）。
  2. **程序结构设计与地道 MATLAB 特性（10% – 15%）**：模块化函数拆分、恰当选用 `for`/`while`/`if` 或向量化逻辑索引、无硬编码死循环、**保存变量/文件名一字不差**。
  3. **注释、缩进与命名可读性（白送的 5%，绝不能丢！）**：
     - 每个 `.m` 文件顶部写 3 行 `% Usage / Inputs / Outputs` 文档注释；
     - 写完代码按 **`Ctrl + A` 全选 $\to$ `Ctrl + I` 自动智能缩进**（1 秒拿满缩进分！）；
     - 变量名清晰（如 `preterm_count`、`av_beat_ms`），关键逻辑每 4–6 行写一句简短英文 `% comment`。
- **2 小时（120 分钟）CW4 考场时间分配铁律**：
  - **00:00 – 00:08（准备期）**：下载 KEATS `Coursework 4 download files.zip`，**解压到有写入权限的本地/Home 目录**（**千万不要直接在未解压的 ZIP 预览窗口里双击打开 `.m` 编辑！**），在 MATLAB 中 `cd` 到该目录。
  - **00:08 – 00:40（Part 1：KEATS MATLAB Grader 题）**：Grader **允许无限次提交且以最后一次为准**！先用 `Run Function` 跑通测试框，再点 `Submit` 看哪条隐藏 Check 没过（如 `Does the error checking work?`），针对性修到 **100% All Tests Passed** 即立刻收手转下一题。
  - **00:40 – 01:48（Part 2：多题 `.m` 脚本/函数编写与调试）**：严格按题目要求的**子文件夹（`q1/`, `q2/`...）和精确文件名（区分大小写与下划线，如 `K_to_F.m`、`plot_sinc.m`、`Energy_transferred.mat`）**保存！每写完一题先执行 `clear; close all;` 再从头重跑一次脚本，确认不依赖工作区残留变量！
  - **01:48 – 02:00（最后 12 分钟封包上传红线！）**：**120 分钟包含打包上传时间**！把整个根答题文件夹压缩为单个 `.zip` 上传 KEATS，**刷新页面并重新下载自己刚交的 `.zip` 点开检查一遍里面确实有最新修改的 `.m` 文件**！

---

## 1. 考场 30 秒即拷即用满分代码模板库（Copy-Paste Templates）

### 模板 A：满分函数骨架 + 可选参数 `nargin` + 防御式错误检查（专治 Grader 后 20% 测试点）
```matlab
function [outVec, outSum] = processSeries(x, n)
% PROCESSSERIES Compute series values and sum with input validation.
% Usage:
%   [outVec, outSum] = processSeries(x, n)
% Inputs:
%   x - numeric input vector
%   n - (optional) positive integer limit; defaults to length(x)
% Outputs:
%   outVec - 1 x n row vector of computed values
%   outSum - scalar sum of outVec

    % 1. Optional argument default (2026-27 CW2 Q1 vandermondeMatrix pattern!)
    if nargin < 2
        n = length(x);
    end

    % 2. Input validation (Check whether question asks for error() OR special return like []/0/NaN!)
    if ~isnumeric(n) || ~isscalar(n) || ~isfinite(n) || n < 1 || mod(n, 1) ~= 0
        error('Input n must be a positive integer.');
        % NOTE: If Grader instructions say "return empty/NaN on invalid input" instead of error():
        % outVec = []; outSum = NaN; return;
    end

    % 3. Preallocate output array (Code Efficiency mark!)
    outVec = zeros(1, n);
    for k = 1:n
        outVec(k) = x(k)^2; % Replace with required formula
    end
    outSum = sum(outVec);
end
```

### 模板 B：全场景文件读写（CSV / TXT / Table / MAT）零失误模板
```matlab
%% Case 1: Pure numeric CSV or space-delimited TXT (e.g. brain_volumes.csv, ecg.txt)
data = readmatrix('brain_volumes.csv');   % Modern replacement for csvread(); handles headers automatically
% Fallback for pure numeric space/tab txt: data = load('ecg.txt');  % MUST HAVE QUOTES around filename!

% Filter finite rows & logical group split (CW4 Preterm Baby pattern)
validRows = all(isfinite(data), 2);
data = data(validRows, :);

isPreterm = data(:, 2) < 37;              % Strict < 37
isTerm    = data(:, 2) >= 37;             % >= 37 (check equality boundary!)

numPreterm = sum(isPreterm);              % or nnz(isPreterm)
numTerm    = sum(isTerm);
avgPreterm = mean(data(isPreterm, 3));
avgTerm    = mean(data(isTerm, 3));

fprintf('Number of preterm babies: %d\n', numPreterm);
fprintf('Number of term babies: %d\n', numTerm);
fprintf('Average brain volume of preterm babies: %.1f mL\n', avgPreterm);
fprintf('Average brain volume of term babies: %.1f mL\n', avgTerm);

%% Case 2: CSV with Named Column Headers -> Table cleaning & export
T = readtable('patient_vitals.csv');
keep = isfinite(T.Time) & (T.Time >= 0) & isfinite(T.HeartRate);
cleanT = T(keep, :);
writetable(cleanT, 'cleaned_vitals.csv');

%% Case 3: Low-level line-by-line file parsing & writing (fopen / fgetl / fprintf / fclose)
fid = fopen('raw_log.txt', 'r');
if fid == -1
    error('Cannot open file raw_log.txt');
end
lineNum = 0;
while ~feof(fid)
    tline = fgetl(fid);
    if ischar(tline) && ~isempty(strtrim(tline))
        lineNum = lineNum + 1;
        % Parse numbers from line if needed: nums = sscanf(tline, '%f');
    end
end
fclose(fid);

%% Case 4: Saving variables to .mat file (2026-27 CW2 Q2b CRITICAL SYNTAX!)
% Variable names MUST be passed as character strings in quotes!
save('Energy_transferred.mat', 'dQ_i', 'dQ_ii');
```

### 模板 C：2D 多子图 / 事件竖线标注 / 3D 曲面 / 医学图像规范作图模板
```matlab
%% 1. Signal plot + vertical peak marker lines (CW4 ECG R-wave pattern)
figure;
plot(t, signal, '-b', 'LineWidth', 1.2);
hold on;                                  % CRITICAL: Must place hold on BEFORE loop!
for k = 1:length(peak_locs)               % CRITICAL: 1:length(...), NEVER "for k = length(...)"!
    plot([peak_locs(k), peak_locs(k)], [-0.4, 1.0], '-r');
end
hold off;
ylim([-0.4, 1.0]);
xlabel('Time (ms)', 'FontSize', 12);
ylabel('Amplitude (mV)', 'FontSize', 12);
title('ECG R-Wave Peak Detection', 'FontSize', 12);
legend('ECG', 'Peaks');                   % Extra red lines automatically group under 2nd legend entry
grid on;

%% 2. Multi-panel subplot calling a plotting helper function (CW4 plot_sinc pattern)
params = [1, 2, 4];
figure;
for idx = 1:length(params)
    subplot(3, 1, idx);
    a = params(idx);
    x = -2*pi : 0.01 : 2*pi;
    y = sin(a * pi * x) ./ (pi * x);
    y(x == 0) = a;                        % CRITICAL: Patch 0/0 = NaN removable singularity at x = 0!
    plot(x, y, 'LineWidth', 1.2);
    xlabel('x', 'FontSize', 12);
    ylabel('f(a,x)', 'FontSize', 12);
    title(['a=', num2str(a)], 'FontSize', 12);
end

%% 3. 3D Mesh / Surface Plot (CW4 z = sin(x)cos(y) pattern)
[X, Y] = meshgrid(-2*pi : 0.1 : 2*pi, -2*pi : 0.1 : 2*pi);
Z = sin(X) .* cos(Y);                     % Element-wise .* is mandatory!
figure;
mesh(X, Y, Z);                            % Use mesh() for wireframe grid, surf() for shaded surface
xlabel('x'); ylabel('y'); zlabel('z');
title('z=sin(x)cos(y)');
colorbar;

%% 4. Medical Grayscale Image Cropping & Binary Thresholding (Ch 8 & Ch 10)
img = imread('cortex-gm.png');
if size(img, 3) == 3
    grayImg = rgb2gray(img);              % Or mean(double(img), 3) if toolbox unavailable
else
    grayImg = img;
end
roi = grayImg(50:180, 60:200);            % Rows (y) first, Columns (x) second!
mask = roi >= 120;                        % Logical binary mask (true where intensity >= 120)
brightFraction = nnz(mask) / numel(mask); % Proportion of bright pixels

figure;
subplot(1, 2, 1); imagesc(roi, [0 255]); axis image; colormap(gray); colorbar; title('Cropped ROI');
subplot(1, 2, 2); imagesc(mask, [0 1]);  axis image; colormap(gray); colorbar; title('Binary Mask');
```

### 模板 D：四大高频算法套路（十进制拆位 / 状态机 / 记忆化动态规划 / 二分查找）
```matlab
%% 1. Sum of decimal digits of a non-negative integer (CW4 Dudeney Numbers pattern)
function s = sum_of_digits(n)
    n = abs(floor(n));
    s = 0;
    while n > 0
        s = s + mod(n, 10);
        n = floor(n / 10);
    end
end
% Vectorised 1-liner alternative for non-negative integer n: s = sum(num2str(n) - '0');

%% 2. Bottom-Up Dynamic Programming: Catalan Numbers C_0..C_n (Ch 9 Efficiency classic!)
% Recurrence: C_0 = 1, C_n = sum_{i=0}^{n-1} C_i * C_{n-1-i}
function C = catalanDP(n)
    % Returns C_n using O(n^2) bottom-up table instead of exponential O(4^n) naive recursion
    dp = zeros(1, n + 1);                 % dp(k) stores C_{k-1} because MATLAB is 1-indexed!
    dp(1) = 1;                            % C_0 = 1
    for m = 1:n
        total = 0;
        for i = 0:(m - 1)
            total = total + dp(i + 1) * dp(m - i);
        end
        dp(m + 1) = total;
    end
    C = dp(n + 1);
end

%% 3. Hysteresis / Consecutive Run Event Detector (State-machine pattern)
function [runStarts, runLengths] = findQualifyingRuns(x, thresh, minLen)
    % Finds contiguous segments where finite x >= thresh of length >= minLen
    isHigh = isfinite(x(:).') & (x(:).' >= thresh);
    edges  = diff([false, isHigh, false]);
    starts = find(edges == 1);
    ends   = find(edges == -1) - 1;
    lens   = ends - starts + 1;
    keep   = lens >= minLen;
    runStarts  = starts(keep);
    runLengths = lens(keep);
end
```

---

## 2. 2026–27 Laboratory Manual 十章核心语法与避坑全表（Chapters 1 – 10）

| 章节（课本页码） | 核心函数与语法精要 | 一等学位必防的隐蔽 Bug |
| :--- | :--- | :--- |
| **Ch 1: Intro & Arrays** (p. 8) | `1:step:end`, `linspace(a,b,N)`, `size(A,dim)`, `numel(A)`, `length(v)`, `reshape`, 线性索引**按列优先（Column-major）** | `A * B` 是矩阵乘法，`A .* B`、`A ./ B`、`A .^ 2` 才是逐元素运算！复数矩阵 `A'` 会取**共轭转置**，纯转置用 `A.'`！单行矩阵做列极值必写维度：`max(A, [], 1)`（若省掉 `[],1`，当 `A` 只有 1 行时会把整行压成一个标量！） |
| **Ch 2: Control Flow** (p. 34) | `if / elseif / else / end`, `switch / case / otherwise`, `for k = 1:N`, `while cond`, `break`, `continue` | `if` 标量短路条件用 `&&` 和 `||`；数组逐元素掩码用 `&` 和 `|`！`==` 是相等判断，`~=` 是**不等于**（MATLAB 不用 `!=`！），`~` 是逻辑非（不用 `!`！） |
| **Ch 3: Functions & Recursion** (p. 54) | `function [y1, y2] = fn(x1, x2)`，主函数名必须与 `.m` 文件名严格一致；函数拥有独立工作区（Workspace） | 递归函数**第一行必须先判终止基例（Base case）**，且每次递归参数必须严格向基例收敛；多分支 `if/else` 必须保证**所有输出参数在每条路径上都被赋值** |
| **Ch 4: Testing & Debugging** (p. 76) | `assert(cond, msg)`, `dbstop if error`, `dbclear all`, `validateattributes`, `error`, `warning`, `try / catch` | **严禁用 `a == b` 比较浮点数**！例如 `0.1 + 0.2 == 0.3` 在二进制浮点下为 `false`！永远用 `abs(a - b) < 1e-10` |
| **Ch 5: Data Types & ASCII** (p. 103) | `double`, `uint8` (`0..255`), `logical`, `isnan`, `isinf`, `isfinite`, `'char'` vs `"string"`, `strcmp`, `str2double`, `cell` `{}`, `struct` | **`x == NaN` 和 `x ~= NaN` 永远返回 `false`**！筛选有效数值必须用 `isnan(x)` 或 `isfinite(x)`！`uint8(200) + uint8(100)` 会**饱和截断为 `255`**，算均值/差值前必须先 `double(img)`！Cell 取元素内容用**花括号 `C{i}`**，圆括号 `C(i)` 取出的仍是 `1x1 cell`！ASCII：`'A'=65`, `'a'=97`, `'0'=48` |
| **Ch 6: File I/O** (p. 146) | `readtable`, `writetable`, `readmatrix`, `writematrix`, `load`, `save`, `fopen`, `fgetl`, `fscanf`, `textscan`, `fprintf`, `fclose`, `fullfile` | `fid = fopen(...)` 后**必查 `fid ~= -1`**；用完**必调 `fclose(fid)`**（或 `onCleanup(@() fclose(fid))`）；`S = load('f.mat')` 返回结构体最安全，避免裸 `load` 悄悄覆盖同名变量 |
| **Ch 7: Program Design** (p. 165) | Top-down 自顶向下分解、Bottom-up 自底向上构建、Structure Chart（结构调用图，无判断菱形） vs Flowchart（执行流程图）、**Test Stub（桩函数）** | **CW3 (40%) 报告重点**：未完成底层模块时写返回已知固定小数组的 Stub 测试顶层流水线；把“文件读取”、“核心计算”、“绘图/打印”拆成独立小函数，耦合度最低、单测最高效 |
| **Ch 8: Visualisation** (p. 179) | `plot`, `subplot`, `tiledlayout`, `hold on/off`, `plot3`, `meshgrid`, `mesh`, `surf`, `imagesc`, `axis image`, `colorbar`, `clim`/`caxis` | `[X, Y] = meshgrid(1:3, 1:2)` 生成的矩阵形状是 **`2×3`（行数对应 `y` 长度，列数对应 `x` 长度）**！多幅 `imagesc` 对比强度时必须统一色阶 `imagesc(M, [vmin vmax])` |
| **Ch 9: Code Efficiency** (p. 197) | `tic / toc`, `timeit(@() fn(x))`, `whos` 查看 `.bytes`（1 个 `double` = 8 bytes，`uint8` / `logical` = 1 byte），预分配 `zeros(N, M)`，动态规划 | 循环内写 `arr = [arr, newVal]` 或 `arr(end+1) = newVal` 会触发每次重新分配拷贝内存，时间复杂度从 $O(N)$ 恶化为 **$O(N^2)$**！测速对比时将计算与 `plot` 绘图拆开，优先用 `timeit` 多次取中位时间 |
| **Ch 10: Medical Images** (p. 225) | `imread`, `imshow`, `imagesc`, `imwrite`, RGB 三维 `M×N×3`（通道 1=R, 2=G, 3=B），灰度切片、ROI 裁剪、阈值分割掩码 | 图像坐标水平方向 `x` 是**列号（第 2 下标）**，竖直向下 `y` 是**行号（第 1 下标）**！`I(row, col, channel)` 顺序千万别写反！`imshow(doubleImg)` 默认期望 `[0, 1]` 范围（若传入 `0..255` 的 `double` 会全白！用 `imshow(img, [])` 或 `imagesc` + `axis image`） |

---

## 3. KCL 历年真题与 2026–27 官方机考全套逐行精解

### 3.1 本学年最新真题：2026–27 `Coursework 2` Open-Book Practical Exam 全解
1. **Q1（MATLAB Grader，20 marks）— 生成 $m\times n$ 范德蒙矩阵 `vandermondeMatrix(x, n)`**：
   - 要求：输入向量 `x`（长 $m$）与列数 `n`（若省略 `n` 则默认生成 $m\times m$ 方阵），第 $j$ 列为 $x^{j-1}$（第 1 列为 $x^0 = 1$）。
   - **一等学位稳健写法（兼容行向量与列向量输入 `x(:)`)**：
     ```matlab
     function V = vandermondeMatrix(x, n)
     % VANDERMONDEMATRIX Generate m x n Vandermonde matrix V(:,j) = x.^(j-1).
         x = x(:); % Force column vector so length(x) x n assignment never fails!
         if nargin < 2
             n = length(x);
         end
         V = ones(length(x), n);
         for col = 2:n
             V(:, col) = x .^ (col - 1);
         end
     end
     ```
2. **Q2(a)（20 marks）— 开尔文转华氏度函数 `K_to_F.m` 与调用脚本**：
   - 给分点拆解：函数头 3 分 + 负数绝对零度报错 `if temp_K < 0, error(...); end` 6 分 + 括号优先级 `(temp_K - 273.15)*9/5 + 32` 5 分 + 脚本赋值 `300` 调用 3 分 + 精确字符串格式 `"[input] Kelvin is equal to [output] Fahrenheit"` 3 分：
     ```matlab
     % File 1: K_to_F.m
     function temp_F = K_to_F(temp_K)
     % K_TO_F Convert temperature from Kelvin to Fahrenheit.
         if temp_K < 0
             error('Temperature cannot be below absolute zero (0 K).');
         else
             temp_F = (temp_K - 273.15) * 9 / 5 + 32;
         end
     end

     % File 2: main script (q2a.m)
     temp_K = 300;
     temp_F = K_to_F(temp_K);
     disp([num2str(temp_K), ' Kelvin is equal to ', num2str(temp_F), ' Fahrenheit']);
     ```
3. **Q2(b)（15 marks）— 水比热容能量传输矩阵与 `.mat` 保存**：
   - **两大隐藏扣分坑**：① 质量单位必须统一化为 **kg**（$500\text{ g} = 0.5\text{ kg}$，$100\text{ g}:200\text{ g}:5\text{ kg} \to 0.1:0.2:5$）；② `save` 函数保存的变量名**必须加单引号**！
     ```matlab
     c_water = 4.2e3;            % J / (kg * degC)
     % Scenario i: m = 500 g = 0.5 kg, dT = 0:5:100
     m_i  = 0.5;
     dT_i = 0 : 5 : 100;
     dQ_i = m_i * c_water * dT_i;

     % Scenario ii: dT = 40 C, m = 0.1:0.2:5 kg
     dT_ii = 40;
     m_ii  = 0.1 : 0.2 : 5;
     dQ_ii = m_ii * c_water * dT_ii;

     save('Energy_transferred.mat', 'dQ_i', 'dQ_ii');
     ```

---

### 3.2 `CW4` 历年真题卷一（2018–19）：心电图 ECG 找错题 + `sinc` 三子图 + 早产儿脑容量统计

#### 真题 Q1（20 marks）：心电图 ECG R 波检测与心率计算 **6 处 Bug 完整清单**（经典必练！）
原题给出报错且输出错误的 `q1.m` 与 `ecg_process.m`（采样间隔 $20\text{ ms}$），要求全部修复至输出 `Average heart beat = 893.33ms`、`67.16 beats per minute` 及带红色 R 波竖线的图：
1. **语法 Bug 1（第 3 行）**：`ecg_data = load(ecg.txt);` $\to$ 文件名缺单引号，MATLAB 会把 `ecg` 当结构体报错！改为 **`load('ecg.txt');`**。
2. **语法 Bug 2（第 10 行）**：`fprintf('Average heart beat = %.2fms\n');` $\to$ 有 `%f` 占位符却漏传变量 `av_beat`！改为 **`fprintf('Average heart beat = %.2fms\n', av_beat);`**。
3. **绘图覆盖 Bug 3（第 14–22 行）**：画完 `plot(ecg_data)` 后未写 `hold on;`，导致后面画竖线把原心电波形彻底抹掉！必须在第 17 行加 **`hold on;`**。
4. **循环范围 Bug 4（第 19 行）**：`for i = length(peaks)` $\to$ 没有写 `1:`，导致循环**只执行了最后 1 个峰值一次**！改为 **`for i = 1:length(peaks)`**。
5. **核心逻辑 Bug 5（`ecg_process.m` 第 6 行 — 最容易漏的生医信号逻辑坑！）**：
   - 原代码直接 `[peak_values, peak_locations] = findpeaks(ecg_data);`，会把心电图里较矮的 **P 波和 T 波局部小峰也全当成 R 波**，算出的心率翻了三倍！
   - 观察 ECG 图：R 波峰值接近 `1.0`，而 P/T 波均低于 `0.2`，故必须按幅值过滤 R 波：**`peak_locations = peak_locations(peak_values > 0.5);`**（或 `findpeaks(ecg_data, 'MinPeakHeight', 0.5)`）！过滤后才恰好得到 `893.33ms` 和 `67.16 bpm`！

#### 真题 Q2（30 marks）：参数化 `sinc` 函数 $f(x,a) = \frac{\sin(a\pi x)}{\pi x}$ 与 `a = 1, 2, 4` 三子图
- **隐藏奇点陷阱**：网格 `x = -2*pi : 0.01 : 2*pi`（若步长能踩到 `0` 或用 `linspace(-2*pi, 2*pi, 1001)`）在 `x == 0` 处算出 `0/0 = NaN`，曲线顶点会出现一个断裂缺口！补上一行 `y(x == 0) = a;`（由洛必达法则 $\lim_{x\to 0}\frac{\sin(a\pi x)}{\pi x} = a$）即可在任何网格下 100% 完美连续！

#### 真题 Q3（30 marks）：`brain_volumes.csv` 早产儿（`< 37` 周）与足月儿（`>= 37` 周）统计报告
- 见上方模板 B Case 1：注意人数用整数格式 `%d`（或 `%i`），平均脑容量用一位小数 `%.1f`！

---

### 3.3 `CW4` 历年真题卷二（2017–18）：等差级数训练周数 + 3D 网格图 + Dudeney 数字搜索
1. **Q1(a)(b)（35 marks）**：编写 `arithseries(a, d, n)` 计算 $\frac{n}{2}(2a + (n-1)d)$；脚本 `q1b.m` 跑者首周 $10\text{ km}$，每周加 $2\text{ km}$，用 `while arithseries(10, 2, weeks) < 600` 循环累加 `weeks = weeks + 1`，注意循环退出后**别漏打印最后达标那一周的单周公里数**，再输出总周数与总里程（$19$ 周跑完 $608\text{ km} \ge 600\text{ km}$）。
2. **Q2（20 marks）**：`[x, y] = meshgrid(-2*pi:0.1:2*pi); z = sin(x).*cos(y); mesh(x, y, z);` 补齐 `title`, `xlabel`, `ylabel`, `zlabel`。
3. **Q3（25 marks）**：寻找 $\le 27^3$ 的全部 7 个 Dudeney 数（立方根等于各位十进制数字之和）：外层无需从 `0` 遍历到 `19683` 开三次方（浮点立方根 `nthroot` 易有精度误差！），直接**反过来遍历立方根整数 `for root = 0:27`**，算精确整数立方 `cube = root^3`，若 `sum_of_digits(cube) == root` 即打印 `cube`，零浮点误差秒出 `0, 1, 512, 4913, 5832, 17576, 19683`！

---

## 4. 考场报错 5 秒急救诊断表（Emergency Error Lookup）

| MATLAB 报错信息 / 异常现象 | 99% 的真实原因 | 5 秒修复方案 |
| :--- | :--- | :--- |
| `Incorrect dimensions for matrix multiplication` | 把逐元素乘除幂写成了 `*`、`/`、`^` | 改成 **`.*`**、**`./`**、**`.^`** |
| `Index in position 1 is invalid. Array indices must be positive integers or logical values.` | 把 `0`、负数、`NaN` 或未取整的浮点数当成了下标（如 `dp(0)`） | MATLAB 下标从 **1** 起算（$0$ 状态存进 `dp(1)`），计算出的索引外包 `round(...)` |
| `Index exceeds the number of array elements` | 循环上界写错（如对 `diff(x)` 遍历到 `length(x)`，其实 `diff(x)` 长度是 `N-1`！） | 改为 `1:numel(arr)` 或检查行/列维度 `size(A,1)` vs `size(A,2)` |
| `Output argument "y" (and possibly others) not assigned a value` | 函数某条 `if/else` 分支漏给输出变量赋值，或函数头变量名与体内拼写不一致 | 在函数开头给输出赋默认值，并核对拼写大小写 |
| `Unrecognized function or variable 'ecg'` | `load(ecg.txt)` 或 `save(out.mat, x)` 忘记给文件名/变量名加引号 | 改成 `load('ecg.txt')` 和 `save('out.mat', 'x')` |
| 计算结果莫名全变成 `NaN` | 数组里混入了至少一个 `NaN`（如 `0/0` 或 CSV 空单元格），直接做了 `mean(x)` 或 `sum(x)` | 过滤有效值 `x = x(isfinite(x))` 或用 `mean(x, 'omitnan')` |
| 图窗里只有最后一个点/最后一条红线 | 循环绘图前忘写 `hold on;`，或 `for i = length(p)` 漏写了 **`1:`** | `plot` 主图后立刻加 `hold on;`，循环必查 `1:length(p)` |
| 图像计算相减后负数全变成 `0`、相加全卡在 `255` | 图像矩阵仍是 `uint8` 无符号 8 位整数 | 算术运算前先强转 **`I = double(rawImg);`** |
