import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const ageProblemLesson: MathLesson = {
  id: "age-problem",
  chapterId: "03-age",
  chapterTitle: "转化思维 · 年龄不变差",
  grade: 3,
  gradeLabel: "三年级",
  weekLabel: "思维第 11 讲",
  title: "年龄问题（年龄差永远不变）",
  summary:
    "不管过去多少年还是未来多少年，两个人同长同岁，年龄差永远不变！把「年龄差」和「未来倍数」一结合，立刻变成差倍问题！",
  engine: "segment-bar",
  keywords: ["年龄问题", "年龄差不变", "几年后", "几年前", "差倍", "年龄和"],
  editionMappings: EDITION_MAPPINGS["age-problem"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 几年后成几倍",
      bookPart: "A版",
      tier: "base",
      title: "几年后，爸爸年龄是儿子的 4 倍？",
      subtitle: "抓牢「年龄差不变」，把问题变成差倍线段图",
      defaultParams: { futureSon: 10, years: 4 },
      paramDefs: [
        { key: "futureSon", label: "那时儿子几岁", min: 8, max: 14, step: 1, unit: "岁" },
        { key: "years", label: "几年后", min: 2, max: 6, step: 1, unit: "年" },
      ],
      build: (params) => {
        const futureSon = params.futureSon ?? 10;
        const years = Math.min(futureSon - 4, Math.max(2, params.years ?? 4));
        const ratio = 4;
        const futureDad = futureSon * ratio;
        const diff = futureDad - futureSon;
        const sonNow = futureSon - years;
        const dadNow = futureDad - years;

        return {
          problemStatement: `今年爸爸 ${dadNow} 岁，儿子 ${sonNow} 岁。请问多少年后，爸爸的年龄正好是儿子的 ${ratio} 倍？`,
          formulas: [
            {
              id: "age-1",
              latex: `${dadNow} - ${sonNow} = ${diff}\\text{ (岁)}`,
              comment: "今年和未来的年龄差永远不变",
            },
            {
              id: "age-2",
              latex: `${ratio} - 1 = ${ratio - 1}\\text{ (份)}`,
              comment: "那时爸爸比儿子多出的份数",
            },
            {
              id: "age-3",
              latex: `${diff} \\div ${ratio - 1} = ${futureSon}\\text{ (岁)}`,
              comment: "那时儿子的年龄（1 份）",
            },
            {
              id: "age-4",
              latex: `${futureSon} - ${sonNow} = ${years}\\text{ (年)}`,
              comment: "从今年到那时经过的年数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "找不变量",
              title: `今年爸爸 ${dadNow} 岁、儿子 ${sonNow} 岁，什么永远不变？`,
              narration: `把爸爸和儿子想象成站在同一部电梯里一起往上升：每年爸爸长 1 岁，儿子也同时长 1 岁，两人中间隔的高度（年龄差）变不变？先算一算今年爸爸比儿子大几岁？`,
              tipTitle: "年龄第一铁律",
              tipBody: "两人同时长大，年龄差永远不变！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "今年爸爸", value: `${dadNow} 岁` },
                { label: "今年儿子", value: `${sonNow} 岁` },
                { label: "年龄差", value: "? 岁", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `今年爸爸 ${dadNow} 岁、儿子 ${sonNow} 岁，爸爸比儿子大多少岁？`,
                diff,
                " 岁",
                `${dadNow} − ${sonNow} = ${diff} 岁！不管是今年还是未来，都差 ${diff} 岁！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: "年龄差永远不变，先求出爸爸比儿子大几岁",
                rows: [
                  {
                    id: "dad",
                    label: "今年爸爸",
                    color: "coral",
                    parts: 1,
                    partLabel: `${sonNow}岁`,
                    extraValue: diff,
                    extraLabel: "大 ? 岁",
                    extraState: "highlighted",
                    baseValue: sonNow,
                    visualTotalRatio: 0.82,
                  },
                  {
                    id: "son",
                    label: "今年儿子",
                    color: "teal",
                    parts: 1,
                    partLabel: `${sonNow}岁`,
                    visualTotalRatio: (0.82 * sonNow) / dadNow,
                  },
                ],
              },
            },
            {
              tag: "未来差倍",
              title: `到了那时爸爸是儿子的 ${ratio} 倍，年龄差 ${diff} 岁占几份？`,
              narration: `现在我们画未来的线段图！把那时儿子的年龄看成 1 份，爸爸是 ${ratio} 份，年龄差依然是 ${diff} 岁。看图数一数：这 ${diff} 岁对应多少份？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "不变年龄差", value: `${diff} 岁`, tone: "teal" },
                { label: "未来爸爸", value: `${ratio} 份` },
                { label: "差对应份数", value: "? 份", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `那时爸爸 ${ratio} 份、儿子 1 份，年龄差占几份？`,
                ratio - 1,
                " 份",
                `${ratio} − 1 = ${ratio - 1} 份！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `未来倍数图：爸爸 ${ratio} 份，儿子 1 份，差仍是 ${diff} 岁`,
                rows: [
                  {
                    id: "dad",
                    label: "未来爸爸",
                    color: "coral",
                    parts: ratio,
                    partLabel: "1份",
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "son",
                    label: "未来儿子",
                    color: "teal",
                    parts: 1,
                    partLabel: "1份",
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `差 ${diff} 岁`, fromRow: 0, toRow: 1, highlight: true },
              },
            },
            {
              tag: "求未来岁数",
              title: `${diff} 岁对应 ${ratio - 1} 份，那时儿子几岁？`,
              narration: `太清楚了！${ratio - 1} 份合起来是 ${diff} 岁，用除法算一算，那时儿子（1 份）是多少岁？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "不变年龄差", value: `${diff} 岁` },
                { label: "份数差", value: `${ratio - 1} 份` },
                { label: "那时儿子", value: "? 岁", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${diff} ÷ ${ratio - 1} 等于多少？那时儿子几岁？`,
                futureSon,
                " 岁",
                `${diff} ÷ ${ratio - 1} = ${futureSon} 岁！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `年龄差 ${diff} 岁 ÷ ${ratio - 1} 份 = 那时儿子岁数`,
                rows: [
                  {
                    id: "dad",
                    label: "未来爸爸",
                    color: "coral",
                    parts: ratio,
                    partLabel: "?",
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "son",
                    label: "未来儿子",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `${diff}÷${ratio - 1}=?`, fromRow: 0, toRow: 1 },
              },
            },
            {
              tag: "再求几年后",
              title: `儿子今年 ${sonNow} 岁，长到 ${futureSon} 岁需要几年？`,
              narration: `我们已经算出那时儿子 ${futureSon} 岁！题目问的是“多少年后”，别把 ${futureSon} 岁直接当答案哦！从今年 ${sonNow} 岁长到 ${futureSon} 岁要经过几年？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "今年儿子", value: `${sonNow} 岁` },
                { label: "那时儿子", value: `${futureSon} 岁`, tone: "teal" },
                { label: "经过年数", value: "? 年", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `从今年 ${sonNow} 岁长到 ${futureSon} 岁，要经过几年？`,
                years,
                " 年",
                `${futureSon} − ${sonNow} = ${years} 年！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `那时儿子 ${futureSon} 岁，今年 ${sonNow} 岁`,
                rows: [
                  {
                    id: "dad",
                    label: "未来爸爸",
                    color: "coral",
                    parts: ratio,
                    partLabel: `${futureSon}`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "son",
                    label: "未来儿子",
                    color: "teal",
                    parts: 1,
                    partLabel: `${futureSon}`,
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `差 ${diff} 岁`, fromRow: 0, toRow: 1 },
              },
            },
            {
              tag: "验证与回顾",
              title: `顺推 ${years} 年后验算，完美整除 ${ratio} 倍！`,
              narration: `${years} 年后，儿子 ${sonNow} + ${years} = ${futureSon} 岁，爸爸 ${dadNow} + ${years} = ${futureDad} 岁。检验：${futureDad} ÷ ${futureSon} = ${ratio} 倍，完全正确！`,
              tipTitle: "年龄倍数口诀",
              tipBody: "不管几年后，年龄差不变；差配将来倍，先求小年龄；再用目标减今年，年数就出来！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "经过年数", value: `${years} 年`, tone: "coral" },
                { label: `${years}年后爸爸`, value: `${futureDad} 岁`, tone: "teal" },
                { label: `${years}年后儿子`, value: `${futureSon} 岁`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：${years} 年后爸爸 ${futureDad} 岁、儿子 ${futureSon} 岁`,
                rows: [
                  {
                    id: "dad",
                    label: `${years}年后爸`,
                    color: "coral",
                    parts: ratio,
                    partLabel: `${futureSon}`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "son",
                    label: `${years}年后儿`,
                    color: "teal",
                    parts: 1,
                    partLabel: `${futureSon}`,
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `差 ${diff} 岁`, fromRow: 0, toRow: 1 },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 几年前",
      bookPart: "A版",
      tier: "standard",
      title: "几年前，妈妈年龄是女儿的 5 倍？",
      subtitle: "往回倒推也是一样：先找不变年龄差，再求过去岁数",
      defaultParams: { pastGirl: 6, yearsAgo: 4 },
      paramDefs: [
        { key: "pastGirl", label: "当年女儿几岁", min: 4, max: 9, step: 1, unit: "岁" },
        { key: "yearsAgo", label: "几年前", min: 2, max: 6, step: 1, unit: "年" },
      ],
      build: (params) => {
        const pastGirl = params.pastGirl ?? 6;
        const yearsAgo = params.yearsAgo ?? 4;
        const ratio = 5;
        const pastMom = pastGirl * ratio;
        const diff = pastMom - pastGirl;
        const girlNow = pastGirl + yearsAgo;
        const momNow = pastMom + yearsAgo;

        return {
          problemStatement: `今年妈妈 ${momNow} 岁，女儿 ${girlNow} 岁。几年前，妈妈的年龄正好是女儿的 ${ratio} 倍？`,
          formulas: [
            {
              id: "agev1-1",
              latex: `${momNow} - ${girlNow} = ${diff}\\text{ (岁)}`,
              comment: "妈妈和女儿的年龄差永远不变",
            },
            {
              id: "agev1-2",
              latex: `${ratio} - 1 = ${ratio - 1}\\text{ (份)}`,
              comment: "当年妈妈比女儿多出的份数",
            },
            {
              id: "agev1-3",
              latex: `${diff} \\div ${ratio - 1} = ${pastGirl}\\text{ (岁)}`,
              comment: "当年女儿的岁数",
            },
            {
              id: "agev1-4",
              latex: `${girlNow} - ${pastGirl} = ${yearsAgo}\\text{ (年)}`,
              comment: "从今年倒推回几年前",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清方向",
              title: "这回问「几年前」，年龄差还会和今年一样吗？",
              narration: `今年妈妈 ${momNow} 岁、女儿 ${girlNow} 岁。不管是往未来走还是往过去倒推，两个人同时减掉相同的年数，年龄差变不变？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "今年妈妈", value: `${momNow} 岁` },
                { label: "今年女儿", value: `${girlNow} 岁` },
                { label: "不变年龄差", value: "? 岁", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `妈妈和女儿相差多少岁？`,
                diff,
                " 岁",
                `${momNow} − ${girlNow} = ${diff} 岁！几年前也是差 ${diff} 岁！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: "先求出永远不变的年龄差",
                rows: [
                  {
                    id: "mom",
                    label: "今年妈妈",
                    color: "coral",
                    parts: 1,
                    partLabel: `${girlNow}岁`,
                    extraValue: diff,
                    extraLabel: "大 ? 岁",
                    extraState: "highlighted",
                    baseValue: girlNow,
                    visualTotalRatio: 0.84,
                  },
                  {
                    id: "girl",
                    label: "今年女儿",
                    color: "teal",
                    parts: 1,
                    partLabel: `${girlNow}岁`,
                    visualTotalRatio: (0.84 * girlNow) / momNow,
                  },
                ],
              },
            },
            {
              tag: "当年差倍",
              title: `当年妈妈是女儿的 ${ratio} 倍，年龄差 ${diff} 岁占几份？`,
              narration: `把当年女儿的年龄设为 1 份，当年妈妈就是 ${ratio} 份。看图比一比，这 ${diff} 岁占了几份？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "不变年龄差", value: `${diff} 岁`, tone: "teal" },
                { label: "当年相差份数", value: "? 份", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${ratio} 份比 1 份多出几份？`,
                ratio - 1,
                " 份",
                `${ratio} − 1 = ${ratio - 1} 份！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `当年妈妈 ${ratio} 份，女儿 1 份`,
                rows: [
                  {
                    id: "mom",
                    label: "当年妈妈",
                    color: "coral",
                    parts: ratio,
                    partLabel: "1份",
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "girl",
                    label: "当年女儿",
                    color: "teal",
                    parts: 1,
                    partLabel: "1份",
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `差 ${diff} 岁`, fromRow: 0, toRow: 1, highlight: true },
              },
            },
            {
              tag: "求当年岁数",
              title: `${diff} 岁对应 ${ratio - 1} 份，当年女儿才几岁？`,
              narration: `用年龄差 ${diff} 岁除以相差的 ${ratio - 1} 份，算一算那一年女儿是多少岁？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "不变年龄差", value: `${diff} 岁` },
                { label: "份数差", value: `${ratio - 1} 份` },
                { label: "当年女儿", value: "? 岁", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${diff} ÷ ${ratio - 1} 等于几岁？`,
                pastGirl,
                " 岁",
                `${diff} ÷ ${ratio - 1} = ${pastGirl} 岁！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `${diff} ÷ ${ratio - 1} = 当年女儿的岁数`,
                rows: [
                  {
                    id: "mom",
                    label: "当年妈妈",
                    color: "coral",
                    parts: ratio,
                    partLabel: "?",
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "girl",
                    label: "当年女儿",
                    color: "teal",
                    parts: 1,
                    partLabel: "?",
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `${diff}÷${ratio - 1}=?`, fromRow: 0, toRow: 1 },
              },
            },
            {
              tag: "求几年前",
              title: `女儿今年 ${girlNow} 岁，当年 ${pastGirl} 岁，这是几年前？`,
              narration: `小心别停在 ${pastGirl} 岁！今年女儿 ${girlNow} 岁，倒退回 ${pastGirl} 岁，一共倒退了多少年？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "今年女儿", value: `${girlNow} 岁` },
                { label: "当年女儿", value: `${pastGirl} 岁`, tone: "teal" },
                { label: "几年前", value: "? 年前", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `今年 ${girlNow} 岁，当年 ${pastGirl} 岁，是几年前？`,
                yearsAgo,
                " 年前",
                `${girlNow} − ${pastGirl} = ${yearsAgo} 年前！`,
              ),
              sceneState: {
                kind: "segment-bar",
                annotation: `今年 ${girlNow} 岁 − 当年 ${pastGirl} 岁 = 几年前`,
                rows: [
                  {
                    id: "mom",
                    label: "当年妈妈",
                    color: "coral",
                    parts: ratio,
                    partLabel: `${pastGirl}`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "girl",
                    label: "当年女儿",
                    color: "teal",
                    parts: 1,
                    partLabel: `${pastGirl}`,
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `差 ${diff} 岁`, fromRow: 0, toRow: 1 },
              },
            },
            {
              tag: "验证与回顾",
              title: `倒退 ${yearsAgo} 年验算，完全吻合！`,
              narration: `${yearsAgo} 年前，女儿 ${girlNow} − ${yearsAgo} = ${pastGirl} 岁，妈妈 ${momNow} − ${yearsAgo} = ${pastMom} 岁。检验：${pastMom} ÷ ${pastGirl} = ${ratio} 倍！`,
              tipTitle: "几年后 vs 几年前",
              tipBody: "未来用「将来 − 今年」，过去用「今年 − 当年」，核心都是年龄差不变！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "答案", value: `${yearsAgo} 年前`, tone: "coral" },
                { label: "当年妈妈", value: `${pastMom} 岁`, tone: "teal" },
                { label: "当年女儿", value: `${pastGirl} 岁`, tone: "teal" },
              ],
              sceneState: {
                kind: "segment-bar",
                annotation: `验算通过：${yearsAgo} 年前妈妈 ${pastMom} 岁、女儿 ${pastGirl} 岁`,
                rows: [
                  {
                    id: "mom",
                    label: "当年妈妈",
                    color: "coral",
                    parts: ratio,
                    partLabel: `${pastGirl}`,
                    visualTotalRatio: 0.85,
                  },
                  {
                    id: "girl",
                    label: "当年女儿",
                    color: "teal",
                    parts: 1,
                    partLabel: `${pastGirl}`,
                    visualTotalRatio: 0.85 / ratio,
                  },
                ],
                diffGuide: { label: `差 ${diff} 岁`, fromRow: 0, toRow: 1 },
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 年龄和增长",
      bookPart: "B版",
      tier: "challenge",
      title: "多少年后，两人的年龄和变成 46 岁？",
      subtitle: "注意陷阱！过 1 年，两个人的年龄和一共长几岁？",
      defaultParams: { aAge: 8, bAge: 14, years: 12 },
      paramDefs: [
        { key: "aAge", label: "壮壮今年", min: 6, max: 12, step: 1, unit: "岁" },
        { key: "bAge", label: "豆豆今年", min: 10, max: 18, step: 1, unit: "岁" },
        { key: "years", label: "经过年数", min: 4, max: 14, step: 2, unit: "年" },
      ],
      build: (params) => {
        const aAge = params.aAge ?? 8;
        const bAge = params.bAge ?? 14;
        const years = params.years ?? 12;
        const nowSum = aAge + bAge;
        const sumGrowth = years * 2;
        const targetSum = nowSum + sumGrowth;

        return {
          problemStatement: `今年壮壮 ${aAge} 岁，豆豆 ${bAge} 岁。请问多少年后，两人的年龄之和会变成 ${targetSum} 岁？`,
          formulas: [
            {
              id: "agev2-1",
              latex: `${aAge} + ${bAge} = ${nowSum}\\text{ (岁)}`,
              comment: "今年两人的年龄和",
            },
            {
              id: "agev2-2",
              latex: `${targetSum} - ${nowSum} = ${sumGrowth}\\text{ (岁)}`,
              comment: "年龄和一共需要增长的岁数",
            },
            {
              id: "agev2-3",
              latex: `1 + 1 = 2\\text{ (岁)}`,
              comment: "每过 1 年，两个人合起来长 2 岁！",
            },
            {
              id: "agev2-4",
              latex: `${sumGrowth} \\div 2 = ${years}\\text{ (年)}`,
              comment: "需要的年数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "先求今年和",
              title: `今年壮壮 ${aAge} 岁、豆豆 ${bAge} 岁，合起来一共几岁？`,
              narration: `目标年龄和是 ${targetSum} 岁。我们先算一算，今年两个人的年龄加在一起是多少岁？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "目标年龄和", value: `${targetSum} 岁` },
                { label: "今年年龄和", value: "? 岁", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `今年壮壮 ${aAge} 岁、豆豆 ${bAge} 岁，两人今年年龄和是多少？`,
                nowSum,
                " 岁",
                `${aAge} + ${bAge} = ${nowSum} 岁！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "make-ten",
                annotation: "先算出今年两人的年龄和",
                cards: [
                  { id: "a", text: `壮壮 ${aAge} 岁`, tone: "coral" },
                  { id: "b", text: `豆豆 ${bAge} 岁`, tone: "teal" },
                ],
                rows: [
                  { label: "今年年龄和", badge: "? 岁", active: true },
                  { label: "目标年龄和", badge: `${targetSum} 岁` },
                ],
              },
            },
            {
              tag: "算总增长",
              title: `今年和是 ${nowSum} 岁，要长到 ${targetSum} 岁还差多少岁？`,
              narration: `离目标 ${targetSum} 岁还差不少呢！用减法算一算，两人的年龄和还要再增长多少岁？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "今年年龄和", value: `${nowSum} 岁`, tone: "teal" },
                { label: "还要增长", value: "? 岁", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `从 ${nowSum} 岁长到 ${targetSum} 岁，年龄和还要增加几岁？`,
                sumGrowth,
                " 岁",
                `${targetSum} − ${nowSum} = ${sumGrowth} 岁！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "make-ten",
                annotation: `目标 ${targetSum} 岁 − 今年 ${nowSum} 岁 = 还需要增长的岁数`,
                cards: [
                  { id: "a", text: `壮壮 ${aAge} 岁`, tone: "coral" },
                  { id: "b", text: `豆豆 ${bAge} 岁`, tone: "teal" },
                ],
                rows: [
                  { label: "今年年龄和", badge: `${nowSum} 岁` },
                  { label: "还需增长", badge: "? 岁", active: true },
                ],
              },
            },
            {
              tag: "避开陷阱",
              title: "小心大坑！每过 1 年，两人的年龄和一共增加几岁？",
              narration: `很多同学直接把增长的 ${sumGrowth} 岁当成 ${sumGrowth} 年——大错特错！想一想：每过 1 年，壮壮长 1 岁，豆豆也长 1 岁，两人的年龄和每年长几岁？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "还需增长", value: `${sumGrowth} 岁`, tone: "teal" },
                { label: "每年合长", value: "? 岁", tone: "coral" },
              ],
              checkpoint: {
                question: "每过 1 年，两个人的年龄和合起来增加几岁？",
                options: ["只增加 1 岁", "合起来增加 2 岁", "增加 4 岁"],
                correctIndex: 1,
                feedbackCorrect: "真聪明！两个人每年各长 1 岁，合起来每年长 1 + 1 = 2 岁！",
                feedbackWrong: "壮壮长 1 岁，豆豆同时也会长 1 岁，1 + 1 = 2 岁哦！",
              },
              sceneState: {
                kind: "combo-visual",
                mode: "make-ten",
                annotation: "过 1 年：壮壮 +1 岁，豆豆 +1 岁，合起来 +? 岁",
                cards: [
                  { id: "a", text: `壮壮 +1 岁/年`, tone: "coral" },
                  { id: "b", text: `豆豆 +1 岁/年`, tone: "teal" },
                ],
                rows: [
                  { label: "还需增长", badge: `${sumGrowth} 岁` },
                  { label: "每年合长", badge: "? 岁", active: true },
                ],
              },
            },
            {
              tag: "算出年数",
              title: `年龄和共要长 ${sumGrowth} 岁，每年合长 2 岁，要多少年？`,
              narration: `避开陷阱就简单啦！总共需要增加 ${sumGrowth} 岁，每年两人合起来增加 2 岁，需要经过多少年？`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "还需增长", value: `${sumGrowth} 岁` },
                { label: "每年合长", value: "2 岁" },
                { label: "经过年数", value: "? 年", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${sumGrowth} 岁每年增长 2 岁，需要多少年？`,
                years,
                " 年",
                `${sumGrowth} ÷ 2 = ${years} 年！`,
              ),
              sceneState: {
                kind: "combo-visual",
                mode: "make-ten",
                annotation: `${sumGrowth} ÷ 2 = 经过的年数`,
                cards: [
                  { id: "a", text: `共需 +${sumGrowth} 岁`, tone: "blue" },
                  { id: "b", text: `每年 +2 岁`, tone: "teal" },
                ],
                rows: [
                  { label: "经过年数", badge: "? 年", active: true },
                ],
              },
            },
            {
              tag: "验证与回顾",
              title: `代回 ${years} 年后验算，年龄和刚好 ${targetSum} 岁！`,
              narration: `${years} 年后，壮壮 ${aAge} + ${years} = ${aAge + years} 岁，豆豆 ${bAge} + ${years} = ${bAge + years} 岁，加起来是 ${aAge + years} + ${bAge + years} = ${targetSum} 岁！`,
              tipTitle: "年龄和口诀",
              tipBody: "几个人同长大，年龄和每年加几岁；先求总和要长几岁，再除以人数就对了！",
              activeFormulaIndices: [0, 1, 2, 3],
              liveStats: [
                { label: "经过年数", value: `${years} 年`, tone: "coral" },
                { label: "壮壮届时", value: `${aAge + years} 岁`, tone: "teal" },
                { label: "豆豆届时", value: `${bAge + years} 岁`, tone: "teal" },
              ],
              sceneState: {
                kind: "combo-visual",
                mode: "make-ten",
                annotation: `验算通过：${years} 年后两人共 ${targetSum} 岁`,
                cards: [
                  { id: "a", text: `壮壮 ${aAge + years} 岁`, tone: "coral" },
                  { id: "b", text: `豆豆 ${bAge + years} 岁`, tone: "teal" },
                ],
                rows: [
                  { label: `${years} 年后年龄和`, badge: `${targetSum} 岁`, active: true },
                ],
              },
            },
          ]),
        };
      },
    },
    {
      id: "time-shift-age",
      modeLabel: "拓展拔高 · 藏条件 · 错位年龄（时间轴三等分）",
      bookPart: "B版",
      tier: "challenge",
      title: "“我像你现在这么大时你才 4 岁；你像我现在这么大时我 34 岁”",
      subtitle: "年龄问题最烧脑也最美妙的经典题！画一条时间数轴，立刻看见 3 段一模一样的年龄差！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "哥哥对弟弟说：“我像你现在这么大时，你才 4 岁；等你长到我现在这么大时，我已经 34 岁了。”哥哥和弟弟现在各多少岁？",
        formulas: [
          { id: "f1", latex: "\\text{年龄差} = (34 - 4) \\div 3 = 10\\text{（岁）}", comment: "4 岁 → 弟现在 → 哥现在 → 34 岁，正好隔着 3 段等长年龄差！" },
          { id: "f2", latex: "\\text{弟弟现在} = 4 + 10 = 14\\text{（岁）}，\\quad \\text{哥哥现在} = 14 + 10 = 24\\text{（岁）}", comment: "从 4 岁往右一步一步加上 10 岁" },
        ],
        steps: [
          {
            step: 1,
            tag: "时间轴还原",
            title: "话绕晕了？把“过去、现在、未来”四个年龄点排在一条时间轴上！",
            narration:
              "这道错位年龄题既没给年龄和，也没给倍数，只给了过去“弟弟 4 岁”和未来“哥哥 34 岁”！抓住年龄问题的铁律——“年龄差永远不变”，把 4 岁、弟弟现在、哥哥现在、34 岁依次摆在数轴上！",
            activeFormulaIndices: [],
            liveStats: [
              { label: "左端 / 右端", value: "4 岁 / 34 岁" },
              { label: "兄弟现龄", value: "? / ?", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "line",
              totalLength: 30,
              hideLengthLabel: true,
              unitLabel: "岁",
              annotation: "原始条件：把 4 岁、弟现在、哥现在、34 岁摆上时间轴",
              markers: [
                { id: "m0", posRatio: 0, label: "4岁(过去弟)", tone: "teal" },
                { id: "m1", posRatio: 1 / 3, label: "弟现在(?)", tone: "neutral" },
                { id: "m2", posRatio: 2 / 3, label: "哥现在(?)", tone: "neutral" },
                { id: "m3", posRatio: 1, label: "34岁(未来哥)", tone: "coral" },
              ],
            },
          },
          {
            step: 2,
            tag: "数出三段等差",
            title: "神奇的事发生了！数轴上从 4 岁到 34 岁，被切成几段相等的年龄差？",
            narration:
              "一段一段看：①过去哥哥降到“弟现在”时，弟弟从“弟现在”往左退了 1 个年龄差到 4 岁；②“弟现在”和“哥现在”之间隔着 1 个年龄差；③未来弟弟涨到“哥现在”时，哥哥往右又走了 1 个年龄差到 34 岁！所以 4 岁到 34 岁之间共有几段年龄差？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "总跨度", value: "34 − 4 = 30 岁", tone: "teal" },
              { label: "包含年龄差段数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "从 4 岁到 34 岁，时间轴上一共包含几段完全相等的“年龄差”？",
              options: ["2 段", "3 段", "4 段"],
              correctIndex: 1,
              feedbackCorrect: "豁然开朗！4→弟现、弟现→哥现、哥现→34，整整 3 段等长年龄差！",
              feedbackWrong: "数一数数轴上四个点（4岁、弟现、哥现、34岁）之间有几个间隔段？",
            },
            sceneState: {
              kind: "number-line",
              layout: "line",
              totalLength: 30,
              intervals: 3,
              intervalSize: 10,
              showIntervalArcs: true,
              hideLengthLabel: true,
              hideCountSummary: true,
              unitLabel: "岁",
              annotation: "4 → 弟现 → 哥现 → 34：正好是 3 段完全相等的年龄差！",
              markers: [
                { id: "m0", posRatio: 0, label: "4岁", tone: "teal" },
                { id: "m1", posRatio: 1 / 3, label: "弟现在", tone: "neutral" },
                { id: "m2", posRatio: 2 / 3, label: "哥现在", tone: "neutral" },
                { id: "m3", posRatio: 1, label: "34岁", tone: "coral" },
              ],
            },
          },
          {
            step: 3,
            tag: "求年龄差与现龄",
            title: "3 段年龄差一共 34 − 4 = 30 岁，每段 10 岁！两人现在各几岁？",
            narration:
              "年龄差 = 30 ÷ 3 = 10 岁！顺着时间轴从 4 岁往右每次加 10 岁，弟弟现在和哥哥现在分别是几岁？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "年龄差", value: "10 岁", tone: "teal" },
              { label: "弟弟 / 哥哥现龄", value: "? / ?", tone: "coral" },
            ],
            checkpoint: {
              question: "年龄差是 10 岁，弟弟和哥哥现在各多少岁？",
              options: ["弟 12 岁、哥 22 岁", "弟 14 岁、哥 24 岁", "弟 15 岁、哥 25 岁"],
              correctIndex: 1,
              feedbackCorrect: "全对！弟弟 4 + 10 = 14 岁，哥哥 14 + 10 = 24 岁！",
              feedbackWrong: "从 4 岁往右加 1 个 10 岁是弟弟现在，再加 1 个 10 岁是哥哥现在！",
            },
            sceneState: {
              kind: "number-line",
              layout: "line",
              totalLength: 30,
              intervals: 3,
              intervalSize: 10,
              showIntervalArcs: true,
              unitLabel: "岁",
              annotation: "每段 10 岁：4 + 10 = 弟现，再 + 10 = 哥现！",
              markers: [
                { id: "m0", posRatio: 0, label: "4岁", tone: "teal" },
                { id: "m1", posRatio: 1 / 3, label: "4+10=?", tone: "coral" },
                { id: "m2", posRatio: 2 / 3, label: "哥=?", tone: "coral" },
                { id: "m3", posRatio: 1, label: "34岁", tone: "teal" },
              ],
            },
          },
          {
            step: 4,
            tag: "代入原话验算",
            title: "把 14 岁和 24 岁放回哥哥的原话里读一遍，超解压！",
            narration:
              "“我（24 岁）像你现在（14 岁）这么大时（10 年前），你才 14 − 10 = 4 岁 ✓；等你（14 岁）长到我现在（24 岁）这么大时（10 年后），我已经 24 + 10 = 34 岁 ✓！”分毫不差！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "弟弟现在", value: "14 岁", tone: "teal" },
              { label: "哥哥现在", value: "24 岁", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "line",
              totalLength: 30,
              intervals: 3,
              intervalSize: 10,
              showIntervalArcs: true,
              unitLabel: "岁",
              annotation: "时间轴三等分：4 岁 → 14 岁 → 24 岁 → 34 岁 ✓",
              markers: [
                { id: "m0", posRatio: 0, label: "4岁", tone: "neutral" },
                { id: "m1", posRatio: 1 / 3, label: "弟14岁", tone: "teal" },
                { id: "m2", posRatio: 2 / 3, label: "哥24岁", tone: "coral" },
                { id: "m3", posRatio: 1, label: "34岁", tone: "neutral" },
              ],
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：弟弟现在 14 岁，哥哥现在 24 岁！",
            narration:
              "这道题看似绕口令，只要画一条年龄数轴，立刻秒变小学最简单的三等分！",
            tipTitle: "错位年龄三等分口诀",
            tipBody: "过去小龄到未来大龄，中间永远隔着 3 个年龄差：(大 − 小) ÷ 3 = 年龄差！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "年龄差", value: "10 岁", tone: "teal" },
              { label: "弟 / 哥现龄", value: "14 岁 / 24 岁", tone: "coral" },
            ],
            sceneState: {
              kind: "number-line",
              layout: "line",
              totalLength: 30,
              intervals: 3,
              intervalSize: 10,
              showIntervalArcs: true,
              unitLabel: "岁",
              annotation: "4 → 14 → 24 → 34（每段 10 岁）✓",
              markers: [
                { id: "m0", posRatio: 0, label: "4岁", tone: "neutral" },
                { id: "m1", posRatio: 1 / 3, label: "弟14岁", tone: "teal" },
                { id: "m2", posRatio: 2 / 3, label: "哥24岁", tone: "coral" },
                { id: "m3", posRatio: 1, label: "34岁", tone: "neutral" },
              ],
            },
          },
        ],
      }),
    },
  ],
};
