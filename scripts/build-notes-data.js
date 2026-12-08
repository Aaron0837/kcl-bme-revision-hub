const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const notesDir = path.join(root, 'notes');
const assetsDir = path.join(root, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

const catalog = [
  {
    id: 'anatomy',
    code: '4CCYB010',
    semester: '2026–27 SEM1',
    title: '人体解剖与生理学一等学位全笔记',
    english: 'Introduction to Human Anatomy & Physiology',
    badge: '12月10日 CW3 急用 · 70% 期末',
    examRule: 'CW3 在线限时 30题/30分钟（考 Weeks 7–9）；1月18日期末线下监考 2 小时（70%）。',
    accent: '#b4233c',
    file: '4CCYB010-Anatomy-Physiology-First-Class-Notes.md'
  },
  {
    id: 'programming',
    code: '4CCYB040',
    semester: '2026–27 SEM1',
    title: 'MATLAB 编程开卷机考实战宝典',
    english: 'Computer Programming (MATLAB)',
    badge: '1月27日 60% 官方开卷机考可用',
    examRule: '官方确认开卷机考（Open-Book Lab Exam，2 小时，禁 AI）可直接打开本笔记复制/查阅模板；12月17日 CW3 占 40%。',
    accent: '#4f3cc9',
    file: '4CCYB040-MATLAB-Open-Book-Bible.md'
  },
  {
    id: 'math',
    code: '4CCYB061',
    semester: '2026–27 SEM1',
    title: '生物医学工程数学一等学位全笔记',
    english: 'Mathematics for Biomedical Engineering',
    badge: '含 KEATS 官方样卷 24 题全解',
    examRule: '70% 期末线下闭卷笔试（2 小时：20 道 MCQ + SAQ 选做），仅允许携带 Casio fx-83 / fx-85 计算器。',
    accent: '#0f6a56',
    file: '4CCYB061-Mathematics-First-Class-Notes.md'
  },
  {
    id: 'physics',
    code: '4CCYB050',
    semester: '2026–27 SEM1',
    title: '生物医学工程物理一等学位全笔记',
    english: 'Physics for Biomedical Engineering',
    badge: 'KEATS 2026 全 10 讲 + 习题课真题',
    examRule: '80% 期末线下监考笔试（2 小时），已按 2026–27 KEATS 最新光学、电磁学与原子量子物理讲义完整校准。',
    accent: '#1d4ed8',
    file: '4CCYB050-Physics-First-Class-Notes.md'
  },
  {
    id: 'stats',
    code: '4CCYB090 + SEM2',
    semester: '2026–27 SEM2',
    title: '计算统计开卷宝典与下学期先修导图',
    english: 'Computational Statistics & SEM2 Modules Preview',
    badge: '50% MATLAB 开卷机考 + 50% 笔试',
    examRule: '涵盖 4CCYB090 全 10 章检验决策树与 MATLAB 代码，以及 4CCYB020 电路、4CCYB062 力学、4MBI0001 CAD/PCB 先修。',
    accent: '#9a4d14',
    file: '4CCYB090-Computational-Statistics-And-SEM2-Notes.md'
  }
];

const bundle = catalog.map((item) => {
  const fullPath = path.join(notesDir, item.file);
  const markdown = fs.readFileSync(fullPath, 'utf8');
  return {
    ...item,
    repoPath: 'notes/' + item.file,
    lines: markdown.split(/\r?\n/).length,
    markdown
  };
});

const outJs = 'window.KCL_BME_NOTES = ' + JSON.stringify(bundle) + ';\n';
fs.writeFileSync(path.join(assetsDir, 'notes-data.js'), outJs, 'utf8');
console.log('Generated assets/notes-data.js successfully. Notes count:', bundle.length);
bundle.forEach((b) => console.log(` - ${b.code}: ${b.lines} lines (${b.markdown.length} chars)`));
