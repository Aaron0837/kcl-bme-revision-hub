# 4CCYB040 Computer Programming (MATLAB) — First-Class Bilingual Open-Book Lab Exam Bible (一等学位中英双语开卷机考圣经)

> **Module Code**: `4CCYB040` (`2026–27 SEM1`, 15 Credits)
> **Teaching Team**: Dr. Elsa-Marie Otoo · Prof. Andrew King · Dr. Antonios Pouliopoulos · Dr. Julia Schubert
> **Target Grade**: **First-Class Honours (70%+ / Distinction 90%+)**
> **Assessments**:
> - **`CW3` (40%)**: Biomedical Programming Project — Due **Thu 17 Dec 2026, 16:00**
> - **`CW4` (60%)**: **2-Hour In-Person Timed Open-Book Computer Lab Exam** — **Wed 27 Jan 2027** (Personal notes & static websites **ALLOWED**; ALL AI tools, whole-sentence translators & MATLAB Online Predictive Programming **STRICTLY FORBIDDEN**)

---

## Section 0: English Exam Prompt Decoder & Open-Book Survival Rules (英文机考题干破题词典与考场铁律)

### 0.1 Allowed vs Prohibited Resources (`2026–27 Week 8 Assessment Handout`)
| Allowed in `CW4` Lab Exam (Must remain visible on screen/desk) | Strictly Prohibited (`0` Marks Academic Misconduct) |
| :--- | :--- |
| **This Static Revision Hub & This Open-Book Note** (bookmark or print!) | **Any Generative AI Tool** (ChatGPT, Gemini, Claude, Copilot, etc.) |
| Official KEATS Slides, `2026–27 Lab Manual PDF`, your own `.m` scripts | **MATLAB Online Predictive Programming / AI Code Autocomplete** |
| Built-in MATLAB offline docs (`doc func` / `help func` — fastest!) | Search engines with AI summaries enabled (use `noai.duckduckgo.com` if searching) |
| Single-word English-Chinese dictionary lookup | **Full-sentence / full-question translators**, messaging apps, phones, smart glasses |

### 0.2 Official KCL English Programming Prompt Decoder (英文题干高频指令 $\to$ MATLAB 代码直译表)
Every `CW2` and `CW4` exam question uses standardized British academic English phrases. Use this table during the exam to translate the English prompt directly into bug-free MATLAB syntax:

| Exact English Phrase in KCL Exam Prompt | What It Means (中文精准含义) | Exact MATLAB Code Construct to Write |
| :--- | :--- | :--- |
| *"Write a **function** called `fn` that **takes / accepts** `a` and `b` as **input arguments** and **returns** `y`"* | 编写名为 `fn.m` 的**函数文件**（切勿写成无 `function` 头的脚本！） | `function y = fn(a, b)` saved in **`fn.m`** |
| *"Write a **script** called `q1b.m` that **calls / invokes** your function"* | 编写名为 `q1b.m` 的**主脚本文件**调用上述函数 | Plain `.m` file without `function` keyword at top |
| *"If the second argument `n` is **omitted / not supplied**, it should **default to**..."* | 可选输入参数缺省默认值（必考 `nargin`！） | `if nargin < 2 || isempty(n), n = defaultVal; end` |
| *"**Throw / raise an error** (and terminate) if the input is negative or non-integer"* | 非法输入时主动抛出异常终止（**用 `error()`，绝不是 `disp()`！**） | `if n < 0 \|\| mod(n,1) ~= 0, error('Invalid input'); end` |
| *"Display a **warning** message but continue execution"* | 发出警告但不中断程序 | `warning('Value out of normal physiological range.');` |
| *"**Suppress** command window output"* | 禁止在命令行打印中间结果（末尾加分号！） | End every assignment line with semicolon `;` |
| *"Display / output formatted text to the **Command Window** to **2 decimal places**"* | 按指定小数位数格式化打印到命令行（记得末尾 `\n` 换行！） | `fprintf('Average = %.2f ms\n', avgVal);` |
| *"Perform **element-wise / array** multiplication (division, exponentiation)"* | 逐元素点乘、点除、点幂（非矩阵线性代数乘法！） | `A .* B`, `A ./ B`, `A .^ 2` |
| *"Compute the **matrix product / inner product**"* | 线性代数矩阵乘法（左列数 = 右行数） | `A * B` or `dot(u, v)` |
| *"**Preallocate** the output vector/matrix for efficiency"* | 循环前预先分配固定大小的零矩阵内存 | `out = zeros(1, N);` before `for k = 1:N` |
| *"Load the **comma-separated values** file `data.csv` / **whitespace-delimited** text file `ecg.txt`"* | 读取 CSV 表格或空格分隔纯数值文本文件 | `M = readmatrix('data.csv');` or `x = load('ecg.txt');` |
| *"Save ONLY variables `dQ_i` and `dQ_ii` into a **binary MAT-file** `Energy_transferred.mat`"* | 仅将指定变量保存为 `.mat` 文件（**变量名必须加引号！**） | `save('Energy_transferred.mat', 'dQ_i', 'dQ_ii');` |
| *"**Overlay / superimpose** red vertical lines **on the same axes / figure**"* | 在同一张图上叠加绘制（**绝不能覆盖原波形！**） | `plot(...); hold on; ... hold off;` |
| *"Create a **3-by-1 grid of subplots** (stacked vertically)"* | 创建 3 行 1 列纵向排列的子图面板 | `subplot(3, 1, k);` (`k = 1, 2, 3`) |
| *"Plot a 3D **wireframe mesh** vs **shaded surface** over the domain $[-2\pi, 2\pi]^2$"* | 三维网格线图 `mesh` vs 着色曲面图 `surf` | `[X,Y] = meshgrid(-2*pi:0.1:2*pi); Z = ...; mesh(X,Y,Z);` |
| *"Account for the **removable singularity / indeterminate form** $0/0$ at $x = 0$"* | 修复 `x == 0` 处 `0/0 = NaN` 导致的曲线断口 | `y(x == 0) = limitVal;` |
| *"Extract a **Region of Interest (ROI)** and create a **binary threshold mask**"* | 裁剪感兴趣图像子区域并生成逻辑二值掩码 | `roi = img(r1:r2, c1:c2); mask = roi >= thresh;` |
| *"Verify **divisibility** / check whether `n` is an **even / odd integer**"* | 整除与奇偶性判断（用取模 `mod`） | `mod(n, k) == 0` (even: `mod(n,2)==0`; odd: `mod(n,2)==1`) |
| *"Extract the **decimal digits** of a non-negative integer"* | 提取十进制整数的各位数字 | `mod(n, 10)` and `n = floor(n / 10)` in `while n > 0` |
| *"Design a **Structure Chart**, **Flowchart**, and **Test Stub**"* (`CW3`) | 模块调用层级图（无菱形）vs 算法逻辑流程图 vs 桩函数 | See Chapter 7 full definitions & diagrams below! |

