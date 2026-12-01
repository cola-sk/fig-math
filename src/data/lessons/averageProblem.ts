import type { MathLesson } from "../../types/lesson";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const averageProblemLesson: MathLesson = {
  id: "average-problem",
  chapterId: "grade3-average",
  chapterTitle: "平均数与移多补少",
  grade: 3,
  gradeLabel: "三年级",
  weekLabel: "思维第 7 讲",
  title: "平均数问题（移多补少与知均反求）",
  summary:
    "用“总和 ÷ 份数 = 平均数”和“削峰填谷（移多补少）”两条思路，从多组拉平走向补考拉高、去极值与加权平均陷阱。",
  engine: "segment-bar",
  keywords: ["平均数", "移多补少", "总和", "加权平均", "去极值"],
  editionMappings: EDITION_MAPPINGS["average-problem"],
  variants: [
    {
      id: "four-groups-balance",
      modeLabel: "基础母题 · 四组移多补少求平均",
      bookPart: "A版",
      tier: "base",
      title: "四组收集瓶子：移多补少拉平",
      subtitle: "先求总和定“平均水位线”，再看高于平均线的组一共多出多少个。",
      defaultParams: { base: 16 },
      paramDefs: [
        { key: "base", label: "第 1 组个数", min: 10, max: 24, step: 2, unit: "个" },
      ],
      build: ({ base }) => {
        const g1 = base;
        const g2 = base + 4;
        const g3 = base + 6;
        const g4 = base + 10;
        const total = g1 + g2 + g3 + g4;
        const avg = total / 4; // base + 5
        const moveCount = (g3 - avg) + (g4 - avg); // 1 + 5 = 6
        const maxBar = g4;

        return {
          problemStatement: `四个小组分别收集了 ${g1}、${g2}、${g3}、${g4} 个瓶子。平均每组多少个？至少要移动多少个瓶子，才能让每组一样多？`,
          formulas: [
            { id: "f1", latex: `\\text{总数} = ${g1} + ${g2} + ${g3} + ${g4} = ${total}`, comment: "先算四组瓶子总个数" },
            { id: "f2", latex: `\\text{平均每组} = ${total} \\div 4 = ${avg}\\text{（个）}`, comment: "总数平均分成 4 份，定出拉平高度" },
            { id: "f3", latex: `\\text{移动数} = (${g3} - ${avg}) + (${g4} - ${avg}) = ${g3 - avg} + ${g4 - avg} = ${moveCount}\\text{（个）}`, comment: "把高出平均线的部分搬给矮的组" },
          ],
          steps: [
            {
              step: 1,
              tag: "审题画图",
              title: "四组瓶子高低不齐，拉平后会落在哪？",
              narration: `四个小组分别有 ${g1}、${g2}、${g3}、${g4} 个瓶子，高矮各不相同。不着急动笔，先猜一猜：把它们移多补少拉平后，每组的个数会比 ${g1} 多、还是比 ${g4} 多？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "四组原有", value: `${g1}、${g2}、${g3}、${g4} 个` },
                { label: "平均每组", value: "?", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `原始条件：四组分别有 ${g1}、${g2}、${g3}、${g4} 个，平均数与移动数均未知`,
                rows: [
                  { id: "g1", label: `一组 (${g1})`, color: "blue", parts: 1, partLabel: `${g1}`, visualTotalRatio: g1 / maxBar },
                  { id: "g2", label: `二组 (${g2})`, color: "teal", parts: 1, partLabel: `${g2}`, visualTotalRatio: g2 / maxBar },
                  { id: "g3", label: `三组 (${g3})`, color: "amber", parts: 1, partLabel: `${g3}`, visualTotalRatio: g3 / maxBar },
                  { id: "g4", label: `四组 (${g4})`, color: "coral", parts: 1, partLabel: `${g4}`, visualTotalRatio: 1 },
                ],
                totalBrace: { label: "总数 = ?", state: "normal" },
              },
            },
            {
              step: 2,
              tag: "先求总数",
              title: "把四组瓶子先合起来，一共多少个？",
              narration: `移多补少时，瓶子只在四个小组之间搬来搬去，总数永远不变！先把 ${g1}、${g2}、${g3}、${g4} 全部合起来，一共有多少个瓶子？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "四组总和", value: "?", tone: "coral" },
                { label: "组数", value: "4 组", tone: "teal" },
              ],
              checkpoint: {
                question: `四个小组一共收集了多少个瓶子？`,
                options: [`${total - 4} 个`, `${total} 个`, `${total + 4} 个`],
                correctIndex: 1,
                feedbackCorrect: `算得又快又准！${g1} + ${g4} = ${g1 + g4}，${g2} + ${g3} = ${g2 + g3}，合起来正好 ${total} 个。`,
                feedbackWrong: `试试首尾配对加：(${g1} + ${g4}) + (${g2} + ${g3})，再算一遍！`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: "移多补少总数不变！先算出四组瓶子的总和",
                rows: [
                  { id: "g1", label: `一组`, color: "blue", parts: 1, partLabel: `${g1}`, visualTotalRatio: g1 / maxBar },
                  { id: "g2", label: `二组`, color: "teal", parts: 1, partLabel: `${g2}`, visualTotalRatio: g2 / maxBar },
                  { id: "g3", label: `三组`, color: "amber", parts: 1, partLabel: `${g3}`, visualTotalRatio: g3 / maxBar },
                  { id: "g4", label: `四组`, color: "coral", parts: 1, partLabel: `${g4}`, visualTotalRatio: 1 },
                ],
                totalBrace: { label: "四组合计 = ?", state: "adjusted" },
              },
            },
            {
              step: 3,
              tag: "定平均线",
              title: `总数 ${total} 个平均分给 4 组，每组几个？`,
              narration: `四组一共 ${total} 个瓶子，要想每组一样多，就是把 ${total} 平均分成 4 份！算一算：拉平后的“平均水位线”是多少个？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "四组总数", value: `${total} 个`, tone: "teal" },
                { label: "平均每组", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `${total} 个瓶子平均分给 4 个小组，平均每组几个？`,
                options: [`${avg - 1} 个`, `${avg} 个`, `${avg + 1} 个`],
                correctIndex: 1,
                feedbackCorrect: `答对了！${total} ÷ 4 = ${avg} 个，正好夹在最矮的 ${g1} 和最高的 ${g4} 中间！`,
                feedbackWrong: `用总数 ${total} 除以 4 组，再想想四几得多少？`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `总共有 ${total} 个瓶子，平均分成 4 份，每组应该是多少？`,
                rows: [
                  { id: "g1", label: `一组`, color: "blue", parts: 1, partLabel: `${g1}`, visualTotalRatio: g1 / maxBar },
                  { id: "g2", label: `二组`, color: "teal", parts: 1, partLabel: `${g2}`, visualTotalRatio: g2 / maxBar },
                  { id: "g3", label: `三组`, color: "amber", parts: 1, partLabel: `${g3}`, visualTotalRatio: g3 / maxBar },
                  { id: "g4", label: `四组`, color: "coral", parts: 1, partLabel: `${g4}`, visualTotalRatio: 1 },
                ],
                totalBrace: { label: `共 ${total} 个 ÷ 4 = ?`, state: "adjusted" },
              },
            },
            {
              step: 4,
              tag: "削峰填谷",
              title: `对照平均线 ${avg} 个，至少要搬走几个瓶子？`,
              narration: `平均每组 ${avg} 个！看图比一比：三组有 ${g3} 个（比 ${avg} 多出 ${g3 - avg} 个），四组有 ${g4} 个（比 ${avg} 多出 ${g4 - avg} 个）。把高出来的全部搬给不够的一组和二组，最少要移动几个瓶子？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "平均水位", value: `${avg} 个`, tone: "teal" },
                { label: "高出部分总和", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `三组多出 ${g3 - avg} 个、四组多出 ${g4 - avg} 个，至少移动多少个瓶子？`,
                options: [`${moveCount - 1} 个`, `${moveCount} 个`, `${moveCount + 2} 个`],
                correctIndex: 1,
                feedbackCorrect: `太棒了！${g3 - avg} + ${g4 - avg} = ${moveCount} 个，正好补齐一组缺的 ${avg - g1} 个和二组缺的 ${avg - g2} 个！`,
                feedbackWrong: `只算“多出平均线”的搬走量：三组多 ${g3 - avg} 个，四组多 ${g4 - avg} 个，合起来是多少？`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `对照平均线 ${avg}：切掉三组和四组多出的部分，搬给一组和二组！`,
                rows: [
                  { id: "g1", label: `一组 (${g1})`, color: "blue", parts: 1, partLabel: `缺 ${avg - g1}`, visualTotalRatio: g1 / maxBar },
                  { id: "g2", label: `二组 (${g2})`, color: "teal", parts: 1, partLabel: `缺 ${avg - g2}`, visualTotalRatio: g2 / maxBar },
                  { id: "g3", label: `三组 (${g3})`, color: "amber", parts: 1, partLabel: `${avg}`, extraValue: g3 - avg, extraLabel: `+${g3 - avg}`, extraState: "detached", visualTotalRatio: g3 / maxBar },
                  { id: "g4", label: `四组 (${g4})`, color: "coral", parts: 1, partLabel: `${avg}`, extraValue: g4 - avg, extraLabel: `+${g4 - avg}`, extraState: "detached", visualTotalRatio: 1 },
                ],
                totalBrace: { label: `平均每组 ${avg} 个`, state: "solved" },
              },
            },
            {
              step: 5,
              tag: "验算口诀",
              title: `揭晓答案：平均 ${avg} 个，至少移动 ${moveCount} 个！`,
              narration: `双向验算一下：搬出的有 ${g3 - avg} + ${g4 - avg} = ${moveCount} 个，一组缺 ${avg - g1} 个、二组缺 ${avg - g2} 个，缺口总和也是 ${avg - g1} + ${avg - g2} = ${moveCount} 个！搬出刚好等于补进，每组都齐平变成 ${avg} 个。`,
              tipTitle: "平均数移多补少口诀",
              tipBody: "求平均先求总，总数除以组数准；算搬运看超线，高出多少就搬多少！（相关母题：一年级移多补少）",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "平均每组", value: `${avg} 个`, tone: "teal" },
                { label: "至少移动", value: `${moveCount} 个`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `拉平完成！四组全部齐平为 ${avg} 个，共搬运 ${moveCount} 个瓶子`,
                rows: [
                  { id: "g1", label: `一组`, color: "blue", parts: 1, partLabel: `${avg}`, visualTotalRatio: avg / maxBar },
                  { id: "g2", label: `二组`, color: "teal", parts: 1, partLabel: `${avg}`, visualTotalRatio: avg / maxBar },
                  { id: "g3", label: `三组`, color: "amber", parts: 1, partLabel: `${avg}`, visualTotalRatio: avg / maxBar },
                  { id: "g4", label: `四组`, color: "coral", parts: 1, partLabel: `${avg}`, visualTotalRatio: avg / maxBar },
                ],
                totalBrace: { label: `4 × ${avg} = ${total} ✓`, state: "solved" },
              },
            },
          ],
        };
      },
    },
    {
      id: "boost-average-score",
      modeLabel: "经典变式 · 换问 · 补考拉高平均分",
      bookPart: "A版",
      tier: "standard",
      title: "第四次考多少分，才能把平均分拉高？",
      subtitle: "换一个问法：已知平均分目标，反推新加入的那一次需要多考多少分补给前面。",
      defaultParams: { prevAvg: 88, targetAvg: 90 },
      paramDefs: [
        { key: "prevAvg", label: "前 3 次平均分", min: 80, max: 92, step: 2, unit: "分" },
        { key: "targetAvg", label: "目标平均分", min: 93, max: 96, step: 1, unit: "分" },
      ],
      build: ({ prevAvg, targetAvg }) => {
        const prevTotal = prevAvg * 3;
        const needTotal = targetAvg * 4;
        const diff = targetAvg - prevAvg;
        const fourth = needTotal - prevTotal; // targetAvg + 3 * diff

        return {
          problemStatement: `小明前 3 次数学测验的平均分是 ${prevAvg} 分。为了使 4 次测验的平均分达到 ${targetAvg} 分，第 4 次测验他需要考多少分？`,
          formulas: [
            { id: "f1", latex: `\\text{前 3 次总分} = ${prevAvg} \\times 3 = ${prevTotal}\\text{（分）}`, comment: "用平均分 × 次数还原前 3 次总分" },
            { id: "f2", latex: `\\text{4 次目标总分} = ${targetAvg} \\times 4 = ${needTotal}\\text{（分）}`, comment: "算出 4 次一共要拿多少分" },
            { id: "f3", latex: `\\text{第 4 次得分} = ${needTotal} - ${prevTotal} = ${fourth}\\text{（分）}`, comment: "或用移多补少：90 + 3×差" },
          ],
          steps: [
            {
              step: 1,
              tag: "审题画图",
              title: "和上一题反过来了：已知目标平均分，求第 4 次得分！",
              narration: `这回没把 4 次分数全告诉你，而是先给了前 3 次平均 ${prevAvg} 分，想让 4 次平均涨到 ${targetAvg} 分。想一想：第 4 次只要考 ${targetAvg} 分够不够？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "前 3 次平均", value: `${prevAvg} 分` },
                { label: "第 4 次需考", value: "?", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `前 3 次均分 ${prevAvg}，加入第 4 次后想让 4 次均分变成 ${targetAvg}`,
                rows: [
                  { id: "r1", label: "第 1 次", color: "blue", parts: 1, partLabel: `${prevAvg}`, visualTotalRatio: prevAvg / 110 },
                  { id: "r2", label: "第 2 次", color: "blue", parts: 1, partLabel: `${prevAvg}`, visualTotalRatio: prevAvg / 110 },
                  { id: "r3", label: "第 3 次", color: "blue", parts: 1, partLabel: `${prevAvg}`, visualTotalRatio: prevAvg / 110 },
                  { id: "r4", label: "第 4 次", color: "coral", parts: 1, partLabel: "?", visualTotalRatio: 0.9 },
                ],
                totalBrace: { label: `4 次目标均分 ${targetAvg} 分`, state: "normal" },
              },
            },
            {
              step: 2,
              tag: "移多补少思路",
              title: "前 3 次每次离目标还差几分？",
              narration: `如果第 4 次只考 ${targetAvg} 分，前 3 次每次才 ${prevAvg} 分，还拉低了平均线！看看前 3 次，每一次距离 ${targetAvg} 分还差 ${diff} 分，那前 3 次一共还缺多少分需要第 4 次来补？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "每次差额", value: `${diff} 分`, tone: "teal" },
                { label: "前 3 次共缺", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `前 3 次每次差 ${diff} 分，一共需要第 4 次多考出多少分来补齐？`,
                options: [`${diff} 分`, `${diff * 3} 分`, `${diff * 4} 分`],
                correctIndex: 1,
                feedbackCorrect: `非常敏锐！前 3 次每次补 ${diff} 分，一共要额外多考 ${diff} × 3 = ${diff * 3} 分！`,
                feedbackWrong: `前面有 3 次测验，每一次都要补上 ${diff} 分，3 次一共要补几分？`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `前 3 次每次都缺 ${diff} 分，必须由第 4 次“削峰”来补！`,
                rows: [
                  { id: "r1", label: "第 1 次", color: "blue", parts: 1, partLabel: `${prevAvg}`, extraValue: diff, extraLabel: `缺${diff}`, extraState: "faded", visualTotalRatio: targetAvg / 110 },
                  { id: "r2", label: "第 2 次", color: "blue", parts: 1, partLabel: `${prevAvg}`, extraValue: diff, extraLabel: `缺${diff}`, extraState: "faded", visualTotalRatio: targetAvg / 110 },
                  { id: "r3", label: "第 3 次", color: "blue", parts: 1, partLabel: `${prevAvg}`, extraValue: diff, extraLabel: `缺${diff}`, extraState: "faded", visualTotalRatio: targetAvg / 110 },
                  { id: "r4", label: "第 4 次", color: "coral", parts: 1, partLabel: `${targetAvg}`, extraValue: diff * 3, extraLabel: `+多考?`, extraState: "highlighted", visualTotalRatio: 1 },
                ],
                totalBrace: { label: "移多补少看缺口", state: "adjusted" },
              },
            },
            {
              step: 3,
              tag: "总分对照",
              title: "也用总分算一算：4 次总分比前 3 次总分多多少？",
              narration: `前 3 次总分是 ${prevAvg} × 3 = ${prevTotal} 分，4 次目标总分是 ${targetAvg} × 4 = ${needTotal} 分。两种方法都在指向同一个答案！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "前 3 次总分", value: `${prevTotal} 分`, tone: "blue" },
                { label: "4 次目标总分", value: `${needTotal} 分`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `总分法验证：4 次总分 ${needTotal} 分 − 前 3 次总分 ${prevTotal} 分 = ?`,
                rows: [
                  { id: "t1", label: "前 3 次总分", color: "blue", parts: 3, partLabel: `${prevAvg}`, visualTotalRatio: prevTotal / needTotal },
                  { id: "t2", label: "4 次目标总分", color: "teal", parts: 4, partLabel: `${targetAvg}`, visualTotalRatio: 1 },
                ],
                diffGuide: { label: "第 4 次分数 = ?", fromRow: 0, toRow: 1, highlight: true },
              },
            },
            {
              step: 4,
              tag: "终局追问",
              title: "算一算第 4 次测验必须考多少分？",
              narration: `不管用 ${targetAvg} + ${diff * 3}，还是用 ${needTotal} − ${prevTotal}，结果都一样！算出第 4 次必须考多少分吧！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "算式提示", value: `${targetAvg} + ${diff * 3}` },
                { label: "第 4 次得分", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `第 4 次测验小明需要考多少分？`,
                options: [`${fourth - diff} 分`, `${fourth} 分`, `${fourth + diff} 分`],
                correctIndex: 1,
                feedbackCorrect: `漂亮！自己先保底 ${targetAvg} 分，再多考 ${diff * 3} 分补给前 3 次，一共 ${fourth} 分！`,
                feedbackWrong: `用目标 ${targetAvg} 加上要补的 ${diff * 3} 分，或算 ${needTotal} − ${prevTotal}。`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `第 4 次 = 保底 ${targetAvg} 分 + 补前面 ${diff * 3} 分 = ?`,
                rows: [
                  { id: "t1", label: "前 3 次总分", color: "blue", parts: 3, partLabel: `${prevAvg}`, visualTotalRatio: prevTotal / needTotal },
                  { id: "t2", label: "4 次目标总分", color: "teal", parts: 4, partLabel: `${targetAvg}`, visualTotalRatio: 1 },
                ],
                diffGuide: { label: `${needTotal} − ${prevTotal} = ?`, fromRow: 0, toRow: 1, highlight: true },
              },
            },
            {
              step: 5,
              tag: "验算口诀",
              title: `揭晓答案：第 4 次要考 ${fourth} 分！`,
              narration: `顺着验算一遍：(${prevTotal} + ${fourth}) ÷ 4 = ${needTotal} ÷ 4 = ${targetAvg} 分，完全吻合！移多补少法做这种题往往比乘大数更不容易算错。`,
              tipTitle: "知均反求双解法",
              tipBody: "法一：新总分 − 原总分；法二：目标均分 + 补给前面所有人的差额！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "第 4 次得分", value: `${fourth} 分`, tone: "coral" },
                { label: "4 次均分验算", value: `${targetAvg} 分 ✓`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：(${prevTotal} + ${fourth}) ÷ 4 = ${targetAvg} 分`,
                rows: [
                  { id: "t1", label: "前 3 次总分", color: "blue", parts: 3, partLabel: `${prevAvg}`, visualTotalRatio: prevTotal / needTotal },
                  { id: "t2", label: "4 次目标总分", color: "teal", parts: 4, partLabel: `${targetAvg}`, visualTotalRatio: 1 },
                ],
                diffGuide: { label: `第 4 次 = ${fourth} 分 ✓`, fromRow: 0, toRow: 1, highlight: true },
              },
            },
          ],
        };
      },
    },
    {
      id: "drop-extremes",
      modeLabel: "经典变式 · 藏条件 · 去掉最高分和最低分",
      bookPart: "A版",
      tier: "standard",
      title: "体操比赛打分：去掉最高分和最低分",
      subtitle: "条件藏在三次不同的平均分里，通过还原总分逐个揪出最高分和最低分。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "5 位评委给小美打分：5 个分数的平均分是 90 分；去掉一个最高分后，剩下 4 个分数的平均分是 88 分；去掉一个最低分后，剩下 4 个分数的平均分是 92 分。最高分和最低分各是多少分？",
        formulas: [
          { id: "f1", latex: "\\text{5 位总分} = 90 \\times 5 = 450\\text{（分）}", comment: "先算出全部 5 个分数的总和" },
          { id: "f2", latex: "\\text{最高分} = 450 - 88 \\times 4 = 450 - 352 = 98\\text{（分）}", comment: "总分减去其余 4 人总分" },
          { id: "f3", latex: "\\text{最低分} = 450 - 92 \\times 4 = 450 - 368 = 82\\text{（分）}", comment: "总分减去去掉最低分后的 4 人总分" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "换了条件：只给三个平均分，一个具体分数也没给！",
            narration:
              "和上一题不同，这次 5 位评委的分数全藏在三个平均分后面：5 人均分 90，去最高后 4 人均分 88，去最低后 4 人均分 92。想一想：把平均分先转化成什么量，题目就会立刻变透明？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "5 人均分", value: "90 分" },
              { label: "最高 / 最低", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：5人均分90、去最高4人均分88、去最低4人均分92",
              rows: [
                { id: "a5", label: "全部 5 人", color: "blue", parts: 5, partLabel: "90", visualTotalRatio: 1 },
                { id: "noH", label: "去最高 4 人", color: "teal", parts: 4, partLabel: "88", visualTotalRatio: 352 / 450 },
                { id: "noL", label: "去最低 4 人", color: "amber", parts: 4, partLabel: "92", visualTotalRatio: 368 / 450 },
              ],
            },
          },
          {
            step: 2,
            tag: "还原总分",
            title: "先把 5 位评委的总分还原出来！",
            narration:
              "见到平均分，先想“总分 = 平均分 × 人数”！5 人平均 90 分，总分是 450 分；去掉最高分后 4 人平均 88 分，那剩下 4 人的总分是多少？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "5 人总分", value: "450 分", tone: "blue" },
              { label: "去最高 4 人总分", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "去掉最高分后，剩下 4 位评委的总分是多少？",
              options: ["348 分", "352 分", "360 分"],
              correctIndex: 1,
              feedbackCorrect: "算对了！88 × 4 = 352 分，现在比 450 少的那一截就是最高分！",
              feedbackWrong: "算一算 80 × 4 + 8 × 4 = 320 + 32 是多少？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "5人总分 450，对比“去掉最高分后的4人总分”",
              rows: [
                { id: "a5", label: "全部 5 人 (450)", color: "blue", parts: 1, partLabel: "450", visualTotalRatio: 1 },
                { id: "noH", label: "去最高 4 人", color: "teal", parts: 1, partLabel: "88×4 = ?", visualTotalRatio: 352 / 450 },
              ],
              diffGuide: { label: "差 = 最高分 ?", fromRow: 1, toRow: 0, highlight: true },
            },
          },
          {
            step: 3,
            tag: "揪出最高分",
            title: "揭晓最高分 98 分！再算去最低后的 4 人总分",
            narration:
              "最高分 = 450 − 352 = 98 分！用同样的方法看第三条条件：去掉最低分后 4 人平均 92 分，4 人总分是 92 × 4 = 368 分。那么最低分是多少分？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "最高分", value: "98 分", tone: "teal" },
              { label: "最低分", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "全部 5 人总分 450 分，去掉最低分后 4 人总分 368 分，最低分是多少？",
              options: ["80 分", "82 分", "84 分"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！450 − 368 = 82 分，最高分和最低分都被揪出来啦！",
              feedbackWrong: "用 450 − 368 再仔细减一次，个位 10 − 8 = 2！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "最高分已得 98！再用 450 − 368 揪出最低分",
              rows: [
                { id: "a5", label: "全部 5 人 (450)", color: "blue", parts: 1, partLabel: "450", visualTotalRatio: 1 },
                { id: "noL", label: "去最低 4 人 (368)", color: "amber", parts: 1, partLabel: "368", visualTotalRatio: 368 / 450 },
              ],
              diffGuide: { label: "差 = 最低分 ?", fromRow: 1, toRow: 0, highlight: true },
            },
          },
          {
            step: 4,
            tag: "进阶一问",
            title: "如果同时去掉最高分和最低分，中间 3 人平均几分？",
            narration:
              "比赛里常常既去掉最高分 98，又去掉最低分 82。观察一下：98 比 90 高 8 分，82 比 90 刚好低 8 分，一高一低互相抵消！剩下 3 人的平均分依然是 90 分，奇妙吧！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "最高分", value: "98 分", tone: "coral" },
              { label: "最低分", value: "82 分", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "98 比 90 多 8，82 比 90 少 8，中间 3 人总分 270、均分仍是 90！",
              rows: [
                { id: "hi", label: "最高分", color: "coral", parts: 1, partLabel: "98", visualTotalRatio: 98 / 100 },
                { id: "mid", label: "中间 3 人均分", color: "blue", parts: 1, partLabel: "90", visualTotalRatio: 90 / 100 },
                { id: "lo", label: "最低分", color: "teal", parts: 1, partLabel: "82", visualTotalRatio: 82 / 100 },
              ],
            },
          },
          {
            step: 5,
            tag: "验算口诀",
            title: "揭晓答案：最高分 98 分，最低分 82 分！",
            narration:
              "验算：(450 − 98) ÷ 4 = 88 分，(450 − 82) ÷ 4 = 92 分，两条条件全部成立！",
            tipTitle: "藏条件还原总分口诀",
            tipBody: "见平均，先乘人数求总分；大总分减剩余总分，被拿走的数立现身！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "最高分", value: "98 分", tone: "coral" },
              { label: "最低分", value: "82 分", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "全部验算通过：最高 98 分、最低 82 分",
              rows: [
                { id: "a5", label: "全部 5 人", color: "blue", parts: 1, partLabel: "450 分", visualTotalRatio: 1 },
                { id: "hi", label: "最高分", color: "coral", parts: 1, partLabel: "98 分", visualTotalRatio: 98 / 450 },
                { id: "lo", label: "最低分", color: "teal", parts: 1, partLabel: "82 分", visualTotalRatio: 82 / 450 },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "weighted-average-trap",
      modeLabel: "拓展拔高 · 加对象+藏条件 · 两组加权平均陷阱",
      bookPart: "B版",
      tier: "challenge",
      title: "甲组 4 人、乙组 6 人：全班平均分能直接平分吗？",
      subtitle: "破解最常见误区：人数不等的两组合并时，必须用总分除以总人数。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "手工课上，甲组有 4 名同学，平均每人折了 85 颗星星；乙组有 6 名同学，平均每人折了 95 颗星星。这两组同学合起来，平均每人折了多少颗星星？",
        formulas: [
          { id: "f1", latex: "\\text{甲组总数} = 85 \\times 4 = 340\\text{（颗）}", comment: "先算甲组 4 人一共折了多少" },
          { id: "f2", latex: "\\text{乙组总数} = 95 \\times 6 = 570\\text{（颗）}", comment: "再算乙组 6 人一共折了多少" },
          { id: "f3", latex: "\\text{全班平均} = (340 + 570) \\div (4 + 6) = 910 \\div 10 = 91\\text{（颗）}", comment: "总星星数 ÷ 总人数" },
        ],
        steps: [
          {
            step: 1,
            tag: "直觉避坑",
            title: "85 和 95 的中间是 90，答案会正好是 90 吗？",
            narration:
              "这次把两个人数不一样的小组合并起来！甲组 4 人均折 85 颗，乙组 6 人均折 95 颗。先凭直觉猜一猜：因为乙组人更多，合起来的平均数会偏向 85、刚好 90，还是偏向 95？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "甲组 / 乙组", value: "4人(85) / 6人(95)" },
              { label: "合并平均", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：甲组 4 人均 85 颗，乙组 6 人均 95 颗，人数不相等！",
              rows: [
                { id: "a", label: "甲组 (4人)", color: "blue", parts: 4, partLabel: "85", visualTotalRatio: 340 / 570 },
                { id: "b", label: "乙组 (6人)", color: "teal", parts: 6, partLabel: "95", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "破除陷阱",
            title: "为什么不能直接算 (85 + 95) ÷ 2 = 90？",
            narration:
              "如果直接把 85 和 95 相加除以 2，相当于把甲组 4 人和乙组 6 人当成同样多了！其实乙组有 6 个人都在“往高拉”，力量更大。要算准确平均数，第一步应该先求什么？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "总人数", value: "4 + 6 = 10 人", tone: "teal" },
              { label: "星星总数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "甲组 4 人每人 85 颗、乙组 6 人每人 95 颗，两组一共折了多少颗星星？",
              options: ["890 颗", "910 颗", "920 颗"],
              correctIndex: 1,
              feedbackCorrect: "全对！甲组 85 × 4 = 340 颗，乙组 95 × 6 = 570 颗，合起来 340 + 570 = 910 颗！",
              feedbackWrong: "分别算出 85 × 4 = 340 和 95 × 6 = 570，再加起来试试！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "不能直接平分 85 和 95！先把两组总颗数分别算出来",
              rows: [
                { id: "a", label: "甲组总数", color: "blue", parts: 1, partLabel: "85×4 = ?", visualTotalRatio: 340 / 570 },
                { id: "b", label: "乙组总数", color: "teal", parts: 1, partLabel: "95×6 = ?", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "10 人总颗数 = ?", state: "adjusted" },
            },
          },
          {
            step: 3,
            tag: "总分除以总人",
            title: "两组共 910 颗星星，分给 10 名同学，每人几颗？",
            narration:
              "现在清楚了：两组一共折了 340 + 570 = 910 颗星星，一共有 4 + 6 = 10 名同学。把 910 颗星星平分给这 10 个人，平均每人多少颗？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "总星星数", value: "910 颗", tone: "teal" },
              { label: "合并平均", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "两组 10 名同学平均每人折了多少颗星星？",
              options: ["90 颗", "91 颗", "92 颗"],
              correctIndex: 1,
              feedbackCorrect: "厉害！910 ÷ 10 = 91 颗，果然比 90 更高，偏向人数更多的乙组！",
              feedbackWrong: "用总颗数 910 除以总人数 10，一眼就能看出得数哦！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "总颗数 910 ÷ 总人数 10 = ?",
              rows: [
                { id: "a", label: "甲组 (340)", color: "blue", parts: 4, partLabel: "85", visualTotalRatio: 340 / 570 },
                { id: "b", label: "乙组 (570)", color: "teal", parts: 6, partLabel: "95", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "共 910 颗 ÷ 10 人 = ?", state: "adjusted" },
            },
          },
          {
            step: 4,
            tag: "移多补少巧验",
            title: "也能用移多补少一秒验算！",
            narration:
              "假设先按较低的 85 颗算，乙组 6 个人每人比 85 多出 10 颗，一共多出 60 颗。把这 60 颗平分给全部 10 个人，每人加 6 颗，85 + 6 = 91 颗！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "乙组共多出", value: "6 × 10 = 60 颗", tone: "teal" },
              { label: "全班均增", value: "60 ÷ 10 = 6 颗", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "移多补少巧解：乙组多出的 60 颗平分给 10 人，每人涨 6 颗 → 91 颗！",
              rows: [
                { id: "a", label: "甲组 4 人", color: "blue", parts: 1, partLabel: "85 + 6 = 91", visualTotalRatio: 91 / 95 },
                { id: "b", label: "乙组 6 人", color: "teal", parts: 1, partLabel: "95 − 4 = 91", visualTotalRatio: 91 / 95 },
              ],
              totalBrace: { label: "齐平为 91 颗 ✓", state: "solved" },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：平均每人折了 91 颗星星！",
            narration:
              "以后遇到“往返平均速度”或“两个班合并求平均分”，千万别直接把两个平均数相加除以 2，记住一定用“总数量 ÷ 总份数”！",
            tipTitle: "合并平均数防坑口诀",
            tipBody: "人数不同莫直平，先求总和再除总人；谁的人多，平均数就往谁那边靠！（相关母题：五年级流水往返平均速度）",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "合并平均", value: "91 颗", tone: "coral" },
              { label: "总颗数验算", value: "10 × 91 = 910 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "总星星数 910 ÷ 总人数 10 = 91 颗 ✓",
              rows: [
                { id: "all", label: "全班 10 人", color: "teal", parts: 10, partLabel: "91", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "10 × 91 = 910 颗 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
    {
      id: "reverse-move-unknown",
      modeLabel: "拓展拔高 · 藏条件+换问 · 已知均分反推未知组与搬运",
      bookPart: "B版",
      tier: "challenge",
      title: "少了一组数据：先还原第四组，再算最少移动量",
      subtitle: "把“知均反求”和“移多补少”两步串联起来，一步都不能漏。",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "四个书架平均每层放 24 本书。已知前三层分别放了 18 本、21 本和 27 本，第四层放了多少本书？至少要移动多少本书才能让四层一样多？",
        formulas: [
          { id: "f1", latex: "\\text{四层总本数} = 24 \\times 4 = 96\\text{（本）}", comment: "由平均数反求四层书的总数" },
          { id: "f2", latex: "\\text{第四层} = 96 - (18 + 21 + 27) = 96 - 66 = 30\\text{（本）}", comment: "总本数减去前三层" },
          { id: "f3", latex: "\\text{至少移动} = (27 - 24) + (30 - 24) = 3 + 6 = 9\\text{（本）}", comment: "算出高出平均线 24 的全部本数" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "第四层被遮住了！能先猜出它比 24 多还是少吗？",
            narration:
              "和母题比，这次已知平均每层 24 本，但第四层的本数被遮住了！前三层是 18、21、27 本，前两层拉低了很多，猜猜第四层一定比 24 本多还是少？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "四层平均", value: "24 本", tone: "teal" },
              { label: "第四层 / 移动", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "四层平均 24 本，已知前三层 18、21、27，第四层未知",
              rows: [
                { id: "s1", label: "第一层 (18)", color: "blue", parts: 1, partLabel: "18", visualTotalRatio: 18 / 30 },
                { id: "s2", label: "第二层 (21)", color: "teal", parts: 1, partLabel: "21", visualTotalRatio: 21 / 30 },
                { id: "s3", label: "第三层 (27)", color: "amber", parts: 1, partLabel: "27", visualTotalRatio: 27 / 30 },
                { id: "s4", label: "第四层 (?)", color: "coral", parts: 1, partLabel: "?", visualTotalRatio: 0.85 },
              ],
              totalBrace: { label: "四层总数 = ?", state: "normal" },
            },
          },
          {
            step: 2,
            tag: "反求第四层",
            title: "四层共 24 × 4 = 96 本，第四层放了多少本？",
            narration:
              "四层平均 24 本，总数一共是 24 × 4 = 96 本。前三层合起来是 18 + 21 + 27 = 66 本，那么第四层放了多少本书？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "四层总数", value: "96 本", tone: "teal" },
              { label: "第四层本数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "总数 96 本，前三层共 66 本，第四层放了多少本？",
              options: ["28 本", "30 本", "32 本"],
              correctIndex: 1,
              feedbackCorrect: "答对了！96 − 66 = 30 本，果然远远高出平均线 24 本！",
              feedbackWrong: "算一算 96 − 66，十位 9 − 6 = 3，个位 6 − 6 = 0！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "四层共 96 本，减去前三层 66 本，求出第四层",
              rows: [
                { id: "s1", label: "前三层合计", color: "blue", parts: 1, partLabel: "66 本", visualTotalRatio: 66 / 96 },
                { id: "s2", label: "四层总本数", color: "teal", parts: 1, partLabel: "96 本", visualTotalRatio: 1 },
              ],
              diffGuide: { label: "第四层 = ?", fromRow: 0, toRow: 1, highlight: true },
            },
          },
          {
            step: 3,
            tag: "对比平均线",
            title: "四层分别是 18、21、27、30 本，哪两层高出 24？",
            narration:
              "现在四层都齐了：18、21、27、30 本！对照平均线 24 本，第三层 27 本多出 3 本，第四层 30 本多出 6 本。",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "第四层", value: "30 本", tone: "teal" },
              { label: "需移动本数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "对照平均线 24 本：三层多 3 本，四层多 6 本",
              rows: [
                { id: "s1", label: "一层 (18)", color: "blue", parts: 1, partLabel: "缺 6", visualTotalRatio: 18 / 30 },
                { id: "s2", label: "二层 (21)", color: "teal", parts: 1, partLabel: "缺 3", visualTotalRatio: 21 / 30 },
                { id: "s3", label: "三层 (27)", color: "amber", parts: 1, partLabel: "24", extraValue: 3, extraLabel: "+3", extraState: "detached", visualTotalRatio: 27 / 30 },
                { id: "s4", label: "四层 (30)", color: "coral", parts: 1, partLabel: "24", extraValue: 6, extraLabel: "+6", extraState: "detached", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 4,
            tag: "计算搬运量",
            title: "至少要移动多少本书才能让四层一样多？",
            narration:
              "把高出 24 本的书直接搬到不够 24 本的那两层里，算一算最少一共要搬动几本书？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "三层/四层多出", value: "3 本 / 6 本", tone: "teal" },
              { label: "至少移动", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "至少要移动多少本书才能让四层都变成 24 本？",
              options: ["6 本", "9 本", "18 本"],
              correctIndex: 1,
              feedbackCorrect: "非常棒！3 + 6 = 9 本，刚好补齐一层的 6 本和二层的 3 本！（注意不要把搬出和补进重复相加哦！）",
              feedbackWrong: "高出 24 的一共多出 3 + 6 本，搬出去的同时就补进去了，不要重复加！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "把多出的 3 本和 6 本搬进缺口，共移动几本？",
              rows: [
                { id: "s1", label: "一层 (18→24)", color: "blue", parts: 1, partLabel: "+6", visualTotalRatio: 24 / 30 },
                { id: "s2", label: "二层 (21→24)", color: "teal", parts: 1, partLabel: "+3", visualTotalRatio: 24 / 30 },
                { id: "s3", label: "三层 (27→24)", color: "amber", parts: 1, partLabel: "−3", visualTotalRatio: 24 / 30 },
                { id: "s4", label: "四层 (30→24)", color: "coral", parts: 1, partLabel: "−6", visualTotalRatio: 24 / 30 },
              ],
            },
          },
          {
            step: 5,
            tag: "验算口诀",
            title: "揭晓答案：第四层 30 本，至少移动 9 本！",
            narration:
              "妙算验算：前三层对 24 的偏差分别是 −6、−3、+3，合起来还差 −6，所以第四层必须补上 +6 即 24 + 6 = 30 本；高出总和 = 3 + 6 = 9 本，完全一致！",
            tipTitle: "移多补少防重算提醒",
            tipBody: "搬出和补进是同一批书！算移动数量只加高出平均线的部分（或只加低于平均线的缺口），千万别乘 2！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "第四层", value: "30 本", tone: "teal" },
              { label: "至少移动", value: "9 本", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "四层全部齐平为 24 本，最少搬运 9 本 ✓",
              rows: [
                { id: "s1", label: "第一层", color: "blue", parts: 1, partLabel: "24 本", visualTotalRatio: 24 / 30 },
                { id: "s2", label: "第二层", color: "teal", parts: 1, partLabel: "24 本", visualTotalRatio: 24 / 30 },
                { id: "s3", label: "第三层", color: "amber", parts: 1, partLabel: "24 本", visualTotalRatio: 24 / 30 },
                { id: "s4", label: "第四层", color: "coral", parts: 1, partLabel: "24 本", visualTotalRatio: 24 / 30 },
              ],
              totalBrace: { label: "4 × 24 = 96 本 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
  ],
};
