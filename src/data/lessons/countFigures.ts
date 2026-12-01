import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const countFiguresLesson: MathLesson = {
  id: "count-figures",
  chapterId: "00-count-figures",
  chapterTitle: "几何与有序计数 · 数图形",
  grade: 1,
  gradeLabel: "一年级",
  weekLabel: "思维第 11 讲",
  title: "有序数图形（数线段、数角与三角形）",
  summary:
    "克服乱数漏数的毛病！按「1 小段、2 小段拼成、3 小段拼成……」从小到大有序分类，再把个数连加起来。",
  engine: "count-diagram",
  keywords: ["数线段", "数角", "数三角形", "有序计数", "高思二年级", "举一反三一年级"],
  editionMappings: EDITION_MAPPINGS["count-figures"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 有序数线段",
      bookPart: "A版",
      tier: "base",
      title: "一条直线上 4 小段，一共有几条线段？",
      subtitle: "别只数眼前的 4 小段！把 2 段拼、3 段拼、4 段拼有序数清不重不漏",
      defaultParams: { segments: 4 },
      paramDefs: [
        { key: "segments", label: "基本小段数", min: 3, max: 5, step: 1, unit: "段" },
      ],
      build: (params) => {
        const n = Math.min(5, Math.max(3, params.segments ?? 4));
        const total = (n * (n + 1)) / 2;
        const addTerms = Array.from({ length: n }, (_, i) => n - i).join(" + ");

        return {
          problemStatement: `一条直线上有 ${n + 1} 个点，把直线分成了 ${n} 个基本小段。问：图中一共有多少条线段？`,
          formulas: [
            {
              id: "cf-1",
              latex: `\\text{1 小段有 } ${n}\\text{ 条，2 小段拼成有 } ${n - 1}\\text{ 条}\\cdots`,
              comment: "按包含基本小段的个数分类，依次少 1",
            },
            {
              id: "cf-2",
              latex: `${addTerms} = ${total}\\text{ (条)}`,
              comment: "从基本段数一直加到 1，就是线段总条数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题防漏",
              title: `眼前的直线分成 ${n} 小段，一共有几条线段？是不是只有 ${n} 条？`,
              narration: `很多小朋友一看就答“${n} 条”，可是把相邻的 2 小段连在一起（比如 AC）也是一条更长的线段哦！点画布下方按钮，依次点亮「由 1 个小段」「由 2 个小段」拼成的线段看看！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "基本小段", value: `${n} 段`, tone: "coral" },
                { label: "端点个数", value: `${n + 1} 个` },
                { label: "总线段数", value: "? 条" },
              ],
              sceneState: {
                kind: "count-diagram",
                mode: "segments",
                baseCount: n,
                highlightSpan: 0,
                showCountSummary: false,
                annotation: `直线上有 ${n} 个基本小段：别漏掉拼起来的长线段！`,
              },
            },
            {
              tag: "数单段",
              title: `第一步：由 1 个基本小段组成的短线段有几条？`,
              narration: `我们定个规矩：按「从小到大」分类数！先看图上亮起的红色彩虹弧，由 1 个基本小段组成的短线段一共有几条？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "1 小段线段", value: "? 条", tone: "coral" },
                { label: "2 小段拼成", value: "? 条" },
                { label: "总线段数", value: "? 条" },
              ],
              checkpoint: numberCheckpoint(
                `由 1 个基本小段组成的短线段有几条？`,
                n,
                " 条",
                `从左往右数，正好有 ${n} 条最短的线段！`,
              ),
              sceneState: {
                kind: "count-diagram",
                mode: "segments",
                baseCount: n,
                highlightSpan: 1,
                showCountSummary: false,
                annotation: `分类 ①：由 1 个基本小段组成的线段`,
              },
            },
            {
              tag: "数2段拼成",
              title: `第二步：由 2 个相邻小段拼成的线段有几条？`,
              narration: `现在看青绿色的长弧线！每把相邻 2 小段拼在一起就能组成 1 条新线段，数一数一共有几条？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "1 小段", value: `${n} 条`, tone: "coral" },
                { label: "2 小段拼成", value: "? 条", tone: "teal" },
                { label: "规律发现", value: "每次少 1 条" },
              ],
              checkpoint: numberCheckpoint(
                `由 2 个基本小段拼成的线段有几条？`,
                n - 1,
                " 条",
                `正好比单段少 1 条，一共有 ${n - 1} 条！`,
              ),
              sceneState: {
                kind: "count-diagram",
                mode: "segments",
                baseCount: n,
                highlightSpan: 2,
                showCountSummary: false,
                annotation: `分类 ②：由 2 个基本小段拼成的线段`,
              },
            },
            {
              tag: "连加求总数",
              title: `按规律数下去：${addTerms}，一共有几条线段？`,
              narration: `太神奇了！每多拼 1 段，条数就少 1：1 段有 ${n} 条、2 段有 ${n - 1} 条……一直数到最长的整条（1 条）。把它们全部加起来一共是多少条？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "各长度条数", value: addTerms, tone: "blue" },
                { label: "总线段数", value: "? 条", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `图中一共有多少条线段？（算一算 ${addTerms}）`,
                total,
                " 条",
                `${addTerms} = ${total} 条线段，一条不重、一条不漏！`,
              ),
              sceneState: {
                kind: "count-diagram",
                mode: "segments",
                baseCount: n,
                highlightSpan: n,
                showCountSummary: true,
                annotation: `把所有长度的条数加起来：${addTerms} = ?`,
              },
            },
            {
              tag: "总结口诀",
              title: `答案揭晓：一共有 ${total} 条线段！`,
              narration: `以后数线段，只要先数清有几个基本小段（比如 ${n} 段），直接从 ${n} 一路往下加到 1 就行！`,
              tipTitle: "数线段万能口诀",
              tipBody: "先数基本有几段，从它依次加到 1；分类有序从小大，不重不漏全数齐！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "基本小段", value: `${n} 段` },
                { label: "线段总数", value: `${total} 条`, tone: "teal" },
              ],
              sceneState: {
                kind: "count-diagram",
                mode: "segments",
                baseCount: n,
                highlightSpan: 1,
                showCountSummary: true,
                annotation: `答案：${addTerms} = ${total} 条线段 ✓`,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 有序数角",
      bookPart: "A版",
      tier: "standard",
      title: "从顶点 O 发出 5 条射线，一共有几个角？",
      subtitle: "换件衣服还是数线段！4 个基本小角拼出多少个角？",
      defaultParams: { angles: 4 },
      paramDefs: [
        { key: "angles", label: "基本小角数", min: 3, max: 5, step: 1, unit: "个" },
      ],
      build: (params) => {
        const n = Math.min(5, Math.max(3, params.angles ?? 4));
        const total = (n * (n + 1)) / 2;
        const addTerms = Array.from({ length: n }, (_, i) => n - i).join(" + ");

        return {
          problemStatement: `从同一个顶点 O 发出 ${n + 1} 条射线，形成了 ${n} 个相邻的基本小角。问：图中一共有多少个角？`,
          formulas: [
            {
              id: "cf-v1-1",
              latex: `\\text{射线 } ${n + 1}\\text{ 条} \\Rightarrow \\text{基本小角 } ${n}\\text{ 个}`,
              comment: "先找夹在相邻两条射线之间的基本小角个数",
            },
            {
              id: "cf-v1-2",
              latex: `${addTerms} = ${total}\\text{ (个)}`,
              comment: "和数线段完全一样，从基本小角数一路加到 1",
            },
          ],
          steps: teachingSteps([
            {
              tag: "模型迁移",
              title: `这回要数的是「角」，和刚才的数线段有什么一样的地方？`,
              narration: `把每一条射线想象成直线上的一个点，相邻两条射线夹出的小角就像基本小段！先点下方按钮看看由 1 个小角、2 个小角拼成的大角！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "射线数量", value: `${n + 1} 条` },
                { label: "基本小角", value: `${n} 个`, tone: "coral" },
                { label: "总角数", value: "? 个" },
              ],
              sceneState: {
                kind: "count-diagram",
                mode: "angles",
                baseCount: n,
                highlightSpan: 0,
                showCountSummary: false,
                annotation: `${n + 1} 条射线夹出 ${n} 个基本小角，共有几个角？`,
              },
            },
            {
              tag: "先数基本小角",
              title: "由 1 个基本小角组成的角有几个？由 2 个拼成的呢？",
              narration: `单看 1 个小角有 ${n} 个；如果把相邻 2 个小角合并成一个稍大的角，有几个？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "1 个小角", value: `${n} 个`, tone: "coral" },
                { label: "2 个小角拼成", value: "? 个", tone: "teal" },
              ],
              checkpoint: numberCheckpoint(
                `由 2 个相邻小角拼成的角一共有几个？`,
                n - 1,
                " 个",
                `有 ${n - 1} 个由 2 小角拼成的角！`,
              ),
              sceneState: {
                kind: "count-diagram",
                mode: "angles",
                baseCount: n,
                highlightSpan: 2,
                showCountSummary: false,
                annotation: `青绿色弧线标出由 2 个基本小角拼成的角`,
              },
            },
            {
              tag: "发现一模一样",
              title: `1 小角 ${n} 个、2 小角 ${n - 1} 个……一直加到 1，共几个角？`,
              narration: `跟数线段一模一样！计算 ${addTerms} 就能得到图中全部角的个数！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "连加算式", value: addTerms, tone: "blue" },
                { label: "角的总数", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `图中一共有多少个角？`,
                total,
                " 个",
                `${addTerms} = ${total} 个角！`,
              ),
              sceneState: {
                kind: "count-diagram",
                mode: "angles",
                baseCount: n,
                highlightSpan: 1,
                showCountSummary: true,
                annotation: `算一算：${addTerms} = ? 个角`,
              },
            },
            {
              tag: "验算防错",
              title: `防错提醒：别把「射线数 ${n + 1}」错当成「小角数 ${n}」！`,
              narration: `如果题目只告诉你“有 ${n + 1} 条射线”，千万要先减去 1 算出基本小角有 ${n} 个，再从 ${n} 加到 1，千万别从 ${n + 1} 开始加哦！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "射线数", value: `${n + 1} 条` },
                { label: "基本小角", value: `${n} 个（射线−1）`, tone: "teal" },
                { label: "总角数", value: `${total} 个`, tone: "coral" },
              ],
              sceneState: {
                kind: "count-diagram",
                mode: "angles",
                baseCount: n,
                highlightSpan: n,
                showCountSummary: true,
                annotation: `牢记：基本小角数 = 射线数 − 1 = ${n}！`,
              },
            },
            {
              tag: "口诀收官",
              title: `答案揭晓：共有 ${total} 个角！`,
              narration: `学会了数线段，数角就是顺手拿下的送分题！`,
              tipTitle: "数角避坑口诀",
              tipBody: "数角就像数线段，先数夹出几小角；小角等于射线减 1，一路倒数加到 1！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "基本小角", value: `${n} 个` },
                { label: "总角数", value: `${total} 个`, tone: "teal" },
              ],
              sceneState: {
                kind: "count-diagram",
                mode: "angles",
                baseCount: n,
                highlightSpan: 1,
                showCountSummary: true,
                annotation: `答案：一共有 ${total} 个角 ✓`,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 多层数三角形",
      bookPart: "B版",
      tier: "challenge",
      title: "中间多加 1 条横线，三角形数量翻了几倍？",
      subtitle: "先用数线段法算清单层三角形，再乘上层数秒解复杂多层图！",
      defaultParams: { cols: 3, layers: 2 },
      paramDefs: [
        { key: "cols", label: "底边基本小段", min: 3, max: 4, step: 1, unit: "段" },
        { key: "layers", label: "横线层数", min: 2, max: 3, step: 1, unit: "层" },
      ],
      build: (params) => {
        const cols = Math.min(4, Math.max(3, params.cols ?? 3));
        const layers = Math.min(3, Math.max(2, params.layers ?? 2));
        const singleLayer = (cols * (cols + 1)) / 2;
        const total = singleLayer * layers;
        const addTerms = Array.from({ length: cols }, (_, i) => cols - i).join(" + ");

        return {
          problemStatement: `一个大三角形底边被分成了 ${cols} 个基本小段，并且从顶到底共有 ${layers} 层横底边。问：图中一共有多少个三角形？`,
          formulas: [
            {
              id: "cf-v2-1",
              latex: `\\text{单层三角形} = ${addTerms} = ${singleLayer}\\text{ (个)}`,
              comment: "每一条横底边都能和顶点围出同样多的三角形",
            },
            {
              id: "cf-v2-2",
              latex: `${singleLayer} \\times ${layers} = ${total}\\text{ (个)}`,
              comment: `共有 ${layers} 条横底边（${layers} 层），乘上层数得总数`,
            },
          ],
          steps: teachingSteps([
            {
              tag: "拆层观察",
              title: `多了横线看起来眼花缭乱，如果先把中间横线藏起来会怎样？`,
              narration: `别被横线吓到！把每个三角形都按「它的底边落在哪一条横线上」来分类：先假装只有最下面 1 层，是不是又变回熟悉的数线段问题了？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "底边基本段", value: `${cols} 段` },
                { label: "横底边层数", value: `${layers} 层`, tone: "blue" },
                { label: "三角形总数", value: "? 个", tone: "coral" },
              ],
              sceneState: {
                kind: "count-diagram",
                mode: "triangles",
                baseCount: cols,
                triangleLayers: layers,
                highlightSpan: 0,
                showCountSummary: false,
                annotation: `底边 ${cols} 小段、共 ${layers} 层横线：按层拆开数！`,
              },
            },
            {
              tag: "先算单层个数",
              title: `只看最下面那 1 层底边，能和顶点围出多少个三角形？`,
              narration: `底边上有 ${cols} 条基本小段，底边上有几条线段，就能和最上面的顶点围出几个三角形！算一算单层有几个三角形（${addTerms}）？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "底边段数", value: `${cols} 段` },
                { label: "单层三角形", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `单看 1 层横底边，一共有多少个三角形？`,
                singleLayer,
                " 个",
                `${addTerms} = ${singleLayer} 个三角形！`,
              ),
              sceneState: {
                kind: "count-diagram",
                mode: "triangles",
                baseCount: cols,
                triangleLayers: 1,
                highlightSpan: 1,
                showCountSummary: true,
                annotation: `先去掉中间横线：单层有 ${addTerms} = ? 个三角形`,
              },
            },
            {
              tag: "逐层叠加",
              title: `现在恢复全部 ${layers} 层横底边！每层都是 ${singleLayer} 个，一共多少个？`,
              narration: `上面每一条横线也能和同一个顶点围出完全一样多的 ${singleLayer} 个小号三角形！共有 ${layers} 层，合起来一共有多少个三角形？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "每层个数", value: `${singleLayer} 个`, tone: "teal" },
                { label: "总层数", value: `${layers} 层` },
                { label: "总三角形数", value: "? 个", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `一共 ${layers} 层，图中总共有多少个三角形？`,
                total,
                " 个",
                `${singleLayer} × ${layers} = ${total} 个三角形！`,
              ),
              sceneState: {
                kind: "count-diagram",
                mode: "triangles",
                baseCount: cols,
                triangleLayers: layers,
                highlightSpan: 2,
                showCountSummary: true,
                annotation: `每层 ${singleLayer} 个 × ${layers} 层 = ? 个`,
              },
            },
            {
              tag: "检查漏算",
              title: "上下两层拼起来的梯形是三角形吗？",
              narration: `有细心的小朋友问：中间那一块像梯形的算不算？不算哦！只有带着最上面那个尖尖顶点的才叫三角形，所以刚好就是「每层个数 × 层数」，一个不多一个不少！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "单层", value: `${singleLayer} 个` },
                { label: "层数", value: `${layers} 层` },
                { label: "总数", value: `${total} 个`, tone: "teal" },
              ],
              sceneState: {
                kind: "count-diagram",
                mode: "triangles",
                baseCount: cols,
                triangleLayers: layers,
                highlightSpan: cols,
                showCountSummary: true,
                annotation: `每条横底边都配顶角 → 刚好 ${singleLayer} × ${layers} = ${total} 个 ✓`,
              },
            },
            {
              tag: "口诀收官",
              title: `答案揭晓：共有 ${total} 个三角形！`,
              narration: `遇到复杂的分层数图形，记住「先算单层，再乘层数」，瞬间化繁为简！`,
              tipTitle: "多层数三角形口诀",
              tipBody: "先算底边几小段，倒加到 1 得单层；数清横线有几层，单层乘以总层数！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "单层", value: `${singleLayer} 个` },
                { label: "总数", value: `${total} 个`, tone: "teal" },
              ],
              sceneState: {
                kind: "count-diagram",
                mode: "triangles",
                baseCount: cols,
                triangleLayers: layers,
                highlightSpan: 1,
                showCountSummary: true,
                annotation: `答案：${singleLayer} × ${layers} = ${total} 个三角形 ✓`,
              },
            },
          ]),
        };
      },
    },
    {
      id: "grid-rectangles",
      modeLabel: "经典变式 · 加维度 · 方格图有序数长方形",
      bookPart: "A版",
      tier: "standard",
      title: "4 列 3 行方格图：一共藏着多少个长方形？",
      subtitle: "把二维数长方形拆回一维数线段：选 1 条横线段配 1 条竖线段，横数 × 竖数一步秒杀！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "一个 4 列、3 行的方格图中（正方形也属于特殊的长方形），一共有多少个长方形？",
        formulas: [
          { id: "f1", latex: "\\text{横边线段数} = 4 + 3 + 2 + 1 = 10\\text{（条）}", comment: "横边有 4 个基本段，用数线段方法共 10 条" },
          { id: "f2", latex: "\\text{竖边线段数} = 3 + 2 + 1 = 6\\text{（条）}", comment: "竖边有 3 个基本段，用数线段方法共 6 条" },
          { id: "f3", latex: "\\text{长方形总数} = 10 \\times 6 = 60\\text{（个）}", comment: "乘法原理：每条横线段配每条竖线段决定 1 个长方形" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "从一维线段升级到二维方格！怎样数才能一个不重不漏？",
            narration:
              "4 列 3 行的方格图里大大小小的长方形密密麻麻，一个个数肯定会眼花！想一想：确定一个长方形只需要定出它的“宽（横边选一段）”和“高（竖边选一段）”，能把它拆回我们最拿手的数线段吗？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "方格规格", value: "4 列 × 3 行" },
              { label: "长方形总数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "count-diagram",
              mode: "grid-rect",
              baseCount: 4,
              gridCols: 4,
              gridRows: 3,
              highlightSpan: 0,
              showCountSummary: false,
              annotation: "原始条件：4 列 3 行方格图，数全部长方形（含正方形）",
            },
          },
          {
            step: 2,
            tag: "先数横边线段",
            title: "横边有 4 个基本小段，一共能组成几条不同的横线段？",
            narration:
              "先只看最上面这条红色横边：它有 4 个基本小段，就像第一题数线段一样，4 + 3 + 2 + 1 一共能选出多少条横线段作为长方形的宽？",
            activeFormulaIndices: [],
            liveStats: [
              { label: "横边基本段", value: "4 段", tone: "teal" },
              { label: "横边总线段数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "4 个基本小段组成的横边上，一共有多少条线段？",
              options: ["6 条", "10 条", "12 条"],
              correctIndex: 1,
              feedbackCorrect: "秒答！4 + 3 + 2 + 1 = 10 条横线段！",
              feedbackWrong: "按大小分类加：1段的4条 + 2段的3条 + 3段的2条 + 4段的1条！",
            },
            sceneState: {
              kind: "count-diagram",
              mode: "grid-rect",
              baseCount: 4,
              gridCols: 4,
              gridRows: 3,
              highlightSpan: 1,
              showCountSummary: false,
              annotation: "点亮横边：4 + 3 + 2 + 1 = ? 条横线段",
            },
          },
          {
            step: 3,
            tag: "再数竖边并相乘",
            title: "横边 10 条，竖边 3+2+1 = 6 条：长方形总数是多少？",
            narration:
              "再看左边青绿色竖边：3 个基本小段，共有 3 + 2 + 1 = 6 条竖线段作为长方形的高！每选 1 条横线段再配 1 条竖线段，就能唯一围出 1 个长方形，一共有多少个长方形？",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "横线段 / 竖线段", value: "10 条 / 6 条", tone: "teal" },
              { label: "长方形总数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "横边有 10 条线段、竖边有 6 条线段，4×3 方格图里共有多少个长方形？",
              options: ["16 个", "48 个", "60 个"],
              correctIndex: 2,
              feedbackCorrect: "全对！10 × 6 = 60 个！把乘法原理和数线段完美结合啦！",
              feedbackWrong: "选横边和选竖边是分两步搭配，要用乘法 10 × 6 而不是加法哦！",
            },
            sceneState: {
              kind: "count-diagram",
              mode: "grid-rect",
              baseCount: 4,
              gridCols: 4,
              gridRows: 3,
              highlightSpan: 3,
              showCountSummary: false,
              annotation: "1 条横线段 × 1 条竖线段 = 1 个长方形 → 10 × 6 = ?",
            },
          },
          {
            step: 4,
            tag: "分层验算",
            title: "按高度（1 行、2 行、3 行）验算一遍！",
            narration:
              "只占 1 行的长方形：每行 10 个，共 3 行 → 30 个；占 2 行的：有 2 种选法 → 20 个；占 3 行的：有 1 种选法 → 10 个；30 + 20 + 10 = 60 个，严丝合缝！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "1行/2行/3行", value: "30 + 20 + 10", tone: "teal" },
              { label: "长方形总数", value: "60 个 ✓", tone: "coral" },
            ],
            sceneState: {
              kind: "count-diagram",
              mode: "grid-rect",
              baseCount: 4,
              gridCols: 4,
              gridRows: 3,
              highlightSpan: 3,
              showCountSummary: true,
              annotation: "验算一致：30 + 20 + 10 = 60 个长方形 ✓",
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：4 列 3 行方格图共有 60 个长方形！",
            narration:
              "不管方格图变成 5×4 还是 10×8，记住“横线段数 × 竖线段数”，一分钟内就能算得稳稳当当！",
            tipTitle: "方格图数长方形口诀",
            tipBody: "数长方形拆两维：横边数线段 × 竖边数线段！（相关母题：三年级乘法原理）",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "横×竖线段", value: "10 × 6", tone: "teal" },
              { label: "长方形总数", value: "60 个", tone: "coral" },
            ],
            sceneState: {
              kind: "count-diagram",
              mode: "grid-rect",
              baseCount: 4,
              gridCols: 4,
              gridRows: 3,
              highlightSpan: 2,
              showCountSummary: true,
              annotation: "(4+3+2+1) × (3+2+1) = 10 × 6 = 60 个 ✓",
            },
          },
        ],
      }),
    },
    {
      id: "grid-squares",
      modeLabel: "拓展拔高 · 分类计数 · 方格图有序数正方形",
      bookPart: "B版",
      tier: "challenge",
      title: "同样的 4 列 3 行方格图：其中有多少个正方形？",
      subtitle: "正方形要求长和宽相等！按边长 1×1、2×2、3×3 分类平移滑窗，一眼发现递减相乘规律！",
      defaultParams: {},
      paramDefs: [],
      build: () => ({
        problemStatement:
          "在同一个 4 列、3 行的方格图中，一共有多少个大小不同的正方形？",
        formulas: [
          { id: "f1", latex: "1\\times 1\\text{ 正方形} = 4 \\times 3 = 12\\text{（个）}", comment: "最小的单位方格共 4 列 × 3 行" },
          { id: "f2", latex: "2\\times 2\\text{ 正方形} = 3 \\times 2 = 6\\text{（个）}，\\quad 3\\times 3\\text{ 正方形} = 2 \\times 1 = 2\\text{（个）}", comment: "边长每增大 1，横纵可滑动的位置各减 1" },
          { id: "f3", latex: "\\text{正方形总数} = 12 + 6 + 2 = 20\\text{（个）}", comment: "三类大小不重不漏相加" },
        ],
        steps: [
          {
            step: 1,
            tag: "审题画图",
            title: "这次只数正方形！最大能框出边长几格的正方形？",
            narration:
              "和上一题不同，正方形必须长和宽相等，所以不能直接用“横线段 × 竖线段”！因为方格图只有 3 行高，里面最大的正方形边长只能是 3×3！我们按边长从小到大分成 1×1、2×2、3×3 三类来数！",
            activeFormulaIndices: [],
            liveStats: [
              { label: "方格规格", value: "4 列 × 3 行" },
              { label: "正方形总数", value: "?", tone: "coral" },
            ],
            sceneState: {
              kind: "count-diagram",
              mode: "grid-square",
              baseCount: 3,
              gridCols: 4,
              gridRows: 3,
              highlightSpan: 0,
              showCountSummary: false,
              annotation: "原始条件：4 列 3 行方格图，按边长 1×1、2×2、3×3 分类数正方形",
            },
          },
          {
            step: 2,
            tag: "数 1×1 与 2×2",
            title: "1×1 有 4×3 = 12 个；把 2×2 红框在图里滑一滑，有几个位置？",
            narration:
              "1×1 小正方形一眼看出有 4 × 3 = 12 个！现在看画布上 2×2 的红框：横向宽 4 格，2×2 框能摆在左、中、右共 3 个位置；纵向高 3 格，能摆在上、下共 2 个位置！那 2×2 的正方形有几个？",
            activeFormulaIndices: [0],
            liveStats: [
              { label: "1×1 正方形", value: "4×3 = 12 个", tone: "teal" },
              { label: "2×2 正方形", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "在 4 列 3 行的方格图中，边长 2×2 的正方形一共有多少个？",
              options: ["4 个", "6 个", "8 个"],
              correctIndex: 1,
              feedbackCorrect: "太准了！横向 3 个位置 × 纵向 2 个位置 = 6 个！",
              feedbackWrong: "横着能滑出 4 − 2 + 1 = 3 格，竖着能滑出 3 − 2 + 1 = 2 格，3 × 2 是几个？",
            },
            sceneState: {
              kind: "count-diagram",
              mode: "grid-square",
              baseCount: 3,
              gridCols: 4,
              gridRows: 3,
              highlightSpan: 2,
              showCountSummary: false,
              annotation: "滑动 2×2 红框：横向 3 个位置 × 纵向 2 个位置 = ?",
            },
          },
          {
            step: 3,
            tag: "数 3×3 并汇总",
            title: "3×3 正方形有 2×1 = 2 个！三类加起来一共几个正方形？",
            narration:
              "看规律多漂亮：1×1 是 4×3 = 12 个，2×2 是 3×2 = 6 个，3×3 是 2×1 = 2 个（直到乘数降到 1 停止）！把三类全部加起来吧！",
            activeFormulaIndices: [0, 1],
            liveStats: [
              { label: "三类各数", value: "12、6、2 个", tone: "teal" },
              { label: "正方形总数", value: "?", tone: "coral" },
            ],
            checkpoint: {
              question: "4 列 3 行的方格图中，一共有多少个正方形？",
              options: ["18 个", "20 个", "24 个"],
              correctIndex: 1,
              feedbackCorrect: "全对！12 + 6 + 2 = 20 个！顺便知道“非正方形的长方形”有 60 − 20 = 40 个！",
              feedbackWrong: "把三类数量加起来：12 + 6 + 2 等于几？",
            },
            sceneState: {
              kind: "count-diagram",
              mode: "grid-square",
              baseCount: 3,
              gridCols: 4,
              gridRows: 3,
              highlightSpan: 3,
              showCountSummary: false,
              annotation: "3×3 红框能摆左、右 2 个位置！三类合计 12 + 6 + 2 = ?",
            },
          },
          {
            step: 4,
            tag: "规律提炼",
            title: "记住这个超酷的“双降乘积和”：4×3 + 3×2 + 2×1！",
            narration:
              "以后遇到 m 列 n 行方格图数正方形，直接从 m×n 开始，两个因数每次同时减 1 连加，直到其中一边减到 1 为止！如果是 n×n 正方形网格，就是著名的平方和 1² + 2² + … + n²！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "正方形总数", value: "20 个", tone: "coral" },
              { label: "对比长方形", value: "60 个", tone: "teal" },
            ],
            sceneState: {
              kind: "count-diagram",
              mode: "grid-square",
              baseCount: 3,
              gridCols: 4,
              gridRows: 3,
              highlightSpan: 1,
              showCountSummary: true,
              annotation: "4×3 + 3×2 + 2×1 = 12 + 6 + 2 = 20 个正方形 ✓",
            },
          },
          {
            step: 5,
            tag: "总结口诀",
            title: "揭晓答案：4 列 3 行方格图共有 20 个正方形！",
            narration:
              "数长方形和数正方形这对双胞胎今天彻底分清啦！",
            tipTitle: "方格图数正方形口诀",
            tipBody: "数正方形按大小，长×宽起双双减 1 往下加，减到 1 为止不重不漏！",
            activeFormulaIndices: [0, 1, 2],
            liveStats: [
              { label: "规律算式", value: "4×3+3×2+2×1", tone: "teal" },
              { label: "正方形总数", value: "20 个", tone: "coral" },
            ],
            sceneState: {
              kind: "count-diagram",
              mode: "grid-square",
              baseCount: 3,
              gridCols: 4,
              gridRows: 3,
              highlightSpan: 2,
              showCountSummary: true,
              annotation: "共有 20 个正方形（长方形 60 个）✓",
            },
          },
        ],
      }),
    },
  ],
};