### 0.3 Official Marking Rubric & 120-Minute Exam Clock
- **Official Mark Allocation**: **80–85% Functional Correctness & Edge Cases** (`n=1`, empty `[]`, `NaN`, `< 37` vs `>= 37`, `x==0`) + **10–15% Idiomatic Structure & Exact Filenames** + **5% Comments, Indentation & Naming** (always add a 3-line `% header` and press **`Ctrl + A` $\to$ `Ctrl + I`** before saving!).
- **120-Minute Clock**: `00:00–00:08` Extract download `.zip` to local writable folder (`cd` there; **NEVER edit inside an unextracted Windows ZIP preview!**) $\to$ `00:08–00:40` KEATS MATLAB Grader (unlimited submissions; click `Submit` to inspect hidden test feedback until 100%) $\to$ `00:40–01:48` Multi-file `.m` questions (run `clear; close all;` then re-run every script cleanly from scratch!) $\to$ `01:48–02:00` Zip root folder, upload to KEATS, and **re-download your uploaded `.zip` to verify non-empty `.m` files**!

---

## Section 1: 30-Second Copy-Paste First-Class Templates (考场即拷即用满分模板)

### 1.1 Defensive Function Skeleton (`nargin` + Input Validation + Preallocation)
```matlab
function [outVec, outSum] = processSeries(x, n)
% PROCESSSERIES Compute element-wise series and sum with input validation.
% Inputs:
%   x - numeric vector of samples
%   n - (optional) positive integer count; defaults to numel(x)
% Outputs:
%   outVec - 1 x n double row vector
%   outSum - scalar total

    % 1. Default optional input argument
    if nargin < 2 || isempty(n)
        n = numel(x);
    end

    % 2. Defensive input validation (check prompt: error() vs returning []/NaN)
    if ~isnumeric(x) || isempty(x)
        error('Input x must be a non-empty numeric array.');
    end
    if ~isnumeric(n) || ~isscalar(n) || ~isfinite(n) || n < 1 || mod(n, 1) ~= 0 || n > numel(x)
        error('Input n must be a positive integer not exceeding numel(x).');
    end

    % 3. Preallocate output row vector (O(n) memory efficiency)
    outVec = zeros(1, n);
    for k = 1:n
        outVec(k) = x(k)^2;
    end
    outSum = sum(outVec);
end
```

### 1.2 All-Scenario File I/O Template (`.csv`, `.txt`, `table`, `fopen/fgetl`, `.mat`)
```matlab
%% A. Numeric CSV / TXT with NaN filtering & logical cohort split (brain_volumes.csv pattern)
data = readmatrix('brain_volumes.csv');   % Preferred over legacy csvread()
data = data(all(isfinite(data), 2), :);   % Drop rows containing any NaN or Inf

isPreterm = data(:, 2) < 37;              % Gestational age < 37 weeks
isTerm    = data(:, 2) >= 37;             % Gestational age >= 37 weeks

fprintf('Number of preterm babies: %d\n', sum(isPreterm));
fprintf('Number of term babies: %d\n', sum(isTerm));
fprintf('Average brain volume of preterm babies: %.1f mL\n', mean(data(isPreterm, 3)));
fprintf('Average brain volume of term babies: %.1f mL\n', mean(data(isTerm, 3)));

%% B. Named-column CSV via Table
T = readtable('vitals.csv');
cleanT = T(isfinite(T.Time) & T.Time >= 0 & isfinite(T.HR), :);
writetable(cleanT, 'vitals_clean.csv');

%% C. Low-level line-by-line text parsing (fopen / fgetl / fclose)
fid = fopen('sensor_log.txt', 'r');
if fid == -1
    error('Failed to open sensor_log.txt');
end
vals = [];
while ~feof(fid)
    lineStr = fgetl(fid);
    if ischar(lineStr) && ~isempty(strtrim(lineStr)) && ~startsWith(strtrim(lineStr), '#')
        nums = sscanf(lineStr, '%f');
        if ~isempty(nums)
            vals(end + 1, 1) = nums(1); %#ok<AGROW>
        end
    end
end
fclose(fid);

%% D. Saving specific variables to .mat (QUOTE every variable name!)
save('Energy_transferred.mat', 'dQ_i', 'dQ_ii');
```

---

## Ch 1: Introduction, Variables, Vectors & Matrices (数组内存排布、索引与矩阵/逐元素运算)

### 1.1 Bilingual Terminology & Core Concepts
- **`Workspace` (工作区)** · **`Scalar` ($1\times 1$ 标量)** · **`Row vector` ($1\times N$ 行向量，空格或逗号分隔 `[1, 2, 3]`)** · **`Column vector` ($M\times 1$ 列向量，分号分隔 `[1; 2; 3]`)** · **`Matrix` ($M\times N$ 二维矩阵)**
- **`1-based indexing` (下标从 `1` 起算——MATLAB 绝无 `0` 号下标！)** · **`Subscript indexing` `A(row, col)` (行列双下标索引)** vs **`Linear indexing` `A(k)` (单下标线性索引——严格按列优先 `Column-major order`！)**
- **`Colon operator` `start:step:stop` (冒号生成等差向量)** vs **`linspace(a, b, N)` (生成精确包含 `N` 个等距点的行向量，步长 $\frac{b-a}{N-1}$)**
- **`Matrix multiplication` `*` (线性代数矩阵乘法)** vs **`Element-wise / Array operations` `.*`, `./`, `.^` (逐元素运算)** · **`Hermitian conjugate transpose` `A'` (共轭转置)** vs **`Non-conjugate transpose` `A.'` (纯转置——处理复数信号时必用 `.'`！)**

### 1.2 Memory Layout, Indexing & Dimension Reduction Pitfalls
1. **Column-Major Linear Indexing (`Column-major order`)**:
   In an $M \times N$ matrix `A`, MATLAB stores columns sequentially in memory from top to bottom, left to right. Therefore subscript `(r, c)` ($1 \le r \le M,\ 1 \le c \le N$) maps to linear index:
   $$
   k = r + (c - 1)M \qquad \Longleftrightarrow \qquad \texttt{k = sub2ind(size(A), r, c)}
   $$
   *Example*: If `A = [10, 20, 30; 40, 50, 60]` ($2 \times 3$), then `A(2)` is **`40`** (row 2, col 1!), NOT `20` (`A(3)` is `20`)! And `A(:)` always flattens `A` into a single **$MN \times 1$ column vector** `[10; 40; 20; 50; 30; 60]`.
2. **Slicing, `end`, Deletion & Reshaping**:
   - `A(r, :)` = entire $r$-th row; `A(:, c)` = entire $c$-th column; `A(:, end)` = last column; `A(end:-1:1)` = reversed vector.
   - `A(:, 2) = []` **deletes** column 2 completely (changing matrix dimensions!).
   - `B = reshape(A, p, q)` preserves column-major linear order (`numel(A) == p*q` required). To reshape in row-major order, transpose first: `reshape(A.', q, p).'`.
