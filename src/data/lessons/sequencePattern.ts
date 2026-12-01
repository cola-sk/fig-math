import type { MathLesson } from "../../types/lesson";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const sequencePatternLesson: MathLesson = {
  id: "sequence-pattern",
  chapterId: "grade2-sequence-pattern",
  chapterTitle: "找规律（非周期数列与图形旋转）",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "思维第 11 讲",
  title: "找规律（差递增、隔项双列与图形旋转）",
  summary:
    "超越固定循环周期！学会用“算相邻差”“隔项拆两队”“前两项相加”“顺时针旋转”和“平方数阵”五把放大镜看穿规律！",
  engine: "combo-visual",
  keywords: ["找规律", "数列规律", "二级等差", "隔项数列", "兔子数列", "图形旋转"],
  editionMappings: EDITION_MAPPINGS["sequence-pattern"],
  variants: [
    {
      id: "second-order-diff",
      modeLabel: "基础母题 · 相邻差递增（二级等差数列）",
      bookPart: "A版",
      tier: "base",
      title: "1, 2, 4, 7, 11, ( ), ( )：相邻的差自己也在悄悄变大！",
      subtitle: "如果每次加的数不一样，就把“每次多出来的差”写出来，规律立刻跳到眼前！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "观察数列的规律，在括号里填上合适的数：1，2，4，7，11，（ ），（ ）。",
        formulas: [
          { id: "f1", latex: "\\text{相邻之差：}+1,\\ +2,\\ +3,\\ +4,\\ (+5),\\ (+6)", comment: "每次增加的数依次多 1" },
          { id: "f2", latex: "11 + 5 = 16，\\quad 16 + 6 = 22", comment: "按差递增规律连续推出后两项" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题观察",
            title: "1, 2, 4, 7, 11 越来越大，但每次加的数一样吗？",
            narration:
              "看这串数字：1, 2, 4, 7, 11……它们一直在变大，但 1→2 加 1，2→4 加 2，每次加的并不一样！遇到这种“差不固定”的数列，第一步最好的办法是把每两个相邻数之间的差全算出来排成一排，试试看！",
            activeFormulaIndices: [],
            liveStats: [
              { label: "已知数列", value: "1, 2, 4, 7, 11" },
              { label: "后两个括号", value: "? , ?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "原始数列：1, 2, 4, 7, 11, ?, ?（每次增加的量相同吗？）",
              cards: [
                { id: "n1", text: "1", tone: "muted" },
                { id: "n2", text: "2", tone: "muted" },
                { id: "n3", text: "4", tone: "muted" },
                { id: "n4", text: "7", tone: "muted" },
                { id: "n5", text: "11", tone: "muted" },
                { id: "n6", text: "?", tone: "coral" },
                { id: "n7", text: "?", tone: "coral" },
              ],
            },
          },
          {
            step: 2,
            tag: "画出相邻差",
            title: "相邻差依次是 +1、+2、+3、+4！下一个应该加几？",
            narration:
              "把相邻两数的差写出来：2−1 = 1，4−2 = 2，7−4 = 3，11−7 = 4！哇，原来“差”本身是 1, 2, 3, 4 依次加 1 的！那从 11 跳到第一个括号，应该加几？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "前 4 个差", value: "+1, +2, +3, +4", tone: "teal" },
              { label: "第 1 个括号", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "按 +1, +2, +3, +4 的规律，11 后面应该加 5，第一个括号填几？",
              options: ["15", "16", "17"],
              correctIndex: 1,
              feedbackCorrect: "太准了！11 + 5 = 16！",
              feedbackWrong: "上一次加了 4，这一次加 5：算一算 11 + 5！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "相邻差排队：+1 → +2 → +3 → +4 → (+5)！",
              rows: [
                { label: "1 → 2 (+1) → 4 (+2) → 7 (+3) → 11 (+4)", badge: "差每次多 1", active: true },
                { label: "第 1 个括号：11 + 5", badge: "?" },
              ],
            },
          },
          {
            step: 3,
            tag: "再推第二空",
            title: "第 1 个括号是 16！那第 2 个括号要加几、填几？",
            narration:
              "刚才加了 5 得到 16，接着步子再迈大 1 步，要加 6！算一算 16 + 6 等于多少？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "第 1 个括号", value: "16 (+5)", tone: "teal" },
              { label: "第 2 个括号", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "16 后面接着加 6，第二个括号里应该填几？",
              options: ["20", "21", "22"],
              correctIndex: 2,
              feedbackCorrect: "全对！16 + 6 = 22！两空分别是 16 和 22！",
              feedbackWrong: "16 + 6：个位 6 + 6 = 12 进 1，十位 1 + 1 = 2！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "第 1 空 = 16，下一步 +6 → 第 2 空 = ?",
              rows: [
                { label: "11 + 5 = 16", badge: "第 1 空 ✓", active: true },
                { label: "16 + 6 = ?", badge: "第 2 空" },
              ],
            },
          },
          {
            step: 4,
            tag: "全列验算",
            title: "回头检验整串相邻差：+1, +2, +3, +4, +5, +6！",
            narration:
              "1 (+1)→ 2 (+2)→ 4 (+3)→ 7 (+4)→ 11 (+5)→ 16 (+6)→ 22，每一步的差排成整齐的 1, 2, 3, 4, 5, 6！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "两空答案", value: "16 和 22", tone: "coral" },
              { label: "相邻差验证", value: "+1~+6 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "完整数列：1, 2, 4, 7, 11, 16, 22 ✓",
              cards: [
                { id: "n1", text: "1", tone: "muted" },
                { id: "n2", text: "2", tone: "muted" },
                { id: "n3", text: "4", tone: "muted" },
                { id: "n4", text: "7", tone: "muted" },
                { id: "n5", text: "11", tone: "blue" },
                { id: "n6", text: "16 (+5)", tone: "teal" },
                { id: "n7", text: "22 (+6)", tone: "coral" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：括号里分别填 16 和 22！",
            narration:
              "看数列第一眼看不出规律时，永远先算“相邻两数的差”——差里往往藏着第二层秘密！",
            tipTitle: "差递增数列口诀",
            tipBody: "数列越走越快莫慌张，先写相邻差一行；看清差怎么变大，顺着接着往下加！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "差规律", value: "+1, +2, +3, +4, +5, +6", tone: "teal" },
              { label: "括号答案", value: "16, 22", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "1, 2, 4, 7, 11, 16, 22 ✓",
              rows: [
                { label: "1 → 2 → 4 → 7 → 11 → 16 → 22", badge: "差依次 +1 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "alternating-dual-seq",
      modeLabel: "经典变式 · 加对象 · 隔项双数列交错",
      bookPart: "A版",
      tier: "standard",
      title: "2, 15, 4, 13, 6, 11, ( ), ( )：忽大忽小怎么找规律？",
      subtitle: "数列一会涨一会跌，多半是两条队伍穿插排在一起啦！把奇数位和偶数位分开看！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "观察下面忽大忽小的数列，在括号里填上合适的数：2，15，4，13，6，11，（ ），（ ）。",
        formulas: [
          { id: "f1", latex: "\\text{奇数位（第 1,3,5,7 个）：}2,\\ 4,\\ 6,\\ (8)\\text{（每次 +2）}", comment: "挑出第 1、3、5 个数，形成一条递增数列" },
          { id: "f2", latex: "\\text{偶数位（第 2,4,6,8 个）：}15,\\ 13,\\ 11,\\ (9)\\text{（每次 −2）}", comment: "挑出第 2、4、6 个数，形成一条递减数列" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题看特征",
            title: "和上一题不一样！这串数忽大忽小，算相邻差全乱套了怎么办？",
            narration:
              "2 突然跳到 15，又跌回 4，再跳到 13……一上一下像过山车！遇到这种忽大忽小的长数列，先别急着算相邻差，猜猜看里面是不是藏着不止一条规律？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "原始数列", value: "2, 15, 4, 13, 6, 11" },
              { label: "后两空", value: "? , ?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "原始数列：2, 15, 4, 13, 6, 11, ?, ?（忽大忽小，怎么找规律？）",
              cards: [
                { id: "c1", text: "2", tone: "muted" },
                { id: "c2", text: "15", tone: "muted" },
                { id: "c3", text: "4", tone: "muted" },
                { id: "c4", text: "13", tone: "muted" },
                { id: "c5", text: "6", tone: "muted" },
                { id: "c6", text: "11", tone: "muted" },
                { id: "c7", text: "?", tone: "coral" },
                { id: "c8", text: "?", tone: "coral" },
              ],
            },
          },
          {
            step: 2,
            tag: "拆出红队（奇数位）",
            title: "先只看红队（第 1、3、5、7 位）：2, 4, 6, (?)！",
            narration:
              "把绿队暂时藏起来，红队清清楚楚地排成：2, 4, 6……每次都在加 2！那第 7 位（第一个括号）应该填几？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "红队(奇数位)", value: "2, 4, 6, ?", tone: "coral" },
              { label: "变化规律", value: "每次 +2", tone: "teal" },
            ],
            checkpoint: {
              question: "按红队 2, 4, 6 的规律，第 7 位（第一个括号）应该填几？",
              options: ["7", "8", "9"],
              correctIndex: 1,
              feedbackCorrect: "秒懂！6 + 2 = 8，第一个括号稳稳填 8！",
              feedbackWrong: "红队每次增加 2：2 → 4 → 6 → 6 + 2！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "拆出两条平行小队，先解红队（第 1, 3, 5, 7 位）！",
              rows: [
                { label: "红队（奇数位）：2 → 4 → 6 → ?", badge: "每次 +2", active: true },
                { label: "绿队（偶数位）：15 → 13 → 11 → ?", badge: "待解" },
              ],
            },
          },
          {
            step: 3,
            tag: "拆出绿队（偶数位）",
            title: "再看绿队（第 2、4、6、8 位）：15, 13, 11, (?)！",
            narration:
              "再把绿队单独拉出来：15, 13, 11……每次都在悄悄减 2！那么第 8 位（第二个括号）应该填几？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "第 1 空 (红队)", value: "8", tone: "teal" },
              { label: "第 2 空 (绿队)", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "按绿队 15, 13, 11 的规律，第 8 位（第二个括号）应该填几？",
              options: ["8", "9", "10"],
              correctIndex: 1,
              feedbackCorrect: "全对！11 − 2 = 9！两个括号分别是 8 和 9！",
              feedbackWrong: "绿队每次减少 2：15 → 13 → 11 → 11 − 2！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "红队已得 8！现在解绿队：15 → 13 → 11 → ?",
              rows: [
                { label: "红队（奇数位）：2 → 4 → 6 → 8", badge: "每次 +2 ✓", active: true },
                { label: "绿队（偶数位）：15 → 13 → 11 → ?", badge: "每次 −2", active: true },
              ],
            },
          },
          {
            step: 4,
            tag: "合回验算",
            title: "两条小队重新拉手站回原排：2, 15, 4, 13, 6, 11, 8, 9！",
            narration:
              "核对一下每对相邻红绿之和也有彩蛋：2+15=17，4+13=17，6+11=17，8+9=17！因为红队每次 +2、绿队每次 −2，一加一减总和永远是 17！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "两空答案", value: "8 和 9", tone: "coral" },
              { label: "配对和验算", value: "8 + 9 = 17 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "两队合回：2, 15, 4, 13, 6, 11, 8, 9 ✓",
              cards: [
                { id: "c1", text: "2", tone: "coral" },
                { id: "c2", text: "15", tone: "teal" },
                { id: "c3", text: "4", tone: "coral" },
                { id: "c4", text: "13", tone: "teal" },
                { id: "c5", text: "6", tone: "coral" },
                { id: "c6", text: "11", tone: "teal" },
                { id: "c7", text: "8 ✓", tone: "coral" },
                { id: "c8", text: "9 ✓", tone: "teal" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：括号里分别填 8 和 9！",
            narration:
              "以后一看到数字长长一串、忽大忽小，立刻想起“隔项跳着看”，瞬间一拆为二！",
            tipTitle: "双数列隔项口诀",
            tipBody: "忽大忽小莫发愁，奇偶隔项拆两队；红队绿队各自算，规律一眼全看穿！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "红队 / 绿队", value: "+2 / −2", tone: "teal" },
              { label: "两空答案", value: "8, 9", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "隔项双数列：填 8 和 9 ✓",
              rows: [
                { label: "红队（奇数位）：2, 4, 6, 8", badge: "+2 ✓", active: true },
                { label: "绿队（偶数位）：15, 13, 11, 9", badge: "−2 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "fibonacci-rabbits",
      modeLabel: "经典变式 · 多过程 · 兔子数列（前两项相加）",
      bookPart: "A版",
      tier: "standard",
      title: "1, 1, 2, 3, 5, 8, ( ), ( )：每个数都等于前面两个好朋友相加！",
      subtitle: "既不是等差也不是隔项，但只要把前两个数手拉手加在一起，就能生出下一个数！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "下面这串神奇的数字叫“兔子数列”，请找出规律并填出最后两个括号：1，1，2，3，5，8，（ ），（ ）。",
        formulas: [
          { id: "f1", latex: "1+1=2,\\quad 1+2=3,\\quad 2+3=5,\\quad 3+5=8", comment: "从第 3 个数起，每个数 = 前面相邻两个数之和" },
          { id: "f2", latex: "5 + 8 = 13，\\quad 8 + 13 = 21", comment: "依次相加推出后两项" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题观察",
            title: "开头两个 1 竟然一样大！算相邻差是 0, 1, 1, 2, 3……发现什么？",
            narration:
              "试试把 1, 1, 2, 3, 5, 8 的相邻差写出来：0, 1, 1, 2, 3——居然就是数列自己！再仔细瞧一瞧：1 + 1 等于谁？1 + 2 等于谁？2 + 3 等于谁？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "已知数列", value: "1, 1, 2, 3, 5, 8" },
              { label: "后两空", value: "? , ?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "原始数列：1, 1, 2, 3, 5, 8, ?, ?（试着把前两个数加起来！）",
              cards: [
                { id: "f1", text: "1", tone: "muted" },
                { id: "f2", text: "1", tone: "muted" },
                { id: "f3", text: "2", tone: "muted" },
                { id: "f4", text: "3", tone: "muted" },
                { id: "f5", text: "5", tone: "muted" },
                { id: "f6", text: "8", tone: "muted" },
                { id: "f7", text: "?", tone: "coral" },
                { id: "f8", text: "?", tone: "coral" },
              ],
            },
          },
          {
            step: 2,
            tag: "前两项相加",
            title: "3 + 5 = 8！那第一个括号等于哪两个数相加？",
            narration:
              "规律抓住了：从第 3 个数开始，每一个数都等于紧挨着它前面的两个数相加！要算 8 后面的第一个括号，就要把前面的 5 和 8 拉手加起来！得多少？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "核心规律", value: "前两数之和", tone: "teal" },
              { label: "第 1 空 (5+8)", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "按“前两项相加”的规律，5 和 8 后面的第一个括号填几？",
              options: ["11", "13", "14"],
              correctIndex: 1,
              feedbackCorrect: "答对了！5 + 8 = 13！",
              feedbackWrong: "算一算紧挨着前面的两个数 5 + 8 等于几？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "前两项拉手相加：5 + 8 = ?",
              rows: [
                { label: "1+1=2，1+2=3，2+3=5，3+5=8", badge: "前两数相加", active: true },
                { label: "第 1 个括号：5 + 8", badge: "?" },
              ],
            },
          },
          {
            step: 3,
            tag: "继续推第二空",
            title: "第 1 空是 13！那第 2 空 = 8 + 13，等于多少？",
            narration:
              "现在第 2 个括号紧挨着前面的两个数是 8 和 13，把它们加在一起吧！",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "第 1 个括号", value: "13", tone: "teal" },
              { label: "第 2 个括号", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "8 + 13 等于多少（第二个括号里填几）？",
              options: ["19", "21", "23"],
              correctIndex: 1,
              feedbackCorrect: "全对！8 + 13 = 21！这就是大名鼎鼎的斐波那契兔子数列！",
              feedbackWrong: "算一算 8 + 13：8 + 3 = 11，再加 10 = 21！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "第 1 空 = 13 → 第 2 空 = 8 + 13 = ?",
              rows: [
                { label: "5 + 8 = 13", badge: "第 1 空 ✓", active: true },
                { label: "8 + 13 = ?", badge: "第 2 空" },
              ],
            },
          },
          {
            step: 4,
            tag: "全列串联",
            title: "整串数列：1, 1, 2, 3, 5, 8, 13, 21！",
            narration:
              "以后到了四年级学“爬台阶递推”时，还会再次遇见这串神奇的数字，今天先提前交个好朋友！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "两空答案", value: "13 和 21", tone: "coral" },
              { label: "递推验算", value: "8 + 13 = 21 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "1, 1, 2, 3, 5, 8, 13, 21 ✓",
              cards: [
                { id: "f1", text: "1", tone: "muted" },
                { id: "f2", text: "1", tone: "muted" },
                { id: "f3", text: "2", tone: "muted" },
                { id: "f4", text: "3", tone: "muted" },
                { id: "f5", text: "5", tone: "blue" },
                { id: "f6", text: "8", tone: "blue" },
                { id: "f7", text: "13 ✓", tone: "teal" },
                { id: "f8", text: "21 ✓", tone: "coral" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：括号里分别填 13 和 21！",
            narration:
              "看到开头是 1, 1, 2, 3, 5……立刻认出兔子数列：前两数相加得后数！",
            tipTitle: "兔子数列口诀",
            tipBody: "前两项拉手加起来，就生出下一个数！（相关母题：四年级爬台阶递推）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "规则", value: "前两数之和", tone: "teal" },
              { label: "两空答案", value: "13, 21", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "兔子数列：5+8=13，8+13=21 ✓",
              rows: [
                { label: "1, 1, 2, 3, 5, 8, 13, 21", badge: "前两项相加 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "corner-dot-rotation",
      modeLabel: "拓展拔高 · 跨模型 · 图形四角顺时针旋转规律",
      bookPart: "B版",
      tier: "challenge",
      title: "正方形里的红点一步步转圈：第 4 幅和第 6 幅红点在哪？",
      subtitle: "从数字数列跨到图形位置！先看清旋转方向（顺时针还是逆时针），再把位置编号接回周期规律！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "正方形里的红点按规律依次出现在四角：第 1 幅在左上角，第 2 幅在右上角，第 3 幅在右下角。请问第 4 幅红点在哪个角？如果继续画下去，第 6 幅红点在哪个角？",
        formulas: [
          { id: "f1", latex: "\\text{顺时针转 1 格：左上} \\to \\text{右上} \\to \\text{右下} \\to \\text{左下}", comment: "每幅图红点顺时针转过 1 个角，4 幅一循环" },
          { id: "f2", latex: "6 \\div 4 = 1\\text{（圈）}\\cdots\\cdots 2 \\implies \\text{第 6 幅与第 2 幅相同（右上角）}", comment: "结合周期余数一步算出第 6 幅位置" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题观察",
            title: "红点在正方形的四个角里跳格子，它朝哪个方向转？",
            narration:
              "这次规律藏在图形位置里！看前 3 幅图：第 1 幅红点在左上角，第 2 幅跳到右上角，第 3 幅跳到右下角。伸出手指跟着划一划，红点是按顺时针还是逆时针转圈？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "前 3 幅位置", value: "左上 → 右上 → 右下" },
              { label: "第 4 幅 / 第 6 幅", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "pattern",
              patternCorners: [0, 1, 2, null],
              patternActiveIndex: 3,
              annotation: "原始条件：第 1 幅左上 → 第 2 幅右上 → 第 3 幅右下 → 第 4 幅在 ?",
            },
          },
          {
            step: 2,
            tag: "定第 4 幅位置",
            title: "像时钟指针一样顺时针转！第 3 幅在右下，第 4 幅转到哪？",
            narration:
              "从左上 → 右上 → 右下，正好和时钟指针方向一致（顺时针），每次转过 1 个角！从右下角再顺时针转 1 个角，第 4 幅的红点会落在哪个角？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "旋转方向", value: "顺时针每次 1 格", tone: "teal" },
              { label: "第 4 幅位置", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "第 3 幅红点在右下角，顺时针再转 1 个角，第 4 幅红点在哪个角？",
              options: ["左上角", "左下角", "右上角"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！左下角！4 个角正好转完一整圈，第 5 幅又回到左上角！",
              feedbackWrong: "顺着时钟方向从右下角往左滑，下一个角就是左下角！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "pattern",
              patternCorners: [0, 1, 2, null],
              patternActiveIndex: 3,
              annotation: "顺时针转 1 格：右下角的下一个角是 ?",
            },
          },
          {
            step: 3,
            tag: "跨接周期算第 6 幅",
            title: "4 幅正好转完一圈！继续转下去，第 6 幅红点在哪个角？",
            narration:
              "第 4 幅在左下角，转完一整圈（周期 = 4）！第 5 幅重新回到左上角，那第 6 幅（6 ÷ 4 = 1 圈余 2）会和第几幅一模一样，落在哪个角？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "第 4 幅位置", value: "左下角", tone: "teal" },
              { label: "第 6 幅位置", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "每 4 幅转满一圈，继续画下去，第 6 幅的红点在哪个角？",
              options: ["左上角", "右上角", "右下角"],
              correctIndex: 1,
              feedbackCorrect: "全对！6 ÷ 4 = 1……2，余 2 看第 2 幅，落在右上角！",
              feedbackWrong: "第 4 幅左下 → 第 5 幅左上 → 第 6 幅再顺时针转 1 格，落在哪？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "pattern",
              patternCorners: [0, 1, 2, 3],
              patternActiveIndex: 1,
              annotation: "4 幅一循环：第 5 幅=第 1 幅(左上)，第 6 幅=第 2 幅(?)！",
            },
          },
          {
            step: 4,
            tag: "连画 6 幅核对",
            title: "顺着数一遍：1左上、2右上、3右下、4左下、5左上、6右上！",
            narration:
              "一格一格数和周期除法 6 ÷ 4 = 1 余 2 完全吻合！就算问第 20 幅，20 ÷ 4 = 5 余 0，没余看第 4 幅（左下角），一秒就能答出来！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "第 4 幅", value: "左下角", tone: "teal" },
              { label: "第 6 幅", value: "右上角 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "pattern",
              patternCorners: [0, 1, 2, 3],
              patternActiveIndex: 3,
              annotation: "完整一圈：左上 → 右上 → 右下 → 左下（4 幅循环）✓",
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：第 4 幅在左下角，第 6 幅在右上角！",
            narration:
              "图形规律并不神秘，先盯住“方向 + 步长”，再接上周期余数，问第几百幅都能秒算！",
            tipTitle: "图形旋转找规律口诀",
            tipBody: "先定方向（顺/逆时针），再数每次转几格；一圈几步当周期，余几就看第几幅！（相关母题：二年级周期问题）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "第 4 幅", value: "左下角", tone: "teal" },
              { label: "第 6 幅", value: "右上角", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "pattern",
              patternCorners: [0, 1, 2, 3],
              patternActiveIndex: 1,
              annotation: "第 4 幅左下角，第 6 幅右上角 ✓",
            },
          },
        ],
      }),
    },
    {
      id: "square-number-tower",
      modeLabel: "拓展拔高 · 藏条件 · 平方数规律双视角",
      bookPart: "B版",
      tier: "challenge",
      title: "1, 4, 9, 16, ( ), 36：既能看相邻奇数差，又能看“自己乘自己”！",
      subtitle: "同一串经典平方数，用加法看是 +3, +5, +7, +9，用乘法看是 1×1, 2×2, 3×3……两条路互验！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "观察下面这串神奇的数字，找出两种不同的理解方法，填出中间空缺的数：1，4，9，16，（ ），36。",
        formulas: [
          { id: "f1", latex: "\\text{加法视角（相邻差）：}+3,\\ +5,\\ +7,\\ (+9),\\ (+11)", comment: "相邻两数之差是连续的奇数！" },
          { id: "f2", latex: "\\text{乘法视角（平方数）：}1\\times 1,\\ 2\\times 2,\\ 3\\times 3,\\ 4\\times 4,\\ (5\\times 5=25),\\ 6\\times 6", comment: "第 n 个数正好是 n × n！" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题观察",
            title: "1, 4, 9, 16, ( ), 36：在乘法口诀表里见过它们吗？",
            narration:
              "这串数越跳越快，中间空出了第 5 个数，第 6 个数是 36！先试着背一遍“自己乘自己”的乘法口诀（一一得一、二二得四……），你发现秘密了吗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "已知数列", value: "1, 4, 9, 16, ?, 36" },
              { label: "第 5 个数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "原始数列：1, 4, 9, 16, ?, 36（想想乘法口诀或相邻差！）",
              cards: [
                { id: "s1", text: "1", tone: "muted" },
                { id: "s2", text: "4", tone: "muted" },
                { id: "s3", text: "9", tone: "muted" },
                { id: "s4", text: "16", tone: "muted" },
                { id: "s5", text: "?", tone: "coral" },
                { id: "s6", text: "36", tone: "muted" },
              ],
            },
          },
          {
            step: 2,
            tag: "视角一：乘法口诀",
            title: "1×1=1, 2×2=4, 3×3=9, 4×4=16，那第 5 个数是几乘几？",
            narration:
              "每个数正好都是“位置号 × 位置号”！第 1 个 1×1=1，第 2 个 2×2=4，第 3 个 3×3=9，第 4 个 4×4=16，第 6 个正好是 6×6=36！那第 5 个数是多少？",
            activeFormulaIndices: [1],
            liveStats: [
              { label: "乘法规律", value: "n × n (平方数)", tone: "teal" },
              { label: "第 5 个数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "按 1×1, 2×2, 3×3, 4×4, ?, 6×6 的规律，第 5 个数填几？",
              options: ["20", "24", "25"],
              correctIndex: 2,
              feedbackCorrect: "秒答！五五二十五（5 × 5 = 25）！",
              feedbackWrong: "第 5 个数是 5 × 5，背一下口诀：五五多少？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "乘法视角：1×1, 2×2, 3×3, 4×4, 5×5=?, 6×6",
              rows: [
                { label: "第 1~4 项：1×1=1, 2×2=4, 3×3=9, 4×4=16", badge: "平方数", active: true },
                { label: "第 5 项：5 × 5", badge: "?" },
              ],
            },
          },
          {
            step: 3,
            tag: "视角二：相邻奇数差",
            title: "换加法视角验算！相邻差是 +3, +5, +7，那 16 后面要加几？",
            narration:
              "太奇妙了！如果不看乘法，只算相邻差：4−1 = 3，9−4 = 5，16−9 = 7，全都是连续的奇数！按 +3, +5, +7 往下接，16 后面应该加几，再往后到 36 又刚好加几？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "前 3 个差", value: "+3, +5, +7", tone: "teal" },
              { label: "接下来两步差", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "按连续奇数差 +3, +5, +7 往下推，16 到 25 和 25 到 36 分别加了多少？",
              options: ["+8 和 +10", "+9 和 +11", "+9 和 +12"],
              correctIndex: 1,
              feedbackCorrect: "惊艳！16 + 9 = 25，25 + 11 = 36，两条规律完美重合！",
              feedbackWrong: "7 后面的两个连续奇数是 9 和 11，检验 16 + 9 = 25，25 + 11 = 36！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "双视角互验：乘法 5×5=25，加法 16+9=25 且 25+11=36！",
              rows: [
                { label: "乘法视角：5 × 5 = 25", badge: "平方数 ✓", active: true },
                { label: "加法视角：16 + 9 = 25，25 + 11 = 36", badge: "奇数差 ✓", active: true },
              ],
            },
          },
          {
            step: 4,
            tag: "几何方阵彩蛋",
            title: "为什么相邻平方数的差正好是奇数？想想方阵加一行一列！",
            narration:
              "还记得排队方阵里“方阵外围加一行一列”吗？从 4×4 方阵扩成 5×5 方阵，正好要在外围包上 4 + 4 + 1 = 9 人（一个奇数）！数论和几何竟然悄悄牵起了手！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "第 5 个数", value: "25", tone: "coral" },
              { label: "第 7 个数预告", value: "7×7 = 49", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "1, 4, 9, 16, 25, 36（方阵总人数数列）✓",
              cards: [
                { id: "s1", text: "1×1=1", tone: "muted" },
                { id: "s2", text: "2×2=4", tone: "muted" },
                { id: "s3", text: "3×3=9", tone: "muted" },
                { id: "s4", text: "4×4=16", tone: "blue" },
                { id: "s5", text: "5×5=25 ✓", tone: "coral" },
                { id: "s6", text: "6×6=36", tone: "teal" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：括号里填 25！",
            narration:
              "记住常见平方数 1, 4, 9, 16, 25, 36, 49, 64, 81, 100，它们在二到六年级奥数里会反复现身！",
            tipTitle: "平方数识别口诀",
            tipBody: "见到 1, 4, 9, 16……立刻认出“自己乘自己”，相邻差还是 3, 5, 7, 9 连续奇数！（相关母题：二年级方阵加行列）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "空缺答案", value: "25", tone: "coral" },
              { label: "规律本质", value: "5 × 5 = 16 + 9", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "permutation",
              annotation: "1, 4, 9, 16, 25, 36 ✓",
              rows: [
                { label: "1, 4, 9, 16, 25, 36", badge: "n×n（差 +3,+5,+7,+9,+11）✓", active: true },
              ],
            },
          },
        ],
      }),
    },
  ],
};
