import type { MathLesson } from "../../types/lesson";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const fractionUnitLesson: MathLesson = {
  id: "fraction-unit",
  chapterId: "grade5-fraction-unit",
  chapterTitle: "分数应用题与单位“1”变化",
  grade: 5,
  gradeLabel: "五年级",
  weekLabel: "思维第 3 讲",
  title: "分数应用题（单位“1”转化与量率对应）",
  summary:
    "用线段图看清“是谁的几分之几”：从倒推还原出发，掌握统一单位“1”、量率对应以及抓部分/总量不变量。",
  engine: "segment-bar",
  keywords: ["分数应用题", "单位1", "量率对应", "抓不变量", "分数还原"],
  editionMappings: EDITION_MAPPINGS["fraction-unit"],
  variants: [
    {
      id: "two-borrows-unit-change",
      modeLabel: "基础母题 · 连续两次借书（单位“1”变化）",
      bookPart: "A版",
      tier: "base",
      title: "先借出 1/3，再借出剩下的一半，还剩 20 本：原有多少本？",
      subtitle: "两次借书的基准变了！既可以倒推回去，也可以把第二次统一换算成总数的几分之几。",
      defaultParams: { remain: 20 },
      paramDefs: [
        { key: "remain", label: "最后剩下本数", min: 10, max: 40, step: 5, unit: "本" },
      ],
      build: ({ remain }) => {
        const afterFirst = remain * 2;
        const total = (afterFirst * 3) / 2; // remain * 3
        return {
          problemStatement: `一批图书，第一次借出总数的 1/3，第二次借出剩下的一半，最后还剩 ${remain} 本。这批图书原来有多少本？`,
          formulas: [
            { id: "f1", latex: `\\text{第一次后剩下} = ${remain} \\times 2 = ${afterFirst}\\text{（本）}`, comment: "倒推：剩下的一半是剩本数，乘 2 还原第一次借完后" },
            { id: "f2", latex: `\\text{对应分率} = 1 - \\frac{1}{3} = \\frac{2}{3}`, comment: "第一次借出 1/3，剩下的正好占总数的 2/3" },
            { id: "f3", latex: `\\text{原有图书} = ${afterFirst} \\div \\frac{2}{3} = ${total}\\text{（本）}`, comment: "量率对应：2 份是后剩本数，算出 3 份总数" },
          ],
          steps: [
            {
              step: 1,
              tag: "审题画图",
              title: "两次借书的“整体”一样吗？能直接算 1/3 + 1/2 吗？",
              narration: `第一次借出“总数的 1/3”，第二次借出“剩下的一半”，最后剩 ${remain} 本。留心看字眼：第二次不是借出总数的一半，而是“剩下的”一半！单位“1”中途悄悄换人啦！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "最后剩下", value: `${remain} 本` },
                { label: "原有图书", value: "?", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `原始条件：先借总数的 1/3，再借剩下的一半，还剩 ${remain} 本`,
                rows: [
                  { id: "tot", label: "原来总数", color: "blue", parts: 1, partLabel: "? 本", visualTotalRatio: 1 },
                ],
              },
            },
            {
              step: 2,
              tag: "先看第二次",
              title: `第二次借出“剩下的一半”后还剩 ${remain} 本，第一次后剩几本？`,
              narration: `先把第一次借完后剩下的那截单独看成一个整体：第二次正好拿走了它的一半，还留下一半（${remain} 本）。那么第一次借完后，书架上还剩多少本书？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "最后剩下", value: `${remain} 本`, tone: "teal" },
                { label: "第一次后剩下", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `第二次借出“剩下的一半”后还剩 ${remain} 本，第一次借完后还剩多少本？`,
                options: [`${remain} 本`, `${afterFirst} 本`, `${afterFirst + remain} 本`],
                correctIndex: 1,
                feedbackCorrect: `答对了！${remain} × 2 = ${afterFirst} 本，这一步和二年级还原问题一模一样！`,
                feedbackWrong: `拿走了一半还剩 ${remain} 本，说明拿走的也是 ${remain} 本，合起来是 ${remain} × 2！`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `把“第一次后剩下的”对半切开：一半是 ${remain} 本，两半合起来 = ?`,
                rows: [
                  { id: "tot", label: "原来总数(3份)", color: "blue", parts: 3, partLabel: "?", visualTotalRatio: 1 },
                  { id: "rem1", label: "第一次后剩(2份)", color: "teal", parts: 2, partLabel: `${remain}`, visualTotalRatio: 2 / 3 },
                ],
              },
            },
            {
              step: 3,
              tag: "整份直觉找总数",
              title: `原来平均分 3 份，借走 1 份，剩下 2 份正好是 ${afterFirst} 本！`,
              narration: `看线段图瞬间顿悟！把原来总数分成 3 等份，第一次借走 1 份（1/3），剩下 2 份（2/3）。既然 2 份一共是 ${afterFirst} 本，每 1 份是 ${remain} 本，那全部 3 份一共是多少本？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "2 份 (2/3)", value: `${afterFirst} 本`, tone: "teal" },
                { label: "原来 3 份总数", value: "?", tone: "coral" },
              ],
              checkpoint: {
                question: `总数的 2/3 是 ${afterFirst} 本，这批图书原来有多少本？`,
                options: [`${total - remain} 本`, `${total} 本`, `${total + remain} 本`],
                correctIndex: 1,
                feedbackCorrect: `太棒了！每 1 份 = ${afterFirst} ÷ 2 = ${remain} 本，3 份就是 ${remain} × 3 = ${total} 本（也就是 ${afterFirst} ÷ 2/3 = ${total}）！`,
                feedbackWrong: `2 份是 ${afterFirst} 本，先除以 2 算出 1 份是 ${remain} 本，再乘 3 份！`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `2 份 = ${afterFirst} 本 → 每 1 份 = ${remain} 本 → 总数 3 份 = ?`,
                rows: [
                  { id: "tot", label: "原来总数(3份)", color: "blue", parts: 3, partLabel: `${remain}`, visualTotalRatio: 1 },
                  { id: "b1", label: "第一次借(1份)", color: "coral", parts: 1, partLabel: `${remain}`, visualTotalRatio: 1 / 3 },
                  { id: "b2", label: "第二次借(1份)", color: "amber", parts: 1, partLabel: `${remain}`, visualTotalRatio: 1 / 3 },
                  { id: "left", label: "最后剩(1份)", color: "teal", parts: 1, partLabel: `${remain}`, visualTotalRatio: 1 / 3 },
                ],
              },
            },
            {
              step: 4,
              tag: "统一单位“1”视角",
              title: "发现惊喜了吗？统一单位“1”后居然一步出答案！",
              narration: `换个高年级视角：第一次后剩总数的 2/3，第二次借走“剩下的 1/2”，也就是总数的 2/3 × 1/2 = 1/3！最后剩下的也正好占总数的 1/3，所以 ${remain} ÷ (1/3) = ${total} 本！`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "最后剩占总数", value: "1/3", tone: "teal" },
                { label: "原来总数", value: `${total} 本`, tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `统一成“总数”作单位 1：三次正好各占 1/3（各 ${remain} 本）！`,
                rows: [
                  { id: "tot", label: `原有 ${total} 本`, color: "teal", parts: 3, partLabel: `${remain}`, visualTotalRatio: 1 },
                ],
                totalBrace: { label: `3 × ${remain} = ${total} 本 ✓`, state: "solved" },
              },
            },
            {
              step: 5,
              tag: "总结口诀",
              title: `揭晓答案：这批图书原来有 ${total} 本！`,
              narration: `验算：${total} 本先借走 1/3（${remain} 本）剩 ${afterFirst} 本，再借走一半（${remain} 本）正好剩 ${remain} 本！`,
              tipTitle: "单位“1”变化口诀",
              tipBody: "见到“剩下的几分之几”，要么画图从后往前倒推，要么相乘统一成“总数的几分之几”！（相关母题：二年级还原问题）",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "原来图书", value: `${total} 本`, tone: "coral" },
                { label: "顺向验算", value: `剩 ${remain} 本 ✓`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `${total} → 借 1/3 剩 ${afterFirst} → 借一半剩 ${remain} 本 ✓`,
                rows: [
                  { id: "tot", label: "原来总数", color: "teal", parts: 3, partLabel: `${remain}`, visualTotalRatio: 1 },
                ],
                totalBrace: { label: `原有 ${total} 本 ✓`, state: "solved" },
              },
            },
          ],
        };
      },
    },
    {
      id: "unify-unit-one",
      modeLabel: "经典变式 · 转化 · 统一单位“1”找量率对应",
      bookPart: "A版",
      tier: "standard",
      title: "第一天看 1/4，第二天看余下的 2/3，剩 30 页：全书几页？",
      subtitle: "练习高年级核心技能：把“余下的 2/3”转化成“全书的几分之几”，精准对齐剩余量率！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "小华读一本故事书，第一天读了全书的 1/4，第二天读了余下的 2/3，还剩 30 页没读。这本故事书一共有多少页？",
        formulas: [
          { id: "f1", latex: "\\text{第一天后余下} = 1 - \\frac{1}{4} = \\frac{3}{4}", comment: "先算第一天读完后还剩全书的几分之几" },
          { id: "f2", latex: "\\text{最后剩下占全书} = \\frac{3}{4} \\times \\left(1 - \\frac{2}{3}\\right) = \\frac{3}{4} \\times \\frac{1}{3} = \\frac{1}{4}", comment: "把余下的 1/3 统一换算成全书的分率" },
          { id: "f3", latex: "\\text{全书页数} = 30 \\div \\frac{1}{4} = 120\\text{（页）}", comment: "量率对应：30 页正好对应全书的 1/4" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "第二天读了“余下的 2/3”，最后剩下的 30 页占全书的几分之几？",
            narration:
              "和母题类似，但分数从“一半”换成了“2/3”。先看全书平均分成 4 份：第一天读了 1 份（1/4），剩下 3 份（3/4）。这剩下的 3 份里，第二天又读了 2/3！",
            activeFormulaIndices: [],
            liveStats: [
              { label: "第一天 / 第二天", value: "全书 1/4 / 余下 2/3" },
              { label: "全书总页数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：第一天看全书 1/4，第二天看余下的 2/3，剩 30 页",
              rows: [
                { id: "book", label: "全书总页数", color: "blue", parts: 1, partLabel: "? 页", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "统一单位“1”",
            title: "全书切 4 份，第一天用 1 份剩 3 份，第二天读走几份？",
            narration:
              "太巧了！第一天后余下全书的 3/4（正好 3 份），第二天读了这 3 份的 2/3，也就是读了全书的 3/4 × 2/3 = 2/4（2 份）！那最后剩下的 30 页占全书的几分之几？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "第一天后余下", value: "3/4 (3份)", tone: "teal" },
              { label: "最后剩占全书", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "最后剩下的 30 页，正好对应全书的几分之几？",
              options: ["1/3", "1/4", "1/2"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！余下的 3/4 里还剩 1/3，3/4 × 1/3 = 1/4（4 份里的最后 1 份）！",
              feedbackWrong: "第一天占 1 份，第二天占余下 3 份中的 2 份，4 份里还剩 1 份，也就是 1/4！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "把全书画成 4 等份：第一天 1 份，第二天占余下 3 份里的 2 份！",
              rows: [
                { id: "d1", label: "第一天 (1/4)", color: "coral", parts: 1, partLabel: "1 份", visualTotalRatio: 1 / 4 },
                { id: "d2", label: "第二天 (2/4)", color: "amber", parts: 2, partLabel: "1 份", visualTotalRatio: 2 / 4 },
                { id: "rem", label: "最后剩 (30页)", color: "teal", parts: 1, partLabel: "30 页", visualTotalRatio: 1 / 4 },
              ],
            },
          },
          {
            step: 3,
            tag: "量率对应求总数",
            title: "30 页正好对应全书的 1/4，这本故事书共有多少页？",
            narration:
              "具体数量 30 页，恰好对准了分率 1/4（4 份里的 1 份）！用“具体量 ÷ 对应分率”，全书一共多少页？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "量率对应", value: "30 页 ↔ 1/4", tone: "teal" },
              { label: "全书页数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "全书的 1/4 是 30 页，这本故事书一共多少页？",
              options: ["90 页", "120 页", "150 页"],
              correctIndex: 1,
              feedbackCorrect: "全对！30 ÷ (1/4) = 30 × 4 = 120 页！",
              feedbackWrong: "1 份是 30 页，全书有 4 份，30 × 4 是多少页呢？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "量率对应：30 页 ÷ (1/4) = ?",
              rows: [
                { id: "book", label: "全书 (4份)", color: "blue", parts: 4, partLabel: "30 页", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "4 × 30 = ?", state: "adjusted" },
            },
          },
          {
            step: 4,
            tag: "顺向验算",
            title: "验算：120 页读两天，是不是正好剩 30 页？",
            narration:
              "第一天读 120 × 1/4 = 30 页，余下 90 页；第二天读余下的 2/3，即 90 × 2/3 = 60 页；剩下 90 − 60 = 30 页，完美命中！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "两天分别读", value: "30 页、60 页", tone: "teal" },
              { label: "剩余验算", value: "30 页 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "30 页 + 60 页 + 30 页 = 120 页 ✓",
              rows: [
                { id: "book", label: "全书 120 页", color: "teal", parts: 4, partLabel: "30", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "共 120 页 ✓", state: "solved" },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：这本故事书一共有 120 页！",
            narration:
              "把零散的“余下几分之几”全部转化到“全书（单位 1）”上，再找准量率对应，再复杂的分数应用题都能迎刃而解！",
            tipTitle: "量率对应核心口诀",
            tipBody: "先统一单位“1”，找准具体数量对上哪段分率，再用“具体量 ÷ 对应分率 = 单位 1”！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "量率对应", value: "30 ÷ (1/4)", tone: "teal" },
              { label: "全书页数", value: "120 页", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "全书共 120 页 ✓",
              rows: [
                { id: "book", label: "全书 120 页", color: "teal", parts: 4, partLabel: "30", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "120 页 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
    {
      id: "fraction-plus-constant",
      modeLabel: "经典变式 · 藏条件 · 几分之几还多几（补齐对齐分率）",
      bookPart: "A版",
      tier: "standard",
      title: "用去全长的 1/3 还多 4 米，剩 20 米：原长多少米？",
      subtitle: "多出来的 4 米挡住了整份分率！先把 4 米“退回去”，凑齐整整 2/3！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一根电线，第一次用去全长的 1/3 还多 4 米，结果还剩 20 米。这根电线原来长多少米？",
        formulas: [
          { id: "f1", latex: "\\text{全长的 }\\frac{2}{3} = 20 + 4 = 24\\text{（米）}", comment: "把多用走的 4 米退回来，刚好凑成整整 2/3" },
          { id: "f2", latex: "\\text{电线原长} = 24 \\div \\left(1 - \\frac{1}{3}\\right) = 24 \\div \\frac{2}{3} = 36\\text{（米）}", comment: "2 份是 24 米，1 份 12 米，3 份 36 米" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "20 米正好是全长的 2/3 吗？多了那 4 米怎么办？",
            narration:
              "这次比前面多出了一个“小尾巴”：用去的不是刚好 1/3，而是“1/3 还多 4 米”！所以剩下的 20 米比全长的 2/3 要短一点——刚好短了那 4 米！",
            activeFormulaIndices: [],
            liveStats: [
              { label: "用去 / 剩下", value: "1/3 多 4 米 / 20 米" },
              { label: "电线原长", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：用去全长的 1/3 还多 4 米，还剩 20 米",
              rows: [
                { id: "wire", label: "整根电线", color: "blue", parts: 1, partLabel: "? 米", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "退回小尾巴",
            title: "把多剪走的 4 米粘回剩下的 20 米，刚好对齐全长的 2/3！",
            narration:
              "如果当初只剪了整整 1/3（不剪那多出的 4 米），剩下的就会比 20 米多 4 米！算一算：全长的 2/3 究竟是多少米？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "对应分率", value: "1 − 1/3 = 2/3", tone: "teal" },
              { label: "2/3 对应长度", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "把多剪走的 4 米补回剩下的 20 米，全长的 2/3 是多少米？",
              options: ["16 米", "24 米", "28 米"],
              correctIndex: 1,
              feedbackCorrect: "太清醒了！20 + 4 = 24 米，千万不能算成 20 − 4 哦！",
              feedbackWrong: "那 4 米是从原本的 2/3 里多剪走的，要粘回去凑齐 2/3，所以是 20 + 4！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "把多用的 4 米补回剩下的 20 米，凑齐整整 2 份（2/3）！",
              rows: [
                { id: "wire", label: "全长 (3份)", color: "blue", parts: 3, partLabel: "?", visualTotalRatio: 1 },
                { id: "two3", label: "后 2 份 (2/3)", color: "teal", parts: 1, partLabel: "20 米", extraValue: 4, extraLabel: "+退回4米", extraState: "highlighted", visualTotalRatio: 2 / 3 },
              ],
            },
          },
          {
            step: 3,
            tag: "算出原长",
            title: "全长的 2/3（2 份）是 24 米，全长 3 份是多少米？",
            narration:
              "2 份是 24 米，那么 1 份是 24 ÷ 2 = 12 米，全长 3 份一共是多少米？（用分数写法就是 24 ÷ 2/3）",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "2 份 (2/3)", value: "24 米", tone: "teal" },
              { label: "全长 (3份)", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "这根电线原来长多少米？",
              options: ["32 米", "36 米", "48 米"],
              correctIndex: 1,
              feedbackCorrect: "全对！24 ÷ (2/3) = 36 米！",
              feedbackWrong: "2 份是 24 米，1 份 = 12 米，3 份 = 12 × 3！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "2 份 = 24 米 → 1 份 = 12 米 → 全长 3 份 = ?",
              rows: [
                { id: "wire", label: "电线原长", color: "teal", parts: 3, partLabel: "12 米", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "3 × 12 = ?", state: "adjusted" },
            },
          },
          {
            step: 4,
            tag: "顺向验算",
            title: "验算：36 米用去 1/3 还多 4 米，正好剩 20 米！",
            narration:
              "36 的 1/3 是 12 米，再多用 4 米就是用去 16 米，剩下 36 − 16 = 20 米，严丝合缝！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "用去", value: "12 + 4 = 16 米", tone: "coral" },
              { label: "剩下验算", value: "36 − 16 = 20 米 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "36 米用去 16 米，正好剩 20 米 ✓",
              rows: [
                { id: "wire", label: "原长 36 米", color: "teal", parts: 3, partLabel: "12 米", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "36 米 ✓", state: "solved" },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：电线原来长 36 米！",
            narration:
              "碰到“几分之几多/少几”，画线段图一眼就能看出是把小尾巴加回去还是减出来，绝不靠死记硬背！",
            tipTitle: "带尾数量率对应口诀",
            tipBody: "用去多几，剩下就补加几；用去少几，剩下就减去几；凑齐整分率再相除！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "2/3 对应", value: "24 米", tone: "teal" },
              { label: "电线原长", value: "36 米", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "(20 + 4) ÷ (1 − 1/3) = 36 米 ✓",
              rows: [
                { id: "wire", label: "全长 36 米", color: "teal", parts: 3, partLabel: "12", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "36 米 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
    {
      id: "part-invariant-transfer",
      modeLabel: "拓展拔高 · 藏条件+不变量 · 抓部分不变量（转来女生）",
      bookPart: "B版",
      tier: "challenge",
      title: "男生先占 3/5，转来 6 名女生后男生占 1/2：原有多少人？",
      subtitle: "总人数变了，不能用总人数当单位“1”！快找一找谁的人数从头到尾一动没动？",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "合唱队里原来男生占总人数的 3/5。后来又转来 6 名女生，这时男生占总人数的 1/2。合唱队原来一共有多少名同学？",
        formulas: [
          { id: "f1", latex: "\\text{原来 男∶女} = 3 : 2，\\quad \\text{后来 男∶女} = 1 : 1 = 3 : 3", comment: "抓住男生人数不变，把男生统一成相同的 3 份！" },
          { id: "f2", latex: "\\text{每 1 份} = 6 \\div (3 - 2) = 6\\text{（人）}", comment: "女生从 2 份变成 3 份，多出的 1 份就是转来的 6 名女生" },
          { id: "f3", latex: "\\text{原来总人数} = 6 \\times (3 + 2) = 30\\text{（人）}", comment: "原来一共 3 + 2 = 5 份" },
        ],
        steps: [
          {
            step: 1,
            tag: "抓不变量",
            title: "女生转来了 6 人，总人数变了！谁的人数一点没变？",
            narration:
              "这道拔高题的妙处在于：总人数变大了，所以两个分数 3/5 和 1/2 的单位“1”根本不是同一个数！先找救命稻草：转来的是女生，那么谁的人数从始至终一个也没变？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "不变量", value: "男生人数", tone: "teal" },
              { label: "原总人数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：原来男占 3/5，转来 6 名女生后男占 1/2（男生人数不变！）",
              rows: [
                { id: "b", label: "男生 (不变)", color: "blue", parts: 3, partLabel: "1份", visualTotalRatio: 3 / 5 },
                { id: "g1", label: "原来女生", color: "teal", parts: 2, partLabel: "1份", visualTotalRatio: 2 / 5 },
              ],
            },
          },
          {
            step: 2,
            tag: "统一不变量份数",
            title: "男生始终画 3 份！后来男生占 1/2，那后来女生是几份？",
            narration:
              "原来男生占 3/5，说明原来“男 3 份、女 2 份”。后来男生人数没变，依然是 3 份；而后来男生占新总人数的 1/2（也就是男女一样多！），所以后来女生应该占几份？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "男生份数(不变)", value: "3 份", tone: "blue" },
              { label: "后来女生份数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "男生保持 3 份不变，后来男生占总数的 1/2，后来女生是几份？",
              options: ["2 份", "3 份", "4 份"],
              correctIndex: 1,
              feedbackCorrect: "太聪明了！男生占一半，女生也占一半，男生 3 份 → 女生也是 3 份！",
              feedbackWrong: "后来男生占总数的 1/2，说明男女生人数相等，男生 3 份，女生也要一样多哦！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "保持男生 3 份不动：原来女 2 份 → 后来女变成 3 份！",
              rows: [
                { id: "b", label: "男生 (3份不变)", color: "blue", parts: 3, partLabel: "1份", visualTotalRatio: 1 },
                { id: "g2", label: "后来女生", color: "coral", parts: 2, partLabel: "原2份", extraValue: 1, extraLabel: "+6人(1份)", extraState: "highlighted", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 3,
            tag: "算每份与原总数",
            title: "女生从 2 份涨到 3 份，多出的 1 份正好是 6 人！原来共几人？",
            narration:
              "一对比全明白了：女生增加的 3 − 2 = 1 份，正好是新转来的 6 名女生！所以每 1 份 = 6 人。合唱队原来一共有 3 + 2 = 5 份，原来一共多少人？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "每 1 份", value: "6 人", tone: "teal" },
              { label: "原来 5 份总数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "每 1 份是 6 人，原来男生 3 份、女生 2 份，原来一共多少人？",
              options: ["24 人", "30 人", "36 人"],
              correctIndex: 1,
              feedbackCorrect: "全对！6 × (3 + 2) = 30 人！男生 18 人、原女生 12 人！",
              feedbackWrong: "原来一共 3 + 2 = 5 份，每份 6 人，5 × 6 是多少人？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "1 份 = 6 人 → 原来总人数 5 份 = ?",
              rows: [
                { id: "b", label: "男生 (3份)", color: "blue", parts: 3, partLabel: "6人", visualTotalRatio: 3 / 5 },
                { id: "g1", label: "原女生 (2份)", color: "teal", parts: 2, partLabel: "6人", visualTotalRatio: 2 / 5 },
              ],
              totalBrace: { label: "原来 5 份 = ?", state: "adjusted" },
            },
          },
          {
            step: 4,
            tag: "顺向验算",
            title: "验算：原 18 男 12 女（共 30 人），来 6 女变 18 男 18 女！",
            narration:
              "原来男生 18 ÷ 30 = 3/5；转来 6 名女生后女生变 12 + 6 = 18 人，总人数 36 人，男生 18 ÷ 36 = 1/2，完全吻合！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "原男 / 原女", value: "18 人 / 12 人", tone: "teal" },
              { label: "原总人数", value: "30 人", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "验算：18/30 = 3/5，转来 6 女后 18/36 = 1/2 ✓",
              rows: [
                { id: "b", label: "男生 18 人", color: "blue", parts: 3, partLabel: "6", visualTotalRatio: 1 },
                { id: "g", label: "后女生 18 人", color: "teal", parts: 3, partLabel: "6", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：合唱队原来有 30 名同学！",
            narration:
              "把“不变量”统一成相同的份数（最小公倍数），就能像浓度加水盐不变一样秒杀变单位“1”难题！",
            tipTitle: "抓部分不变量口诀",
            tipBody: "谁没变，就把谁当新单位“1”统一成同份数；看另一量涨跌几份，立刻对准增减人数！（相关母题：六年级浓度抓不变量）",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "不变量", value: "男生 18 人", tone: "teal" },
              { label: "原总人数", value: "30 人", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原共 30 人（男 18、女 12）✓",
              rows: [
                { id: "all", label: "原来总人数", color: "teal", parts: 5, partLabel: "6", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "5 × 6 = 30 人 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
    {
      id: "total-invariant-swap",
      modeLabel: "拓展拔高 · 藏条件+不变量 · 抓总量不变量（内部互调）",
      bookPart: "B版",
      tier: "challenge",
      title: "上层占 2/5，从下层搬 12 本到上层后占 3/5：共有多少本？",
      subtitle: "上层变多了，下层变少了，但书只在书架内部搬动——总本数一动没动！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一个双层书架，原来上层书的本数占总本数的 2/5。如果从下层搬 12 本书放到上层，这时上层书的本数就占总本数的 3/5。这个书架一共有多少本书？",
        formulas: [
          { id: "f1", latex: "\\text{上层分率增加} = \\frac{3}{5} - \\frac{2}{5} = \\frac{1}{5}", comment: "总本数不变，直接把两个分率相减" },
          { id: "f2", latex: "\\text{总本数} = 12 \\div \\frac{1}{5} = 60\\text{（本）}", comment: "搬上来的 12 本正好对应总数的 1/5" },
        ],
        steps: [
          {
            step: 1,
            tag: "找不变量",
            title: "上层变多、下层变少，谁的数量从头到尾没变？",
            narration:
              "和上一题“外边转来人”不同，这次书是在上下两层之间内部搬家！上层多了 12 本，下层少了 12 本，那么两层合起来的“总本数”变了吗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "不变量", value: "两层总本数", tone: "teal" },
              { label: "总本数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：原上层占总数 2/5，下层搬 12 本到上层后上层占 3/5",
              rows: [
                { id: "u1", label: "原来上层 (2/5)", color: "blue", parts: 2, partLabel: "1份", visualTotalRatio: 2 / 5 },
                { id: "u2", label: "搬后上层 (3/5)", color: "teal", parts: 3, partLabel: "1份", visualTotalRatio: 3 / 5 },
              ],
            },
          },
          {
            step: 2,
            tag: "分率差对齐",
            title: "总本数不变，上层从 2/5 涨到 3/5，多出了总数的几分之几？",
            narration:
              "既然两个分数 2/5 和 3/5 都是“占总本数的几分之几”（单位“1”完全相同！），直接相减：上层多出的分率是 3/5 − 2/5 = 1/5！而具体多出的书是多少本？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "上层分率差", value: "1/5", tone: "teal" },
              { label: "对应搬动本数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "上层从总数的 2/5 变成 3/5，多出的 1/5 正好对应多少本书？",
              options: ["6 本", "12 本", "24 本"],
              correctIndex: 1,
              feedbackCorrect: "太准了！从下层搬了 12 本到上层，所以上层增加的就是 12 本（注意不要乘 2 哦！）",
              feedbackWrong: "我们只看“上层”自己的变化：上层只收到了 12 本书，所以上层增加了 12 本！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "总本数不变！上层增加的 1/5 正好 = 搬来的 12 本",
              rows: [
                { id: "u1", label: "原上层 (2/5)", color: "blue", parts: 2, partLabel: "1份", visualTotalRatio: 2 / 5 },
                { id: "u2", label: "新上层 (3/5)", color: "teal", parts: 2, partLabel: "1份", extraValue: 1, extraLabel: "+12本(1/5)", extraState: "highlighted", visualTotalRatio: 3 / 5 },
              ],
            },
          },
          {
            step: 3,
            tag: "终局追问",
            title: "总数的 1/5 是 12 本，书架一共有多少本书？",
            narration:
              "1 份（1/5）是 12 本，整个书架一共 5 份，用 12 ÷ (1/5) 算出一共有多少本书吧！",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "量率对应", value: "12 本 ↔ 1/5", tone: "teal" },
              { label: "书架总本数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "这个双层书架一共有多少本书？",
              options: ["48 本", "60 本", "72 本"],
              correctIndex: 1,
              feedbackCorrect: "全对！12 × 5 = 60 本！",
              feedbackWrong: "1 份是 12 本，总数有 5 份，12 × 5 是多少？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "12 本 ÷ (1/5) = 12 × 5 = ?",
              rows: [
                { id: "tot", label: "书架总数(5份)", color: "teal", parts: 5, partLabel: "12", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "5 × 12 = ?", state: "adjusted" },
            },
          },
          {
            step: 4,
            tag: "顺向验算",
            title: "验算：原来上 24 下 36，搬 12 本后变上 36 下 24！",
            narration:
              "总数 60 本：原来上层 60 × 2/5 = 24 本，下层 36 本；从下层搬 12 本到上层后，上层 36 本、下层 24 本，36 ÷ 60 = 3/5，严丝合缝！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "原上 / 原下", value: "24 本 / 36 本", tone: "teal" },
              { label: "书架总数", value: "60 本", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "验算：24 + 12 = 36 本 = 60 × 3/5 ✓",
              rows: [
                { id: "tot", label: "书架共 60 本", color: "teal", parts: 5, partLabel: "12", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "60 本 ✓", state: "solved" },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：书架一共有 60 本书！",
            narration:
              "和上一题对比记忆：外部增减抓“没动的那部分”，内部互调抓“合起来的总量”！",
            tipTitle: "两大不变量对照口诀",
            tipBody: "单方增减，抓另一方不变；双方互调，抓总和不变！找准不变量，分数秒变份数！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "不变量", value: "总数 60 本", tone: "coral" },
              { label: "分率差", value: "3/5 − 2/5 = 1/5", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "12 ÷ (3/5 − 2/5) = 60 本 ✓",
              rows: [
                { id: "tot", label: "书架总数", color: "teal", parts: 5, partLabel: "12", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "60 本 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
  ],
};