3. **The 1-Row Matrix Reduction Trap (`sum`, `mean`, `max`, `min`, `std`)**:
   - By default, `max(A)` or `mean(A)` operates along the **first non-singleton dimension**: if `A` is $5\times 4$, `max(A)` returns a $1\times 4$ vector of column maxima; **HOWEVER**, if `A` happens to have only $1$ row ($1\times 4$), `max(A)` collapses the entire row into a **single scalar**!
   - **First-Class Defensive Rule**: ALWAYS specify the dimension explicitly when reducing matrices:
     - Column-wise (collapse down rows, dim 1): `sum(A, 1)`, `mean(A, 1)`, **`max(A, [], 1)`**, **`std(A, 0, 1)`** *(watch the empty `[]` placeholder in `max`/`min` and `0` weight flag in `std`!)*.
     - Row-wise (collapse across columns, dim 2): `sum(A, 2)`, `mean(A, 2)`, **`max(A, [], 2)`**, **`std(A, 0, 2)`**.

---

## Ch 2: Control Flow — Conditional Branching, Logical Indexing & Loops (分支、逻辑索引与循环)

### 2.1 Bilingual Terminology & Operator Precedence
- **`Relational operators` (关系运算符)**: `==` (`equal to`), **`~=` (`not equal to` — NEVER `!=`!)**, `<`, `<=`, `>`, `>=`.
- **`Element-wise logical operators` (数组逐元素逻辑运算符)**: `&` (`AND`), `|` (`OR`), `~` (`NOT` — NEVER `!`!), `xor(A, B)`.
- **`Short-circuit scalar logical operators` (标量短路逻辑运算符)**: `&&` and `||` — **ONLY valid for scalar booleans inside `if` / `while` statements**! Short-circuiting prevents index-out-of-bounds crashes:
  ```matlab
  % SAFE: if k > numel(x), MATLAB stops immediately and NEVER evaluates x(k)!
  if k <= numel(x) && x(k) > 0
      disp('Positive element');
  end
  ```
- **`Logical array / Boolean mask` (逻辑掩码数组)**: Indexing `x(mask)` returns all elements where `mask` is `logical(1)` (`true`), whereas **`find(mask)`** returns their **integer linear indices**!
  - *Speed Tip*: Prefer direct logical indexing `y = x(x > 0)` over `idx = find(x > 0); y = x(idx)` unless you specifically need the sample timestamps/indices (e.g. R-wave peak indices or event start indices).

### 2.2 `if/elseif/else`, `switch/case`, `for` vs `while` Rules
1. **`switch / case / otherwise` Exact Nuance**: Unlike C/Java, MATLAB `switch` **does NOT fall through** (no `break` needed inside `case`!), and matches strings cleanly: `case {'mean', 'average'}` (use a **cell array `{}`** for multiple cases, NEVER `'mean' | 'average'`!).
2. **`for` vs `while` Selection & Loop Pitfalls**:
   - Use `for k = 1:N` when the number of iterations is **known beforehand** (*definite iteration*). **CRITICAL**: Never write `for k = length(v)` — that sets `k` to a single scalar and runs the loop **once**! Always write `for k = 1:length(v)`! Also note that modifying `k` inside a MATLAB `for` loop body is **overwritten** on the next iteration.
   - Use `while condition` when iterating until a convergence tolerance or cumulative threshold is met (*indefinite iteration*, e.g. runner cumulative mileage `< 600` km or Newton/bisection solver `abs(err) > tol`). Always include a safety iteration guard (`iter < maxIter`) during debugging to avoid infinite loops (`Ctrl + C` aborts a stuck loop in Command Window!).

---

## Ch 3: Modular Functions, Scope & Recursion (函数封装、独立工作区与递归)

### 3.1 Function Workspace Isolation & Signature Mechanics
- **Syntax**: `function [out1, out2] = myFunc(in1, in2)` saved in `myFunc.m` (file name MUST match primary function name!).
- **Local Workspace (`Variable Scope`)**: Every function call creates its own private workspace (`Call stack frame`). Variables in the base Command Window / calling script are **invisible** inside `myFunc` unless explicitly passed as input arguments (never use `global` in KCL assessments!).
- **Multiple Outputs Trap**: If a function defines `[a, b] = myFunc(x)` (such as `[maxVal, maxIdx] = max(x)` or `[pks, locs] = findpeaks(ecg)`), calling `res = myFunc(x)` captures **ONLY the first output `out1`**! To ignore the first output and keep only the second, use tilde `~`: `[~, maxIdx] = max(x);`.
- **Variable Argument Counts**: `nargin` = number of inputs supplied by caller; `nargout` = number of outputs requested by caller; **Local helper subfunctions** can be placed below the primary `end` in the same `.m` file and are visible only to functions inside that file.

### 3.2 Recursion (`递归函数`) Three Mandatory Components
Every valid recursive function (e.g., factorial, binary search, merge sort, recursive sequence) MUST contain:
1. **Input Guard**: Reject negative/non-integer inputs (`error(...)`) so recursion cannot miss the base case and hit `Maximum recursion limit reached`!
2. **Base Case (`Stopping condition`)**: Non-recursive return for smallest input(s) (e.g. `if n == 0 || n == 1, f = 1; return; end`).
3. **Recursive Step (`Progress toward base case`)**: Call itself with strictly smaller input (`f = n * myFact(n - 1);`).

---

## Ch 4: Software Testing, Floating-Point Representation & Debugging (单元测试、IEEE-754 浮点精度与调试)

### 4.1 Black-Box vs White-Box Testing & Boundary Equivalence Classes
- **`Syntax error` (语法错误：运行前编辑器红线直接报错，如漏括号/漏单引号)** vs **`Runtime error` (运行时崩溃，如除以零索引越界)** vs **`Logical / Semantic bug` (逻辑错误：程序不报错但算出错误心率/漏掉边界值——最危险！)**
- **`Equivalence partitioning` & `Boundary value analysis` (等价类划分与边界值测试)**: Always test 4 categories with `assert()`:
  1. **Typical valid cases** (`Normal physiological input`);
  2. **Boundary edge cases** (`n = 1`, `x = 0`, exact threshold `age = 37`, single-element array, 1-row matrix);
  3. **Special IEEE values / Empty inputs** (`[]`, `NaN`, `Inf`, all-negative values);
  4. **Invalid inputs** (verify error check triggers properly).

### 4.2 IEEE-754 Double-Precision Floating-Point Trap (`eps`)
- MATLAB stores numbers by default as 64-bit IEEE-754 `double` (1 sign bit, 11 exponent bits, 52 significand/mantissa bits $\implies \approx 15\text{–}17$ significant decimal digits, machine epsilon `eps(1.0)` $= 2^{-52} \approx 2.2204 \times 10^{-16}$).
- Because $0.1_{10}$ and $0.2_{10}$ are infinite repeating fractions in base-2 binary:
  ```matlab
  (0.1 + 0.2) == 0.3               % RETURNS logical 0 (FALSE)! Residual is ~5.55e-17!
  abs((0.1 + 0.2) - 0.3) < 1e-12   % RETURNS logical 1 (TRUE) -> ALWAYS compare floats with tolerance!
  ```
