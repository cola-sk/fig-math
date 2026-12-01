import type { MathLesson } from "../../types/lesson";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const remainderCrtLesson: MathLesson = {
  id: "remainder-crt",
  chapterId: "grade5-remainder-crt",
  chapterTitle: "余数与同余（中国剩余定理）",
  grade: 5,
  gradeLabel: "五年级",
  weekLabel: "思维第 4 讲",
  title: "余数与同余（带余分组与中国剩余定理）",
  summary:
    "沿着“余数思维线”，从同余、缺同余、商与余数变化，一步步登上中国古代数学明珠——中国剩余定理（物不知数）！",
  engine: "combo-visual",
  keywords: ["余数", "同余", "缺同余", "中国剩余定理", "物不知数", "逐步满足法"],
  editionMappings: EDITION_MAPPINGS["remainder-crt"],
  variants: [
    {
      id: "same-remainder-lcm",
      modeLabel: "基础母题 · 同余问题（余数相同）",
      bookPart: "A版",
      tier: "base",
      title: "除以 4 余 1、除以 6 也余 1：大于 1 的最小正整数是几？",
      subtitle: "把多出来的 1 拿掉，剩下的数既能被 4 整除又能被 6 整除，正好是公倍数！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "有一盒彩珠（超过 1 颗），4 颗一数多 1 颗，6 颗一数也多 1 颗。这盒彩珠最少有多少颗？",
        formulas: [
          { id: "f1", latex: "\\operatorname{lcm}(4, 6) = 12", comment: "去掉多出的 1 颗后，必须是 4 和 6 的最小公倍数" },
          { id: "f2", latex: "\\text{最少彩珠} = 12 + 1 = 13\\text{（颗）}", comment: "把刚才拿走的 1 颗加回来" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题列数",
            title: "4 颗一数余 1，6 颗一数也余 1，最小公共数藏在哪？",
            narration:
              "我们把两条数轴并排摆出来：第一排是“除以 4 余 1”的数，第二排是“除以 6 余 1”的数。先观察一下：为什么两个条件都刚好“多出 1 颗”？如果先把多出来的 1 颗偷偷拿走，剩下的彩珠会怎样？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "两个条件", value: "÷4 余 1 且 ÷6 余 1" },
              { label: "最少彩珠(>1)", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "并排筛选：先列出大于 1 的候选数，找同时亮灯的最小数",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "÷4 余 1", divisor: 4, remainder: 1, candidates: [5, 9, 13, 17, 21, 25], active: true },
                  { label: "÷6 余 1", divisor: 6, remainder: 1, candidates: [7, 13, 19, 25, 31], active: true },
                ],
              },
            },
          },
          {
            step: 2,
            tag: "拿走余数",
            title: "拿走多出的 1 颗后，剩下的数既是 4 的倍数又是 6 的倍数！",
            narration:
              "太巧妙了！把那 1 颗多出来的彩珠先放旁边，剩下的彩珠 4 颗一数正好分完，6 颗一数也正好分完！那 4 和 6 的最小公倍数是多少？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "转化思路", value: "拿走 1 颗 → 整除 4 和 6" },
              { label: "lcm(4, 6)", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "4 和 6 的最小公倍数是多少？",
              options: ["10", "12", "24"],
              correctIndex: 1,
              feedbackCorrect: "答对了！12 = 4 × 3 = 6 × 2，是最先对齐的最小公倍数！",
              feedbackWrong: "24 虽然是公倍数但不是最小的，再看看 4×3 和 6×2！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "去掉余数 1 后，剩下的数 = lcm(4, 6) = ?",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "4 的倍数", divisor: 4, remainder: 0, candidates: [4, 8, 12, 16, 20, 24], active: true },
                  { label: "6 的倍数", divisor: 6, remainder: 0, candidates: [6, 12, 18, 24, 30], active: true },
                ],
              },
            },
          },
          {
            step: 3,
            tag: "放回余数",
            title: "最小公倍数是 12，把刚才拿走的 1 颗放回来是多少？",
            narration:
              "剩下的彩珠最少 12 颗，现在把放到旁边的 1 颗加回来！同时对照上面的并排候选数，第一个两排同时亮灯的数是多少？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "最小公倍数", value: "12", tone: "teal" },
              { label: "最少彩珠", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "大于 1、且除以 4 余 1、除以 6 余 1 的最小正整数是多少？",
              options: ["11", "13", "25"],
              correctIndex: 1,
              feedbackCorrect: "全对！12 + 1 = 13 颗！下一个满足条件的数是 13 + 12 = 25！",
              feedbackWrong: "12 能同时整除 4 和 6，要想都余 1，得加上 1 哦！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "12 + 1 = ? 在两条候选数轴上同时亮灯！",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "÷4 余 1", divisor: 4, remainder: 1, candidates: [5, 9, 13, 17, 21, 25], active: true },
                  { label: "÷6 余 1", divisor: 6, remainder: 1, candidates: [7, 13, 19, 25, 31], active: true },
                ],
              },
            },
          },
          {
            step: 4,
            tag: "通解规律",
            title: "13 之后，每隔 12 就会再出现一个满足条件的数！",
            narration:
              "看候选表：13、25、37、49……它们都是“12 的倍数 + 1”！验算 13：13 ÷ 4 = 3 余 1，13 ÷ 6 = 2 余 1，分毫不差！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "最小答案(>1)", value: "13 颗", tone: "coral" },
              { label: "递推步长", value: "+12 (公倍数)", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "13 在两条数轴上同时亮红灯 ✓",
              remainderSpec: {
                hideAnswer: false,
                matchedValue: 13,
                conditions: [
                  { label: "÷4 余 1", divisor: 4, remainder: 1, candidates: [5, 9, 13, 17, 21, 25], active: true },
                  { label: "÷6 余 1", divisor: 6, remainder: 1, candidates: [7, 13, 19, 25, 31], active: true },
                ],
              },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：这盒彩珠最少有 13 颗！",
            narration:
              "余数完全相同时叫“同余”，口诀超级好记——公倍数加余数！",
            tipTitle: "同余问题口诀",
            tipBody: "余同加余：几个除数余数相同，最小公倍数加上这个余数！（相关母题：二年级周期规律、四年级最小公倍数）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "公倍数 + 余", value: "12 + 1", tone: "teal" },
              { label: "最少彩珠", value: "13 颗", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "lcm(4, 6) + 1 = 13 颗 ✓",
              remainderSpec: {
                hideAnswer: false,
                matchedValue: 13,
                conditions: [
                  { label: "÷4 余 1", divisor: 4, remainder: 1, candidates: [5, 9, 13, 17, 21, 25], active: true },
                  { label: "÷6 余 1", divisor: 6, remainder: 1, candidates: [7, 13, 19, 25, 31], active: true },
                ],
              },
            },
          },
        ],
      }),
    },
    {
      id: "same-deficit-lcm",
      modeLabel: "经典变式 · 藏条件 · 缺同余（补齐差额整除）",
      bookPart: "A版",
      tier: "standard",
      title: "÷4 余 3、÷5 余 4、÷6 余 5：余数全不同，秘密藏在哪？",
      subtitle: "表面看余数是 3、4、5 互不相同，换个角度看——每个条件都刚好“差 1 个补满”！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一个正整数，除以 4 余 3，除以 5 余 4，除以 6 余 5。满足条件的最小正整数是多少？",
        formulas: [
          { id: "f1", latex: "4 - 3 = 1，\\quad 5 - 4 = 1，\\quad 6 - 5 = 1", comment: "三个条件虽然余数不同，但“缺额”全是 1" },
          { id: "f2", latex: "\\operatorname{lcm}(4, 5, 6) = 60", comment: "只要借来 1 补上，就能同时被 4、5、6 整除" },
          { id: "f3", latex: "\\text{最小正整数} = 60 - 1 = 59", comment: "再把借来的 1 还回去" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题找规律",
            title: "余数是 3、4、5 都不一样！还能直接用公倍数吗？",
            narration:
              "和母题相比，这次三个条件的余数分别是 3、4、5，各不相同！别急着硬试，比一比每组的除数和余数：4 和 3、5 和 4、6 和 5，你发现了什么惊人规律？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "三个条件", value: "÷4余3, ÷5余4, ÷6余5" },
              { label: "最小正整数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "余数 3、4、5 看似不同，但距离除数 4、5、6 各差多少？",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "÷4 余 3 (缺1)", divisor: 4, remainder: 3, candidates: [3, 7, 11, 15, 19, 23, 59], active: true },
                  { label: "÷5 余 4 (缺1)", divisor: 5, remainder: 4, candidates: [4, 9, 14, 19, 24, 59], active: true },
                  { label: "÷6 余 5 (缺1)", divisor: 6, remainder: 5, candidates: [5, 11, 17, 23, 29, 59], active: true },
                ],
              },
            },
          },
          {
            step: 2,
            tag: "补 1 化整除",
            title: "全都是“缺 1”！如果给这个数加上 1，它会变成谁的倍数？",
            narration:
              "÷4 余 3 补 1 就凑满 4 的倍数；÷5 余 4 补 1 就凑满 5 的倍数；÷6 余 5 补 1 就凑满 6 的倍数！先算一算 4、5、6 的最小公倍数是多少？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "共同缺额", value: "都差 1", tone: "teal" },
              { label: "lcm(4, 5, 6)", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "4、5、6 三个数的最小公倍数是多少？",
              options: ["30", "60", "120"],
              correctIndex: 1,
              feedbackCorrect: "算得真准！4 和 6 的最小公倍数是 12，12 和 5 互质，12 × 5 = 60！",
              feedbackWrong: "30 不能被 4 整除哦，120 不是最小的，试试 12 × 5！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "把这个数加 1 后，就同时是 4、5、6 的公倍数！",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "4 的倍数", divisor: 4, remainder: 0, candidates: [12, 24, 36, 48, 60], active: true },
                  { label: "5 的倍数", divisor: 5, remainder: 0, candidates: [15, 30, 45, 60], active: true },
                  { label: "6 的倍数", divisor: 6, remainder: 0, candidates: [12, 24, 36, 48, 60], active: true },
                ],
              },
            },
          },
          {
            step: 3,
            tag: "还回借的 1",
            title: "加上 1 等于 60，那原来的最小正整数是多少？",
            narration:
              "刚才为了凑整除，我们借来了 1 加上去得到了 60。现在把借来的 1 减掉还回去，原数是多少？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "公倍数", value: "60", tone: "teal" },
              { label: "原数 (60−1)", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "满足 ÷4 余 3、÷5 余 4、÷6 余 5 的最小正整数是多少？",
              options: ["59", "60", "61"],
              correctIndex: 0,
              feedbackCorrect: "全对！60 − 1 = 59！这就是“差同减差”！",
              feedbackWrong: "刚才加了 1 才凑成 60，所以原来的数比 60 少 1 哦！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "把借来的 1 减回去：60 − 1 = ?",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "÷4 余 3", divisor: 4, remainder: 3, candidates: [19, 39, 59, 79], active: true },
                  { label: "÷5 余 4", divisor: 5, remainder: 4, candidates: [19, 39, 59, 79], active: true },
                  { label: "÷6 余 5", divisor: 6, remainder: 5, candidates: [23, 47, 59, 83], active: true },
                ],
              },
            },
          },
          {
            step: 4,
            tag: "逐条验算",
            title: "三条除法一起验算 59，全部一次过！",
            narration:
              "59 ÷ 4 = 14 余 3；59 ÷ 5 = 11 余 4；59 ÷ 6 = 9 余 5！三条全对，而且比 59 小的数里没有任何一个同时满足。",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "最小正整数", value: "59", tone: "coral" },
              { label: "三条验算", value: "余3 / 余4 / 余5 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "59 在三条余数数轴上同时亮红灯 ✓",
              remainderSpec: {
                hideAnswer: false,
                matchedValue: 59,
                conditions: [
                  { label: "÷4 余 3", divisor: 4, remainder: 3, candidates: [19, 39, 59, 79], active: true },
                  { label: "÷5 余 4", divisor: 5, remainder: 4, candidates: [19, 39, 59, 79], active: true },
                  { label: "÷6 余 5", divisor: 6, remainder: 5, candidates: [23, 47, 59, 83], active: true },
                ],
              },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：最小正整数是 59！",
            narration:
              "记住“余同加余，差同减差”：余数不一样时，立刻算一算“除数 − 余数”是不是相等！",
            tipTitle: "缺同余口诀",
            tipBody: "差同减差：除数与余数的差都相等时，最小公倍数减去这个共同差！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "公倍数 − 缺额", value: "60 − 1", tone: "teal" },
              { label: "最小答案", value: "59", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "lcm(4, 5, 6) − 1 = 59 ✓",
              remainderSpec: {
                hideAnswer: false,
                matchedValue: 59,
                conditions: [
                  { label: "÷4 余 3", divisor: 4, remainder: 3, candidates: [19, 39, 59, 79], active: true },
                  { label: "÷5 余 4", divisor: 5, remainder: 4, candidates: [19, 39, 59, 79], active: true },
                  { label: "÷6 余 5", divisor: 6, remainder: 5, candidates: [23, 47, 59, 83], active: true },
                ],
              },
            },
          },
        ],
      }),
    },
    {
      id: "quotient-remainder-shift",
      modeLabel: "经典变式 · 跨模型 · 余数与商的变化（同数不同除数）",
      bookPart: "A版",
      tier: "standard",
      title: "除以 8 余 5，改成除以 5 商多 3 余 2：这个数是多少？",
      subtitle: "把“商比原来多 3”翻译成发苹果故事——竟然瞬间变成学过的盈亏问题！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一个数除以 8 余 5；如果改成除以 5，商比原来多 3，余数是 2。这个数是多少？",
        formulas: [
          { id: "f1", latex: "\\text{改除以 5 时，多出 3 组再加余 2} = 5 \\times 3 + 2 = 17", comment: "若只按原商分组：每组 5 个，共多出 17 个" },
          { id: "f2", latex: "\\text{原商} = (17 - 5) \\div (8 - 5) = 12 \\div 3 = 4", comment: "双盈对比：每组少分 3 个，多剩 12 个 → 原商 = 4" },
          { id: "f3", latex: "\\text{这个数} = 8 \\times 4 + 5 = 37", comment: "代入原除法算出这个数" },
        ],
        steps: [
          {
            step: 1,
            tag: "故事翻译",
            title: "商不同怎么比？把它翻译成“分果子装袋”的故事！",
            narration:
              "这道题把余数和盈亏问题跨界结合了！想象把一堆果子装进同样多的袋子（设原来装了 k 袋）：每袋装 8 颗多 5 颗；如果改每袋装 5 颗，不仅装满原来的 k 袋，还能多装 3 袋再余 2 颗！",
            activeFormulaIndices: [],
            liveStats: [
              { label: "方案一 (每袋 8)", value: "装 k 袋余 5" },
              { label: "这个数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：÷8 得商 k 余 5；÷5 得商 (k+3) 余 2",
              rows: [
                { id: "d8", label: "÷8 (k袋余5)", color: "blue", parts: 1, partLabel: "k 袋×8 + 5", visualTotalRatio: 1 },
                { id: "d5", label: "÷5 (k+3袋余2)", color: "teal", parts: 1, partLabel: "(k+3)袋×5 + 2", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "对齐相同袋数",
            title: "把多装的 3 袋全拆开！按原来 k 袋装每袋 5 颗，共剩几颗？",
            narration:
              "为了和第一种方案对齐同样的 k 袋，我们把第二种方案里多装的 3 袋（每袋 5 颗）倒出来，再加上余下的 2 颗！按 k 袋、每袋 5 颗算，一共多剩多少颗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "每袋 8 颗剩", value: "5 颗", tone: "blue" },
              { label: "每袋 5 颗剩", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "把多装的 3 袋（每袋 5 颗）和余下的 2 颗合起来，一共多剩多少颗？",
              options: ["10 颗", "15 颗", "17 颗"],
              correctIndex: 2,
              feedbackCorrect: "太棒了！5 × 3 + 2 = 17 颗！现在两方案袋数完全对齐，变成了经典双盈问题！",
              feedbackWrong: "多装的 3 袋每袋有 5 颗，共 3 × 5 = 15 颗，再加上余数 2 颗！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "对齐同样 k 袋：每袋 8 剩 5；每袋 5 剩 3×5+2 = ?",
              rows: [
                { id: "d8", label: "每袋 8 (k袋)", color: "blue", parts: 1, partLabel: "8×k", extraValue: 5, extraLabel: "+5", extraState: "normal", visualTotalRatio: 1 },
                { id: "d5", label: "每袋 5 (k袋)", color: "teal", parts: 1, partLabel: "5×k", extraValue: 17, extraLabel: "+17", extraState: "highlighted", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 3,
            tag: "盈亏求原商",
            title: "每袋少装 3 颗，就多剩了 17 − 5 = 12 颗，原来有几袋？",
            narration:
              "每袋从 8 颗改成 5 颗（每袋省下 8 − 5 = 3 颗），结果手里多出来的果子从 5 颗暴涨到 17 颗（多出 17 − 5 = 12 颗）！算一算原来有多少袋（也就是原商 k）？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "总差 / 单袋差", value: "12 / 3", tone: "teal" },
              { label: "原商 k", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "每袋差 3 颗、一共差 12 颗，原来的商 k 是多少？",
              options: ["3", "4", "5"],
              correctIndex: 1,
              feedbackCorrect: "全对！12 ÷ 3 = 4，说明除以 8 时商是 4！",
              feedbackWrong: "用多出来的总差 12 除以每袋差 3（8 − 5），12 ÷ 3 等于几？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "每袋差 3 颗，共差 17 − 5 = 12 颗 → 原商 k = 12 ÷ 3 = ?",
              rows: [
                { id: "d8", label: "8×k + 5", color: "blue", parts: 4, partLabel: "8", visualTotalRatio: 1 },
                { id: "d5", label: "5×k + 17", color: "teal", parts: 4, partLabel: "5", visualTotalRatio: 20 / 32 },
              ],
              diffGuide: { label: "4 袋共差 12", fromRow: 1, toRow: 0, highlight: true },
            },
          },
          {
            step: 4,
            tag: "算出原数并验算",
            title: "原商是 4，除以 8 余 5，这个数 = 8 × 4 + 5 = 37！",
            narration:
              "马上代入第二个条件验算：37 ÷ 5 = 7 余 2！商 7 比原商 4 刚好多了 3，余数也正好是 2，完美无缺！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "原商 / 新商", value: "4 / 7 (多3)", tone: "teal" },
              { label: "这个数", value: "37", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "验算：37 ÷ 8 = 4……5，37 ÷ 5 = 7……2 ✓",
              rows: [
                { id: "d8", label: "37 = 8×4 + 5", color: "blue", parts: 4, partLabel: "8", extraValue: 5, extraLabel: "+5", extraState: "normal", visualTotalRatio: 1 },
                { id: "d5", label: "37 = 5×7 + 2", color: "teal", parts: 7, partLabel: "5", extraValue: 2, extraLabel: "+2", extraState: "normal", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：这个数是 37！",
            narration:
              "把除法商的变化转化成“对齐同样份数的盈亏问题”，思路瞬间豁然开朗！",
            tipTitle: "商变余数转盈亏口诀",
            tipBody: "商多几就把那几组拆成余数，对齐同样份数后，用双盈“总差 ÷ 除数差 = 原商”！（相关母题：四年级盈亏问题）",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "原商", value: "4", tone: "teal" },
              { label: "这个数", value: "37", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "8 × 4 + 5 = 37（且 5 × 7 + 2 = 37）✓",
              rows: [
                { id: "res", label: "答案 37", color: "teal", parts: 4, partLabel: "8", extraValue: 5, extraLabel: "+5", extraState: "highlighted", visualTotalRatio: 1 },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "chinese-remainder-theorem",
      modeLabel: "拓展拔高 · 多过程+加对象 · 中国剩余定理（逐步满足法）",
      bookPart: "B版",
      tier: "challenge",
      title: "三三数之剩二，五五数之剩三，七七数之剩二：最小是几？",
      subtitle: "名垂青史的《孙子算经》“物不知数”！先合体同余条件，再用并排数轴逐条筛选！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一个正整数，除以 3 余 2，除以 5 余 3，除以 7 余 2。满足这三个条件的最小正整数是多少？",
        formulas: [
          { id: "f1", latex: "\\text{合并“÷3 余 2”与“÷7 余 2”} \\implies 21k + 2", comment: "先挑出两个同余条件，步长直接跳到 lcm(3,7)=21" },
          { id: "f2", latex: "k=0\\Rightarrow 2\\text{（÷5余2 ✕）}，\\quad k=1\\Rightarrow 23\\text{（÷5余3 ✓）}", comment: "把 21k + 2 逐个试除 5，第二个就命中！" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题观察",
            title: "三个余数条件怎么同时满足？先找找哪两条是“好朋友”！",
            narration:
              "这就是大名鼎鼎的中国剩余定理（韩信点兵）！三个条件：÷3 余 2、÷5 余 3、÷7 余 2。别一股脑全硬试，火眼金睛扫一眼：哪两个条件的余数一模一样？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "三条余数条件", value: "÷3余2, ÷5余3, ÷7余2" },
              { label: "最小正整数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "原始条件：先在三条并排数轴上观察，哪两条条件是“同余”？",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "① ÷3 余 2", divisor: 3, remainder: 2, candidates: [2, 5, 8, 11, 14, 17, 20, 23], active: true },
                  { label: "② ÷5 余 3", divisor: 5, remainder: 3, candidates: [3, 8, 13, 18, 23, 28, 33], active: false },
                  { label: "③ ÷7 余 2", divisor: 7, remainder: 2, candidates: [2, 9, 16, 23, 30, 37], active: true },
                ],
              },
            },
          },
          {
            step: 2,
            tag: "先合并①和③",
            title: "① ÷3 余 2 和 ③ ÷7 余 2 余数相同！合起来是什么规律？",
            narration:
              "①和③都余 2！用母题学过的“余同加余”：3 和 7 的最小公倍数是 21，所以同时满足①和③的数一定是“21 的倍数 + 2”！最小的几个分别是 2、23、44、65……（每次加 21）。",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "合并 ① 与 ③", value: "21k + 2", tone: "teal" },
              { label: "候选队列", value: "2, 23, 44, 65…", tone: "blue" },
            ],
            checkpoint: {
              question: "同时满足“除以 3 余 2”和“除以 7 余 2”的数，从小到大前三个是？",
              options: ["2、12、22", "2、23、44", "5、26、47"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！最小的是 0×21 + 2 = 2，接着每次加 21：23、44、65……！",
              feedbackWrong: "3 和 7 的最小公倍数是 21，余数是 2，所以从 2 开始每次加 21！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "先合并 ① 和 ③：候选数一下缩减成 2, 23, 44, 65…（每次+21）",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "①+③ 同余合体", divisor: 21, remainder: 2, candidates: [2, 23, 44, 65, 86, 107], active: true },
                  { label: "② ÷5 余 3", divisor: 5, remainder: 3, candidates: [3, 8, 13, 18, 23, 28], active: true },
                ],
              },
            },
          },
          {
            step: 3,
            tag: "逐步筛选②",
            title: "把 2、23、44 放进“÷5 余 3”的筛子里，第一个命中谁？",
            narration:
              "太快了！只要逐个检验：2 ÷ 5 余 2（不行）；下一个是 23，算一算 23 ÷ 5 商几余几？它满足全部三个条件吗？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "检验 2", value: "2 ÷ 5 余 2 ✕" },
              { label: "检验 23", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "满足 ÷3 余 2、÷5 余 3、÷7 余 2 的最小正整数是多少？",
              options: ["18", "23", "44"],
              correctIndex: 1,
              feedbackCorrect: "全对！23 ÷ 5 = 4 余 3，三条并排数轴在 23 处同时亮红灯！",
              feedbackWrong: "检查 23 ÷ 3 = 7 余 2，23 ÷ 5 = 4 余 3，23 ÷ 7 = 3 余 2，是不是全满足！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "只筛到第 2 个数就同时满足三条条件啦！答案 = ?",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "① ÷3 余 2", divisor: 3, remainder: 2, candidates: [2, 5, 8, 11, 14, 17, 20, 23], active: true },
                  { label: "② ÷5 余 3", divisor: 5, remainder: 3, candidates: [3, 8, 13, 18, 23, 28, 33], active: true },
                  { label: "③ ÷7 余 2", divisor: 7, remainder: 2, candidates: [2, 9, 16, 23, 30, 37], active: true },
                ],
              },
            },
          },
          {
            step: 4,
            tag: "三条全验算",
            title: "23 同时点亮三条数轴！而且下一个解是 23 + 105 = 128！",
            narration:
              "23 ÷ 3 = 7 余 2，23 ÷ 5 = 4 余 3，23 ÷ 7 = 3 余 2！以后想要更大的解，只要不断加上 lcm(3, 5, 7) = 105 就行！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "最小正整数", value: "23", tone: "coral" },
              { label: "公倍数周期", value: "105", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "三条余数数轴在 23 处同时亮灯 ✓",
              remainderSpec: {
                hideAnswer: false,
                matchedValue: 23,
                conditions: [
                  { label: "① ÷3 余 2", divisor: 3, remainder: 2, candidates: [2, 5, 8, 11, 14, 17, 20, 23], active: true },
                  { label: "② ÷5 余 3", divisor: 5, remainder: 3, candidates: [3, 8, 13, 18, 23, 28, 33], active: true },
                  { label: "③ ÷7 余 2", divisor: 7, remainder: 2, candidates: [2, 9, 16, 23, 30, 37], active: true },
                ],
              },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：最小正整数是 23！",
            narration:
              "两千多年前《孙子算经》的名题，用“先合两条件、再按大步长逐条筛选”的逐步满足法，小学生也能轻松拿下！",
            tipTitle: "逐步满足法口诀",
            tipBody: "先挑大除数或同余条件合体，再按最小公倍数跳步筛选下一条，百发百中！（相关母题：二年级周期规律）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "最小正整数", value: "23", tone: "coral" },
              { label: "三条验算", value: "余2 / 余3 / 余2 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "中国剩余定理：最小正整数 = 23 ✓",
              remainderSpec: {
                hideAnswer: false,
                matchedValue: 23,
                conditions: [
                  { label: "① ÷3 余 2", divisor: 3, remainder: 2, candidates: [2, 5, 8, 11, 14, 17, 20, 23], active: true },
                  { label: "② ÷5 余 3", divisor: 5, remainder: 3, candidates: [3, 8, 13, 18, 23, 28, 33], active: true },
                  { label: "③ ÷7 余 2", divisor: 7, remainder: 2, candidates: [2, 9, 16, 23, 30, 37], active: true },
                ],
              },
            },
          },
        ],
      }),
    },
    {
      id: "crt-range-extremum",
      modeLabel: "拓展拔高 · 求最值 · 限定范围内的中国剩余定理",
      bookPart: "B版",
      tier: "challenge",
      title: "士兵排队：3 人一排余 2、5 人余 3、7 人余 2，超过 100 人最少几人？",
      subtitle: "算出最小特解 23 后，再加“三个除数的最小公倍数 105”，一步跨进目标区间！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一队士兵人数超过 100 人。如果 3 人一排多 2 人，5 人一排多 3 人，7 人一排多 2 人。这队士兵最少有多少人？",
        formulas: [
          { id: "f1", latex: "\\text{最小特解} = 23", comment: "先用逐步满足法求出最小正整数解 23" },
          { id: "f2", latex: "\\text{跳步周期} = \\operatorname{lcm}(3, 5, 7) = 105", comment: "每次加 105，除以 3、5、7 的余数完全不变" },
          { id: "f3", latex: "\\text{超过 100 的最小解} = 23 + 105 = 128\\text{（人）}", comment: "通解 23 + 105n 中第一个大于 100 的数" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "和上一题一模一样的余数条件，但多了“超过 100 人”的限制！",
            narration:
              "刚才我们已经知道满足“÷3 余 2、÷5 余 3、÷7 余 2”的最小数是 23。但题目说这队士兵超过 100 人！能把 23 直接乘 5 变成 115 吗？（千万别直接乘！）该怎么从小解跳到大解？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "最小特解", value: "23" },
              { label: "超过 100 最小解", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "特解 23 太小了！每次加上多少，才能让三个余数都不变？",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "满足三条件序列", divisor: 105, remainder: 23, candidates: [23, 128, 233, 338], active: true },
                ],
              },
            },
          },
          {
            step: 2,
            tag: "求不变步长",
            title: "往 23 上加一个数，且不破坏 ÷3、÷5、÷7 的余数，该加几？",
            narration:
              "要想加上一个数后，除以 3、5、7 的余数全都不变，加上的这个数必须同时是 3、5、7 的倍数！3、5、7 两两互质，它们的最小公倍数是多少？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "最小特解", value: "23", tone: "teal" },
              { label: "lcm(3, 5, 7)", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "3、5、7 的最小公倍数（跳步周期）是多少？",
              options: ["35", "70", "105"],
              correctIndex: 2,
              feedbackCorrect: "答对了！3 × 5 × 7 = 105！每次加上 105，三条余数纹丝不动！",
              feedbackWrong: "3、5、7 两两互质，最小公倍数就是 3 × 5 × 7！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "跳步步长 = lcm(3, 5, 7) = 3 × 5 × 7 = ?",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "步长 = lcm(3,5,7)", divisor: 105, remainder: 23, candidates: [23, 128, 233, 338], active: true },
                ],
              },
            },
          },
          {
            step: 3,
            tag: "跨过 100 门栏",
            title: "从 23 开始每次跳 +105，第一个超过 100 的数是多少？",
            narration:
              "所有满足条件的数排成一队：23、23 + 105、23 + 210……看一眼就能找到第一个超过 100 的三位数！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "通解形式", value: "23 + 105n", tone: "teal" },
              { label: "最小三位数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "这队士兵超过 100 人，最少有多少人？",
              options: ["115 人", "128 人", "133 人"],
              correctIndex: 1,
              feedbackCorrect: "全对！23 + 105 = 128 人！（刚才如果错把 23 × 5 = 115，余数就全乱套啦！）",
              feedbackWrong: "用最小特解 23 加上最小公倍数 105：23 + 105 是多少？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "23 + 105 = ? 刚好跨过 100 人门栏！",
              remainderSpec: {
                hideAnswer: true,
                conditions: [
                  { label: "通解 23 + 105n", divisor: 105, remainder: 23, candidates: [23, 128, 233, 338], active: true },
                ],
              },
            },
          },
          {
            step: 4,
            tag: "三条验算",
            title: "验算 128：三个余数分毫不差！",
            narration:
              "128 ÷ 3 = 42 余 2；128 ÷ 5 = 25 余 3；128 ÷ 7 = 18 余 2！三条条件全满足，而且 128 − 105 = 23 < 100，所以 128 铁定是超过 100 的最小解！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "最少人数", value: "128 人", tone: "coral" },
              { label: "三条验算", value: "余2 / 余3 / 余2 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "128 验算全通过 ✓（再大一个是 233）",
              remainderSpec: {
                hideAnswer: false,
                matchedValue: 128,
                conditions: [
                  { label: "通解 23 + 105n", divisor: 105, remainder: 23, candidates: [23, 128, 233, 338], active: true },
                ],
              },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：这队士兵最少有 128 人！",
            narration:
              "以后无论题目要你找“最小三位数”还是“400 到 500 之间有几个解”，只要写出通解 `最小特解 + 公倍数 × n`，就能一眼框定范围！",
            tipTitle: "同余通解口诀",
            tipBody: "先找最小特解，再加全部除数的最小公倍数；千万别给特解直接乘倍数，那会把余数也乘乱！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "通解公式", value: "23 + 105n", tone: "teal" },
              { label: "最小三位数", value: "128 人", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "remainder-sieve",
              annotation: "23 + 105 = 128 人 ✓",
              remainderSpec: {
                hideAnswer: false,
                matchedValue: 128,
                conditions: [
                  { label: "通解 23 + 105n", divisor: 105, remainder: 23, candidates: [23, 128, 233, 338], active: true },
                ],
              },
            },
          },
        ],
      }),
    },
  ],
};
