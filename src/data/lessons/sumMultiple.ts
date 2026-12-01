import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const sumMultipleLesson: MathLesson = {
  id: "sum-multiple",
  chapterId: "02-segment",
  chapterTitle: "形象思维 · 线段图",
  grade: 3,
  gradeLabel: "三年级",
  weekLabel: "思维第 5 讲",
  title: "和倍与差倍问题（找准 1 份）",
  summary:
    "把较小量看成「1 份」积木块，再数清总和或差额占了几份，除法一下就求出 1 份！",
  engine: "segment-bar",
  keywords: ["和倍", "差倍", "倍数", "几倍多几", "一倍量"],
  editionMappings: EDITION_MAPPINGS["sum-multiple"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 整倍和倍",
      bookPart: "A版",
      tier: "base",
      title: "白兔与灰兔（整倍之和）",
      subtitle: "找准 1 份基准，数清合起来一共占几份",
      defaultParams: { onePart: 9, ratio: 4 },
      paramDefs: [
        { key: "onePart", label: "1份量（灰兔）", min: 4, max: 18, step: 1, unit: "只" },
        { key: "ratio", label: "白兔是灰兔的几倍", min: 2, max: 5, step: 1, unit: "倍" },
      ],
      build: (params) => {
        const onePart = params.onePart ?? 9;
        const ratio = params.ratio ?? 4;
        const white = onePart * ratio;
        const total = white + onePart;
        const totalParts = ratio + 1;

        return {
          problemStatement: `草地上白兔和灰兔一共有 ${total} 只，其中白兔的只数是灰兔的 ${ratio} 倍。白兔和灰兔各有多少只？`,
          formulas: [
            {
              id: "sm-1",
              latex: `${ratio} + 1 = ${totalParts}\\text{ (份)}`,
              comment: "总和一共占的份数",
            },
            {
              id: "sm-2",
              latex: `${total} \\div ${totalParts} = ${onePart}\\text{ (只)}`,
              comment: "求出 1 份（灰兔）",
            },
            {
              id: "sm-3",
              latex: `${onePart} \\times ${ratio} = ${white}\\text{ (只)}`,
              comment: "求出白兔只数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "找一倍量",
              title: "把谁设成「1 份」小积木最合适？",
              narration: `白兔是灰兔的 ${ratio} 倍，总数一共有 ${total} 只。记住口诀：“是谁的几倍”，就把谁设为 1 份！先画出灰兔 1 份、白兔 ${ratio} 份，猜一猜总和 ${total} 只一共对应几份？`,
              tipTitle: "和倍黄金法则",
              tipBody: "“是谁的几倍”，就把谁设为「1 份」基准！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "灰兔份数", value: "1 份" },
                { label: "白兔份数", value: `${ratio} 份` },
                { label: "总只数", value: `${total} 只` },
                { label: "总份数", value: "? 份", tone: "coral" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `灰兔 = 1 份，白兔 = ${ratio} 份，共 ${total} 只`,
                rows: [
                  {
                    id: "white",
                    label: "白兔",
                    color: "coral",
                    parts: ratio,
                    partLabel: "1份",
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "gray",
                    label: "灰兔",
                    color: "teal",
                    parts: 1,
                    partLabel: "1份",
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                totalBrace: { label: `共 ${total} 只`, state: "normal" },
              },
            },
            {
              tag: "数总份数",
              title: `白兔 ${ratio} 份、灰兔 1 份，总和 ${total} 只对应几份？`,
              narration: `很多同学容易直接拿 ${total} ÷ ${ratio}，却忘了灰兔自己也占 1 份！看图数一数，它们合起来一共多少份？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "灰兔份数", value: "1 份" },
                { label: "白兔份数", value: `${ratio} 份` },
                { label: "总份数", value: "? 份", tone: "coral" },
                { label: "1份几只", value: "? 只" },
              ],
              checkpoint: {
                question: `总数 ${total} 只一共对应几份？为什么不能除以 ${ratio}？`,
                options: [
                  `共 ${totalParts} 份，因为总数里还含灰兔的 1 份`,
                  `共 ${ratio} 份，因为灰兔不用算进去`,
                  `共 ${ratio - 1} 份，因为相差了 1 份`,
                ],
                correctIndex: 0,
                feedbackCorrect: `完全正确！灰兔 1 份 + 白兔 ${ratio} 份 = ${totalParts} 份，最怕漏掉“+1”！`,
                feedbackWrong: `仔细数数积木块：白兔 ${ratio} 块，下面灰兔还有 1 块，一共 ${totalParts} 块！`,
              },
              sceneState: {
                kind: "segment-bar",
                annotation: `数清积木块：${ratio} 份 + 1 份 = ? 份`,
                rows: [
                  {
                    id: "white",
                    label: "白兔",
                    color: "coral",
                    parts: ratio,
                    partLabel: "?",
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "gray",
                    label: "灰兔",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                totalBrace: { label: `${total} 只 = ? 份`, state: "adjusted" },
              },
            },
            {
              tag: "求出1份",
              title: `${total} 只平均分成 ${totalParts} 份，灰兔（1 份）有几只？`,
              narration: `合起来一共 ${totalParts} 份，正好等于 ${total} 只！现在用除法算一算，1 份（灰兔）是多少只？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "总份数", value: `${totalParts} 份`, tone: "teal" },
                { label: "总只数", value: `${total} 只` },
                { label: "1份（灰兔）", value: "? 只", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${total} 只平均分成 ${totalParts} 份，灰兔（1 份）有多少只？`,
                onePart,
                " 只",
                `${total} ÷ ${totalParts} = ${onePart} 只！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `${total} 只平均分成 ${totalParts} 份，求出 1 份`,
                rows: [
                  {
                    id: "white",
                    label: "白兔",
                    color: "coral",
                    parts: ratio,
                    partLabel: "1份=?",
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "gray",
                    label: "灰兔",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                totalBrace: { label: `共 ${totalParts} 份`, state: "adjusted" },
              },
            },
            {
              tag: "再求大数",
              title: `灰兔有 ${onePart} 只，白兔（${ratio} 份）有多少只？`,
              narration: `1 份是 ${onePart} 只，白兔有 ${ratio} 份同样多的积木。算一算白兔有多少只？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "灰兔（1份）", value: `${onePart} 只`, tone: "teal" },
                { label: `白兔（${ratio}份）`, value: "? 只", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `1 份是 ${onePart} 只，${ratio} 份的白兔有多少只？`,
                white,
                " 只",
                `${onePart} × ${ratio} = ${white} 只！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `每份都是 ${onePart} 只，白兔占 ${ratio} 份`,
                rows: [
                  {
                    id: "white",
                    label: "白兔",
                    color: "coral",
                    parts: ratio,
                    partLabel: `${onePart}`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "gray",
                    label: "灰兔",
                    color: "teal",
                    parts: 1,
                    partLabel: `${onePart}`,
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                totalBrace: { label: `共 ${total} 只`, state: "normal" },
              },
            },
            {
              tag: "验证与回顾",
              title: "揭晓答案，用总和与倍数验算一遍！",
              narration: `灰兔 ${onePart} 只，白兔 ${white} 只！验算：${onePart} + ${white} = ${total} 只，且 ${white} ÷ ${onePart} = ${ratio} 倍，完全正确！`,
              tipTitle: "和倍口诀",
              tipBody: "小数是 1 份，大数占几份；总和除以（倍数 + 1），立刻求出 1 份量！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "灰兔", value: `${onePart} 只`, tone: "teal" },
                { label: "白兔", value: `${white} 只`, tone: "coral" },
                { label: "总和验算", value: `${total} 只`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：灰兔 ${onePart} 只，白兔 ${white} 只`,
                rows: [
                  {
                    id: "white",
                    label: "白兔",
                    color: "coral",
                    parts: ratio,
                    partLabel: `${onePart}`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "gray",
                    label: "灰兔",
                    color: "teal",
                    parts: 1,
                    partLabel: `${onePart}`,
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                totalBrace: { label: `共 ${total} 只`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 差倍问题",
      bookPart: "A版",
      tier: "standard",
      title: "书架上的故事书（差倍）",
      subtitle: "知道两数相差几和倍数，先找多出来的那几份！",
      defaultParams: { onePart: 12, ratio: 3 },
      paramDefs: [
        { key: "onePart", label: "下层书（1份）", min: 6, max: 20, step: 2, unit: "本" },
        { key: "ratio", label: "上层是下层的几倍", min: 2, max: 5, step: 1, unit: "倍" },
      ],
      build: (params) => {
        const onePart = params.onePart ?? 12;
        const ratio = params.ratio ?? 3;
        const upper = onePart * ratio;
        const diff = upper - onePart;
        const diffParts = ratio - 1;

        return {
          problemStatement: `书架上层放的故事书是下层的 ${ratio} 倍，已知上层比下层多 ${diff} 本。上下两层各有多少本故事书？`,
          formulas: [
            {
              id: "smv1-1",
              latex: `${ratio} - 1 = ${diffParts}\\text{ (份)}`,
              comment: "上层比下层多出的份数",
            },
            {
              id: "smv1-2",
              latex: `${diff} \\div ${diffParts} = ${onePart}\\text{ (本)}`,
              comment: "差 ÷ 份数差 = 1 份（下层）",
            },
            {
              id: "smv1-3",
              latex: `${onePart} \\times ${ratio} = ${upper}\\text{ (本)}`,
              comment: "上层故事书数量",
            },
          ],
          steps: teachingSteps([
            {
              tag: "画线段图",
              title: `上层是下层的 ${ratio} 倍，把谁当成 1 份？`,
              narration: `把较少的下层设为 1 份，上层就有 ${ratio} 份！这回题目没给总和，而是说“上层比下层多 ${diff} 本”。对齐左边看看，多出的 ${diff} 本藏在哪里？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "下层份数", value: "1 份" },
                { label: "上层份数", value: `${ratio} 份` },
                { label: "相差本数", value: `${diff} 本`, tone: "coral" },
                { label: "相差份数", value: "? 份" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `下层 = 1 份，上层 = ${ratio} 份，左端对齐比一比`,
                rows: [
                  {
                    id: "upper",
                    label: "上层",
                    color: "coral",
                    parts: ratio,
                    partLabel: "1份",
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "lower",
                    label: "下层",
                    color: "teal",
                    parts: 1,
                    partLabel: "1份",
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `多 ${diff} 本`, fromRow: 0, toRow: 1 },
              },
            },
            {
              tag: "找份数差",
              title: `多出的 ${diff} 本，对应的是几份？`,
              narration: `对齐下层的 1 份后，上层露出来的尾巴就是多出的 ${diff} 本！想一想，这截尾巴占了多少份？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "相差本数", value: `${diff} 本`, tone: "coral" },
                { label: "对应相差份数", value: "? 份", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `上层 ${ratio} 份，下层 1 份，上层比下层多出几份？`,
                diffParts,
                " 份",
                `相差份数 = ${ratio} − 1 = ${diffParts} 份！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `对齐 1 份后，多出的部分有 ${ratio} − 1 = ? 份`,
                rows: [
                  {
                    id: "upper",
                    label: "上层",
                    color: "coral",
                    parts: ratio,
                    partLabel: "?",
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "lower",
                    label: "下层",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: {
                  label: `${diff}本 = ?份`,
                  fromRow: 0,
                  toRow: 1,
                  highlight: true,
                },
              },
            },
            {
              tag: "求1份",
              title: `${diff} 本对应 ${diffParts} 份，下层（1 份）有几本？`,
              narration: `多出的 ${diff} 本正好平均分成 ${diffParts} 份！算一算 1 份（下层）有多少本故事书？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "相差本数", value: `${diff} 本` },
                { label: "相差份数", value: `${diffParts} 份` },
                { label: "下层（1份）", value: "? 本", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${diff} 本对应 ${diffParts} 份，下层（1 份）是多少本？`,
                onePart,
                " 本",
                `${diff} ÷ ${diffParts} = ${onePart} 本！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `${diff} ÷ ${diffParts} = 每份本数`,
                rows: [
                  {
                    id: "upper",
                    label: "上层",
                    color: "coral",
                    parts: ratio,
                    partLabel: "?",
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "lower",
                    label: "下层",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: {
                  label: `${diff}÷${diffParts}=?`,
                  fromRow: 0,
                  toRow: 1,
                  highlight: true,
                },
              },
            },
            {
              tag: "求上层",
              title: `下层有 ${onePart} 本，上层有多少本？`,
              narration: `1 份是 ${onePart} 本，上层是下层的 ${ratio} 倍（也可以用 ${onePart} + ${diff}），算一算上层有几本？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "下层（1份）", value: `${onePart} 本`, tone: "teal" },
                { label: `上层（${ratio}份）`, value: "? 本", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `下层有 ${onePart} 本，上层有几本故事书？`,
                upper,
                " 本",
                `${onePart} × ${ratio} = ${upper} 本（或 ${onePart} + ${diff} = ${upper} 本）！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `填上每份 ${onePart} 本，算上层总量`,
                rows: [
                  {
                    id: "upper",
                    label: "上层",
                    color: "coral",
                    parts: ratio,
                    partLabel: `${onePart}`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "lower",
                    label: "下层",
                    color: "teal",
                    parts: 1,
                    partLabel: `${onePart}`,
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `多 ${diff} 本`, fromRow: 0, toRow: 1 },
              },
            },
            {
              tag: "验证与回顾",
              title: "交叉验算差与倍数！",
              narration: `下层 ${onePart} 本，上层 ${upper} 本！验算：${upper} ÷ ${onePart} = ${ratio} 倍，${upper} − ${onePart} = ${diff} 本，完全正确！`,
              tipTitle: "差倍口诀",
              tipBody: "和倍相加（倍数 + 1），差倍相减（倍数 − 1）；差额除以份数差，1 份立刻求出来！",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "下层", value: `${onePart} 本`, tone: "teal" },
                { label: "上层", value: `${upper} 本`, tone: "coral" },
                { label: "差额验算", value: `${diff} 本`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：下层 ${onePart} 本，上层 ${upper} 本`,
                rows: [
                  {
                    id: "upper",
                    label: "上层",
                    color: "coral",
                    parts: ratio,
                    partLabel: `${onePart}`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "lower",
                    label: "下层",
                    color: "teal",
                    parts: 1,
                    partLabel: `${onePart}`,
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `多 ${diff} 本`, fromRow: 0, toRow: 1 },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 几倍多几",
      bookPart: "B版",
      tier: "challenge",
      title: "苹果与梨（几倍还多几个）",
      subtitle: "不是整倍数怎么办？把多余的小尾巴暂时藏起来！",
      defaultParams: { pear: 10, ratio: 3, extra: 5 },
      paramDefs: [
        { key: "pear", label: "梨的个数（1份）", min: 6, max: 16, step: 2, unit: "个" },
        { key: "ratio", label: "整倍部分", min: 2, max: 4, step: 1, unit: "倍" },
        { key: "extra", label: "多出的尾巴", min: 2, max: 8, step: 1, unit: "个" },
      ],
      build: (params) => {
        const pear = params.pear ?? 10;
        const ratio = params.ratio ?? 3;
        const extra = params.extra ?? 5;
        const apple = pear * ratio + extra;
        const total = pear + apple;
        const cleanTotal = total - extra;
        const totalParts = ratio + 1;

        return {
          problemStatement: `水果店里有苹果和梨一共 ${total} 个，苹果的个数比梨的 ${ratio} 倍还多 ${extra} 个。苹果和梨各有多少个？`,
          formulas: [
            {
              id: "smv2-1",
              latex: `${total} - ${extra} = ${cleanTotal}\\text{ (个)}`,
              comment: "先减去多出来的尾巴，变成整倍数之和",
            },
            {
              id: "smv2-2",
              latex: `${ratio} + 1 = ${totalParts}\\text{ (份)}`,
              comment: "整倍数之后一共占的份数",
            },
            {
              id: "smv2-3",
              latex: `${cleanTotal} \\div ${totalParts} = ${pear}\\text{ (个)}`,
              comment: "求出 1 份（梨）",
            },
            {
              id: "smv2-4",
              latex: `${pear} \\times ${ratio} + ${extra} = ${apple}\\text{ (个)}`,
              comment: "别忘了把多出的尾巴加回给苹果！",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看小尾巴",
              title: `苹果比梨的 ${ratio} 倍还多 ${extra} 个，怎么变成整倍？`,
              narration: `总数是 ${total} 个，但苹果多出一条 ${extra} 个的“小尾巴”，没法和梨的 1 份直接拼成整倍数。想一想，先把这条小尾巴怎么办？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原本总数", value: `${total} 个` },
                { label: "多出尾巴", value: `+${extra} 个`, tone: "coral" },
                { label: "去掉尾巴后", value: "? 个" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `苹果是梨的 ${ratio} 倍多 ${extra} 个，先把尾巴标出来`,
                rows: [
                  {
                    id: "apple",
                    label: "苹果",
                    color: "coral",
                    parts: ratio,
                    partLabel: "1份",
                    extraValue: extra,
                    extraLabel: `+${extra}`,
                    extraState: "highlighted",
                    baseValue: pear,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "pear",
                    label: "梨",
                    color: "teal",
                    parts: 1,
                    partLabel: "1份",
                    visualTotalRatio: (0.85 * pear) / apple,
                  },
                ],
                totalBrace: { label: `共 ${total} 个`, state: "normal" },
              },
            },
            {
              tag: "剪掉尾巴",
              title: `把多出来的 ${extra} 个苹果暂时放进篮子，还剩几个？`,
              narration: `我们先把多出的 ${extra} 个小尾巴拿走，这样剩下的苹果就正好是梨的整 ${ratio} 倍了！算一算现在还剩多少个水果？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原本总数", value: `${total} 个` },
                { label: "藏起尾巴", value: `−${extra} 个`, tone: "coral" },
                { label: "整倍新总数", value: "? 个", tone: "blue" },
              ],
              checkpoint: numberCheckpoint(
                `从 ${total} 个里拿走 ${extra} 个小尾巴，整倍部分一共剩几个？`,
                cleanTotal,
                " 个",
                `${total} − ${extra} = ${cleanTotal} 个！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `拿走 ${extra} 个尾巴 → 变成标准整倍和倍！`,
                rows: [
                  {
                    id: "apple",
                    label: "苹果",
                    color: "coral",
                    parts: ratio,
                    partLabel: "?",
                    extraValue: extra,
                    extraLabel: `+${extra}`,
                    extraState: "detached",
                    baseValue: pear,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "pear",
                    label: "梨",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: (0.85 * pear) / apple,
                  },
                ],
                totalBrace: { label: "新总数 ?", state: "adjusted" },
              },
            },
            {
              tag: "数整倍份",
              title: `拿走尾巴后剩 ${cleanTotal} 个，对应几份？梨有几个？`,
              narration: `现在变成了苹果 ${ratio} 份、梨 1 份，合起来一共 ${ratio} + 1 = ${totalParts} 份，总共 ${cleanTotal} 个！先算一算 1 份（梨）有多少个？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "整倍新总数", value: `${cleanTotal} 个`, tone: "teal" },
                { label: "总份数", value: `${totalParts} 份` },
                { label: "梨（1份）", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${cleanTotal} 个平均分成 ${totalParts} 份，梨（1 份）是多少个？`,
                pear,
                " 个",
                `${cleanTotal} ÷ ${totalParts} = ${pear} 个！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `${cleanTotal} 个分成 ${totalParts} 份，求出 1 份`,
                rows: [
                  {
                    id: "apple",
                    label: "苹果整倍",
                    color: "coral",
                    parts: ratio,
                    partLabel: "?",
                    extraValue: extra,
                    extraLabel: `+${extra}`,
                    extraState: "faded",
                    baseValue: pear,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "pear",
                    label: "梨",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: (0.85 * pear) / apple,
                  },
                ],
                totalBrace: { label: `${cleanTotal} 个 = ${totalParts}份`, state: "adjusted" },
              },
            },
            {
              tag: "接回尾巴",
              title: `梨有 ${pear} 个，别忘了把尾巴接回给苹果！`,
              narration: `梨有 ${pear} 个，苹果是梨的 ${ratio} 倍还多 ${extra} 个！把刚才放进篮子的 ${extra} 个接回来，苹果一共有多少个？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "梨（1份）", value: `${pear} 个`, tone: "teal" },
                { label: "苹果整倍", value: `${pear * ratio} 个` },
                { label: "加上尾巴后", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${pear} × ${ratio} + ${extra} 等于多少个苹果？`,
                apple,
                " 个",
                `${pear * ratio} + ${extra} = ${apple} 个！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `接回尾巴 ${extra} 个，算出苹果总数`,
                rows: [
                  {
                    id: "apple",
                    label: "苹果",
                    color: "coral",
                    parts: ratio,
                    partLabel: `${pear}`,
                    extraValue: extra,
                    extraLabel: `+${extra}`,
                    extraState: "highlighted",
                    baseValue: pear,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "pear",
                    label: "梨",
                    color: "teal",
                    parts: 1,
                    partLabel: `${pear}`,
                    visualTotalRatio: (0.85 * pear) / apple,
                  },
                ],
                totalBrace: { label: `共 ${total} 个`, state: "normal" },
              },
            },
            {
              tag: "验证与回顾",
              title: "把苹果和梨加起来验算，分毫不差！",
              narration: `梨 ${pear} 个，苹果 ${apple} 个！验算：${pear} + ${apple} = ${total} 个，且 ${pear} × ${ratio} + ${extra} = ${apple} 个，完全正确！`,
              tipTitle: "非整倍转化口诀",
              tipBody: "多几就先减掉几，凑成整倍再除以份数；求完 1 份求大数，别忘尾巴加回去！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "梨", value: `${pear} 个`, tone: "teal" },
                { label: "苹果", value: `${apple} 个`, tone: "coral" },
                { label: "总和验算", value: `${total} 个`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：梨 ${pear} 个，苹果 ${apple} 个`,
                rows: [
                  {
                    id: "apple",
                    label: "苹果",
                    color: "coral",
                    parts: ratio,
                    partLabel: `${pear}`,
                    extraValue: extra,
                    extraLabel: `+${extra}`,
                    extraState: "highlighted",
                    baseValue: pear,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "pear",
                    label: "梨",
                    color: "teal",
                    parts: 1,
                    partLabel: `${pear}`,
                    visualTotalRatio: (0.85 * pear) / apple,
                  },
                ],
                totalBrace: { label: `共 ${total} 个`, state: "solved" },
              },
            },
          ]),
        };
      },
    },
    {
      id: "transfer-change-multiple",
      modeLabel: "经典变式 · 藏条件 · 内部转移变倍问题",
      bookPart: "A版",
      tier: "standard",
      title: "甲的钱是乙的 3 倍，甲给乙 10 元后一样多：原来各有多少元？",
      subtitle: "把“移多补少”藏进“差倍问题”里！给 10 元后一样多，说明原来差了 2 个 10 元！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "甲原有的钱是乙的 3 倍，如果甲给乙 10 元后，两人的钱就一样多。甲和乙原来各有多少元？",
        formulas: [
          { id: "f1", latex: "\\text{原来甲比乙多} = 10 \\times 2 = 20\\text{（元）}", comment: "移多补少：给 10 元同样多，说明原来相差 20 元" },
          { id: "f2", latex: "\\text{乙原有} = 20 \\div (3 - 1) = 10\\text{（元）}", comment: "差倍问题：多出的 2 份正好是 20 元" },
          { id: "f3", latex: "\\text{甲原有} = 10 \\times 3 = 30\\text{（元）}", comment: "甲是乙的 3 倍" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "既没给两人的和，也没直接给两人的差！差藏在哪句话里？",
            narration:
              "和母题比，题目只告诉我们“甲原来是乙的 3 倍”，以及“甲给乙 10 元后一样多”。先别急着除 2！回想一年级移多补少：甲给乙 10 元后一样多，原来甲比乙多 10 元还是多 20 元？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "倍数关系", value: "甲 = 乙 × 3" },
              { label: "甲给乙 10 元", value: "两人一样多", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：甲是乙的 3 倍，甲给乙 10 元后两人相等",
              rows: [
                { id: "a", label: "甲原有 (3份)", color: "coral", parts: 3, partLabel: "?", visualTotalRatio: 1 },
                { id: "b", label: "乙原有 (1份)", color: "teal", parts: 1, partLabel: "?", visualTotalRatio: 1 / 3 },
              ],
            },
          },
          {
            step: 2,
            tag: "还原隐藏差",
            title: "看线段图更秒懂！甲有 3 份、乙有 1 份，甲给乙几份就一样多？",
            narration:
              "两种角度一秒印证：从移多补少看，甲少 10 元、乙多 10 元才齐平，原来差 10 × 2 = 20 元；从份数看，甲 3 份、乙 1 份，甲匀出 1 份给乙，两人都变 2 份！那这多出的 2 份一共是多少元？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "原来相差份数", value: "3 − 1 = 2 份", tone: "teal" },
              { label: "原来相差钱数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "甲给乙 10 元后两人一样多，原来甲比乙多多少元？",
              options: ["10 元", "20 元", "30 元"],
              correctIndex: 1,
              feedbackCorrect: "太清醒了！甲减 10 等于乙加 10，所以原来相差 10 × 2 = 20 元！",
              feedbackWrong: "甲拿出 10 元自己少了 10 元，乙收到 10 元反而多了 10 元，一减一加拉近了 20 元！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "甲给乙 10 元（正好 1 份）后两人都是 2 份！原来相差 20 元！",
              rows: [
                { id: "a", label: "甲 (3份)", color: "coral", parts: 3, partLabel: "1份", visualTotalRatio: 1 },
                { id: "b", label: "乙 (1份)", color: "teal", parts: 1, partLabel: "1份", visualTotalRatio: 1 / 3 },
              ],
              diffGuide: { label: "差 2 份 = 20 元", fromRow: 1, toRow: 0, highlight: true },
            },
          },
          {
            step: 3,
            tag: "差倍求原值",
            title: "2 份正好是 20 元！乙（1 份）和甲（3 份）原来各有多少元？",
            narration:
              "现在完全变成了熟悉的差倍问题：多出的 3 − 1 = 2 份 = 20 元，那么每 1 份（乙原有）是多少元？甲原有（3 份）是多少元？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "2 份差额", value: "20 元", tone: "teal" },
              { label: "甲 / 乙原有", value: "? / ?", tone: "coral" },
            ],
            checkpoint: {
              question: "甲和乙原来各有多少元？",
              options: ["甲 15 元、乙 5 元", "甲 30 元、乙 10 元", "甲 45 元、乙 15 元"],
              correctIndex: 1,
              feedbackCorrect: "全对！乙 = 20 ÷ 2 = 10 元，甲 = 10 × 3 = 30 元！",
              feedbackWrong: "2 份是 20 元，1 份（乙）就是 20 ÷ 2 = 10 元，甲是乙的 3 倍！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "每 1 份 = 20 ÷ 2 = 10 元 → 乙 10 元，甲 30 元！",
              rows: [
                { id: "a", label: "甲原有", color: "coral", parts: 3, partLabel: "10元", visualTotalRatio: 1 },
                { id: "b", label: "乙原有", color: "teal", parts: 1, partLabel: "10元", visualTotalRatio: 1 / 3 },
              ],
            },
          },
          {
            step: 4,
            tag: "顺向验算",
            title: "验算：甲 30 元给乙 10 元后，两人都变成 20 元！",
            narration:
              "30 是 10 的 3 倍 ✓；甲给乙 10 元后：甲 30 − 10 = 20 元，乙 10 + 10 = 20 元，两人一分不差一样多 ✓！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "甲原有 / 乙原有", value: "30 元 / 10 元", tone: "coral" },
              { label: "给 10 元后", value: "各 20 元 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "验算：30 − 10 = 10 + 10 = 20 元 ✓",
              rows: [
                { id: "a", label: "甲现存", color: "blue", parts: 2, partLabel: "10元", visualTotalRatio: 2 / 3 },
                { id: "b", label: "乙现存", color: "teal", parts: 2, partLabel: "10元", visualTotalRatio: 2 / 3 },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：甲原有 30 元，乙原有 10 元！",
            narration:
              "当内部互给后倍数变了，既可以用“给多少、差是两倍”还原差，也可以抓住“总份数不变”做更高难的变倍题！",
            tipTitle: "变倍互给口诀",
            tipBody: "给完一样多，原差 = 给数 × 2；再套差倍公式，两招合一秒破题！（相关母题：一年级移多补少）",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "甲原有", value: "30 元", tone: "coral" },
              { label: "乙原有", value: "10 元", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "甲原有 30 元，乙原有 10 元 ✓",
              rows: [
                { id: "a", label: "甲 30 元", color: "coral", parts: 3, partLabel: "10", visualTotalRatio: 1 },
                { id: "b", label: "乙 10 元", color: "teal", parts: 1, partLabel: "10", visualTotalRatio: 1 / 3 },
              ],
            },
          },
        ],
      }),
    },
    {
      id: "three-chain-multiple",
      modeLabel: "拓展拔高 · 加对象 · 三人倍数链",
      bookPart: "B版",
      tier: "challenge",
      title: "甲、乙、丙共 90 张卡，甲是乙 2 倍、丙是甲 3 倍：各几张？",
      subtitle: "对象从 2 个扩到 3 个！先找最矮的“1 份小基准”，像搭楼梯一样连推另外两个人的份数！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "甲、乙、丙三人一共有 90 张卡片。已知甲的卡片数是乙的 2 倍，丙的卡片数是甲的 3 倍。甲、乙、丙三人各有多少张卡片？",
        formulas: [
          { id: "f1", latex: "\\text{设乙} = 1\\text{ 份} \\implies \\text{甲} = 2\\text{ 份}，\\quad \\text{丙} = 2 \\times 3 = 6\\text{ 份}", comment: "找最小的乙作 1 份，丙是甲的 3 倍即乙的 6 倍" },
          { id: "f2", latex: "\\text{乙} = 90 \\div (1 + 2 + 6) = 90 \\div 9 = 10\\text{（张）}", comment: "总张数 ÷ 总份数 = 1 份" },
          { id: "f3", latex: "\\text{甲} = 20\\text{（张）}，\\quad \\text{丙} = 60\\text{（张）}", comment: "按份数分别算出甲和丙" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题找基准",
            title: "三个人环环相扣！应该把谁设为最基础的“1 份”？",
            narration:
              "这次从两个人升级到了三个人：甲是乙的 2 倍，丙又是甲的 3 倍！选谁当“1 份”最省事？当然是三个人里最少的那位——乙！",
            activeFormulaIndices: [],
            liveStats: [
              { label: "三人总卡数", value: "90 张" },
              { label: "三人各自张数", value: "? / ? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "原始条件：甲+乙+丙 = 90 张，甲是乙 2 倍，丙是甲 3 倍",
              rows: [
                { id: "b", label: "乙 (最少)", color: "teal", parts: 1, partLabel: "1份", visualTotalRatio: 1 / 6 },
                { id: "a", label: "甲 (乙的2倍)", color: "blue", parts: 2, partLabel: "1份", visualTotalRatio: 2 / 6 },
                { id: "c", label: "丙 (甲的3倍)", color: "coral", parts: 1, partLabel: "? 份", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 2,
            tag: "链式求丙份数",
            title: "乙是 1 份、甲是 2 份，丙是“甲的 3 倍”，那丙占几份？",
            narration:
              "留神别看错对象！题目说丙是“甲的 3 倍”，不是乙的 3 倍！既然甲已经是 2 份，3 个甲就是 2 × 3 = 6 份！算一算三人合起来一共多少份？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "乙 / 甲 / 丙", value: "1 份 / 2 份 / 6 份", tone: "teal" },
              { label: "三人总份数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "设乙为 1 份，甲为 2 份，丙为甲的 3 倍（6 份），三人合起来共几份？",
              options: ["6 份", "9 份", "10 份"],
              correctIndex: 1,
              feedbackCorrect: "太棒了！1 + 2 + 6 = 9 份，避开了把丙错算成 3 份的陷阱！",
              feedbackWrong: "乙 1 份 + 甲 2 份 + 丙 6 份，1 + 2 + 6 等于几？",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "丙是甲(2份)的 3 倍 = 6 份！总份数 = 1 + 2 + 6 = ?",
              rows: [
                { id: "b", label: "乙 (1份)", color: "teal", parts: 1, partLabel: "?", visualTotalRatio: 1 / 6 },
                { id: "a", label: "甲 (2份)", color: "blue", parts: 2, partLabel: "?", visualTotalRatio: 2 / 6 },
                { id: "c", label: "丙 (6份)", color: "coral", parts: 6, partLabel: "?", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "共 90 张", state: "adjusted" },
            },
          },
          {
            step: 3,
            tag: "算出每人张数",
            title: "9 份一共是 90 张！乙、甲、丙各有多少张？",
            narration:
              "9 份对应 90 张，所以每 1 份 = 90 ÷ 9 = 10 张！按 1 份、2 份、6 份算出甲、乙、丙各几张吧！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "每 1 份 (乙)", value: "10 张", tone: "teal" },
              { label: "甲 / 丙", value: "? / ?", tone: "coral" },
            ],
            checkpoint: {
              question: "甲、乙、丙三人各有多少张卡片？",
              options: ["甲 20、乙 10、丙 60", "甲 30、乙 15、丙 45", "甲 20、乙 10、丙 30"],
              correctIndex: 0,
              feedbackCorrect: "全对！乙 10 张、甲 20 张、丙 60 张，加起来正好 90 张！",
              feedbackWrong: "乙是 10 张，甲是乙的 2 倍（20 张），丙是甲的 3 倍（20 × 3 = 60 张）！",
            },
            sceneState: {
              kind: "segment-bar",
              annotation: "1 份 = 10 张 → 乙 10、甲 20、丙 60！",
              rows: [
                { id: "b", label: "乙 (1份)", color: "teal", parts: 1, partLabel: "10", visualTotalRatio: 1 / 6 },
                { id: "a", label: "甲 (2份)", color: "blue", parts: 2, partLabel: "10", visualTotalRatio: 2 / 6 },
                { id: "c", label: "丙 (6份)", color: "coral", parts: 6, partLabel: "10", visualTotalRatio: 1 },
              ],
            },
          },
          {
            step: 4,
            tag: "顺向验算",
            title: "验算：20 是 10 的 2 倍，60 是 20 的 3 倍，总和 90！",
            narration:
              "三条条件全满足：10 + 20 + 60 = 90 张 ✓，20 ÷ 10 = 2 ✓，60 ÷ 20 = 3 ✓！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "甲 / 乙 / 丙", value: "20 / 10 / 60", tone: "coral" },
              { label: "总和验算", value: "90 张 ✓", tone: "teal" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "20 + 10 + 60 = 90 张 ✓",
              rows: [
                { id: "b", label: "乙 10 张", color: "teal", parts: 1, partLabel: "10", visualTotalRatio: 1 / 6 },
                { id: "a", label: "甲 20 张", color: "blue", parts: 2, partLabel: "10", visualTotalRatio: 2 / 6 },
                { id: "c", label: "丙 60 张", color: "coral", parts: 6, partLabel: "10", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "共 90 张 ✓", state: "solved" },
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：甲 20 张、乙 10 张、丙 60 张！",
            narration:
              "多对象倍数链，永远选最小的当 1 份，像多米诺骨牌一样把所有人都换成同一个 1 份的倍数！",
            tipTitle: "多量倍数链口诀",
            tipBody: "先找最矮设 1 份，倍数连乘推其余；全部加齐求总份，总和除以总份准！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "份数比", value: "乙1 : 甲2 : 丙6", tone: "teal" },
              { label: "各自张数", value: "10、20、60", tone: "coral" },
            ],
            sceneState: {
              kind: "segment-bar",
              annotation: "乙 10 张、甲 20 张、丙 60 张 ✓",
              rows: [
                { id: "b", label: "乙 10", color: "teal", parts: 1, partLabel: "10", visualTotalRatio: 1 / 6 },
                { id: "a", label: "甲 20", color: "blue", parts: 2, partLabel: "10", visualTotalRatio: 2 / 6 },
                { id: "c", label: "丙 60", color: "coral", parts: 6, partLabel: "10", visualTotalRatio: 1 },
              ],
              totalBrace: { label: "90 张 ✓", state: "solved" },
            },
          },
        ],
      }),
    },
  ],
};