- **Rapid Debugger Commands**: Click line number margin to set red **Breakpoint**, or run **`dbstop if error`** in Command Window so MATLAB pauses automatically right on the crashing line with the local function workspace open for inspection (`dbstep`, `dbcont`, `dbquit`, `dbclear all`).

---

## Ch 5: Data Types, IEEE Special Values, Strings, Cells & Structs (数据类型、ASCII、元胞与结构体)

### 5.1 Numeric Types, Integer Saturation & `NaN` Propagation Rules
| MATLAB Type | Memory per Element | Range / Behaviour | Lethal Exam Trap |
| :--- | :---: | :--- | :--- |
| `double` (default) | **8 bytes** | $\pm 1.8\times 10^{308}$, supports `NaN`, `+-Inf` | **`NaN == NaN` is `false`!** **`NaN ~= NaN` is `true`!** Always use `isnan(x)` or `isfinite(x)`! |
| `single` | **4 bytes** | $\pm 3.4\times 10^{38}$ (~7 decimal digits) | Mixing `double` and `single` downgrades result to `single`! |
| `uint8` (images!) | **1 byte** | Integers **`0` to `255`** ONLY | ** Saturating arithmetic + round-to-nearest division**: `uint8(200)+uint8(100) == 255`; `uint8(50)-uint8(80) == 0`; `uint8(3)/uint8(2) == 2`! Cast `double(img)` BEFORE math! |
| `int16` / `int32` | **2 / 4 bytes** | Signed integers (CT Hounsfield Units use `int16`!) | Also saturates at `intmin` / `intmax` without overflow warning! |
| `logical` | **1 byte** | `0` (`false`) or `1` (`true`) | `mean(mask)` directly equals the **proportion/fraction** of `true` elements! |

### 5.2 Character Vectors (`'char'`), String Arrays (`"string"`), ASCII, Cells (`{}`) & Structs
1. **ASCII Arithmetic & String Comparison**:
   - `'A'..'Z'` = `65..90`; `'a'..'z'` = `97..122` (`'a' - 'A' = 32`); `'0'..'9'` = `48..57`.
   - Convert digit character vector `'5832'` to vector of digits `[5, 8, 3, 2]`: `'5832' - '0'`!
   - **NEVER compare two `'char'` vectors with `s1 == s2`** — if `length(s1) ~= length(s2)`, MATLAB crashes with `Matrix dimensions must agree`! Always use **`strcmp(s1, s2)`** (case-sensitive) or **`strcmpi(s1, s2)`** (case-insensitive)!
   - Single quotes `'abc'` create a $1\times 3$ **character vector**; double quotes `"abc"` create a $1\times 1$ **string scalar** (`["a", "bc"]` concatenates string scalars into a $1\times 2$ string array, whereas `['a', 'bc']` concatenates characters into `'abc'`).
2. **Cell Arrays (`{}`) — Curly Braces vs Smooth Parentheses**:
   - **Content indexing `C{r, c}` (`Curly braces`)**: unboxes and returns the **actual data inside** cell `(r,c)` (e.g., a numeric vector or char string).
   - **Cell slicing `C(r, c)` (`Smooth parentheses`)**: returns a **`1x1 cell` sub-container** (attempting `C(1) + 5` throws `Operator '+' is not supported for operands of type 'cell'`; write `C{1} + 5`!).
3. **Structures (`struct`) & Struct Arrays**:
   - Dot notation `patient(k).id = 101; patient(k).hr = [72, 75, 70];`.
   - Dynamic field names: `fieldName = 'hr'; vals = patient(1).(fieldName);`.
   - Extracting a scalar numeric field across an entire struct array into a vector: **`allIDs = [patient.id];`** (square brackets collect the comma-separated list!). For non-scalar/string fields: **`allNames = {patient.name};`**.


---

## Ch 6: High-Level & Low-Level File Input/Output (高级表格/矩阵读写与底层文件流操作)

### 6.1 Choosing the Right MATLAB File I/O Function in 5 Seconds
| File Format & Structure | Best Read Function | Best Write Function | Critical Exam Detail |
| :--- | :--- | :--- | :--- |
| **Pure numeric `.csv` or `.txt`** (with or without 1 header row) | `M = readmatrix('f.csv')` | `writematrix(M, 'out.csv')` | Missing/text entries become `NaN`; legacy `load('f.txt')` works ONLY if zero header text & uniform columns! |
| **Mixed text + numeric columns `.csv` / `.xlsx`** | `T = readtable('f.csv')` | `writetable(T, 'out.csv')` | Access columns via `T.ColName` or `T{:, 2}`; preserves headers! |
| **Heterogeneous raw CSV into cell array** | `C = readcell('f.csv')` | `writecell(C, 'out.csv')` | Every cell `C{r,c}` holds its native type (`char` or `double`). |
| **MATLAB binary workspace `.mat`** | `S = load('f.mat')` | `save('f.mat', 'v1', 'v2')` | **Assign `S = load(...)` into a struct** (`S.v1`) so you don't silently overwrite local variables; **QUOTE variable names in `save(...)`**! |
| **Irregular custom log / header + data `.txt`** | `fopen` + `fgetl` / `fscanf` / `textscan` + `fclose` | `fopen(..., 'w')` + `fprintf(fid, ...)` + `fclose` | ALWAYS check `if fid == -1, error(...); end` and ALWAYS `fclose(fid)`! |

### 6.2 `fprintf` Format Specifier Cheat-Sheet & Portable Paths
- **Format specifiers**: `%d` or `%i` (signed integer), **`%.2f`** (fixed-point float to 2 decimal places), `%.3e` (scientific notation), `%g` (compact float), `%s` (string / char vector), `%%` (literal `%` sign), `\n` (newline), `\t` (tab).
- **Vectorized `fprintf` Trap**: If `A` is a $2\times 3$ matrix, `fprintf('%d %d %d\n', A)` prints **down columns (column-major!)**, scrambling rows! Always transpose `A.'` when printing row-by-row: **`fprintf('%d %d %.2f\n', A.');`**!
- **Cross-Platform Path Safety**: Never hardcode Windows backslashes `'q1\data.csv'` (breaks on Linux/macOS grading servers where `\d` or `\t` inside `fprintf` can also misbehave!). Always use forward slashes `'q1/data.csv'` or **`fullfile('q1', 'data.csv')`**.

---

## Ch 7: Software Engineering & Program Design (`CW3` 40% 核心：Top-Down, Structure Charts, Flowcharts & Test Stubs)

### 7.1 Four Essential Software Engineering Terms (必考英文概念辨析)
1. **`Top-Down Design / Stepwise Refinement` (自顶向下逐步求精)** vs **`Bottom-Up Implementation` (自底向上构建测试)**:
   - **Top-Down**: Start from the overall biomedical problem specification (e.g., *"Process raw multi-channel EEG, remove artefacts, compute band power, export report"*) and recursively decompose it into high-level sub-tasks (`loadEEG`, `filterArtefacts`, `computePSD`, `plotReport`) before writing low-level math.
   - **Bottom-Up**: Implement and unit-test the smallest lowest-level utility functions first (`bandPower.m`, `detectSpikes.m`) using standalone test scripts, then integrate upward into the main pipeline.
