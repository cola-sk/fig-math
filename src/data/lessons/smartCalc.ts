import type { MathLesson } from "../../types/lesson";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const smartCalcLesson: MathLesson = {
  id: "smart-calc",
  chapterId: "grade2-smart-calc",
  chapterTitle: "加减法多步巧算",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "思维第 13 讲",
  title: "加减法多步巧算（凑整、搬家与分组抵消）",
  summary:
    "拒绝硬算大竖式！掌握借数凑整、带符号搬家、基准数巧算、去括号变号与分组相消五大妙招，衔接三年级高斯求和！",
  engine: "combo-visual",
  keywords: ["巧算", "凑整", "带符号搬家", "基准数", "去括号", "分组相消"],
  editionMappings: EDITION_MAPPINGS["smart-calc"],
  variants: [
    {
      id: "round-up-adjust",
      modeLabel: "基础母题 · 借数凑整（多加要减回）",
      bookPart: "A版",
      tier: "base",
      title: "99 + 98 + 97：把三个数都先凑成整百，最后怎么还账？",
      subtitle: "离整百只差一点点！先借几凑成 100 + 100 + 100，再把借来的全部还回去！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "用巧算的方法计算：99 + 98 + 97 = ？",
        formulas: [
          { id: "f1", latex: "99 + 98 + 97 = (100 - 1) + (100 - 2) + (100 - 3)", comment: "把每个接近 100 的数都改写成整百减去差额" },
          { id: "f2", latex: "= (100 + 100 + 100) - (1 + 2 + 3) = 300 - 6 = 294", comment: "3 个 100 凑 300，再还掉借来的 6" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题观察",
            title: "99、98、97 离哪个超级好算的整百数只差一点点？",
            narration:
              "如果要列竖式硬算 99 + 98 + 97，连续进位太容易出错啦！抬头仔细瞧瞧这三个数：99、98、97，它们都紧紧挨着哪一个整百数？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "原算式", value: "99 + 98 + 97" },
              { label: "巧算得数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "原始算式：99 + 98 + 97（每个数都快到 100 啦！）",
              cards: [
                { id: "a", text: "99", tone: "coral" },
                { id: "b", text: "98", tone: "teal" },
                { id: "c", text: "97", tone: "blue" },
              ],
            },
          },
          {
            step: 2,
            tag: "借数凑整百",
            title: "给 99 借 1、给 98 借 2、给 97 借 3，一共借了多少？",
            narration:
              "太爽了！借完之后三个数全变成了 100 + 100 + 100 = 300！但是有借有还，数一数我们刚才一共向旁边多借了多少？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "三个整百之和", value: "300", tone: "teal" },
              { label: "一共多借了", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "把 99、98、97 都凑成 100，一共多加了（借了）多少？",
              options: ["3", "6", "9"],
              correctIndex: 1,
              feedbackCorrect: "算得真快！1 + 2 + 3 = 6，刚才一共多加了 6，最后要减掉 6！",
              feedbackWrong: "99 差 1、98 差 2、97 差 3，把 1 + 2 + 3 加起来是多少？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "先全凑成 100（合 300），记住一共多借了 1 + 2 + 3 = ?",
              cards: [
                { id: "a", text: "100 (−1)", tone: "coral" },
                { id: "b", text: "100 (−2)", tone: "teal" },
                { id: "c", text: "100 (−3)", tone: "blue" },
              ],
              rows: [
                { label: "3 个 100 合起来 = 300", badge: "多借了 ?", active: true },
              ],
            },
          },
          {
            step: 3,
            tag: "多加要减回",
            title: "300 减掉多借的 6，最终得数是多少？",
            narration:
              "刚才凑整百时多加了 6，现在把这 6 还回去（多加了就要减掉！）。算一算 300 − 6 等于多少？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "整百和 / 还账", value: "300 / −6", tone: "teal" },
              { label: "最终得数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "99 + 98 + 97 = 300 − 6，最终得数是多少？",
              options: ["294", "296", "306"],
              correctIndex: 0,
              feedbackCorrect: "全对！300 − 6 = 294！完全不用列竖式，心算三秒搞定！",
              feedbackWrong: "多加了 6 要“减” 6 而不是加 6：300 − 6 = ?",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "有借有还：300 − 6 = ?",
              rows: [
                { label: "100 + 100 + 100 = 300", badge: "凑整百", active: true },
                { label: "300 − (1 + 2 + 3) = ?", badge: "还掉借的 6" },
              ],
            },
          },
          {
            step: 4,
            tag: "移多补少巧验",
            title: "换一招验算：99 匀 1 给 97，三个数全变成 98！",
            narration:
              "99 + 98 + 97 = 98 × 3 = (100 − 2) × 3 = 300 − 6 = 294！个位 9 + 8 + 7 = 24 末尾也是 4，万无一失！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "凑整得数", value: "294", tone: "coral" },
              { label: "末位验算", value: "9+8+7=24 (尾4) ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "99 + 98 + 97 = 300 − 6 = 294 ✓",
              cards: [
                { id: "a", text: "99", tone: "muted" },
                { id: "b", text: "98", tone: "muted" },
                { id: "c", text: "97", tone: "muted" },
                { id: "d", text: "= 294 ✓", tone: "coral" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：99 + 98 + 97 = 294！",
            narration:
              "以后碰到 99、198、999 这种紧贴整百整千的数，大胆先借几凑整，最后一定记得把借来的减回来！",
            tipTitle: "凑整巧算口诀",
            tipBody: "见 98、99 先凑整，借来多少记心中；多加了要减回，少加了要补加！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "巧算步骤", value: "300 − 6", tone: "teal" },
              { label: "得数", value: "294", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "300 − 6 = 294 ✓",
              rows: [
                { label: "99 + 98 + 97 = 300 − 6", badge: "294 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "move-with-sign",
      modeLabel: "经典变式 · 转化 · 带符号搬家找好朋友",
      bookPart: "A版",
      tier: "standard",
      title: "67 + 28 + 33 − 18：数字搬家时，必须背上谁一起走？",
      subtitle: "加减混合也能找“凑整好朋友”！铁律：每个数字搬家时，必须连同它前面紧挨着的符号一起搬！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "用带符号搬家的方法巧算：67 + 28 + 33 − 18 = ？",
        formulas: [
          { id: "f1", latex: "67 + 28 + 33 - 18 = (67 + 33) + (28 - 18)", comment: "+33 背着加号搬到 67 身边，−18 背着减号跟在 28 后面" },
          { id: "f2", latex: "= 100 + 10 = 110", comment: "两对好朋友一秒凑出整百和整十" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题找好朋友",
            title: "67 和谁相加刚好凑 100？28 和谁相减刚好变整十？",
            narration:
              "这次变成了加减混合长算式：67 + 28 + 33 − 18！从左往右硬算有点绕，睁大眼睛找“凑整好朋友”：67 的尾巴是 7，谁的尾巴是 3？28 和 18 的尾巴又都是谁？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "原算式", value: "67 + 28 + 33 − 18" },
              { label: "巧算得数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "原始算式：67 + 28 + 33 − 18（找找两对凑整好朋友！）",
              cards: [
                { id: "a", text: "67", tone: "coral" },
                { id: "b", text: "+ 28", tone: "teal" },
                { id: "c", text: "+ 33", tone: "coral" },
                { id: "d", text: "− 18", tone: "teal" },
              ],
            },
          },
          {
            step: 2,
            tag: "带符号搬家",
            title: "把 +33 搬到 67 身边！搬家后的两对算式各等于多少？",
            narration:
              "注意搬家铁律：每个数字前面紧挨着的“+”或“−”是它的小书包，搬家必须背着书包一起走！所以“+33”搬到 67 旁边，“−18”留在 +28 后面，变成 (67 + 33) + (28 − 18)！第一对 67 + 33 等于几？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "重排算式", value: "(67+33) + (28−18)", tone: "teal" },
              { label: "第一对 / 第二对", value: "? / ?", tone: "coral" },
            ],
            checkpoint: {
              question: "带符号搬家变成 (67 + 33) + (28 − 18)，两对好朋友的结果分别是？",
              options: ["90 和 10", "100 和 10", "100 和 46"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！67 + 33 = 100，28 − 18 = 10！（千万别把 −18 错看成 +18 哦！）",
              feedbackWrong: "67 + 33 凑整百得 100；28 后面背的是“减号 18”，28 − 18 = 10！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "背着符号小书包搬家：(67 + 33) + (28 − 18)",
              rows: [
                { label: "红队好朋友：67 + 33", badge: "凑整百 = ?", active: true },
                { label: "绿队好朋友：28 − 18", badge: "同尾相减 = ?", active: true },
              ],
            },
          },
          {
            step: 3,
            tag: "终局汇总",
            title: "100 + 10，一眼秒杀结果是多少？",
            narration:
              "两对好朋友各自凑出了 100 和 10，把它们加在一起吧！",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "两对得数", value: "100 与 10", tone: "teal" },
              { label: "最终结果", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "67 + 28 + 33 − 18 的最终得数是多少？",
              options: ["100", "110", "120"],
              correctIndex: 1,
              feedbackCorrect: "全对！100 + 10 = 110！",
              feedbackWrong: "把 100 和 10 加起来：100 + 10 = ?",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "100 + 10 = ?",
              rows: [
                { label: "(67 + 33) + (28 − 18) = 100 + 10", badge: "?", active: true },
              ],
            },
          },
          {
            step: 4,
            tag: "顺算验算",
            title: "从左往右老老实实验算一遍：67+28=95，95+33=128，128−18=110！",
            narration:
              "一模一样是 110！对比一下：带符号搬家把三次进退位全消灭了，又快又不容易算错！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "巧算结果", value: "110", tone: "coral" },
              { label: "从左顺算", value: "128 − 18 = 110 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "顺算验算一致：110 ✓",
              cards: [
                { id: "a", text: "67+33=100", tone: "coral" },
                { id: "b", text: "28−18=10", tone: "teal" },
                { id: "c", text: "合计 110 ✓", tone: "blue" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：67 + 28 + 33 − 18 = 110！",
            narration:
              "加减同级运算里，想怎么换位置找好朋友都可以，唯一的铁律是“背着前面的符号搬家”！",
            tipTitle: "带符号搬家口诀",
            tipBody: "加减搬家找朋友，凑百配尾最轻松；数字挪窝别丢包，背上前面符号走！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "凑整组合", value: "100 + 10", tone: "teal" },
              { label: "最终得数", value: "110", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "(67 + 33) + (28 − 18) = 110 ✓",
              rows: [
                { label: "67 + 28 + 33 − 18", badge: "= 110 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "benchmark-number",
      modeLabel: "经典变式 · 藏条件 · 基准数巧算（多退少补）",
      bookPart: "A版",
      tier: "standard",
      title: "48 + 51 + 49 + 52 + 50：全都围着 50 转，怎么一口气算完？",
      subtitle: "5 个数紧紧挨着同一个“基准数 50”！把多出来的和少出来的互相抵消，直接 50 × 5！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "用基准数法巧算下面 5 个数的和：48 + 51 + 49 + 52 + 50 = ？",
        formulas: [
          { id: "f1", latex: "\\text{选基准数 }50\\text{：}(-2)+(+1)+(-1)+(+2)+0 = 0", comment: "每个数对比 50 的零头刚好正负抵消！" },
          { id: "f2", latex: "48 + 51 + 49 + 52 + 50 = 50 \\times 5 + 0 = 250", comment: "5 个 50 直接相乘得 250" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题找中心",
            title: "48、51、49、52、50 这 5 个数全挤在谁的周围？",
            narration:
              "这次一下来了 5 个两位数相加！仔细瞅瞅它们：有的比 50 稍微小一丢丢，有的比 50 稍微大一丢丢，全都围着“50”这个中心点转！如果我们把 50 请出来当“基准数”，每个数离 50 差多少？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "原算式", value: "48+51+49+52+50" },
              { label: "基准数 / 总和", value: "50 / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "原始条件：5 个数全部围绕整十数 50 上下波动！",
              cards: [
                { id: "a", text: "48", tone: "blue" },
                { id: "b", text: "51", tone: "teal" },
                { id: "c", text: "49", tone: "blue" },
                { id: "d", text: "52", tone: "teal" },
                { id: "e", text: "50", tone: "coral" },
              ],
            },
          },
          {
            step: 2,
            tag: "算零头抵消",
            title: "对比 50 写出零头：−2, +1, −1, +2, 0，合起来剩多少？",
            narration:
              "48 比 50 少 2（记 −2），51 多 1（+1），49 少 1（−1），52 多 2（+2），50 刚好差 0！看一看：−2 和 +2 互相抵消，+1 和 −1 也互相抵消！全部零头合起来等于几？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "五个零头", value: "−2, +1, −1, +2, 0", tone: "teal" },
              { label: "零头总和", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "五个零头 (−2) + (+1) + (−1) + (+2) + 0 抵消后一共剩多少？",
              options: ["0", "2", "4"],
              correctIndex: 0,
              feedbackCorrect: "太爽了！多出来的刚好把少的全部补平，零头总和 = 0！",
              feedbackWrong: "一对一对抵消看：52 多出的 2 刚好补给 48，51 多出的 1 刚好补给 49！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "多退少补互相抵消：−2 抵 +2，−1 抵 +1！",
              rows: [
                { label: "48(50−2) + 52(50+2) → 零头抵消", badge: "= 50 + 50", active: true },
                { label: "49(50−1) + 51(50+1) → 零头抵消", badge: "= 50 + 50", active: true },
              ],
            },
          },
          {
            step: 3,
            tag: "乘法收官",
            title: "零头清零！5 个数全拉平变成了 5 个 50，一共是多少？",
            narration:
              "移多补少拉平后，5 个数全变成了整整齐齐的 50！算一算 50 × 5 等于多少？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "拉平算式", value: "50 × 5 + 0", tone: "teal" },
              { label: "总和", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "48 + 51 + 49 + 52 + 50 = 50 × 5，最终得数是多少？",
              options: ["200", "240", "250"],
              correctIndex: 2,
              feedbackCorrect: "全对！五五二十五，50 × 5 = 250！",
              feedbackWrong: "5 个 50 相加：50 + 50 = 100，4 个 50 是 200，5 个 50 是多少？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "5 个 50 相加 = 50 × 5 = ?",
              cards: [
                { id: "a", text: "50", tone: "teal" },
                { id: "b", text: "50", tone: "teal" },
                { id: "c", text: "50", tone: "teal" },
                { id: "d", text: "50", tone: "teal" },
                { id: "e", text: "50", tone: "coral" },
              ],
            },
          },
          {
            step: 4,
            tag: "配对验算",
            title: "配对凑百验算：(48+52) + (49+51) + 50 = 100 + 100 + 50 = 250！",
            narration:
              "不管是基准数法还是配对凑百法，算出来都是 250！而且基准数法以后到三年级学“平均数”时还是超好用的心算神技！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "基准数法", value: "50 × 5 = 250 ✓", tone: "teal" },
              { label: "凑百验算", value: "100+100+50=250 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "两种巧算完全一致：250 ✓",
              rows: [
                { label: "48+52=100，49+51=100，再加 50", badge: "= 250 ✓", active: true },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：48 + 51 + 49 + 52 + 50 = 250！",
            narration:
              "一堆数字长得很像、都挨着某个整十整百数时，立刻用基准数法“先算整块、再调零头”！",
            tipTitle: "基准数巧算口诀",
            tipBody: "众数围着中心转，请出整十当基准；基准乘个数，再加上正负零头和！（相关母题：三年级平均数）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "基准数", value: "50 (共 5 个)", tone: "teal" },
              { label: "总和", value: "250", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "50 × 5 + 0 = 250 ✓",
              rows: [
                { label: "48 + 51 + 49 + 52 + 50", badge: "= 250 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "bracket-sign-flip",
      modeLabel: "拓展拔高 · 藏条件 · 减号后面去括号变号陷阱",
      bookPart: "B版",
      tier: "challenge",
      title: "156 − (56 + 29)：去掉括号后，里面的加号会变减号吗？",
      subtitle: "二三年级最高频计算坑！用“带 156 元去超市买两件东西”的生活故事，一辈子记住减号后去括号要变号！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "用去括号巧算：156 − (56 + 29) = ？",
        formulas: [
          { id: "f1", latex: "156 - (56 + 29) = 156 - 56 - 29", comment: "一共花掉 56 元和 29 元 = 先花 56 元，再花 29 元（括号里 + 变 −）！" },
          { id: "f2", latex: "= 100 - 29 = 71", comment: "先算 156 − 56 = 100，轻松秒杀！" },
        ],
        steps: [
          {
            step: 1,
            tag: "故事代入",
            title: "带 156 元买 56 元书包和 29 元文具盒，拆开付钱怎么算？",
            narration:
              "算式 156 − (56 + 29) 如果先算括号里 56 + 29 = 85 再算 156 − 85，要进位又要退位！看 156 和 56 尾巴一模一样，如果把括号拆掉先减 56，那后面的 29 应该是“加 29”还是“减 29”？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "原算式", value: "156 − (56 + 29)" },
              { label: "最终得数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "原始算式：156 − (56 + 29)，括号前面是减号“−”！",
              cards: [
                { id: "a", text: "带 156 元", tone: "blue" },
                { id: "b", text: "书包 56 元", tone: "coral" },
                { id: "c", text: "文具 29 元", tone: "coral" },
              ],
            },
          },
          {
            step: 2,
            tag: "破除变号大坑",
            title: "两件东西都要花钱！去括号后是 156 − 56 + 29 还是 156 − 56 − 29？",
            narration:
              "想想超市结账：合在一起付 (56 + 29) 元，和先付 56 元、再付 29 元，花的钱完全一样！两样都要从 156 元里扣掉，所以括号去掉后，“+ 29”必须变成什么？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "括号前符号", value: "减号“−”", tone: "coral" },
              { label: "去括号写法", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "156 − (56 + 29) 去掉括号后，正确的算式是哪一个？",
              options: ["156 − 56 + 29", "156 − 56 − 29", "156 + 56 − 29"],
              correctIndex: 1,
              feedbackCorrect: "太清醒了！括号前面是减号，去掉括号里面要变号，+ 变 −：156 − 56 − 29！",
              feedbackWrong: "56 元和 29 元都是你花出去的钱，不能付完 56 元反而白赚 29 元哦！两笔都要减掉！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "减号后面去括号，括号里的 + 变 −：156 − 56 − 29！",
              rows: [
                { label: "错写法：156 − 56 + 29（多加了 29 ✕）", badge: "大坑！" },
                { label: "正写法：156 − 56 − 29（两件都扣钱 ✓）", badge: "先算 156−56", active: true },
              ],
            },
          },
          {
            step: 3,
            tag: "终局秒算",
            title: "156 − 56 = 100，再算 100 − 29 等于多少？",
            narration:
              "拆掉括号后瞬间爽翻了：156 − 56 正好等于整百 100！再用 100 减去 29，剩下多少钱？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "第一步", value: "156 − 56 = 100", tone: "teal" },
              { label: "100 − 29", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "100 − 29 等于多少？",
              options: ["71", "79", "81"],
              correctIndex: 0,
              feedbackCorrect: "全对！100 − 29 = 71！（心里想 100 − 30 + 1 = 71 更快！）",
              feedbackWrong: "把 29 凑成 30：100 − 30 = 70，多减了 1 再加回 1！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "156 − 56 − 29 = 100 − 29 = ?",
              rows: [
                { label: "第一步：156 − 56 = 100", badge: "凑整百 ✓", active: true },
                { label: "第二步：100 − 29 = ?", badge: "心算收尾" },
              ],
            },
          },
          {
            step: 4,
            tag: "按原序验算",
            title: "按括号原序验算：56 + 29 = 85，156 − 85 = 71！",
            narration:
              "两种算序都是 71！顺带记住另一半：如果是 156 − (56 − 29)，括号里减号也要变加号，变成 156 − 56 + 29 = 129！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "去括号巧算", value: "100 − 29 = 71 ✓", tone: "teal" },
              { label: "原序验算", value: "156 − 85 = 71 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "验算通过：156 − 85 = 71 ✓",
              cards: [
                { id: "a", text: "156−56=100", tone: "teal" },
                { id: "b", text: "100−29=71 ✓", tone: "coral" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：156 − (56 + 29) = 71！",
            narration:
              "记住超市花钱的故事，以后看见括号前面站着减号，立刻警铃大作——里面全部变号！",
            tipTitle: "添去括号变号口诀",
            tipBody: "括号前是加号，去括号不变号；括号前是减号，去括号里面全变号（+ 变 −，− 变 +）！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "核心法则", value: "减号后去括号变号", tone: "teal" },
              { label: "最终得数", value: "71", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "156 − (56 + 29) = 156 − 56 − 29 = 71 ✓",
              rows: [
                { label: "156 − 56 − 29 = 100 − 29", badge: "= 71 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "alternating-group-cancel",
      modeLabel: "拓展拔高 · 跨模型 · 分组相消长算式（衔接高斯）",
      bookPart: "B版",
      tier: "challenge",
      title: "20 − 19 + 18 − 17 + … + 2 − 1：二十个数加加减减怎么一秒算？",
      subtitle: "把一长串加减交替的算式每两个打包成一组，每组得数居然全是 1！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "用分组巧算的方法计算下面这道长算式：20 − 19 + 18 − 17 + 16 − 15 + … + 4 − 3 + 2 − 1 = ？",
        formulas: [
          { id: "f1", latex: "(20 - 19) + (18 - 17) + \\cdots + (2 - 1)", comment: "从头开始每相邻两个数打成一个小括号" },
          { id: "f2", latex: "\\text{共有 } 20 \\div 2 = 10\\text{（组）}，\\quad \\text{每组} = 1 \\implies 10 \\times 1 = 10", comment: "20 个数两两分组共 10 组，每组都是 1" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题观察",
            title: "从 20 一路减加减加到 1，总共 20 个数！怎么打包最快？",
            narration:
              "这道长算式一减一加交替排了整整 20 个数！从左往右一步步算不仅慢还容易算串行。试着把相邻的两个数两两拉手打个括号：(20 − 19)、(18 − 17)……你发现每个小括号里等于几？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "算式总项数", value: "20 个数 (20 到 1)" },
              { label: "最终得数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "原始长算式：20 − 19 + 18 − 17 + … + 2 − 1",
              cards: [
                { id: "g1", text: "20 − 19", tone: "coral" },
                { id: "g2", text: "18 − 17", tone: "teal" },
                { id: "g3", text: "……", tone: "muted" },
                { id: "g4", text: "2 − 1", tone: "blue" },
              ],
            },
          },
          {
            step: 2,
            tag: "两两打包分组",
            title: "每组都是 1！从 20 到 1 一共 20 个数，两两一组能分几组？",
            narration:
              "注意看每个括号前面都是“+”号，所以添括号完全不变号：(20 − 19) + (18 − 17) + … + (2 − 1)，每个括号里都稳稳等于 1！从 20 到 1 一共有 20 个数，每 2 个打包成 1 组，一共分成了多少组？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "每组得数", value: "全是 1", tone: "teal" },
              { label: "一共分几组", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "从 20 到 1 共 20 个数，每 2 个打成 1 组，一共分成几组？",
              options: ["9 组", "10 组", "20 组"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！20 ÷ 2 = 10 组，刚好全部配完，没有落单的数字！",
              feedbackWrong: "一共有 20 个数，每 2 个凑成 1 组，20 ÷ 2 是几组？",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "每两个数打包成 1 组，每组得数都是 1！共有 20 ÷ 2 = ? 组",
              rows: [
                { label: "(20−19) + (18−17) + (16−15) + … + (2−1)", badge: "每组 = 1", active: true },
                { label: "20 个数 ÷ 2 个/组", badge: "= ? 组" },
              ],
            },
          },
          {
            step: 3,
            tag: "终局追问",
            title: "10 组相加，每组都是 1，整个长算式结果是多少？",
            narration:
              "10 个 1 连加在一起，这么吓人的长算式，答案居然简单到不敢相信！是多少？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "组数 × 每组", value: "10 组 × 1", tone: "teal" },
              { label: "最终得数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "20 − 19 + 18 − 17 + … + 2 − 1 的最终结果是多少？",
              options: ["1", "10", "20"],
              correctIndex: 1,
              feedbackCorrect: "全对！10 × 1 = 10！就算改成从 100 算到 1，照样一秒答出 50！",
              feedbackWrong: "有 10 组，每组等于 1，10 个 1 加起来是 10 × 1！",
            },
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "10 组 × 每组 1 = ?",
              rows: [
                { label: "1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1", badge: "共 10 组", active: true },
              ],
            },
          },
          {
            step: 4,
            tag: "缩小版验算",
            title: "先拿缩小版 6−5+4−3+2−1 验证：6−5=1,+4=5,−3=2,+2=4,−1=3！",
            narration:
              "6 个数顺着算得 3（正好 6 ÷ 2 = 3）！那么 20 个数顺着算一定正好得 20 ÷ 2 = 10，完全正确！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "缩小版(6数)", value: "3 = 6÷2 ✓", tone: "teal" },
              { label: "本题(20数)", value: "10 = 20÷2 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "缩小版验算通过：20 ÷ 2 × 1 = 10 ✓",
              cards: [
                { id: "a", text: "共 20 个数", tone: "blue" },
                { id: "b", text: "两两分 10 组", tone: "teal" },
                { id: "c", text: "每组得 1", tone: "teal" },
                { id: "d", text: "总和 10 ✓", tone: "coral" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：20 − 19 + 18 − 17 + … + 2 − 1 = 10！",
            narration:
              "两两分组巧算就是三年级“高斯首尾配对求和”的亲兄弟，学会分组打包，再长的算式也不怕！",
            tipTitle: "加减交替分组口诀",
            tipBody: "加减交替长算式，相邻两个打括号；先算每组差多少，再数一共几组别忘检查有没有落单！（相关母题：三年级高斯求和）",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "分组算式", value: "10 组 × 1", tone: "teal" },
              { label: "最终得数", value: "10", tone: "coral" },
            ],
            sceneState: {
              kind: "combo-visual",
              mode: "make-ten",
              annotation: "10 × 1 = 10 ✓",
              rows: [
                { label: "(20−19) + (18−17) + … + (2−1)", badge: "= 10 ✓", active: true },
              ],
            },
          },
        ],
      }),
    },
  ],
};
