/* ==========================================================================
   4CCYB040 Computer Programming (MATLAB) — Deep Bilingual Point-by-Point Lessons (All 40 Points)
   ========================================================================== */
window.KCL_DEEP_POINTS = window.KCL_DEEP_POINTS || {};
window.KCL_DEEP_POINTS.programming = {
  // ==================== CH 1: BASICS & ARRAYS (4 points) ====================
  "basics:0": {
    english: "Workspace, scripts, search path shadowing & built-in offline documentation",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Command Window\`（命令行窗口）· \`Base Workspace\`（基础工作区）· \`Script file (.m)\`（脚本文件）· \`Suppress output\`（行尾加分号 \`;\` 抑制命令行刷屏打印！）· \`Variable / Function shadowing\`（同名变量遮蔽内置函数——考场头号隐形杀手！）。
- **底层机制彻底讲透**：
  1. **考场允许且最快的官方文档查询方式**：在 \`CW4\` 线下开卷机考中严禁任何 AI，但 MATLAB 自带完整离线文档！忘记参数顺序时直接在命令行敲 \`help readmatrix\` 或 \`doc findpeaks\`，5 秒就能看到官方示例代码！
  2. **致命陷阱——变量名覆盖内置函数（Shadowing）**：
     如果你在脚本里写了 \`sum = 0;\`、\`mean = 5;\` 或 \`max = 100;\`，MATLAB 工作区里就诞生了一个名为 \`sum\` 的数组变量。当你下一行再调用 \`sum(x)\` 时，MATLAB 会把 \`x\` 当作数组 \`sum\` 的**下标**去索引，瞬间报出诡异错误 \`Index exceeds the number of array elements\`！
     - **排查与根治命令**：用 \`which sum -all\` 一眼看穿当前 \`sum\` 是变量还是内置函数；变量一律取清晰复合名如 \`totalSum\`、\`meanVal\`；每次交卷前必须运行 \`clear; close all;\` 再从头重跑一次脚本，确认代码不依赖工作区里残留的旧变量！
\`\`\`matlab
clear; close all; clc;          % Clean-room test before submitting CW3/CW4!
whos                            % Inspect variable names, sizes, bytes & classes
which mean -all                 % Check if a variable accidentally shadowed built-in mean()
help findpeaks                  % Fast offline syntax lookup allowed in CW4 exam
\`\`\`
`
  },

  "basics:1": {
    english: "1-based indexing, subscript (row, col) vs column-major linear indexing",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Row vector\` \`[1, 2, 3]\` ($1\\times N$) · \`Column vector\` \`[1; 2; 3]\` ($M\\times 1$) · \`1-based indexing\`（下标从 \`1\` 起算）· \`Subscript indexing\` \`A(row, col)\` · \`Column-major linear indexing\` \`A(k)\`（按列优先单下标线性索引）。
- **底层机制彻底讲透**：
  1. **MATLAB 没有 0 号下标！** 访问 \`A(0)\` 直接崩溃！行向量用**空格或逗号**分隔，列向量用**分号 \`;\`** 分隔；冒号 \`start:step:stop\`（如 \`0:0.5:2\`）和 \`linspace(a, b, N)\`（精确生成 \`N\` 个等距点，步长 $(b-a)/(N-1)$）生成的全都是 **$1\\times N$ 行向量**！
  2. **按列优先（Column-Major Order）内存排布铁律（机考必考！）**：
     在 $M\\times N$ 矩阵 \`A\` 中，MATLAB 在内存里是**先从上往下排完第 1 列，再从上往下排第 2 列**！因此双下标 \`A(r, c)\` 对应的单下标线性位置为 $k = r + (c - 1)M$，且 \`A(:)\` 永远按列拉直成一根 **$MN\\times 1$ 的列向量**！
\`\`\`matlab
A = [10, 20, 30; ...
     40, 50, 60];               % 2x3 matrix (M = 2 rows, N = 3 cols)
elemSub = A(2, 1);              % Row 2, Col 1 -> 40
elemLin = A(2);                 % Linear index 2 goes DOWN Col 1 first -> ALSO 40 (NOT 20!)
elem4   = A(4);                 % Col 1 has 2 items, so index 4 is Row 2, Col 2 -> 50
subSlice = A(1:2, [1, 3]);      % Rows 1..2, Cols 1 and 3 -> [10, 30; 40, 60]
lastCol  = A(:, end);           % Entire last column -> [30; 60]
A(:, 2)  = [];                  % Assigning [] DELETES column 2 -> A becomes 2x2!
\`\`\`
`
  },

  "basics:2": {
    english: "Matrix algebra (*, /, ^, ') vs element-wise array operations (.*, ./, .^, .')",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Matrix multiplication\` \`*\` vs \`Element-wise / Array multiplication\` \`.*\` · \`Conjugate transpose\` \`'\` vs \`Non-conjugate transpose\` \`.'\` · \`Explicit dimension reduction\` \`max(A, [], 1)\`。
- **底层机制彻底讲透**：
  1. **带点 \`.\` 与不带点的生死之别（机考报错率第 1 名！）**：
     - 不带点 \`A * B\`、\`A ^ 2\` 是**线性代数矩阵乘法**（要求左列数 $=$ 右行数）；当你写函数计算 $y = \\frac{\\sin(\\pi x)}{\\pi x}$ 或 $z = x^2 e^{-x}$ 传入行向量 \`x = 0:0.1:5\` 时，$1\\times 51$ 乘 $1\\times 51$ 线性代数维度不匹配会立刻报错 \`Incorrect dimensions for matrix multiplication\`！**只要是对向量/网格每个位置逐个算公式，乘、除、幂前面必须全部加点：\`.*\`、\`./\`、\`.^\`！**
     - 转置细节：对实数矩阵 \`A'\` 与 \`A.'\` 一样；对**复数相量信号**，\`A'\` 会把虚部变负号（共轭转置），纯转置必须写 **\`A.'\`**！
  2. **单行矩阵塌缩巨坑**：对矩阵求每列最大值/均值时，**永远显式写出维度参数**：\`sum(A, 1)\`、\`mean(A, 1)\`、**\`max(A, [], 1)\`**（中间空括号 \`[]\` 绝不能省！若写成 \`max(A, 1)\` 含义就变成了“把 \`A\` 每个元素跟数字 1 比大小”！）。
\`\`\`matlab
x = linspace(0, 2, 5);          % 1x5 row vector: [0, 0.5, 1.0, 1.5, 2.0]
y = (x .^ 2) .* exp(-x) ./ (1 + x);   % MUST use .^, .*, ./ for vectorised math!

M = [4, 9, 2];                  % Trap: 1x3 matrix (only 1 row!)
badColMax  = max(M);            % Returns scalar 9 (collapsed the row by mistake!)
safeColMax = max(M, [], 1);     % Returns [4, 9, 2] (always collapses down rows safely!)
\`\`\`
`
  },

  "basics:3": {
    english: "Saving specific variables to .mat files (quoted names!) & clean 2D plotting",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Binary MAT-file\` (\`.mat\`) · \`Save ONLY specified variables\` · \`Axis labels with units, title & legend\`。
- **底层机制彻底讲透**：
  1. **2026–27 \`CW2\` 真题扣分重灾区——\`save\` 函数的变量名必须加单引号！**
     题目要求 *"Save ONLY variables \`dQ_i\` and \`dQ_ii\` into \`Energy_transferred.mat\`"*：
     - ❌ 错误写法：\`save('Energy_transferred.mat', dQ_i, dQ_ii)\`（不加引号会把变量里面的数值当成字符串文件名，直接报错！）；
     - ❌ 偷懒写法：\`save('Energy_transferred.mat')\`（把工作区所有杂七杂八的中间变量全存进去了，违反 "ONLY" 要求扣分！）；
     - ✅ 唯一满分写法：**\`save('Energy_transferred.mat', 'dQ_i', 'dQ_ii');\`**！
  2. **安全读取 \`.mat\`**：不要直接裸写 \`load('data.mat')\`（不知道里面有什么变量，容易悄悄覆盖掉你自己的同名变量），赋值给结构体 **\`S = load('data.mat');\`**，再通过 \`S.t\`、\`S.y\` 访问最稳健！
\`\`\`matlab
t = 0 : 0.02 : 1;
ecg = 0.8 * sin(2 * pi * 5 * t);

% 1. Safe selective save & struct load
save('ecg_record.mat', 't', 'ecg');   % Variable names MUST be quoted strings!
S = load('ecg_record.mat');           % Safe load into struct S (S.t, S.ecg)

% 2. Publication-grade 2D plot (never omit units in xlabel/ylabel!)
figure;
plot(S.t, S.ecg, '-b', 'LineWidth', 1.3);
xlabel('Time (s)');
ylabel('Potential (mV)');
title('Simulated Biopotential Waveform');
grid on;
\`\`\`
`
  },

  // ==================== CH 2: CONTROL FLOW & LOGIC (4 points) ====================
  "control:0": {
    english: "if / elseif / else branching order vs non-fallthrough switch / case",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Mutually exclusive branches\`（互斥分支）· \`elseif\`（**连写无空格**！写成 \`else if\` 会需要两个 \`end\`！）· \`switch / case / otherwise\`。
- **底层机制彻底讲透**：
  1. **阶梯阈值顺序铁律（从最严苛往最宽松排！）**：
     一旦某个 \`if\` 或 \`elseif\` 为真，MATLAB 执行完该分支就**直接跳到 \`end\`，绝不再看下面的分支**！因此判分档（$\\ge 70$ 一等、$\\ge 60$ 二等一、$\\ge 50$ 二等二）必须**从高到低**（或从低到高）单调排列；若第一句先写 \`if mark >= 40\`，那考 \`85\` 分的人在第一句就匹配走了！
  2. **MATLAB 的 \`switch\` 与 C 语言完全不同**：
     - **自带不穿透属性（No fall-through）**：匹配到一个 \`case\` 执行完自动退出 \`switch\`，**千万不要在 \`case\` 里画蛇添足写 \`break\`**（在循环外写 \`break\` 会直接语法报错！）；
     - 匹配多个字符串标签时，必须用**花括号元胞数组 \`case {'ecg', 'eeg'}\`**（绝不能写 \`case 'ecg' || 'eeg'\`！）；兜底分支关键字叫 **\`otherwise\`**（不叫 \`default\`！）。
\`\`\`matlab
% 1. Ordered if / elseif / else ladder (watch exact >= vs > boundaries!)
if gestationalWeeks < 37
    cohort = 'Preterm';
elseif gestationalWeeks <= 42
    cohort = 'Term';
else
    cohort = 'Post-term';
end

% 2. Clean string dispatch with switch / case {} / otherwise
switch lower(strtrim(metricName))
    case {'mean', 'average'}          % Cell array {} matches multiple cases!
        val = mean(samples);
    case 'median'
        val = median(samples);
    otherwise                         % Default fallback in MATLAB is 'otherwise'
        error('Unsupported metric: %s', metricName);
end
\`\`\`
`
  },

  "control:1": {
    english: "Relational operators (~=), element-wise (&, |) vs short-circuit (&&, ||), any/all",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Not equal to\` \`~=\`（**波浪号加等号，绝不是 \`!=\`！**）· \`Logical NOT\` \`~\`（**绝不是 \`!\`！**）· \`Element-wise AND/OR\` \`&\`, \`|\` vs \`Scalar short-circuit AND/OR\` \`&&\`, \`||\`。
- **底层机制彻底讲透**：
  1. **MATLAB 没有连写双向不等式 \`3 <= x <= 7\`！**
     如果你写 \`3 <= x <= 7\`，MATLAB 会先算左边 \`(3 <= x)\` 得到 \`0\` 或 \`1\`，然后拿 \`0\` 或 \`1\` 去跟 \`7\` 比 \`<= 7\`——**结果永远恒为 \`true\`（哪怕 \`x = 999\` 也判真！）**！区间判断**必须拆成两半用 \`&\` / \`&&\` 连接**：\`(x >= 3) & (x <= 7)\`！
  2. **什么时候用单符号 \`&\` \`|\`，什么时候用双符号 \`&&\` \`||\`？**
     - 生成**数组逻辑掩码**（左右两边是向量/矩阵）$\\to$ **只能用单符号 \`&\` 和 \`|\`**；
     - 在 \`if\` / \`while\` 里组合**单个标量布尔条件** $\\to$ **用短路双符号 \`&&\` 和 \`||\`**（左边一旦能决定结果，右边根本不执行，可完美防止空数组越界：\`if ~isempty(x) && x(1) > 0\`！）；
     - 如果把向量直接放进 \`if vec > 0\`，MATLAB 默认要求**所有元素全大于 0（等价于 \`all\`）**才进 \`if\`！为清晰无歧义，对向量进 \`if\` 一律显式包上 \`any(mask)\`（至少有一个为真）或 \`all(mask)\`（全部为真）！
\`\`\`matlab
bp = [118, 125, 145, 132, 160];

% Element-wise array mask: MUST split double inequality and use single '&'
isStage1HTN = (bp >= 130) & (bp < 140);   % logical [0 0 0 1 0]
countHTN    = sum(bp >= 140);             % sum() or nnz() counts true (1) entries -> 2

% Scalar short-circuit guard inside 'if': prevents x(1) crash when x is empty []!
if ~isempty(bp) && any(bp >= 160)
    disp('Hypertensive alert triggered!');
end
\`\`\`
`
  },

  "control:2": {
    english: "Definite for-loops (1:numel(x)!) vs indefinite while-loops & accumulator initialization",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Definite iteration\` (\`for\`) · \`Indefinite / Convergence iteration\` (\`while\`) · \`Accumulator / Running sum\`（累加器初始化为 \`0\`，累乘器初始化为 \`1\`）。
- **底层机制彻底讲透**：
  1. **历年 \`CW4\` 心电图找错真题经典大坑——\`for i = length(peaks)\` 漏写 \`1:\`！**
     \`for k = vec\` 的语法含义是“让 \`k\` **依次取行向量 \`vec\` 里的每一个元素**”。如果你漏写了 \`1:\` 写成 \`for k = length(peaks)\`（假设有 12 个峰值），右边只是单个标量 \`12\`，循环**只对第 12 个峰值执行 1 次就退出了**！永远写 **\`for k = 1:numel(x)\`**！
  2. **\`while\` 循环三要素缺一不可**（专治“跑者跑满 600 km 需要几周”或“牛顿迭代收敛到误差 $< 10^{-6}$”）：
     ① 循环前初始化状态变量（如 \`week = 1;\`）；② \`while\` 条件为真时继续循环；③ **循环体内必须更新状态变量使其向终止条件推进**（否则死循环卡死 MATLAB，万一卡死按 **\`Ctrl + C\`** 强行中断！）。注意检查循环退出那一刻**临界达标的那最后一步有没有漏打印或超算一步**！
\`\`\`matlab
% 1. Definite loop over 2D matrix (outer rows, inner cols)
[nRows, nCols] = size(M);
posSum = 0;
for r = 1:nRows
    for c = 1:nCols
        if M(r, c) > 0
            posSum = posSum + M(r, c);
        end
    end
end

% 2. Indefinite while-loop: drug decay until concentration drops below 5 mg/L
conc = 80;
hour = 0;
while conc >= 5
    conc = 0.75 * conc;               % State MUST move toward exit condition!
    hour = hour + 1;
end
\`\`\`
`
  },

  "control:3": {
    english: "Early loop termination (break) vs skipping bad samples (continue)",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Early termination\` (\`break\`) · \`Skip current iteration\` (\`continue\`) · \`Nested loop scope\`（\`break\` 仅跳出它所在的最内层那一重循环！）。
- **底层机制彻底讲透**：
  彻底分清两兄弟的动作流向：
  - **\`continue\`（“跳过本轮残余代码，直接进下一轮 \`k+1\`”）**：非常适合清洗含有缺失值 \`NaN\`、负伪影或注释空行的传感器流——一发现当前样本无效，\`continue\` 略过后续复杂运算直接看下一个样本，避免把整个循环体缩进三四层 \`if\`！
  - **\`break\`（“立刻砸碎并跳出当前这层循环”）**：适合“找到第一个超过阈值的报警时刻就停下”。**注意**：在双重嵌套 \`for r ... for c\` 中，内层 \`break\` **只跳出内层列循环 \`c\`**，外层行循环 \`r\` 还会继续走下一行！（如果想直接从函数里彻底返回全部结果，直接用 **\`return;\`** 最干脆！）。
\`\`\`matlab
% Find the FIRST valid finite sample exceeding alarmThreshold = 150
firstAlarmIdx = -1;                   % Default sentinel if never triggered
for k = 1:numel(sensorStream)
    val = sensorStream(k);
    if ~isfinite(val) || val < 0
        continue;                     % Ignore corrupted sample; jump straight to k+1
    end
    if val > 150
        firstAlarmIdx = k;
        break;                        % Found first alarm! Stop scanning immediately
    end
end
\`\`\`
`
  },

  // ==================== CH 3: FUNCTIONS, SCOPE & RECURSION (4 points) ====================
  "functions:0": {
    english: "Function signature contract, filename matching & multi-output capture",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Function declaration / header\` · \`Input / Output arguments\` · \`Primary function filename match\` · \`Tilde placeholder\` \`~\`（波浪号忽略不需要的返回值）。
- **底层机制彻底讲透**：
  1. **文件名一字不差铁律**：主函数 \`function [y1, y2] = ecg_process(x, dt)\` **必须保存在同名的 \`ecg_process.m\` 文件中**（大小写和下划线必须 100% 一致）！如果文件名和函数名不一致，MATLAB 一律以**文件名**为准！
  2. **多返回值调用巨坑**：若函数定义了两个输出 \`[minVal, minIdx] = min(x)\`，如果你调用时只写 \`a = min(x)\`，你只拿到了第 1 个输出 \`minVal\`；**想要拿第 2 个输出，调用端左边必须写方括号** \`[minVal, minIdx] = min(x)\`（若不要第 1 个，用波浪号占位：**\`[~, minIdx] = min(x);\`**）！
  3. **全路径赋值铁律**：函数体内若有 \`if / else\`，必须确保**每一条可能走到的分支（包括提前 \`return;\` 前！）都给所有声明的输出变量赋了值**，否则一走到漏赋值的分支就会崩溃报 \`Output argument not assigned a value\`！
\`\`\`matlab
function [meanVal, peakIdx] = analyseBeat(sig)
% ANALYSEBEAT Compute finite mean and index of peak amplitude.
    meanVal = NaN;                    % Safe default initialization prevents unassigned crash!
    peakIdx = [];
    if isempty(sig)
        return;
    end
    meanVal = mean(sig, 'omitnan');
    [~, peakIdx] = max(sig);          % '~' cleanly discards max value, keeping only index
end
\`\`\`
`
  },

  "functions:1": {
    english: "Isolated function workspaces (Call stack) vs shared base workspace scripts",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Variable scope\`（变量作用域）· \`Local function workspace\`（函数私有局部工作区）· \`Pass-by-value / Copy-on-write\`（按值传参语义：函数内改形参不会污染外部原变量！）。
- **底层机制彻底讲透**：
  - **脚本（Script）没有独立工作区**：脚本直接读写命令行 Base Workspace 里的变量，两个脚本共用同名变量 \`i\` 或 \`data\` 极易互相踩踏污染。
  - **函数（Function）拥有严格隔离的私有工作区**：每次调用函数时，MATLAB 在内存栈上开辟一块全新的私密房间，函数**看不见**外部命令行里的任何变量（除非通过输入参数传进来），函数运行结束瞬间**所有局部中间变量自动销毁**，外部变量也绝不会被函数内部对形参的修改破坏！（**考场严禁使用 \`global\` 全局变量**，所有数据一律通过清晰的输入/输出参数传递）。
  - 同一个 \`.m\` 文件底部（主函数 \`end\` 之后）可以写若干个**局部辅助子函数（Local subfunctions）**，它们仅供该文件内部调用，非常适合把大题拆成清爽的小步骤且无需多建文件！
\`\`\`matlab
function cleanRoi = normalisePatch(patch)
    % Primary function visible to outside scripts
    patch = double(patch);            % Modifying local 'patch' does NOT alter caller's array!
    cleanRoi = rescaleZeroOne(patch); % Calls local helper subfunction below
end

function out = rescaleZeroOne(arr)
    % Local helper subfunction: only visible inside normalisePatch.m
    lo = min(arr(:));
    hi = max(arr(:));
    out = (arr - lo) ./ max(hi - lo, eps);
end
\`\`\`
`
  },

  "functions:2": {
    english: "Optional arguments (nargin) & defensive input validation (validateattributes / error)",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Number of input arguments\` \`nargin\` · \`Default parameter value\`（缺省默认参数——**2026–27 \`CW2\` Grader Q1 原题考点！**）· \`Input validation\`（防御式输入合法性校验）。
- **底层机制彻底讲透**：
  在 KEATS MATLAB Grader 自动判题中，最后 15%–20% 的隐藏测试点几乎永远是：**① 不传可选参数（测 \`nargin\`）** 和 **② 故意传负数、小数、空数组 \`[]\` 或字符串（测输入错误拦截）**！
  - 处理可选参数第 $k$ 个未传或传了空 \`[]\`：统一写 **\`if nargin < k || isempty(arg_k), arg_k = defaultVal; end\`**（必须先判 \`nargin < k\`，靠短路 \`||\` 保护右边不报未定义错误！）。
  - 检查“正整数标量”的一行金标准（背熟或直接调内置 \`validateattributes\`）：
    \`~isnumeric(n) || ~isscalar(n) || ~isfinite(n) || n < 1 || mod(n, 1) ~= 0\`（其中 \`mod(n, 1) ~= 0\` 专门拦截像 \`3.5\` 这样的小数！）。
\`\`\`matlab
function M = vandermondeMatrix(x, n)
    % 1. Handle optional 2nd argument 'n' (defaults to square matrix)
    if nargin < 2 || isempty(n)
        n = numel(x);
    end

    % 2. Built-in 1-line validation (or explicit if + error())
    validateattributes(x, {'numeric'}, {'vector', 'nonempty', 'finite'});
    validateattributes(n, {'numeric'}, {'scalar', 'integer', 'positive'});

    x = x(:);                         % Force column orientation regardless of row/col input!
    M = x .^ (0 : n - 1);             % Implicit expansion builds m x n matrix in 1 line!
end
\`\`\`
`
  },

  "functions:3": {
    english: "Recursion anatomy: input guard, base case & strictly shrinking recursive step",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Recursive function\`（递归函数：自己调用自己）· \`Base case / Stopping condition\`（递归终止基例）· \`Recursive step\`（向基例严格收敛的递推步）· \`Stack overflow / Maximum recursion limit\`（无限递归爆栈）。
- **底层机制彻底讲透**：
  写任何递归函数就像推多米诺骨牌，**必须按顺序写齐三块积木，缺任何一块必挂**：
  1. **非法输入门卫（Guard）**：在最开头拦截负数或非整数（比如阶乘若不拦 \`n = -1\`，一路算 \`-2, -3, -4...\` 永远撞不到 \`n == 0\`，直接爆栈崩溃！）；
  2. **终止基例（Base Case）**：最小规模直接给确定答案并停止递归（注意检查 \`n == 0\` 和 \`n == 1\` 是否都需要涵盖！）；
  3. **收敛递推步（Recursive Call）**：把规模缩小（如 \`n - 1\` 或折半 \`floor(n/2)\`）调用自身，并接住返回值组合成当前层的输出！
\`\`\`matlab
function dSum = sumDigitsRecursive(n)
% SUMDIGITSRECURSIVE Recursively sum decimal digits of a non-negative integer.
    % 1. Guard against negative or non-integer input
    if ~isscalar(n) || n < 0 || mod(n, 1) ~= 0
        error('Input n must be a non-negative integer.');
    end
    % 2. Base case: single-digit integer 0..9
    if n < 10
        dSum = n;
    else
        % 3. Recursive step: last digit + digit sum of remaining prefix
        dSum = mod(n, 10) + sumDigitsRecursive(floor(n / 10));
    end
end
\`\`\`
`
  },

  // ==================== CH 4: INCREMENTAL DEV, TESTING & DEBUGGING (4 points) ====================
  "testing:0": {
    english: "Incremental development & automated unit assertions (assert)",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Incremental development\`（增量式开发：每写 5–10 行立刻用已知小样本验证，绝不一口气盲写 150 行！）· \`Unit test\`（单元测试）· \`Assertion\` \`assert(cond, msg)\`。
- **底层机制彻底讲透**：
  为什么很多同学在 \`CW4\` 最后半小时面对满屏红字崩溃无从下手？因为把读文件、滤波、寻峰、画图一口气全塞在一个大文件里才第一次点运行！
  **一等学位开发节奏**：每写完一个小计算函数，立刻在命令行或测试脚本 \`checkPractice.m\` 里构造一个**你能口算出精确答案的 3–5 元素微型数组**，用 \`assert(isequal(actual, expected))\` 锁死正确性，然后再写下一步！只要 \`assert\` 静默无输出就是通过；一旦条件为假，立刻中断并报出你写的诊断信息。
\`\`\`matlab
% Rapid unit-test script verifying function on hand-calculable micro-inputs
xTest = [2, 4, 6];
[lo, hi] = boundsOf(xTest);
assert(lo == 2 && hi == 6, 'Failed basic positive vector test');

% Test single-element vector & negative numbers
[lo2, hi2] = boundsOf(-5);
assert(lo2 == -5 && hi2 == -5, 'Failed scalar negative boundary test');
disp('All unit assertions passed!');
\`\`\`
`
  },

  "testing:1": {
    english: "Breakpoints, dbstop if error, call stack & dimension/class inspection",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Breakpoint\`（编辑器行号旁点红点设断点）· \`Step / Step In / Continue / Quit Debugging\` · \`Error call stack\`（报错调用栈：从最顶行出错现场往下读调用链！）。
- **底层机制彻底讲透**：
  **因为函数有私有工作区，函数崩溃退出后局部中间变量全没了，你在外面根本看不到它死前算出了什么！**
  **考场 5 秒破案神令——\`dbstop if error\`**：
  在命令行输入 **\`dbstop if error\`** 后再运行你的代码，一旦在任何函数内部第 47 行报错，MATLAB 会**自动冻结停在报错那一瞬间（提示符变成 \`K>>\`）**，此时整个函数的私有局部工作区完全向你敞开！你只需敲 \`size(A)\`、\`size(B)\`、\`class(x)\`，3 秒钟就能抓出是行向量跟列向量搞反了（$1\\times 100$ vs $100\\times 1$）还是混进了 \`cell\` 类型！修完后输入 \`dbquit\` 退出调试、\`dbclear if error\` 清除断点。
\`\`\`matlab
dbstop if error                 % Pause automatically inside function workspace on crash!
% When paused at K>> prompt, inspect shapes and types immediately:
%   K>> size(t), size(signal)
%   K>> class(rawCell)
%   K>> dbquit                  % Exit debug mode after spotting the mismatch
dbclear if error                % Turn off auto-pause once fixed
\`\`\`
`
  },

  "testing:2": {
    english: "Equivalence partitioning, boundary edge cases & IEEE-754 floating-point tolerance",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Normal / Typical cases\` · \`Boundary / Edge cases\`（边界用例：空集、单元素、阈值等号 \`37\`、奇点 \`x=0\`）· \`Floating-point rounding error\` & \`Machine epsilon\` \`eps\` ($2^{-52} \\approx 2.22\\times 10^{-16}$)。
- **底层机制彻底讲透**：
  1. **绝对禁止用 \`a == b\` 判断两个浮点数（小数）相等！**
     计算机用二进制存储 IEEE-754 双精度浮点数 \`double\`，十进制的 $0.1$ 和 $0.2$ 在二进制里是无限循环小数，截断到 52 位尾数后 \`(0.1 + 0.2) - 0.3\` 等于 \`5.5511e-17\`（非零！），所以 **\`0.1 + 0.2 == 0.3\` 在 MATLAB 里返回 \`logical 0 (false)\`**！甚至连 \`x = -2*pi : 0.01 : 2*pi\` 踩过原点附近都不会精确等于 \`0\`！
     **金科玉律**：凡是比较两个实数相等或判零，一律写 **\`abs(a - b) < 1e-10\`**！
  2. **必测四大边界清单**：① 空输入 \`[]\`；② 单元素标量 \`[7]\` 或单行矩阵 \`[1, 2, 3]\`；③ 恰好压在分界阈值上（如孕周 \`== 37\` 归足月还是早产？）；④ 全负数或含 \`NaN\`。
\`\`\`matlab
% WRONG: (0.1 + 0.2 == 0.3) evaluates to FALSE (0)!
% RIGHT: Always use absolute (or relative) tolerance for floating-point comparisons:
tol = 1e-10;
isClose = abs((0.1 + 0.2) - 0.3) < tol;     % logical 1 (true)

% Patching sinc(x) = sin(pi*x)/(pi*x) near x = 0 safely even on floating-point grids:
x = linspace(-2, 2, 401);
y = sin(pi * x) ./ (pi * x);
y(abs(x) < 1e-12) = 1.0;                    % Catches exact 0 AND ~1e-16 drift!
\`\`\`
`
  },

  "testing:3": {
    english: "Throwing exceptions (error), non-fatal alerts (warning) & try / catch recovery",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Throw / Raise an exception\` \`error('...')\` · \`Issue a warning\` \`warning('...')\` · \`Exception handling\` \`try ... catch ME ... end\`。
- **底层机制彻底讲透**：
  **考场审题一字千金（2026–27 \`CW2\` Q2a 占 6 分！）**：
  - 当英文题干写 *"If temperature is below $0\\text{ K}$, **throw an error / produce an error message**"* 时，评分脚本是用 \`try ... catch\` 检测你的函数**有没有真正抛出异常中断**！如果你写成了 \`disp('Error: negative K')\` 然后继续往下算，自动判题器捕不到异常，**这 6 分直接判 0 分**！必须调 **\`error('Temperature cannot be negative.');\`**！
  - 反之，若题干说 *"display a warning and clamp negative values to zero"*，才用 \`warning('...')\`（打印橙色警告但**不中断程序**）。
  - 批量处理 50 个病人文件时，若担心第 17 个损坏文件让整个批处理脚本半途崩掉，用 \`try ... catch ME\` 捕获异常对象 \`ME.message\` 记录日志并继续跑完剩余病人！
\`\`\`matlab
% 1. Raising a true fatal exception (required when prompt says "throw/produce an error")
if temp_K < 0
    error('KCL:NegativeKelvin', 'Temperature (%.2f K) cannot be below 0 K.', temp_K);
end

% 2. Resilient batch processing with try / catch
try
    M = readmatrix(filename);
catch ME
    warning('Skipping corrupted file %s (%s)', filename, ME.message);
    M = [];
end
\`\`\`
`
  },

  // ==================== CH 5: DATA TYPES & CONTAINERS (4 points) ====================
  "types:0": {
    english: "IEEE double (8B) vs single (4B) vs saturating integers (uint8 0..255!)",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Default numeric class\` \`double\` (64-bit, 8 bytes) · \`Unsigned 8-bit integer\` \`uint8\` (1 byte, \`0..255\`) · \`Saturating integer arithmetic & rounding division\`（整数饱和截断与四舍五入整除——医学图像计算第一大坑！）。
- **底层机制彻底讲透**：
  MATLAB 里所有没声明类型的数字默认全是 \`double\`（每个数占 **8 字节**），但 \`imread\` 读进来的医学照片/灰度图默认是 **\`uint8\`**（无符号 8 位整数，每个像素只占 **1 字节**，只能存 \`0\` 到 \`255\` 的整数！）。
  **如果你不先转 \`double(img)\` 就直接对 \`uint8\` 做加减乘除，会发生三件极其恐怖且不报错的事**：
  1. **上溢死卡在 \`255\`**：\`uint8(200) + uint8(100)\` 等于 **\`255\`**（求两张图平均 \`(I1 + I2)/2\` 直接全曝白算错！）；
  2. **下溢死卡在 \`0\`（无负数！）**：\`uint8(50) - uint8(80)\` 等于 **\`0\`**（做背景帧相减变化检测时所有变暗区域全被吞成 0！）；
  3. **整数除法自动四舍五入（不是向下取整！）**：\`uint8(3) / uint8(2)\` 等于 **\`2\`**（C 语言里是 \`1\`，MATLAB 里 \`1.5\` 四舍五入变 \`2\`）！
  **铁律**：读入图像或整数数组后，**做任何加减均值/对比度数学运算前第一行必写 \`img = double(rawImg);\`**！
\`\`\`matlab
p = uint8([50, 200]);
badDiff = p(1) - p(2);          % Returns uint8(0) -> negative difference silently lost!
badSum  = p(1) + p(2);          % Returns uint8(255) -> overflow clamped at 255!

% ALWAYS cast to double before any arithmetic, then cast back to uint8 only for saving:
pDbl     = double(p);
trueDiff = pDbl(1) - pDbl(2);   % -150 (exact double!)
trueMean = mean(pDbl);          % 125.0
\`\`\`
`
  },

  "types:1": {
    english: "IEEE special values (NaN ~= NaN!), Inf & logical boolean masks",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Not-a-Number\` \`NaN\` ($0/0,\\ \\infty - \\infty$, or missing CSV cells) · \`Infinity\` \`Inf\` ($1/0$, overflow $> 1.8\\times 10^{308}$) · \`isnan / isinf / isfinite\` · \`Logical mask\` (\`1\` byte per element)。
- **底层机制彻底讲透**：
  **IEEE-754 最反直觉的铁律：\`NaN\` 连它自己都不等于自己！**
  - 在 MATLAB 里执行 \`x == NaN\`，无论 \`x\` 是不是 \`NaN\`，结果**永远全都是 \`logical 0 (false)\`**！执行 \`NaN ~= NaN\` 反而等于 \`true\`！
  - 更可怕的是 **\`NaN\` 具有传染毒性**：只要一万个心电采样点里混进了 **1 个 \`NaN\`**，直接算 \`mean(x)\`、\`sum(x)\`、\`std(x)\` 算出来的结果**全都会变成 \`NaN\`**！
  - **唯一正确排雷写法**：用 **\`isnan(x)\`** 找缺失值，或更全面地用 **\`isfinite(x)\`**（同时把 \`NaN\`、\`+Inf\`、\`-Inf\` 一次性全筛掉保留合法有限实数！），或者传参 **\`mean(x, 'omitnan')\`**！
\`\`\`matlab
x = [72, NaN, 80, Inf, 76];

% WRONG: x == NaN returns [0 0 0 0 0] — catches NOTHING!
% RIGHT: Keep only finite real measurements (excludes NaN, +Inf, and -Inf at once!)
cleanX = x(isfinite(x));              % [72, 80, 76]
avgHR  = mean(cleanX);                % 76.0 (or mean(x( ~isinf(x) ), 'omitnan'))

% Removing entire rows in a 2D table/matrix that contain ANY NaN or Inf:
validRows = all(isfinite(dataMat), 2);
cleanMat  = dataMat(validRows, :);
\`\`\`
`
  },

  "types:2": {
    english: "Character vectors ('char') vs string arrays (\"string\"), ASCII math & strcmp",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Character vector\` \`'abc'\` ($1\\times 3$ \`char\`) vs \`String scalar\` \`"abc"\` ($1\\times 1$ \`string\`) · \`ASCII code conversion\` · \`Case-sensitive / insensitive comparison\` \`strcmp\` / \`strcmpi\`。
- **底层机制彻底讲透**：
  1. **单引号 \`'char'\` 与双引号 \`"string"\` 的本质区别**：
     - 单引号 \`s = 'ECG'\` 是一个**长度为 3 的字符行向量**（\`s(1)\` 是 \`'E'\`，\`['a', 'bc']\` 拼接成 $1\\times 3$ 的 \`'abc'\`）；**绝对不能用 \`s1 == s2\` 比较两个单引号字符串**——一旦 \`'preterm' == 'term'\` 两边长度不等，直接崩溃报错 \`Matrix dimensions must agree\`！比较字符串相等**永远用 \`strcmp(s1, s2)\`**（忽略大小写用 \`strcmpi\`）！
     - 双引号 \`str = "ECG"\` 是现代 $1\\times 1$ 字符串标量对象（\`["a", "bc"]\` 拼成含 2 个词的**字符串数组**！）。
  2. **ASCII 字符减法神技（Dudeney 数与密码题一秒拆数字！）**：
     字符底层就是 ASCII 整数（\`'0'..'9'\` = \`48..57\`，\`'A'..'Z'\` = \`65..90\`，\`'a'..'z'\` = \`97..122\`）。把整数 \`5832\` 转字符再减去 \`'0'\`：**\`num2str(5832) - '0'\` 直接一步变成各位数字向量 \`[5, 8, 3, 2]\`**！文本转浮点数首选 \`str2double('12.5')\`（非法文本安全返回 \`NaN\`，比旧 \`str2num\` 快且安全百倍！）。
\`\`\`matlab
label = 'Preterm';
isMatch = strcmpi(label, 'preterm');  % Safe for ANY lengths, case-insensitive -> true

% 1-line decimal digit extraction via ASCII subtraction ('0' == 48):
digitsVec = num2str(19683) - '0';     % [1, 9, 6, 8, 3]
digitSum  = sum(digitsVec);           % 27 (27^3 == 19683 -> Dudeney number!)

% Formatted string assembly
msg = sprintf('Subject %03d: Mean HR = %.1f bpm', 7, 67.16);
\`\`\`
`
  },

  "types:3": {
    english: "Heterogeneous containers: Cell arrays ({} vs ()), Struct arrays & containers.Map",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Cell array\` \`{}\`（元胞数组：每个格子可装不同类型、不同长度的数据）· \`Content indexing\` \`C{i}\` vs \`Cell slicing\` \`C(i)\` · \`Structure array\` \`struct\`（按命名字段 \`.field\` 组织记录）。
- **底层机制彻底讲透**：
  1. **Cell 数组“圆括号 \`C(1)\` vs 花括号 \`C{1}\`”快递拆箱比喻（必考！）**：
     把 Cell 数组想象成一排快递柜：
     - **圆括号 \`C(1)\`** = **把 1 号带锁铁皮柜子本身搬出来**（结果依然是一个 \`1x1 cell\` 盒子，不能直接 \`+ 5\` 做算术！）；
     - **花括号 \`C{1}\`** = **打开 1 号柜门把里面的东西掏出来**（结果才是里面的 \`double\` 向量或字符串！）。
  2. **结构体数组（Struct Array）批量提取某字段到普通向量**：
     如果有 100 个病人的结构体数组 \`patient(1..100)\`，每个都有标量字段 \`.age\` 和字符串字段 \`.id\`，**不用写循环**：
     - 提所有数值标量字段进数值向量：**用方括号括住 \`allAges = [patient.age];\`**！
     - 提所有字符串/不等长数组字段进 Cell 数组：**用花括号括住 \`allIDs = {patient.id};\`**！
\`\`\`matlab
% 1. Cell array: {} unboxes contents, () slices sub-cells
C = {'ECG_Lead_II', [0.1, 0.85, 0.2], 250};
leadName = C{1};                      % 'ECG_Lead_II' (char vector)
peakVal  = max(C{2});                 % 0.85 (MUST use curly braces C{2}!)

% 2. Struct array vectorised field extraction
pat(1).name = 'Alice'; pat(1).spo2 = 98;
pat(2).name = 'Bob';   pat(2).spo2 = 95;
allSpO2  = [pat.spo2];                % [98, 95] (1x2 double vector)
allNames = {pat.name};                % {'Alice', 'Bob'} (1x2 cell array)
\`\`\`
`
  },

  // ==================== CH 6: FILE I/O & DATA IMPORT (4 points) ====================
  "files:0": {
    english: "High-level tabular & matrix import (readtable vs readmatrix vs load) & fullfile",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Comma-separated values (.csv)\` · \`Whitespace-delimited text (.txt)\` · \`readtable\` vs \`readmatrix\` · \`Cross-platform path\` \`fullfile('folder', 'file.csv')\`。
- **底层机制彻底讲透**：
  1. **考场 3 秒选对读文件函数**：
     - 纯数字 CSV / TXT（哪怕首行有文字表头，如 \`brain_volumes.csv\`）：首选 **\`M = readmatrix('brain_volumes.csv');\`**（自动跳过表头行返回纯 \`double\` 矩阵，完美替代已被 MathWorks 废弃的 \`csvread\`！注意：旧 \`load('ecg.txt')\` 只能读**零文字表头且每行列数绝对一致**的纯数字文本，且**文件名必须加单引号**！）；
     - 既含文字姓名/分组列又含数值列（如 \`patients.csv\`）：首选 **\`T = readtable('patients.csv');\`**，通过点号 \`T.HeartRate\` 或 \`T.BrainVolume\` 直接取出整列向量，可读性满分！
  2. **跨平台路径斜杠坑**：在 Windows 上手写反斜杠 \`'q3\\data.csv'\`，放到 Linux 自动阅卷服务器上反斜杠不认路径导致找不到文件 0 分！永远用正斜杠 \`'q3/data.csv'\` 或 **\`fullfile('q3', 'data.csv')\`**！
\`\`\`matlab
% 1. Pure numeric CSV -> M x N double matrix (CW4 brain_volumes.csv pattern)
M = readmatrix(fullfile('data', 'brain_volumes.csv'));
gestAge = M(:, 2);
volML   = M(:, 3);

% 2. Mixed text + numeric CSV -> Table with named column dot-access
T = readtable('patient_cohort.csv');
disp(T.Properties.VariableNames);     % Check exact column header names!
femaleMask = strcmpi(T.Sex, 'F');
meanFemaleBP = mean(T.SystolicBP(femaleMask), 'omitnan');
\`\`\`
`
  },

  "files:1": {
    english: "Low-level file handles: fopen, fid ~= -1 check, fgetl / fscanf & feof",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`File identifier / handle\` \`fid\` · \`End-of-file\` \`feof(fid)\` · \`Read line stripping newline\` \`fgetl(fid)\` · \`Formatted string scan\` \`sscanf\` / \`textscan\`。
- **底层机制彻底讲透**：
  当传感器日志文件格式不规整（比如前几行是自由文本仪器说明、中间夹杂 \`#\` 注释行和空行）导致 \`readmatrix\` 无法直接解析时，使用底层三部曲 **\`fopen\` $\\to$ \`while ~feof(fid)\` + \`fgetl\` $\\to$ \`fclose\`**：
  - **生死第一条：打开文件后下一行必须立刻检查 \`if fid == -1\`**！当路径拼错或无权限时，\`fopen\` **不会自动报错**，而是悄悄返回 \`-1\`；不检查直接传给 \`fgetl(-1)\` 会在后面报莫名其妙的错！
  - \`tline = fgetl(fid)\` 每次读一行并自动去掉行尾换行符；若意外碰到文件末尾会返回数值 \`-1\`，故用 \`ischar(tline)\` 防护，再用 \`sscanf(tline, '%f')\` 提取该行里的浮点数！
\`\`\`matlab
fid = fopen('raw_oximeter.log', 'r');
if fid == -1
    error('Cannot open raw_oximeter.log — check current folder (pwd) and spelling!');
end

spo2Vals = [];
while ~feof(fid)
    tline = fgetl(fid);
    if ~ischar(tline), break; end
    tline = strtrim(tline);
    if isempty(tline) || startsWith(tline, '#')
        continue;                     % Skip blank lines and '#' comment headers
    end
    nums = sscanf(tline, '%f');       % Extract all numbers on this line
    if numel(nums) >= 2
        spo2Vals(end + 1, 1) = nums(2); %#ok<AGROW>
    end
end
fclose(fid);                          % NEVER forget to close the file handle!
\`\`\`
`
  },

  "files:2": {
    english: "Formatted text export (fprintf transpose trap!), writetable & automatic fclose",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Format specifiers\` (\`%d\`, \`%.2f\`, \`%.3e\`, \`%s\`, \`\\n\`) · \`Column-major fprintf trap\` (\`A.'\`!) · \`writetable / writematrix\` · \`onCleanup\`。
- **底层机制彻底讲透**：
  1. **历年 \`CW4\` 高频扣分坑 1——\`fprintf\` 漏传变量或漏写换行符 \`\\n\`**（如 2018–19 \`CW4\` Q1 原题 \`fprintf('Average = %.2fms\\n');\` 写了 \`%.2f\` 却忘了在逗号后传 \`av_beat\`，结果一行字都没打出来！）。注意人数计数必须用整数 **\`%d\`**，保留 $k$ 位小数用 **\`%.kf\`**！
  2. **高频扣分坑 2——用 \`fprintf\` 打印二维矩阵时必须先转置 \`M.'\`！**
     因为 MATLAB 内存是**按列优先（Column-major）**读取的！如果你有一张 $N\\times 3$ 的结果矩阵 \`res = [id, age, vol]\`，直接写 \`fprintf(fid, '%d,%.1f,%.2f\\n', res)\`，MATLAB 会把第 1 列的三个病人 ID 凑成第一行打出来，数据全乱套！**必须转置写成 \`res.'\`**，让每一行的 3 个字段排进同一列依次喂给 \`fprintf\`！
\`\`\`matlab
% Suppose results is N x 3: [SubjectID, GestationalWeeks, BrainVol_mL]
results = [1, 35.5, 240.25; ...
           2, 39.0, 315.80];

fid = fopen('cohort_report.csv', 'w');
assert(fid ~= -1, 'Could not open output file for writing.');
cleaner = onCleanup(@() fclose(fid)); % Guarantees fclose(fid) even if an error occurs!

fprintf(fid, 'SubjectID,Weeks,Volume_mL\n');
fprintf(fid, '%d,%.1f,%.2f\n', results.');  % CRITICAL: transpose results.' for row-by-row output!
\`\`\`
`
  },

  "files:3": {
    english: "Post-import schema & physiological sanity validation",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Data integrity / Sanity check\`（数据完整性与生理合理性校验）· \`Missing data imputation / Row filtering\` · \`Schema check\` (\`ismember\`)。
- **底层机制彻底讲透**：
  在 \`CW3\`（40% 大作业）和临床数据分析中，**“读进来了”绝不代表“数据能直接算”**！真实医院导出的 CSV 经常含有：空表、列名多一个空格、时间戳倒退或重复、传感器脱落产生的 \`-999\` / \`0\` / \`NaN\` 伪影！
  在喂给核心算法前加 4 行防御式导入校验，不仅能避免下游莫名其妙全变成 \`NaN\`，更是 \`CW3\` 评分细则里专门奖励的 **Robustness & Defensive Programming** 高分点！
\`\`\`matlab
T = readtable('patient_vitals.csv');

% 1. Verify non-empty table & required columns exist
reqCols = {'Time_s', 'HR_bpm', 'SpO2_pct'};
assert(~isempty(T) && all(ismember(reqCols, T.Properties.VariableNames)), ...
    'CSV is empty or missing required columns!');

% 2. Filter out NaN/Inf AND physically impossible sensor drop-outs (e.g. SpO2 outside [50,100])
valid = isfinite(T.Time_s) & (T.HR_bpm > 20 & T.HR_bpm < 260) ...
      & (T.SpO2_pct >= 50 & T.SpO2_pct <= 100);
cleanT = T(valid, :);
fprintf('Retained %d / %d valid physiological records.\n', height(cleanT), height(T));
\`\`\`
`
  },

  // ==================== CH 7: PROGRAM STRUCTURE & DESIGN (4 points) ====================
  "design:0": {
    english: "Top-Down stepwise refinement & Structure Chart vs Flowchart (CW3 must-know!)",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Top-Down Design / Stepwise refinement\`（自顶向下逐步求精）· \`Structure Chart\`（模块层级调用结构图）vs \`Flowchart\`（算法控制流程图——**\`CW3\` 报告画错图种直接扣结构设计分！**）。
- **底层机制彻底讲透**：
  1. **自顶向下分解（Top-Down）**：面对复杂生医大项目，先写主控顶层流水线（1. 加载并校验数据 $\\to$ 2. 预处理滤波去伪影 $\\to$ 3. 提取定量生物标志物 $\\to$ 4. 生成可视化图窗与统计报告），再把每个大盒子继续往下拆成单一职责的子函数，直到每个小函数都在 20–40 行以内。
  2. **彻底分清 \`Structure Chart\` 与 \`Flowchart\`（课本第 7 章核心考点！）**：
     - **Structure Chart（架构树）**：画的是**“有哪些函数模块、谁调用谁、父子之间传了什么输入/输出变量箭头”**——全是矩形模块框和上下调用连线，**绝对没有 \`if/else\` 菱形判断框**！
     - **Flowchart（逻辑流）**：画的是**“某一个具体算法内部随时间一步步怎么分支和循环”**——有起止椭圆框、处理矩形框和 **\`Yes/No\` 菱形条件判断框**！
\`\`\`matlab
% Top-level main driver script (main_pipeline.m) — reads like an English table of contents!
rawTable   = loadAndValidateECG('patient04.csv');
cleanECG   = filterBaselineDrift(rawTable.Voltage_mV, 250);
metrics    = extractHRVMetrics(cleanECG, rawTable.Time_s);
exportClinicalReport(metrics, 'patient04_summary.txt');
\`\`\`
`
  },

  "design:1": {
    english: "Bottom-Up unit building & Hybrid middle-out integration",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Bottom-Up implementation\`（自底向上实现）· \`Hybrid design strategy\`（顶层设计架构 + 底层优先实现单测的混合策略）· \`Single Responsibility Principle\`（单一职责原则）。
- **底层机制彻底讲透**：
  **“设计用自顶向下（Top-Down），写代码与测试用自底向上（Bottom-Up）！”**
  为什么？如果你先把顶层和底下 6 个子函数全写完才第一次联调运行，一旦结果不对，你根本不知道是第 1 个还是第 5 个子函数算错了！
  **自底向上构建法**：先挑最底层、不依赖任何其他自定义函数的基础数学工具函数（如 \`computeRRIntervals.m\`、\`sum_of_digits.m\`），写好一个就立刻用 3 行 \`assert\` 把它测到 100% 无懈可击；底层砖块全部测稳后，再像搭乐高一样往上拼装中层与顶层脚本，全程零返工！
\`\`\`matlab
% Bottom-level pure building block: zero file I/O, zero plotting -> trivial to unit-test!
function rr_ms = computeRRIntervals(peakIndices, dt_ms)
    validateattributes(peakIndices, {'numeric'}, {'vector', 'increasing'});
    rr_ms = diff(peakIndices(:).') * dt_ms;
end

% Immediate bottom-up verification before writing upper layers:
assert(isequal(computeRRIntervals([10, 55, 100], 20), [900, 900]));
\`\`\`
`
  },

  "design:2": {
    english: "Test Stubs vs Test Drivers/Harnesses & stable interface contracts",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Test Stub\`（测试桩函数：顶替尚未写完的**下层**被调函数）vs \`Test Driver / Harness\`（测试驱动脚本：主动调用被测**下层**函数喂测试数据）· \`Interface contract\`（输入输出类型与维度契约）。
- **底层机制彻底讲透**：
  在团队协作或 \`CW3\` 大作业早期，你想先跑通顶层主程序和画图排版模块，但中间核心的复杂寻峰算法还没写好——这时就写一个 **Test Stub（桩函数）**：
  - 它的**函数名、输入参数个数、输出参数类型与矩阵形状**必须与最终正式版 **100% 一致**；
  - 函数体内不写复杂算法，只打印一句 \`warning('Using stub...')\` 并**直接返回一组已知的固定假数据（Dummy constant output）**，让主程序能立刻无报错跑通整条端到端数据流！等核心算法写好后无缝替换即可。
\`\`\`matlab
function [rPeaks, bpm] = detectRPeaks_stub(ecgSignal, fs) %#ok<INUSD>
% DETECTRPEAKS_STUB Dummy placeholder returning known synthetic R-peaks for pipeline testing.
    warning('Running STUB version of detectRPeaks — replace with real detector!');
    rPeaks = [50, 275, 500, 725];     % Fixed valid row vector of sample indices
    bpm    = 66.7;                    % Fixed valid scalar double
end
\`\`\`
`
  },

  "design:3": {
    english: "Decoupling I/O, Computation & Plotting + the easy 5% Style/Comments marks",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Separation of concerns / Low coupling\`（关注点分离：把读文件、纯计算、画图彻底分开！）· \`Self-documenting identifiers\` · \`Smart Indent (Ctrl+A -> Ctrl+I)\`。
- **底层机制彻底讲透**：
  1. **千万不要在纯计算函数内部硬编码 \`load('data.csv')\` 或乱弹窗 \`figure\`！**
     如果题目要求写计算函数 \`arithseries(a, d, n)\` 或 \`vandermondeMatrix(x, n)\`，函数里面**只做数学计算并返回输出变量**，把读文件、\`fprintf\` 打印报告和 \`plot\` 画图留给外层主脚本（除非题目明确命令该函数名叫 \`plot_sinc(a)\` 专门负责画图！）。
  2. **白捡 5% 排版与注释满分的操作清单（交卷前花 15 秒必做！）**：
     - 全选代码按 **\`Ctrl + A\` $\\to$ \`Ctrl + I\`**（MATLAB 自动把所有错位缩进排得像教科书一样整齐！）；
     - 杜绝无意义单字母 \`a1, b2, xx\`，用自带物理单位的变量名如 \`sampleInterval_ms\`、\`pretermMask\`；
     - 每个函数头紧跟 3 行 \`% Purpose / Inputs / Outputs\` 说明（这样敲 \`help myFunc\` 就能直接显示出来！）。
\`\`\`matlab
function map_mmHg = computeMAP(sbp_mmHg, dbp_mmHg)
% COMPUTEMAP Estimate Mean Arterial Pressure from systolic and diastolic pressures.
% Inputs:  sbp_mmHg, dbp_mmHg - numeric arrays of equal size (mmHg)
% Output:  map_mmHg           - estimated MAP = DBP + (SBP - DBP)/3 (mmHg)

    map_mmHg = dbp_mmHg + (sbp_mmHg - dbp_mmHg) ./ 3;
end
\`\`\`
`
  },

  // ==================== CH 8: DATA VISUALISATION, 3D & IMAGESC (4 points) ====================
  "plotting:0": {
    english: "Multi-series overlays (hold on/off), vertical event markers & subplot grids",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Overlay / Superimpose on the same axes\` (\`hold on\`) · \`Subplot grid\` \`subplot(nRows, nCols, index)\`（编号**按行从左到右**数！）· \`Vertical marker lines\`。
- **底层机制彻底讲透**：
  1. **忘写 \`hold on\` 是 2018–19 \`CW4\` 真题 Q1 的原版大 Bug！**
     默认情况下每次调 \`plot\` 都会**擦除整张坐标轴**重画！因此画完主波形后，**必须在进入循环叠加红竖线之前立刻写 \`hold on;\`**，全部画完后写 \`hold off;\`！
  2. **怎么在指定横坐标 $x_0$ 处画一条从 $y_{\\min}$ 通到 $y_{\\max}$ 的垂直标记红线？**
     只需连接两个点 $(x_0, y_{\\min})$ 和 $(x_0, y_{\\max})$：**\`plot([x0, x0], [yMin, yMax], '-r');\`**（或新版直接 \`xline(x0, '-r')\`）！
  3. **\`subplot(R, C, k)\` 编号顺序与数组不同**：虽然矩阵线性索引是按列数，但 **\`subplot(2, 3, k)\` 的第 $k$ 张子图是像读书一样【按行从左往右】编号的**（第 1 行是 1, 2, 3；第 2 行是 4, 5, 6）！
\`\`\`matlab
figure;
subplot(2, 1, 1);                     % Top panel of 2x1 vertical stack
plot(t, ecg, '-b', 'LineWidth', 1.1);
hold on;                              % MUST come BEFORE loop so ECG is not erased!
for k = 1:numel(rLocs)
    tPeak = t(rLocs(k));
    plot([tPeak, tPeak], [-0.5, 1.2], '--r', 'LineWidth', 1.0);
end
hold off;
xlabel('Time (s)'); ylabel('ECG (mV)');
title('Lead II ECG with R-Peak Detections');
legend('ECG Waveform', 'R-Peaks');

subplot(2, 1, 2);                     % Bottom panel
plot(t(rLocs(2:end)), 60 ./ diff(t(rLocs)), '-ok');
xlabel('Time (s)'); ylabel('Instantaneous HR (bpm)');
\`\`\`
`
  },

  "plotting:1": {
    english: "3D space curves (plot3), 2D coordinate grids (meshgrid Ny-by-Nx!) & mesh vs surf",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`3D trajectory\` \`plot3(x,y,z)\` · \`2D coordinate grid\` \`[X, Y] = meshgrid(xvec, yvec)\` · \`Wireframe mesh\` \`mesh(X,Y,Z)\` vs \`Shaded surface\` \`surf(X,Y,Z)\`。
- **底层机制彻底讲透**：
  1. **审题看清 \`mesh\` 还是 \`surf\`（2017–18 \`CW4\` Q2 真题 20 分！）**：
     要画二元函数曲面 $z = f(x, y)$（如 $z = \\sin(x)\\cos(y)$），绝不能把一维向量 \`x\` 和 \`y\` 直接传给 \`surf\`！必须走**标准三步曲**：
     - Step 1：\`[X, Y] = meshgrid(xvec, yvec);\` 把一维坐标轴铺成两张二维坐标网格矩阵（**注意维度陷阱：若 \`length(xvec) = 50\`、\`length(yvec) = 30\`，生成的 \`X\` 和 \`Y\` 形状都是 \`30 × 50\`，即行数对应 \`y\`，列数对应 \`x\`！**）；
     - Step 2：用**逐元素点运算 \`.*\` \`./\` \`.^\`** 计算高度矩阵 \`Z = sin(X) .* cos(Y);\`；
     - Step 3：题干说 *"wireframe mesh"* 用 **\`mesh(X, Y, Z)\`**（空心网格线），说 *"shaded surface"* 用 **\`surf(X, Y, Z)\`**（彩色填充曲面，数据点极密发黑时加 \`shading interp\`），并补齐 **\`zlabel('z')\`**！
\`\`\`matlab
xvec = -2*pi : 0.15 : 2*pi;
yvec = -2*pi : 0.15 : 2*pi;
[X, Y] = meshgrid(xvec, yvec);        % Generates 2D grid matrices X and Y
Z = sin(X) .* cos(Y);                 % Element-wise .* is MANDATORY on 2D grids!

figure;
mesh(X, Y, Z);                        % Use surf(X, Y, Z) for shaded surface
xlabel('x'); ylabel('y'); zlabel('z');
title('3D Function z = sin(x)cos(y)');
colorbar;
\`\`\`
`
  },

  "plotting:2": {
    english: "Scaled heatmap display (imagesc), locked colour limits [vmin vmax] & axis image",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Scaled image / Heatmap\` \`imagesc(M, [cmin, cmax])\` · \`Equal pixel aspect ratio\` \`axis image\` · \`Colormap & Colorbar\`（色标尺）。
- **底层机制彻底讲透**：
  科学可视化二维温度场、超声声压矩阵或 MRI 切片时，\`imagesc(M)\` 会自动把矩阵最小值映射到色表最底色、最大值映射到最亮色。
  **对比两张图的致命视觉欺骗坑**：如果你左子图画治疗前肿瘤灌注矩阵（范围 \`[0, 100]\`），右子图画治疗后灌注下降矩阵（范围 \`[0, 25]\`），直接裸调两次 \`imagesc\` 会让右图的 \`25\` 也被拉成最亮金黄色，肉眼看两张图一模一样亮！**多图对比强度时，必须显式锁死相同的色阶上下限 \`imagesc(M, [0, 100])\`（或调 \`clim([0, 100])\`）**，并加上 **\`axis image\`**（保证正方形像素不被拉扁变形且紧贴矩阵边界）和 **\`colorbar\`**！
\`\`\`matlab
figure;
subplot(1, 2, 1);
imagesc(preScan, [0, 255]);           % Lock identical intensity scale [0, 255]!
axis image; colormap(gray); colorbar;
title('Pre-Contrast MRI');

subplot(1, 2, 2);
imagesc(postScan, [0, 255]);          % Fair visual comparison on exact same scale
axis image; colormap(gray); colorbar;
title('Post-Contrast MRI');
\`\`\`
`
  },

  "plotting:3": {
    english: "Debugging broken plots: length mismatch, unsorted x zig-zags & NaN gaps",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Vector length mismatch\` · \`Unsorted x-coordinates\`（乱序横坐标导致折线来回乱窜）· \`Removable singularity NaN gap\`（\`0/0 = NaN\` 导致曲线峰值断口）。
- **底层机制彻底讲透**：
  画图出怪相的**三大元凶与秒修方案**：
  1. **报错 \`Vectors must be the same length\`**：对长度为 $N$ 的心电信号做了差分 \`rr = diff(t)\` 或滑动差分后，**\`diff(t)\` 的长度变成了 $N - 1$**！直接 \`plot(t, diff(x))\` 必崩，必须配对写 **\`plot(t(1:end-1), diff(x))\`**（或 \`t(2:end)\`）！
  2. **曲线像毛线球一样左右来回乱画斜线**：因为表格读进来的横坐标 \`Time\` 没有按从小到大排序！连线作图前先排好序：\`[tSorted, order] = sort(t); plot(tSorted, y(order));\`。
  3. **曲线正中央缺了一截断口（2018–19 \`CW4\` Q2 \`plot_sinc\` 真题核心考点！）**：当公式含分母如 $\\frac{\\sin(a\\pi x)}{\\pi x}$ 在 $x = 0$ 处算出 \`0/0 = NaN\` 时，MATLAB 遇到 \`NaN\` 会自动停笔留空！补一行 \`y(abs(x) < 1e-12) = a;\` 断口立刻完美闭合！
\`\`\`matlab
% 1. Pairing diff() of length N-1 with matching time vector t(2:end)
dx_dt = diff(y) ./ diff(t);
assert(numel(t(2:end)) == numel(dx_dt));

% 2. Sorting scrambled CSV timestamps before line plotting
[tSorted, idx] = sort(rawTime);
ySorted = rawSignal(idx);
plot(tSorted, ySorted, '-b');
\`\`\`
`
  },

  // ==================== CH 9: CODE EFFICIENCY & DYNAMIC PROGRAMMING (4 points) ====================
  "efficiency:0": {
    english: "Benchmarking runtime (timeit vs tic/toc), Big-O scaling & memory footprint (whos)",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Wall-clock time\` (\`tic / toc\`) vs \`Median benchmark\` \`timeit(@() fn(x))\` · \`Time complexity\` $O(1), O(\\log N), O(N), O(N\\log N), O(N^2), O(2^N)$ · \`Memory footprint in bytes\` (\`whos\`)。
- **底层机制彻底讲透**：
  1. **为什么测速首选 \`timeit(@() myFunc(x))\` 而不是跑一次 \`tic; myFunc(x); toc\`？**
     单次运行 \`tic/toc\` 既受第一次 JIT 编译预热拖累，又容易被操作系统后台抖动干扰（尤其微秒级函数误差极大）；而 \`timeit\` 会先自动预热，再重复运行多次取稳定的统计时间！**注意：测算法复杂度对比曲线时，千万要把 \`plot\` 画图语句移出被测函数之外**，否则测出来的全是显卡开窗口的时间！
  2. **手算矩阵占多少字节内存（MCQ 必考口算！）**：
     先算总元素个数 \`numel(A) = M * N * P\`，再乘单个元素字节数：**\`double\` $\\times 8$ bytes**、**\`single\` / \`int32\` $\\times 4$ bytes**、**\`int16\` $\\times 2$ bytes**、**\`uint8\` / \`logical\` $\\times 1$ byte**！（例：$1000\\times 1000$ 的 \`double\` 矩阵占 $8\\times 10^6\\text{ B} \\approx 7.63\\text{ MiB}$，而同尺寸 \`uint8\` 灰度图只占 $1\\times 10^6\\text{ B}$，省 8 倍内存！）。
\`\`\`matlab
x = randn(1, 50000);

% Accurate function-handle benchmarking via timeit (no arguments taken by @() wrapper)
tLoop = timeit(@() slowSquareLoop(x));
tVec  = timeit(@() x .^ 2);
fprintf('Loop: %.5f s | Vectorised: %.5f s (Speedup: %.1fx)\n', tLoop, tVec, tLoop / tVec);

info = whos('x');
fprintf('Array x uses %d bytes (8 bytes * %d doubles)\n', info.bytes, numel(x));
\`\`\`
`
  },

  "efficiency:1": {
    english: "Why dynamic array growth in loops degrades O(N) to O(N^2) — Preallocation & Vectorisation",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Dynamic array resizing\` (\`y(end+1) = v\` or \`y = [y, v]\`) · \`Preallocation\` \`zeros(1, N)\` / \`nan(M, N)\` · \`Vectorisation\`（向量化底层 C/SIMD 加速）。
- **底层机制彻底讲透（Chapter 9 必考理论简答 + 代码扣分点！）**：
  **为什么在 \`for k = 1:N\` 循环里写 \`y = [y, newVal]\` 会让单重循环退化成恐怖的 $O(N^2)$ 二次方时间？**
  因为 MATLAB 数组要求连续内存块！当你不预分配、每次往尾部追加 1 个元素时，第 $k$ 步 MATLAB 必须申请一块长为 $k$ 的新内存，**把前面旧的 $k-1$ 个数全部搬家拷贝一遍**，再销毁旧内存！跑完 $N$ 步累计搬家拷贝次数为 $0 + 1 + 2 + \\dots + (N-1) = \\frac{N(N-1)}{2} = \\mathbf{O(N^2)}$！
  **两步提速百倍**：① 循环前一行 **\`y = zeros(1, N);\`** 一次性划好固定车位（注意匹配好行向量 \`zeros(1, N)\` 还是列向量 \`zeros(N, 1)\`，最稳是 **\`y = zeros(size(x));\`** 同形预分配！），复杂度立刻降回 **$O(N)$**；② 能直接用 \`.* ./ .^\` 向量化整块运算的，直接省掉解释器循环开销！
\`\`\`matlab
% BAD O(N^2): y = []; for k=1:N, y = [y, sin(x(k))]; end  <-- NEVER write in exam!

% GOOD O(N) Preallocation matching exact shape (row or column) of input x:
y = zeros(size(x));
for k = 1:numel(x)
    y(k) = sin(x(k)) * exp(-0.1 * x(k));
end

% BEST O(N) Vectorised 1-liner:
yFast = sin(x) .* exp(-0.1 * x);
\`\`\`
`
  },

  "efficiency:2": {
    english: "Direct logical mask indexing vs find() & in-place clamping",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Logical indexing\` \`x(mask)\` vs \`Linear index lookup\` \`find(mask)\` · \`In-place clamping / thresholding\` \`x(x < 0) = 0\`。
- **底层机制彻底讲透**：
  1. **直接逻辑索引比先 \`find\` 再索引更快更地道**：
     很多初学者喜欢写 \`idx = find(x >= 37); termVols = vol(idx);\`。其实根本不需要调 \`find\` 把布尔掩码转成整数下标——直接把逻辑掩码塞进括号 **\`termVols = vol(x >= 37);\`** 一步到位且速度更快！**只有当你真正需要那些事件发生的具体位置编号**（比如 R 波峰值在第几个采样点 \`rLocs = find(isPeak)\`，或者找前 3 个达标位置 \`find(mask, 3, 'first')\`）时才用 \`find\`！
  2. **注意矩阵逻辑索引会拍扁成列向量**：如果 \`M\` 是 $100\\times 100$ 的二维图像，读取 \`vals = M(M > 120)\` 返回的是一根一维**列向量**（因为每行满足条件的元素个数不同，拼不成矩形！）；但**原地修改赋值 \`M(M < 0) = 0;\` 则完美保持 \`M\` 原来的 $100\\times 100$ 二维形状不变**！
\`\`\`matlab
% 1. In-place signal clamping / artifact zeroing (preserves exact 2D/1D shape!)
cleanSig = rawSig;
cleanSig(~isfinite(cleanSig)) = 0;    % Replace all NaN / Inf with 0 in-place
cleanSig(cleanSig < 0)        = 0;    % Half-wave rectification (clamp negatives to 0)

% 2. Cohort statistics without find() (CW4 brain_volumes.csv)
meanPreterm = mean(vol(weeks < 37));
firstThreeAlarms = find(hr > 140, 3, 'first');  % Use find() ONLY when indices are needed!
\`\`\`
`
  },

  "efficiency:3": {
    english: "Overlapping subproblems: O(2^n) naive recursion vs O(n) Memoization / Bottom-Up DP",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Overlapping subproblems\`（重叠子问题）· \`Top-Down Memoization\`（自顶向下记忆化缓存）· \`Bottom-Up Dynamic Programming (DP) Tabulation\`（自底向上填表动态规划）· \`1-based DP index shift\` \`dp(k + 1)\`。
- **底层机制彻底讲透（Chapter 9 压轴核心：Fibonacci 与 Catalan 数！）**：
  1. **为什么朴素递归算斐波那契 \`fib(n) = fib(n-1) + fib(n-2)\` 在 \`n = 45\` 就卡死？**
     因为算 \`fib(45)\` 要算 \`fib(44)\` 和 \`fib(43)\`，而算 \`fib(44)\` 又把整棵 \`fib(43)\` 子树从头重算了一遍！调用次数呈二叉树指数爆炸 **$O(2^n)$**（卡特兰数 $C_n = \\sum_{i=0}^{n-1} C_i C_{n-1-i}$ 更是爆炸到 $O(4^n)$）！
  2. **自底向上填表动态规划（Bottom-Up DP）两招化腐朽为神奇**：
     开一张一维表 \`dp = zeros(1, n + 1);\`，从最小的 $0, 1, 2 \\dots n$ 顺着算上去，每个子问题**只算 1 次存进表里**，后面直接 $O(1)$ 查表！（斐波那契从 $O(2^n)$ 降到 **$O(n)$**，卡特兰数降到 **$O(n^2)$**，$n=100$ 也只需 0.0001 秒！）。
     **唯一避坑点（MATLAB 1 号下标偏移）**：数学递推式通常从第 $0$ 项（$F_0 = 0,\\ C_0 = 1$）开始，而 MATLAB 没有 \`dp(0)\`！统一规矩：**数学里的第 $k$ 项一律存在 \`dp(k + 1)\`**！
\`\`\`matlab
function Fn = fibDP(n)
% FIBDP Compute n-th Fibonacci number (F_0=0, F_1=1) in O(n) time via bottom-up DP.
    validateattributes(n, {'numeric'}, {'scalar', 'integer', 'nonnegative'});
    if n == 0, Fn = 0; return; end
    dp = zeros(1, n + 1);             % dp(k + 1) stores mathematical F_k
    dp(1) = 0;                        % F_0 = 0
    dp(2) = 1;                        % F_1 = 1
    for k = 2:n
        dp(k + 1) = dp(k) + dp(k - 1);
    end
    Fn = dp(n + 1);
end
\`\`\`
`
  },

  // ==================== CH 10: MEDICAL IMAGES, CROPPING & THRESHOLDING (4 points) ====================
  "images:0": {
    english: "Grayscale (H x W) vs Truecolor RGB (H x W x 3), channel extraction & double scaling",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Grayscale intensity matrix\` ($H\\times W$) · \`Truecolor RGB array\` ($H\\times W\\times 3$: \`1=Red, 2=Green, 3=Blue\`) · \`Display range trap\` \`imshow(imgDbl, [])\`。
- **底层机制彻底讲透**：
  1. **三维 RGB 图像拆通道与转灰度**：
     \`I = imread('retina.png')\` 若为彩色图，\`size(I)\` 是 \`[Height, Width, 3]\`。取红色通道是 \`R = I(:, :, 1)\`，绿色（眼底血管对比度最高！）是 \`G = I(:, :, 2)\`，蓝色是 \`B = I(:, :, 3)\`。若机房电脑没装 Image Processing Toolbox 用不了 \`rgb2gray\`，一行 \`gray = mean(double(I), 3);\`（沿第 3 维对 R/G/B 求均值）在任何 MATLAB 环境下 100% 通杀！
  2. **\`imshow\` 全白屏灾难**：\`uint8\` 图像范围是 \`0..255\`，但一旦你转成 \`grayDbl = double(I)\`（数值仍是 \`0.0..255.0\`），**直接调 \`imshow(grayDbl)\` 会把所有 $\\ge 1.0$ 的像素全当成纯白（因为 \`imshow\` 对 \`double\` 默认只认 \`[0, 1]\`！）**！解决方法：**传空方括号自动拉伸 \`imshow(grayDbl, [])\`**，或除以 \`255\`，或用 \`imagesc(grayDbl); axis image; colormap(gray);\`！
\`\`\`matlab
raw = imread('fundus_scan.png');
fprintf('Dimensions: %s | Type: %s\n', mat2str(size(raw)), class(raw));

if size(raw, 3) == 3
    greenChan = double(raw(:, :, 2)); % Extract Green channel in double precision
    grayImg   = mean(double(raw), 3); % Toolbox-free RGB -> Grayscale (H x W double)
else
    grayImg   = double(raw);
end

figure;
imshow(grayImg, []);                  % CRITICAL '[]' scales [min, max] -> [black, white]!
title('Grayscale Medical Image (Auto-Scaled)');
\`\`\`
`
  },

  "images:1": {
    english: "ROI cropping & Image (row = y, col = x) vs Plot (x, y) coordinate swap trap!",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Region of Interest (ROI) cropping\`（感兴趣区域裁剪）· \`Origin at top-left (1, 1)\` · \`Row index = vertical y, Column index = horizontal x\`。
- **底层机制彻底讲透（Chapter 10 考场第一大反向陷阱！）**：
  在图像矩阵 \`I\` 中，原点 \`(1, 1)\` 在**左上角**，**第 1 个下标 \`row\` 是从上往下数的竖直 \`y\` 坐标（高度 Height），第 2 个下标 \`col\` 才是从左往右数的水平 \`x\` 坐标（宽度 Width）**！
  - 当你做矩阵切片裁剪 ROI 时：**\`roi = I(y1:y2, x1:x2, :)\`（先写竖直行 \`y\`，后写水平列 \`x\`！）**；
  - 反过来，当你在 \`imshow(I); hold on;\` 上面叠加调用 \`plot(x, y, 'ro')\` 画病灶中心红圈时，**\`plot\` 的第 1 个参数又是水平列 \`col (x)\`、第 2 个参数是竖直行 \`row (y)\`**！做题时务必在草稿纸上写清 \`rows = y, cols = x\`！
\`\`\`matlab
[H, W, ~] = size(grayImg);

% Crop central 50% Region of Interest: ROWS (vertical y) FIRST, COLS (horizontal x) SECOND!
rRange = round(0.25 * H) : round(0.75 * H);
cRange = round(0.25 * W) : round(0.75 * W);
roi    = grayImg(rRange, cRange);

% Mark lesion at (row = 120, col = 200) on full image: plot() takes (col=x, row=y)!
figure; imshow(grayImg, []); hold on;
plot(200, 120, 'r+', 'MarkerSize', 14, 'LineWidth', 2);
hold off;
\`\`\`
`
  },

  "images:2": {
    english: "Binary threshold segmentation masks, foreground area fraction & masked statistics",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`Binary segmentation mask\`（二值逻辑分割掩码：\`logical\` 0/1 矩阵）· \`Band-pass intensity window\` \`(I >= T1) & (I <= T2)\` · \`Foreground pixel count & area fraction\` (\`nnz(mask)\`, \`mean(mask(:))\`)。
- **底层机制彻底讲透**：
  医学图像阈值分割（例如从脑 MRI 切片中分割高信号白质或肿瘤水肿区）的标准四步量化套路：
  1. **生成同尺寸逻辑掩码**：\`mask = (roi >= lowT) & (roi <= highT);\`（类型为 \`logical\`，目标组织像素为 \`1\`，背景为 \`0\`）；
  2. **统计病灶像素面积与占比**：病灶像素总数 \`= nnz(mask)\`（或 \`sum(mask(:))\`）；若已知单个像素物理尺寸 $\\Delta x \\times \\Delta y$（如 $0.5\\text{ mm}\\times 0.5\\text{ mm} = 0.25\\text{ mm}^2$），乘上去即得真实物理面积！面积占比直接写 **\`fraction = nnz(mask) / numel(mask);\`**（等价于 \`mean(mask(:))\`）；
  3. **计算病灶内部的平均灰度值**：**千万别写 \`mean(roi .* mask, 'all')\`**——那会把大片背景的 \`0\` 也算进分母拉低均值！正确写法是直接用逻辑索引把病灶像素挑出来：**\`lesionMean = mean(roi(mask));\`**！
\`\`\`matlab
% Segment hyper-intense tumour tissue with intensity in [140, 250]
mask = (roi >= 140) & (roi <= 250);

numPixels    = nnz(mask);                       % Foreground pixel count
area_mm2     = numPixels * (0.5 * 0.5);         % Physical area if pixel spacing = 0.5 mm
areaFraction = numPixels / numel(mask);         % Proportion of ROI [0..1]
meanInside   = mean(roi(mask));                 % Mean intensity ONLY inside segmented lesion!
maskedImage  = roi .* mask;                     % Background zeroed out, foreground preserved
\`\`\`
`
  },

  "images:3": {
    english: "End-to-end medical image pipeline, uint8/logical export (imwrite) & validation",
    md: `
- **英文核心术语 (\`English Prompt Terms\`)**：\`End-to-end processing pipeline\` · \`Clamping / Normalization before imwrite\` · \`Side-by-side visual QA\`。
- **底层机制彻底讲透**：
  把处理完的图像矩阵用 \`imwrite(outImg, 'result.png')\` 保存成磁盘图片文件时，**\`imwrite\` 和 \`imshow\` 一样有严格的数据类型契约**：
  - 如果 \`outImg\` 是 **\`logical\` 二值掩码**：直接 \`imwrite(mask, 'mask.png')\` 没问题（\`0\` 存黑，\`1\` 存纯白）；
  - 如果 \`outImg\` 是你在 \`0..255\` 范围做完增强/滤波的 **\`double\` 矩阵**：**千万不能直接传给 \`imwrite(outDbl, 'out.png')\`**（\`imwrite\` 对 \`double\` 默认认为 \`[0, 1]\` 是黑白全范围，所有 $>1$ 的像素写进文件全会变成死白！）！保存前必须先裁剪越界值并转回 \`uint8\`：**\`outU8 = uint8(min(max(round(outDbl), 0), 255)); imwrite(outU8, 'out.png');\`**！
\`\`\`matlab
% Contrast-stretched double image -> safe uint8 conversion -> disk export & QA check
lo = min(roi(:)); hi = max(roi(:));
stretchedDbl = 255 * (roi - lo) ./ max(hi - lo, eps);   % Normalised to [0.0, 255.0] double

outU8 = uint8(min(max(round(stretchedDbl), 0), 255));   % Safe clamp & cast to uint8!
imwrite(outU8, 'enhanced_roi.png');

% Reload and verify lossless dimensions & range
checkImg = imread('enhanced_roi.png');
assert(isequal(size(checkImg), size(roi)) && isa(checkImg, 'uint8'));
\`\`\`
`
  }
};