2. **`Structure Chart` (模块结构调用图) vs `Flowchart` (算法执行流程图) — CRITICAL `CW3` Distinction**:
   - **Structure Chart (`Architecture / Hierarchy`)**: Shows **WHAT modules/functions exist**, **WHO calls WHOM**, and **data parameters passed down/up** between functions (`input` / `output` arrows). It does **NOT** show `if/else` diamond boxes or loop execution arrows!
   - **Flowchart (`Control Flow Algorithm`)**: Shows **HOW a single algorithm executes step-by-step over time** using standard symbols: **Oval** (`Start/End`), **Parallelogram** (`Input/Output`), **Rectangle** (`Process/Calculation`), and **Diamond** (`Decision: Yes/No branch` or loop condition).
3. **`Test Stub` (测试桩函数) vs `Test Driver / Harness` (测试驱动脚本)**:
   - **Test Stub**: A temporary dummy version of a **lower-level subfunction** not yet implemented, having the **exact final function signature** `(inputs -> outputs)` and returning small, known synthetic values so the top-level main script can run end-to-end immediately:
     ```matlab
     function [cleanSig, nRemoved] = removeMotionArtefacts_stub(rawSig, fs) %#ok<INUSD>
     % TEST STUB: Returns input unchanged + fixed count so main pipeline can be tested early.
         warning('Using STUB for removeMotionArtefacts');
         cleanSig = rawSig;
         nRemoved = 0;
     end
     ```
   - **Test Driver (`checkPractice.m` / unit test script)**: A top-level script that calls a target low-level function with crafted edge-case inputs and verifies outputs via `assert(abs(actual - expected) < 1e-10)`.
4. **`Separation of Concerns / Modularity` (关注点分离/低耦合高内聚)**: Separate **File I/O**, **Pure Numerical Computation**, and **Plotting/UI** into distinct functions! A pure computation function (`[bpm, rLocs] = computeHeartRate(ecg, dt)`) that neither reads hard-coded filenames nor opens figure windows is 10x easier to unit-test in MATLAB Grader!

---

## Ch 8: 2D/3D Scientific Data Visualisation (多子图、峰值标注、`meshgrid` 三维曲面与医学伪彩图)

### 8.1 First-Class Figure Checklist (Every Plot in `CW3` & `CW4` Must Have These!)
1. **Explicit `figure;`** so you don't overwrite a previous question's plot!
2. **Axis Labels WITH Physical Units**: `xlabel('Time (ms)', 'FontSize', 12); ylabel('ECG Potential (mV)', 'FontSize', 12);` (and `zlabel(...)` for 3D!).
3. **Descriptive Title & Legend**: `title(...)`, `legend('Raw ECG', 'Detected R-Peaks', 'Location', 'best')`.
4. **`hold on` BEFORE overlays, `hold off` AFTER overlays**!

### 8.2 `meshgrid` Dimensions, `mesh` vs `surf`, and Removable Singularity Patching
1. **`meshgrid(xvec, yvec)` Dimension Rule**:
   If `length(xvec) = Nx` (e.g. `3`) and `length(yvec) = Ny` (e.g. `2`), `[X, Y] = meshgrid(xvec, yvec)` produces matrices of size **`Ny × Nx` (`2 × 3`)** — rows vary `y`, columns vary `x`!
   ```matlab
   [X, Y] = meshgrid(-2*pi : 0.1 : 2*pi, -2*pi : 0.1 : 2*pi);
   Z = sin(X) .* cos(Y);       % MUST use .* ./ .^ on 2D grid matrices!
   figure;
   mesh(X, Y, Z);              % Wireframe mesh (use surf(X,Y,Z) if "shaded surface" requested)
   xlabel('x'); ylabel('y'); zlabel('z');
   title('3D Surface z = sin(x)cos(y)');
   colorbar;
   ```
2. **Patching $0/0 = \text{NaN}$ Removable Singularities (`sinc` pattern)**:
   When plotting $f(x, a) = \frac{\sin(a\pi x)}{\pi x}$ over `x = -2*pi : 0.01 : 2*pi` or `linspace(-2*pi, 2*pi, 1001)`, at $x = 0$ MATLAB evaluates `0 / 0 = NaN` and leaves a visible gap at the peak! By L'Hôpital's rule $\lim_{x\to 0}\frac{\sin(a\pi x)}{\pi x} = a$, always patch with logical tolerance:
   ```matlab
   y = sin(a * pi * x) ./ (pi * x);
   y(abs(x) < 1e-12) = a;      % Handles BOTH exact x==0 AND floating-point step drift (~1e-16)!
   ```

---

## Ch 9: Computational Complexity (`Big-O`), Memory Profiling & Dynamic Programming (算法效率与动态规划)

### 9.1 Time Complexity (`Big-O`), Benchmarking (`tic/toc` vs `timeit`) & Preallocation
| Complexity Class | Typical MATLAB Pattern | Scaling when $N \to 10N$ |
| :--- | :--- | :--- |
| **$O(1)$ (`Constant`)** | Direct array indexing `A(r,c)`, arithmetic formula `n*(n+1)/2` | $\times 1$ (unchanged) |
| **$O(\log N)$ (`Logarithmic`)** | **Binary Search (`二分查找`)** on a sorted array (halving search interval each step) | $+3.3$ steps only |
| **$O(N)$ (`Linear`)** | Single `for` loop with **preallocated** array, `sum(x)`, `max(x)`, bottom-up Fibonacci | $\times 10$ time |
| **$O(N \log N)$ (`Linearithmic`)** | Built-in `sort(x)` (QuickSort/MergeSort), `fft(x)` | $\approx \times 13$ time |
| **$O(N^2)$ (`Quadratic`)** | Nested double `for` loop, Bubble/Insertion sort, **OR un-preallocated `x(end+1)=v` inside a single loop!** | **$\times 100$ time!** |
| **$O(2^N)$ / $O(4^N)$ (`Exponential`)** | Naive un-memoized recursive Fibonacci $F(n)=F(n-1)+F(n-2)$ or Catalan numbers | **Freezes MATLAB for $N \ge 35$!** |

- **Why `arr = [arr, val]` inside a `for k = 1:N` loop is $O(N^2)$**: At step $k$, MATLAB allocates a brand-new block of size $k$, copies all $k-1$ old elements over, and appends 1 element: total copies $= \sum_{k=1}^N (k-1) = \frac{N(N-1)}{2} = O(N^2)$! Preallocating `arr = zeros(1, N);` reduces total writes to $N = O(N)$.
- **Timing Best Practice**: Separate computation from `plot()` calls! For fast functions ($< 0.1\text{ s}$), **`t = timeit(@() myFunc(x))`** is superior to a single `tic; myFunc(x); toc;` because `timeit` warms up JIT compilation and takes the median across multiple runs. Check memory footprint via `S = whos('A'); S.bytes`.

