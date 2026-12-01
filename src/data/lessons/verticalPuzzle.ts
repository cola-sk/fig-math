import type { MathLesson } from "../../types/lesson";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const verticalPuzzleLesson: MathLesson = {
  id: "vertical-puzzle",
  chapterId: "grade2-vertical-puzzle",
  chapterTitle: "加减法竖式谜（虫食算推理）",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "思维第 10 讲",
  title: "竖式谜（加减进退位与黄金三角推理）",
  summary:
    "从个位找突破口，盯紧进位小 1 和退位借 1，一步步攻克加减法竖式谜、黄金三角、汉字同数谜与乘法竖式谜！",
  engine: "balance-puzzle",
  keywords: ["竖式谜", "算式谜", "虫食算", "进位", "退位", "黄金三角"],
  editionMappings: EDITION_MAPPINGS["vertical-puzzle"],
  variants: [
    {
      id: "add-carry-puzzle",
      modeLabel: "基础母题 · 加法进位竖式谜",
      bookPart: "A版",
      tier: "base",
      title: "□7 + 3□ = 82：个位 7 加几能变成 2？",
      subtitle: "先从个位看起！7 比 2 大，说明个位一定满十进 1 了，千万别忘了给十位加进位 1！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "在加法竖式 □7 + 3□ = 82 的两个方框中填入合适的数字，使竖式成立。两个方框里分别应该填几？",
        formulas: [
          { id: "f1", latex: "\\text{个位：}7 + \\square = 12 \\implies \\text{个位 }\\square = 5\\text{（向十位进 1）}", comment: "7 比 2 大，只能凑成 12，向十位进 1" },
          { id: "f2", latex: "\\text{十位：}\\square + 3 + 1 = 8 \\implies \\text{十位 }\\square = 4", comment: "记得加上个位进上来的 1！" },
          { id: "f3", latex: "47 + 35 = 82", comment: "把数字填回原竖式验算" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题观察",
            title: "个位 7 加上一个数，结果个位居然变小成 2 了？",
            narration:
              "看这个加法竖式：□7 + 3□ = 82。先盯住个位：7 加上一个数字，得数末尾是 2！越加反而看起来越“小”，这是怎么回事？个位满十进 1 了吗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "竖式算式", value: "□7 + 3□ = 82" },
              { label: "十位 / 个位 □", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "原始竖式：□7 + 3□ = 82，先从个位找突破口！",
              verticalGrid: {
                operator: "+",
                top: ["□", "7"],
                bottom: ["3", "□"],
                result: ["8", "2"],
              },
              puzzleHint: "个位 7 + □ 末尾是 2，想想有没有向十位进 1？",
            },
          },
          {
            step: 2,
            tag: "突破个位",
            title: "7 + □ 一定是 12！个位方框应该填几？",
            narration:
              "7 无论加几都不可能等于 2，所以一定是凑满了 12（写 2，向十位进 1）！算一算：7 加几等于 12？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "个位关系", value: "7 + □ = 12", tone: "teal" },
              { label: "个位 □", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "个位 7 + □ = 12，个位方框里应该填几？",
              options: ["4", "5", "6"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！7 + 5 = 12，写 2 并且偷偷向十位送去一个进位“小 1”！",
              feedbackWrong: "数一数 12 − 7 等于几，凑十法：7 + 3 = 10，再加 2！",
            },
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "个位：7 + □ = 12（满十向十位进 1！）",
              verticalGrid: {
                operator: "+",
                top: ["□", "7"],
                bottom: ["3", "?"],
                result: ["8", "2"],
                highlightCol: 0,
              },
              puzzleHint: "12 − 7 = ?（别忘向十位进 1）",
            },
          },
          {
            step: 3,
            tag: "锁定十位",
            title: "揭晓个位 = 5！十位除了 □ + 3，还有谁在排队？",
            narration:
              "十位上可不只有 □ 和 3！个位刚才送上来了一个进位“1”，所以十位其实是 □ + 3 + 1 = 8！千万别漏掉进位 1，算一算十位方框填几？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "个位 □ / 进位", value: "5 / 进 1", tone: "teal" },
              { label: "十位 □", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "十位 □ + 3 + 进位1 = 8，十位方框里应该填几？",
              options: ["4", "5", "6"],
              correctIndex: 0,
              feedbackCorrect: "完全避开进位坑！3 + 1 = 4，8 − 4 = 4，十位填 4！（如果忘了进位就会错填 5 哦！）",
              feedbackWrong: "千万别忘加上个位进上来的 1：□ + 3 + 1 = 8，也就是 □ + 4 = 8！",
            },
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "个位已填 5 并进 1！现在算十位：□ + 3 + 1 = 8",
              verticalGrid: {
                operator: "+",
                top: ["?", "7"],
                bottom: ["3", "5"],
                result: ["8", "2"],
                highlightCol: 1,
                carryMark: { col: 1, text: "进 1" },
              },
              puzzleHint: "十位记得加上进位小 1：? + 3 + 1 = 8",
            },
          },
          {
            step: 4,
            tag: "回代验算",
            title: "把 4 和 5 填回原式，从头加一遍验证！",
            narration:
              "47 + 35：个位 7 + 5 = 12 写 2 进 1，十位 4 + 3 + 1 = 8，正好等于 82！严丝合缝！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "十位 / 个位 □", value: "4 / 5", tone: "coral" },
              { label: "竖式验算", value: "47 + 35 = 82 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "回代验算：47 + 35 = 82 ✓",
              verticalGrid: {
                operator: "+",
                top: ["4", "7"],
                bottom: ["3", "5"],
                result: ["8", "2"],
                carryMark: { col: 1, text: "进 1" },
              },
              puzzleHint: "个位 7+5=12 进 1，十位 4+3+1=8 ✓",
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：十位填 4，个位填 5（47 + 35 = 82）！",
            narration:
              "做加法竖式谜，个位得数比加数小就一定有进位 1，算十位时先把进位小 1 圈出来就不容易错！",
            tipTitle: "加法竖式谜口诀",
            tipBody: "先看个位找突破，和变小了必进 1；算到十位莫心急，加上进位再倒推！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "完整算式", value: "47 + 35 = 82", tone: "teal" },
              { label: "两框答案", value: "4 和 5", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "揭晓答案：47 + 35 = 82 ✓",
              verticalGrid: {
                operator: "+",
                top: ["4", "7"],
                bottom: ["3", "5"],
                result: ["8", "2"],
              },
              puzzleHint: "十位填 4，个位填 5 ✓",
            },
          },
        ],
      }),
    },
    {
      id: "sub-borrow-puzzle",
      modeLabel: "经典变式 · 换算符 · 减法退位竖式谜",
      bookPart: "A版",
      tier: "standard",
      title: "7□ − □8 = 25：减法借位怎么轻松反推？",
      subtitle: "换成了减法竖式！教你两招：既可以顺着想退位借 1，也可以倒过来变成加法竖式 25 + □8 = 7□！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "在减法竖式 7□ − □8 = 25 的两个方框中填入合适的数字，使竖式成立。两个方框分别填几？",
        formulas: [
          { id: "f1", latex: "\\text{倒推成加法：}25 + \\square 8 = 7\\square", comment: "被减数 = 差 + 减数，减法谜瞬间变加法谜！" },
          { id: "f2", latex: "\\text{个位：}5 + 8 = 13 \\implies \\text{被减数个位 }\\square = 3\\text{（向十位进 1）}", comment: "也就是原式 13 − 8 = 5，向十位借 1" },
          { id: "f3", latex: "\\text{十位：}2 + \\square + 1 = 7 \\implies \\text{减数十位 }\\square = 4", comment: "原式 7 借走 1 剩 6，6 − 4 = 2" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题转化",
            title: "变成了减法！个位什么数减 8 能等于 5？",
            narration:
              "和母题不同，这次变成了减法竖式 7□ − □8 = 25！看个位：一个一位数减去 8 竟然还剩 5——一位数最大才 9，9 − 8 也才 1，那说明个位一定向十位借了 1！想想看：能把减法倒过来写成什么加法？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "减法竖式", value: "7□ − □8 = 25" },
              { label: "两框答案", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "原始竖式：7□ − □8 = 25（减法退位推理）",
              verticalGrid: {
                operator: "−",
                top: ["7", "□"],
                bottom: ["□", "8"],
                result: ["2", "5"],
              },
              puzzleHint: "个位 □ − 8 = 5，不够减必须向十位借 1！",
            },
          },
          {
            step: 2,
            tag: "退位解个位",
            title: "借 1 当 10：(10 + □) − 8 = 5，被减数个位填几？",
            narration:
              "倒过来想超简单：差 5 加上减数 8 等于 13！所以被减数个位借了 1 之后变成 13，那原来的个位方框里填几？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "个位反推", value: "5 + 8 = 13", tone: "teal" },
              { label: "被减数个位", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "个位借 1 后变成 13 − 8 = 5，被减数的个位方框填几？",
              options: ["2", "3", "4"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！填 3！73 的十位 7 借走 1 变成 6，个位 3 变成 13，13 − 8 = 5！",
              feedbackWrong: "用 5 + 8 = 13，去掉借来的 10，个位本身就是 3！",
            },
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "个位反推：5 + 8 = 13 → 个位填 ?（十位 7 被借走 1！）",
              verticalGrid: {
                operator: "−",
                top: ["7", "?"],
                bottom: ["□", "8"],
                result: ["2", "5"],
                highlightCol: 0,
              },
              puzzleHint: "倒过来算加法：25 + □8 = 7?",
            },
          },
          {
            step: 3,
            tag: "扣退位解十位",
            title: "十位 7 被借走了 1 只剩 6！6 − □ = 2，减数十位填几？",
            narration:
              "小心别直接用 7 − 2 = 5！刚才个位向十位借走了 1，所以十位上的 7 头上顶着个退位点，只剩 6 了！6 减去几等于 2？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "十位剩余", value: "7 − 1 = 6", tone: "teal" },
              { label: "减数十位 □", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "十位 7 退位后剩 6，6 − □ = 2，减数的十位方框填几？",
              options: ["3", "4", "5"],
              correctIndex: 1,
              feedbackCorrect: "全对！6 − 4 = 2，避开了忘记退位错填 5 的大坑！",
              feedbackWrong: "记得十位 7 被个位借走了 1 只剩 6 哦，6 − □ = 2！",
            },
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "十位 7 借走 1 剩 6：6 − ? = 2",
              verticalGrid: {
                operator: "−",
                top: ["7", "3"],
                bottom: ["?", "8"],
                result: ["2", "5"],
                highlightCol: 1,
                carryMark: { col: 1, text: "借 1" },
              },
              puzzleHint: "小心退位点：7 − 1 = 6，再算 6 − ? = 2",
            },
          },
          {
            step: 4,
            tag: "加法倒推验算",
            title: "用 25 + 48 验算：正好等于 73！",
            narration:
              "25 + 48：个位 5 + 8 = 13 写 3 进 1，十位 2 + 4 + 1 = 7，正好 73！所以 73 − 48 = 25 百分之百正确！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "完整算式", value: "73 − 48 = 25", tone: "teal" },
              { label: "加法验算", value: "25 + 48 = 73 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "验算通过：73 − 48 = 25（25 + 48 = 73）✓",
              verticalGrid: {
                operator: "−",
                top: ["7", "3"],
                bottom: ["4", "8"],
                result: ["2", "5"],
                carryMark: { col: 1, text: "借 1" },
              },
              puzzleHint: "减法谜变加法谜，一步也不容易漏退位 ✓",
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：被减数个位填 3，减数十位填 4！",
            narration:
              "减法竖式谜最怕忘退位，把它反过来当“差 + 减数 = 被减数”验算一遍，退位小点一个也跑不掉！",
            tipTitle: "减法竖式谜口诀",
            tipBody: "减法谜容易漏退位，倒过来变成“差 + 减数 = 被减数”再算一遍最保险！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "被减数", value: "73", tone: "teal" },
              { label: "减数", value: "48", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "73 − 48 = 25 ✓",
              verticalGrid: {
                operator: "−",
                top: ["7", "3"],
                bottom: ["4", "8"],
                result: ["2", "5"],
              },
              puzzleHint: "两个方框分别是 3 和 4 ✓",
            },
          },
        ],
      }),
    },
    {
      id: "golden-triangle-puzzle",
      modeLabel: "经典变式 · 藏条件 · 黄金三角竖式谜（首位必为 1）",
      bookPart: "A版",
      tier: "standard",
      title: "□6 + 9□ = ★23：两个两位数相加变三位数，百位 ★ 一定是几？",
      subtitle: "二年级算式谜最著名的“黄金三角”规律：两个两位数相加，百位进位最大只能是 1！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "在竖式 □6 + 9□ = ★23 中，两个两位数相加得到一个三位数。请问 ★、十位 □ 和个位 □ 分别是多少？",
        formulas: [
          { id: "f1", latex: "\\text{黄金三角：}99 + 99 = 198 < 200 \\implies \\text{百位 }\\bigstar = 1", comment: "两个两位数相加，和的百位永远只能是 1！" },
          { id: "f2", latex: "\\text{个位：}6 + \\square = 13 \\implies \\text{个位 }\\square = 7\\text{（进 1）}", comment: "6 加几末尾是 3，必为 13" },
          { id: "f3", latex: "\\text{十位：}\\square + 9 + 1 = 12 \\implies \\text{十位 }\\square = 2", comment: "合起来 26 + 97 = 123" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题看位数",
            title: "空了三个位置！为什么看一眼“位数变多”就能秒定百位 ★？",
            narration:
              "这次比前面多藏了一个百位 ★！两个两位数相加，结果冒出了第三位（百位 ★）。动脑筋想一想：就算把两个加数都取最大（99 + 99），和也才 198！那百位 ★ 可能是 2 吗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "加法竖式", value: "□6 + 9□ = ★23" },
              { label: "百位 ★", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "原始竖式：两位数 □6 + 两位数 9□ = 三位数 ★23",
              verticalGrid: {
                operator: "+",
                top: ["□", "6"],
                bottom: ["9", "□"],
                result: ["★", "2", "3"],
              },
              puzzleHint: "两个两位数相加，和最多是 99 + 99 = 198！",
            },
          },
          {
            step: 2,
            tag: "锁定黄金三角",
            title: "两个两位数相加变三位数，百位 ★ 只能是 1！再看个位 6 + □",
            narration:
              "因为和超过 100 但绝不会到 200，所以百位 ★ 铁定是 1（这就是奥数大名鼎鼎的“黄金三角”突破口）！接着看个位：6 + □ 末尾是 3，个位方框填几？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "百位 ★", value: "1 (黄金三角)", tone: "teal" },
              { label: "个位 □", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "个位 6 + □ 的末尾是 3，个位方框里应该填几？",
              options: ["6", "7", "8"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！6 + 7 = 13，个位写 3，向十位进 1！",
              feedbackWrong: "6 加上几能凑成 13？算一算 13 − 6！",
            },
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "已锁定百位 ★ = 1！接着突破个位：6 + ? = 13",
              verticalGrid: {
                operator: "+",
                top: ["□", "6"],
                bottom: ["9", "?"],
                result: ["1", "2", "3"],
                highlightCol: 0,
              },
              puzzleHint: "黄金三角秒定 ★ = 1，现在解个位 6 + ? = 13",
            },
          },
          {
            step: 3,
            tag: "破解十位",
            title: "个位 7 进上来了 1！十位 □ + 9 + 1 = 12，十位填几？",
            narration:
              "现在看十位：除了 □ 和 9，还有个位进上来的 1，合起来凑成 12（写 2 进 1 给百位 ★）！算一算十位方框填几？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "★ / 个位", value: "1 / 7", tone: "teal" },
              { label: "十位 □", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "十位 □ + 9 + 进位1 = 12，十位方框应该填几？",
              options: ["1", "2", "3"],
              correctIndex: 1,
              feedbackCorrect: "全对！9 + 1 = 10，12 − 10 = 2！",
              feedbackWrong: "9 加上进位 1 已经凑满 10 了，再加几才等于 12？",
            },
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "十位：? + 9 + 进位1 = 12",
              verticalGrid: {
                operator: "+",
                top: ["?", "6"],
                bottom: ["9", "7"],
                result: ["1", "2", "3"],
                highlightCol: 1,
                carryMark: { col: 1, text: "进 1" },
              },
              puzzleHint: "9 + 1 = 10，再加上 ? = 12",
            },
          },
          {
            step: 4,
            tag: "回代验算",
            title: "验算：26 + 97 = 123，三位完全对上！",
            narration:
              "26 + 97：6 + 7 = 13 写 3 进 1，2 + 9 + 1 = 12 写 2 进 1，百位正好是 1，得 123！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "完整算式", value: "26 + 97 = 123", tone: "teal" },
              { label: "三个未知数", value: "★=1, 十位2, 个位7", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "回代验算：26 + 97 = 123 ✓",
              verticalGrid: {
                operator: "+",
                top: ["2", "6"],
                bottom: ["9", "7"],
                result: ["1", "2", "3"],
                carryMark: { col: 1, text: "进 1" },
              },
              puzzleHint: "26 + 97 = 123 验算通过 ✓",
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：★ = 1，十位填 2，个位填 7！",
            narration:
              "记住“黄金三角”法宝：以后见到两个数相加多出最高一位，最高位永远先直接写 1！",
            tipTitle: "黄金三角竖式谜口诀",
            tipBody: "两数相加多一位，多出首位必是 1；定好首位看末尾，一路进位全解开！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "黄金三角规律", value: "多出首位 = 1", tone: "teal" },
              { label: "答案算式", value: "26 + 97 = 123", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "26 + 97 = 123 ✓",
              verticalGrid: {
                operator: "+",
                top: ["2", "6"],
                bottom: ["9", "7"],
                result: ["1", "2", "3"],
              },
              puzzleHint: "★=1，十位=2，个位=7 ✓",
            },
          },
        ],
      }),
    },
    {
      id: "hanzi-same-digit",
      modeLabel: "拓展拔高 · 跨模型 · 汉字相同数字谜（分情况排除）",
      bookPart: "B版",
      tier: "challenge",
      title: "小爱 + 爱 = 爱6：相同汉字代表相同数字，怎么排除假答案？",
      subtitle: "同一汉字要填同一个数字！个位冒出两种可能时，学会逐一检验、淘汰冲突的那一个！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "在加法竖式“小爱 + 爱 = 爱6”中，相同的汉字代表相同的数字，不同的汉字代表不同的数字。请问“小”和“爱”各代表几？",
        formulas: [
          { id: "f1", latex: "\\text{个位：爱} + \\text{爱 末位为 6} \\implies \\text{爱} = 3 \\text{ 或 } \\text{爱} = 8", comment: "两个相同数字相加末尾是 6，只有 3+3=6 和 8+8=16 两种可能" },
          { id: "f2", latex: "\\text{若 爱}=3\\text{（无进位）}\\implies \\text{十位 小}=\\text{爱}=3\\text{（违背不同汉字不同数字 ✕）}", comment: "把“爱 = 3”代入十位立刻发现矛盾，果断淘汰！" },
          { id: "f3", latex: "\\text{若 爱}=8\\text{（进 1）}\\implies \\text{十位 小}+1=8 \\implies \\text{小}=7\\text{（}78+8=86\\text{ ✓）}", comment: "唯一正解：小 = 7，爱 = 8" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题找线索",
            title: "方框变成汉字了！个位“爱 + 爱”末尾是 6，有几种可能？",
            narration:
              "这次同一个汉字“爱”出现了三次，它们必须代表同一个数字，而且“小”和“爱”不能是同一个数字！先看个位：两个相同的“爱”相加，末尾得 6，猜猜“爱”可能是哪两个数字？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "汉字竖式", value: "小爱 + 爱 = 爱6" },
              { label: "小 / 爱", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "原始谜题：小爱 + 爱 = 爱6（不同汉字代表不同数字）",
              verticalGrid: {
                operator: "+",
                top: ["小", "爱"],
                bottom: ["爱"],
                result: ["爱", "6"],
              },
              puzzleHint: "相同的“爱”相加末尾是 6，有哪些可能？",
            },
          },
          {
            step: 2,
            tag: "列出两种候选",
            title: "3 + 3 = 6 和 8 + 8 = 16 都可以！试一试“爱 = 3”行不行？",
            narration:
              "如果让“爱 = 3”，个位 3 + 3 = 6 没有向十位进位！那看十位：上面是“小”，下面什么也没加，结果直接落下来变成“爱”（也就是 3）！这会出现什么问题？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "“爱”的候选", value: "3 或 8", tone: "teal" },
              { label: "检验 爱 = 3", value: "行不行？", tone: "coral" },
            ],
            checkpoint: {
              question: "如果“爱 = 3”（个位无进位），为什么会推出矛盾？",
              options: ["十位会变成 小 = 3，和 爱 = 3 重复了", "3 + 3 不等于 6", "两位数会变成三位数"],
              correctIndex: 0,
              feedbackCorrect: "太敏锐了！无进位时“小”被迫也等于 3，违背了“不同汉字代表不同数字”，所以果断淘汰 爱 = 3！",
              feedbackWrong: "看看十位：如果个位没进位，十位就是“小 = 爱”，两个不同汉字变成同一个数啦！",
            },
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "试探 爱 = 3：无进位导致 小 = 3 = 爱（冲突，淘汰！）",
              verticalGrid: {
                operator: "+",
                top: ["小", "3"],
                bottom: ["3"],
                result: ["3", "6"],
                highlightCol: 1,
              },
              puzzleHint: "小 = 3 和 爱 = 3 撞数字了 ✕ → 改试 爱 = 8！",
            },
          },
          {
            step: 3,
            tag: "锁定 爱 = 8",
            title: "淘汰 3，锁定“爱 = 8”！个位 8 + 8 = 16 进 1，那么“小”是几？",
            narration:
              "换成“爱 = 8”太神奇了：个位 8 + 8 = 16，写 6 向十位进 1！现在看十位：“小”加上进上来的 1 等于 8，那“小”代表几？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "锁定 爱", value: "8 (进位 1)", tone: "teal" },
              { label: "十位 小", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "当“爱 = 8”时，十位 小 + 进位1 = 8，那么“小”代表几？",
              options: ["6", "7", "9"],
              correctIndex: 1,
              feedbackCorrect: "全对！7 + 1 = 8，78 + 8 = 86，小 = 7、爱 = 8 互不重复，完美通关！",
              feedbackWrong: "十位是 小 + 1 = 8，用 8 − 1 算算！",
            },
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "爱 = 8（8+8=16 进 1），十位 ? + 1 = 8",
              verticalGrid: {
                operator: "+",
                top: ["?", "8"],
                bottom: ["8"],
                result: ["8", "6"],
                highlightCol: 1,
                carryMark: { col: 1, text: "进 1" },
              },
              puzzleHint: "个位进 1 到十位：? + 1 = 8",
            },
          },
          {
            step: 4,
            tag: "回代验算",
            title: "验算：78 + 8 = 86，每个汉字都严丝合缝！",
            narration:
              "检查全部规则：小 = 7，爱 = 8（不同汉字代表不同数字 ✓），78 + 8 = 86（算式成立 ✓），而且是唯一解！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "小 / 爱", value: "7 / 8", tone: "coral" },
              { label: "验算", value: "78 + 8 = 86 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "唯一正解：78 + 8 = 86 ✓",
              verticalGrid: {
                operator: "+",
                top: ["7", "8"],
                bottom: ["8"],
                result: ["8", "6"],
                carryMark: { col: 1, text: "进 1" },
              },
              puzzleHint: "小 = 7，爱 = 8（互不相同 ✓）",
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：小 = 7，爱 = 8！",
            narration:
              "当突破口出现 2 种可能时不要慌，像小侦探一样分别代入检验，撞墙的就淘汰，剩下的就是唯一真相！",
            tipTitle: "汉字竖式谜侦探口诀",
            tipBody: "同字同数、异字异数；遇两可能莫乱猜，分路代入看进位，撞墙淘汰留真解！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "小", value: "7", tone: "teal" },
              { label: "爱", value: "8", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "78 + 8 = 86 ✓",
              verticalGrid: {
                operator: "+",
                top: ["7", "8"],
                bottom: ["8"],
                result: ["8", "6"],
              },
              puzzleHint: "分情况排除法圆满成功 ✓",
            },
          },
        ],
      }),
    },
    {
      id: "mul-vertical-puzzle",
      modeLabel: "拓展拔高 · 换算符+藏条件 · 乘法竖式谜初探",
      bookPart: "B版",
      tier: "challenge",
      title: "□8 × □ = 234：背乘法口诀找末尾 4 的突破口！",
      subtitle: "把加减竖式谜的侦探法升级到乘法！先用 8 的口诀锁定乘数候选，再估算百位淘汰假解！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "在乘法竖式 □8 × □ = 234 中（乘数是一位数），两个方框里分别应该填什么数字？",
        formulas: [
          { id: "f1", latex: "\\text{个位：}8 \\times \\square\\text{ 末位为 4} \\implies \\text{乘数} = 3 \\text{ 或 } 8", comment: "背 8 的乘法口诀：三八二十四、八八六十四" },
          { id: "f2", latex: "\\text{试乘数 }8\\text{：}28\\times 8=224,\\ 38\\times 8=304\\text{（都不是 234 ✕）}", comment: "把乘数 8 代进去估算，刚好跳过 234，淘汰！" },
          { id: "f3", latex: "\\text{乘数}=3\\text{：}8\\times 3=24\\text{（进 2）}\\implies \\square\\times 3+2=23 \\implies \\square=7", comment: "唯一正解：78 × 3 = 234" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题找口诀",
            title: "升级成乘法竖式了！8 乘以几，得数末尾才会是 4？",
            narration:
              "前面都是加减竖式，这次挑战乘法竖式 □8 × □ = 234！突破口依然在个位：背一遍 8 的乘法口诀，8 乘以哪两个一位数，结果的个位是 4？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "乘法竖式", value: "□8 × □ = 234" },
              { label: "两框答案", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "原始竖式：□8 × □ = 234，先看个位 8 × □ 末位是 4！",
              verticalGrid: {
                operator: "×",
                top: ["□", "8"],
                bottom: ["□"],
                result: ["2", "3", "4"],
              },
              puzzleHint: "背 8 的口诀：几八得几十4？",
            },
          },
          {
            step: 2,
            tag: "枚举淘汰乘数",
            title: "口诀指向 3 和 8！分别试一试，哪个乘数能凑出 234？",
            narration:
              "三八二十四（乘数 3），八八六十四（乘数 8）！先试试乘数 = 8：28 × 8 = 224（小了），38 × 8 = 304（大了），正好跳过了 234！所以一位乘数只能是几？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "乘数候选", value: "3 或 8", tone: "teal" },
              { label: "锁定一位乘数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "排除乘数 8 之后，竖式里的一位乘数方框里只能填几？",
              options: ["3", "4", "8"],
              correctIndex: 0,
              feedbackCorrect: "太棒了！乘数锁定为 3！（也可以用 234 ÷ 8 除不尽一秒淘汰 8！）",
              feedbackWrong: "28×8=224、38×8=304 都凑不出 234，所以另一个候选 3 才是真解！",
            },
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "乘数 8 试算 224/304 跳过 234 ✕ → 锁定乘数 = ?",
              verticalGrid: {
                operator: "×",
                top: ["□", "8"],
                bottom: ["?"],
                result: ["2", "3", "4"],
                highlightCol: 0,
              },
              puzzleHint: "三八二十四，乘数 = 3（向十位进 2！）",
            },
          },
          {
            step: 3,
            tag: "求被乘数十位",
            title: "乘数是 3：个位 8×3=24 进 2，十位 □×3 + 2 = 23，□ 填几？",
            narration:
              "把乘数 3 填好！个位 8 × 3 = 24，写 4 向十位进 2！那么十位必须满足 □ × 3 + 2 = 23，也就是 □ × 3 = 21！十位方框填几？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "个位进位", value: "8×3=24 (进2)", tone: "teal" },
              { label: "十位 □", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "□ × 3 + 2 = 23（即 □ × 3 = 21），十位方框里填几？",
              options: ["6", "7", "8"],
              correctIndex: 1,
              feedbackCorrect: "全对！三七二十一，21 + 2 = 23，所以十位填 7！",
              feedbackWrong: "先用 23 减去进上来的 2 得 21，再背 3 的口诀：三几二十一？",
            },
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "十位：? × 3 + 进位2 = 23 → ? × 3 = 21",
              verticalGrid: {
                operator: "×",
                top: ["?", "8"],
                bottom: ["3"],
                result: ["2", "3", "4"],
                highlightCol: 1,
                carryMark: { col: 1, text: "进 2" },
              },
              puzzleHint: "三七二十一，21 + 2 = 23！",
            },
          },
          {
            step: 4,
            tag: "回代验算",
            title: "验算：78 × 3 = 210 + 24 = 234！",
            narration:
              "70 × 3 = 210，8 × 3 = 24，210 + 24 = 234，一个数字也不差！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "完整算式", value: "78 × 3 = 234", tone: "teal" },
              { label: "两框答案", value: "7 和 3 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "验算通过：78 × 3 = 234 ✓",
              verticalGrid: {
                operator: "×",
                top: ["7", "8"],
                bottom: ["3"],
                result: ["2", "3", "4"],
                carryMark: { col: 1, text: "进 2" },
              },
              puzzleHint: "70×3 + 8×3 = 210 + 24 = 234 ✓",
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：被乘数十位填 7，乘数填 3（78 × 3 = 234）！",
            narration:
              "乘法竖式谜同样是从个位口诀找突破口，再结合高位估算把假候选统统淘汰！",
            tipTitle: "乘法竖式谜口诀",
            tipBody: "末位乘法定候选，高位估算排假解；算十位别忘加进位，回代乘法验一遍！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "被乘数", value: "78", tone: "teal" },
              { label: "乘数", value: "3", tone: "coral" },
            ],
            sceneState: {
              kind: "balance-puzzle",
              mode: "arith-puzzle",
              annotation: "78 × 3 = 234 ✓",
              verticalGrid: {
                operator: "×",
                top: ["7", "8"],
                bottom: ["3"],
                result: ["2", "3", "4"],
              },
              puzzleHint: "十位填 7，乘数填 3 ✓",
            },
          },
        ],
      }),
    },
  ],
};