### 9.2 Step-by-Step Dynamic Programming (`DP`) Walkthroughs: Fibonacci & Catalan Numbers
Whenever a recursive recurrence exhibits **Overlapping Subproblems (`重叠子问题`)**, replace naive recursion with either **Top-Down Memoization (`记忆化递归`)** or **Bottom-Up Tabulation (`自底向上填表 DP`)**! Remember **MATLAB 1-Based Indexing Offset**: store state $0$ at `dp(1)` and state $k$ at **`dp(k + 1)`**!

```matlab
%% 1. Bottom-Up Tabulation for Catalan Numbers: C_0 = 1, C_m = sum_{i=0}^{m-1} C_i * C_{m-1-i}
% Hand-trace check: C_0=1, C_1=1, C_2=2, C_3=5, C_4=14, C_5=42 (Time: O(n^2), Space: O(n))
function C = catalanDP(n)
    if n < 0 || mod(n, 1) ~= 0
        error('n must be a non-negative integer.');
    end
    dp = zeros(1, n + 1);           % dp(k+1) holds C_k
    dp(1) = 1;                      % Base case: C_0 = 1
    for m = 1:n
        acc = 0;
        for i = 0:(m - 1)
            acc = acc + dp(i + 1) * dp((m - 1 - i) + 1);
        end
        dp(m + 1) = acc;
    end
    C = dp(n + 1);
end

%% 2. Iterative Binary Search on Sorted Ascending Vector: O(log N)
function idx = binarySearch(sortedVec, target)
    low = 1;
    high = numel(sortedVec);
    idx = -1;                       % Return -1 (or []) if target not found
    while low <= high
        mid = floor((low + high) / 2);
        if abs(sortedVec(mid) - target) < 1e-12
            idx = mid;
            return;
        elseif sortedVec(mid) < target
            low = mid + 1;          % Search right half
        else
            high = mid - 1;         % Search left half
        end
    end
end
```

---

## Ch 10: Biomedical Image Processing, RGB Channels & ROI Segmentation (医学图像矩阵与区域分割)

### 10.1 Image Coordinate Convention & Data-Type Scaling Traps
1. **Pixel Matrix `(row, col)` vs Cartesian `(x, y)` Trap**:
   - An image loaded via `I = imread('scan.png')` has size `H × W` (grayscale) or `H × W × 3` (truecolor RGB: `I(:,:,1)` = Red, `I(:,:,2)` = Green, `I(:,:,3)` = Blue).
   - **Row index `r` ($1 \dots H$)** runs **vertically DOWNWARD from top-left** (`y`-axis!); **Column index `c` ($1 \dots W$)** runs **horizontally RIGHTWARD** (`x`-axis!).
   - If an exam question says *"crop the rectangular Region of Interest spanning horizontal $x \in [60, 200]$ and vertical $y \in [50, 180]$"*, you MUST index **`roi = I(50:180, 60:200, :)`** (`rows = y` FIRST, `cols = x` SECOND!).
2. **`imshow` vs `imagesc` Display Range Trap**:
   - For `uint8` images, `imshow(I)` maps `[0, 255]` to `[black, white]`.
   - Once you convert `I_dbl = double(I)` for math (`0.0` to `255.0`), **`imshow(I_dbl)` expects `[0.0, 1.0]` and renders every pixel $\ge 1$ as pure saturated WHITE!**
   - **Safe Display Idioms**: Either pass auto-range **`imshow(I_dbl, [])`**, normalize `I_dbl / 255`, OR use **`imagesc(I_dbl, [vmin, vmax]); axis image; colormap(gray); colorbar;`** (`axis image` locks square 1:1 pixel aspect ratio and fits tight axes!).

### 10.2 Complete Medical Image Segmentation & Masked Intensity Statistics Pipeline
```matlab
rawImg = imread('brain_mri.png');
if ndims(rawImg) == 3
    grayImg = mean(double(rawImg), 3);    % Toolbox-free RGB->grayscale in double precision!
else
    grayImg = double(rawImg);
end

% 1. Crop ROI (rows y1:y2, cols x1:x2) & apply intensity threshold segmentation
roi  = grayImg(40:220, 50:230);
mask = (roi >= 110) & (roi <= 240);       % Binary logical mask of target tissue

% 2. Quantitative ROI biomarkers
pixelArea     = nnz(mask);                % Count of segmented tissue pixels
areaFraction  = mean(mask(:));            % Fraction of ROI occupied by tissue (0..1)
meanIntensity = mean(roi(mask));          % Mean intensity ONLY inside segmented mask!
sdIntensity   = std(roi(mask));

% 3. Zero-out background while keeping foreground intensities
segmentedROI = roi .* mask;               % Logical mask promotes cleanly in .* with double

figure;
subplot(1, 3, 1); imagesc(roi, [0 255]); axis image; colormap(gray); colorbar; title('Original ROI');
subplot(1, 3, 2); imagesc(mask, [0 1]);  axis image; colormap(gray); title('Tissue Mask');
subplot(1, 3, 3); imagesc(segmentedROI, [0 255]); axis image; colormap(gray); title('Segmented Tissue');
```

---

## Section 11: Official KCL Past Papers & 2026–27 Coursework Verbatim English Walkthroughs (历年机考真题与官方参考包全解)

### 11.1 Official 2026–27 `Coursework 2` Timed Open-Book Practical Exam (Full Marking Scheme Solutions)
1. **Q1 (MATLAB Grader, 20 marks)** — *Write a function `vandermondeMatrix(x, n)` that accepts a vector `x` of length $m$ and an optional integer `n`, returning the $m \times n$ matrix whose $j$-th column is $x^{j-1}$ ($j = 1, \dots, n$). If `n` is omitted, return an $m \times m$ square matrix.*
   ```matlab
   function V = vandermondeMatrix(x, n)
   % VANDERMONDEMATRIX Construct m x n Vandermonde matrix V(:, j) = x.^(j-1).
       x = x(:);                       % Force m x 1 column vector (handles both row & col x!)
       m = numel(x);
       if nargin < 2 || isempty(n)
           n = m;                      % Default to square m x m matrix when n omitted
       end
       if ~isscalar(n) || n < 1 || mod(n, 1) ~= 0
           error('Column count n must be a positive integer.');
       end
       V = ones(m, n);                 % Column 1 is already x.^0 = 1
       for col = 2:n
           V(:, col) = x .^ (col - 1);
       end
   end
   ```
2. **Q2(a) (20 marks)** — *Write a function `K_to_F.m` converting temperature from Kelvin to Fahrenheit $T_F = (T_K - 273.15)\times\frac{9}{5} + 32$, throwing an error if $T_K < 0\text{ K}$. Write a script that converts `300` K and prints `"[input] Kelvin is equal to [output] Fahrenheit"`.*
   ```matlab
   %% File 1: K_to_F.m
   function temp_F = K_to_F(temp_K)
   % K_TO_F Convert temperature in Kelvin to Fahrenheit with absolute-zero check.
       if any(temp_K < 0)
           error('Invalid temperature: Kelvin temperature cannot be negative (< 0 K).');
       end
       temp_F = (temp_K - 273.15) * 9 / 5 + 32;
   end

   %% File 2: q2a.m
   temp_K = 300;
   temp_F = K_to_F(temp_K);
   disp([num2str(temp_K), ' Kelvin is equal to ', num2str(temp_F), ' Fahrenheit']);
   ```
3. **Q2(b) (15 marks)** — *Using $\Delta Q = m c \Delta T$ for water ($c = 4.2\times 10^3\text{ J kg}^{-1}\ ^\circ\text{C}^{-1}$), compute heat transferred for: (i) `m = 500 g` and $\Delta T$ from $0^\circ\text{C}$ to $100^\circ\text{C}$ in steps of $5^\circ\text{C}$ (`dQ_i`); (ii) $\Delta T = 40^\circ\text{C}$ and `m` from `100 g` to `5 kg` in steps of `200 g` (`dQ_ii`). Save ONLY `dQ_i` and `dQ_ii` to `Energy_transferred.mat`.*
   ```matlab
   c_water = 4.2e3;                    % Specific heat capacity in J / (kg * degC)
   dQ_i    = 0.5 * c_water * (0 : 5 : 100);          % 500 g = 0.5 kg!
   dQ_ii   = (0.1 : 0.2 : 5.0) * c_water * 40;       % 100g:200g:5kg -> 0.1:0.2:5.0 kg!
   save('Energy_transferred.mat', 'dQ_i', 'dQ_ii');  % MUST quote variable names!
   ```

---

### MATLAB 幂次矩阵的逐列构造

令输入 x 有 m 个元素，输出 V 有 m 行 n 列。固定第 j 列后，每个元素都使用同一指数 j−1。先用 x(:) 把输入转成列向量，再写入预分配的列。

<!-- kcl-unit
{
  "slug": "vandermonde-columns",
  "title": "MATLAB 幂次矩阵的逐列构造",
  "summary": "把列号映射为指数，使用逐元素乘方构造测试矩阵。",
  "objectives": [
    "能写出各列的数值",
    "能处理省略列数的情形",
    "能用边界输入验证实现"
  ],
  "prerequisites": [
    "MATLAB 从 1 开始编号",
    "列向量与逐元素运算"
  ],
  "theory": "令输入 x 有 m 个元素，输出 V 有 m 行 n 列。固定第 j 列后，每个元素都使用同一指数 j−1。先用 x(:) 把输入转成列向量，再写入预分配的列。",
  "derivation": [
    {
      "step": "1",
      "text": "第 1 列使用指数 0，各元素为 1。",
      "latex": "V_{i1}=x_i^0=1"
    },
    {
      "step": "2",
      "text": "向右移动一列时，把指数加 1。",
      "latex": "V_{i,j+1}=x_i V_{ij}"
    },
    {
      "step": "3",
      "text": "从第 1 列开始重复此规则，第 j 列对应 j−1 次幂。",
      "latex": "V_{ij}=x_i^{j-1}"
    }
  ],
  "formulas": [
    {
      "latex": "V_{ij}=x_i^{j-1}",
      "symbols": [
        {
          "s": "V",
          "m": "输出矩阵",
          "u": "本练习无量纲"
        },
        {
          "s": "xᵢ",
          "m": "输入第 i 个数",
          "u": "1"
        },
        {
          "s": "i, j",
          "m": "行、列下标",
          "u": "1"
        },
        {
          "s": "m, n",
          "m": "行数、列数",
          "u": "1"
        }
      ],
      "conditions": "x 为数值向量，n 为正整数。第 1 列约定全为 1。"
    }
  ],
  "worked": [
    {
      "level": "worked",
      "prompt": "x=[2,3]，n=3。求 V。",
      "steps": [
        "x(:) 给出两行一列。",
        "指数依次为 0、1、2。各列为 [1;1]、[2;3]、[4;9]。"
      ],
      "code": "x = [2,3]; n = 3;\nx = x(:);\nV = zeros(numel(x),n);\nfor j = 1:n\n    V(:,j) = x.^(j-1);\nend",
      "lang": "matlab",
      "answer": "V = [1 2 4; 1 3 9]。"
    },
    {
      "level": "faded",
      "prompt": "若省略 n 时取 n=m，x=[−2,4]。求 V。",
      "givenSteps": [
        "m=2，仅构造指数 0 和 1 两列。"
      ],
      "answer": "[1 −2; 1 4]。"
    },
    {
      "level": "solo",
      "prompt": "x=[0,−1,2]，n=4。输出中第 2 行第 4 列是多少？",
      "hint": "行号选择输入元素，列号决定指数。",
      "answer": "(−1)³ = −1。"
    }
  ],
  "pitfalls": [
    {
      "trap": "写成 x^(j−1)",
      "why": "矩阵幂与逐元素运算使用不同操作符",
      "fix": "对列向量用 x.^(j−1)。"
    }
  ],
  "examMap": [
    {
      "paper": "4CCYB040 Coursework 2 · 2026–27",
      "questionId": "Q1 · MATLAB Grader",
      "note": "源笔记 11.1 收录函数要求。",
      "source": "official"
    }
  ],
  "selfCheck": [
    {
      "q": "四个输入数，n=1，输出是什么形状和内容？",
      "answer": "4×1，全为 1。",
      "difficulty": 1
    }
  ],
  "related": [
    "4CCYB040.c-1-p-1-2"
  ],
  "badge": "核心考点",
  "source": "inferred",
  "lastVerified": "2026-12-12"
}
-->

### 11.2 Official `CW4` Past Exam Paper A (`2018–19` 2-Hour Lab Exam — Full Solutions)
1. **Question 1 (20 marks): Debugging `q1.m` & `ecg_process.m` (Sampling interval $\Delta t = 20\text{ ms}$)**
   - *English Prompt*: *"The supplied files `q1.m` and `ecg_process.m` are intended to load `ecg.txt`, detect R-wave peaks, print average beat interval (`893.33ms`) and heart rate (`67.16 beats per minute`), and overlay red vertical lines at each detected R-wave peak. Find and fix all syntax and logical errors."*
   - **All 5+1 Bugs & Complete Corrected Files**:
     1. `load(ecg.txt)` $\to$ missing quotes around filename: **`load('ecg.txt')`**;
     2. `fprintf('Average heart beat = %.2fms\n')` $\to$ missing variable argument **`av_beat`**;
     3. Missing **`hold on;`** after `plot(ecg_data)` (vertical lines wiped out the ECG waveform!);
     4. `for i = length(peaks)` $\to$ missing `1:`, only plotted the last peak! Fix: **`for i = 1:length(peaks)`**;
     5. **Biomedical Signal Logic Bug in `ecg_process.m`**: Raw `findpeaks(ecg_data)` picked up small P-waves and T-waves ($< 0.2\text{ mV}$) in addition to tall R-waves ($\approx 0.9\text{ mV}$), tripling the beat count! Filtering **`peak_locations = peak_locations(peak_values > 0.5);`** isolates true R-waves and yields exactly `893.33ms` and `67.16 beats per minute`!
   ```matlab
   %% Corrected File 1: ecg_process.m
   function [peaks, av_beat, bpm] = ecg_process(ecg_data, sample_interval_ms)
   % ECG_PROCESS Detect R-wave peaks (> 0.5 mV) and compute RR interval & heart rate.
       [peak_values, peak_locations] = findpeaks(ecg_data);
       peaks   = peak_locations(peak_values > 0.5);          % Filter out P & T waves!
       rr_ms   = diff(peaks) * sample_interval_ms;           % Inter-beat intervals in ms
       av_beat = mean(rr_ms);
       bpm     = 60000 / av_beat;                            % 60,000 ms per minute
   end

   %% Corrected File 2: q1.m
   ecg_data = load('ecg.txt');
   [peaks, av_beat, bpm] = ecg_process(ecg_data, 20);
   fprintf('Average heart beat = %.2fms\n', av_beat);
   fprintf('Heart rate = %.2f beats per minute\n', bpm);

   figure;
   plot(ecg_data, '-b');
   hold on;
   for i = 1:length(peaks)
       plot([peaks(i), peaks(i)], [-0.4, 1.0], '-r');
   end
   hold off;
   xlabel('Sample index');
   ylabel('ECG Amplitude (mV)');
   title('ECG Signal with Detected R-Wave Peaks');
   legend('ECG', 'Peaks');
   ```
2. **Question 2 (30 marks): Parameterised Sinc Function `plot_sinc.m` & `q2.m`**
   - *English Prompt*: *"Write a function `plot_sinc(a)` that plots $f(a, x) = \frac{\sin(a\pi x)}{\pi x}$ for $x \in [-2\pi, 2\pi]$ with step $0.01$, handling $x = 0$ properly, and write a script `q2.m` creating a $3\times 1$ vertical subplot figure for $a = 1, 2, 4$."*
   ```matlab
   %% File 1: plot_sinc.m
   function plot_sinc(a)
   % PLOT_SINC Plot f(a,x) = sin(a*pi*x)/(pi*x) on [-2*pi, 2*pi] with x=0 limit patched.
       x = -2*pi : 0.01 : 2*pi;
       y = sin(a * pi * x) ./ (pi * x);
       y(abs(x) < 1e-12) = a;              % Limit as x -> 0 is a
       plot(x, y, 'LineWidth', 1.2);
       xlabel('x', 'FontSize', 12);
       ylabel('f(a,x)', 'FontSize', 12);
       title(['a=', num2str(a)], 'FontSize', 12);
       grid on;
   end

   %% File 2: q2.m
   a_vals = [1, 2, 4];
   figure;
   for k = 1:numel(a_vals)
       subplot(3, 1, k);
       plot_sinc(a_vals(k));
   end
   ```
3. **Question 3 (30 marks): Neonatal Brain MRI Cohort Analysis (`brain_volumes.csv`)** — Complete solution given in **Section 1.2 Part A** (`< 37` preterm vs `>= 37` term, `%d` counts and `%.1f` mL averages).

---

### 11.3 Official `CW4` Past Exam Paper B (`2017–18` 2-Hour Lab Exam — Full Solutions)
```matlab
%% Q1(a): arithseries.m — Sum of first n terms of arithmetic progression: (n/2)*(2*a + (n-1)*d)
function S = arithseries(a, d, n)
    if ~isscalar(n) || n < 1 || mod(n, 1) ~= 0
        error('n must be a positive integer.');
    end
    S = (n / 2) * (2 * a + (n - 1) * d);
end

%% Q1(b): q1b.m — Runner starts at 10 km/week, adds 2 km/week until cumulative total >= 600 km
a = 10; d = 2; target = 600;
week = 1;
while arithseries(a, d, week) < target
    fprintf('Week %d: %d km (Cumulative: %d km)\n', week, a + (week-1)*d, arithseries(a, d, week));
    week = week + 1;
end
% Print the final qualifying week (Week 19 -> 46 km, Cumulative = 608 km >= 600 km)
totalDist = arithseries(a, d, week);
fprintf('Week %d: %d km (Cumulative: %d km)\n', week, a + (week-1)*d, totalDist);
fprintf('Target reached in %d weeks with total distance %d km.\n', week, totalDist);

%% Q3: q3.m & sum_of_digits.m — Find all Dudeney numbers <= 27^3 (cube root == sum of decimal digits)
% Integer-root loop avoids ALL floating-point cube-root rounding errors!
% Exact 7 outputs: 0, 1, 512, 4913, 5832, 17576, 19683
for root = 0:27
    candidate = root^3;
    digitSum  = sum(num2str(candidate) - '0');
    if digitSum == root
        fprintf('%d is a Dudeney number (sum of digits = %d, %d^3 = %d)\n', ...
            candidate, digitSum, root, candidate);
    end
end
```

---

## Section 12: Emergency MATLAB Error Message Decoder (考场报错英文原文 5 秒急救表)

| Exact English MATLAB Error / Symptom | Root Cause (99% 真实原因) | 5-Second Fix |
| :--- | :--- | :--- |
| `Incorrect dimensions for matrix multiplication. Check that the number of columns in the first matrix matches...` | Used `*`, `/`, or `^` on same-size vectors/grids instead of element-wise operators | Change to **`.*`**, **`./`**, or **`.^`** |
| `Index in position 1 is invalid. Array indices must be positive integers or logical values.` | Indexed with `0` (e.g. `dp(0)`), negative number, `NaN`, or non-integer float | Shift 0-based math by **`+ 1`** (`dp(k+1)`), wrap computed index in `round(...)` |
| `Index exceeds the number of array elements. Index must not exceed N.` | Loop ran to `N` on an array of length `N-1` (such as `diff(x)`!) or swapped row/col sizes | Loop `1:numel(arr)` or check `size(A,1)` vs `size(A,2)` |
| `Output argument "y" (and possibly others) not assigned a value in the execution with "fn" function.` | One `if/else` branch returned early without assigning `y`, or typo in output variable name | Initialize default output at top of function & check spelling/case |
| `Unrecognized function or variable 'ecg'.` | Forgot single quotes around filename or variable name in `load(ecg.txt)` / `save(f.mat, x)` | Quote strings: **`load('ecg.txt')`**, **`save('f.mat', 'x')`** |
| `Operator '+' is not supported for operands of type 'cell'.` | Used smooth parentheses `C(i)` instead of curly braces `C{i}` on a cell array | Unbox cell contents with **`C{i}`** (or `cell2mat`) |
| Numeric summary (`mean`, `sum`, `std`) suddenly returns `NaN` | At least one `NaN` (`0/0` or blank CSV cell) poisoned the entire calculation | Filter `x = x(isfinite(x))` or pass **`'omitnan'`** (`mean(x, 'omitnan')`) |
| Figure shows only ONE red line or overwrites previous curve | Forgot `hold on;` before loop OR wrote `for i = length(p)` instead of `1:length(p)` | Put **`hold on;`** after main `plot` and check **`for i = 1:length(p)`** |
| Image subtraction clips negatives to `0` / addition saturates at `255` / `imshow` turns all-white | Arithmetic performed directly on `uint8`, or `imshow` called on `0..255` `double` | Cast **`double(img)`** before math; display with **`imshow(img, [])`** or `imagesc` |
