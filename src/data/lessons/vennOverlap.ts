import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const vennOverlapLesson: MathLesson = {
  id: "venn-overlap",
  chapterId: "g2-set-thinking",
  chapterTitle: "集合思维训练",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "第 4 讲",
  title: "容斥原理（韦恩图与重叠拼接）",
  summary:
    "两个圈叠在一起、两块木板钉在一起、正方形四个角共用……重叠的地方都被数了两次，减掉多算的 1 次就清晰啦！",
  engine: "venn-set",
  keywords: ["容斥原理", "重叠问题", "韦恩图", "木板拼接", "角重复计数", "三集合容斥", "最值容斥"],
  editionMappings: EDITION_MAPPINGS["venn-overlap"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 韦恩图容斥",
      bookPart: "A版",
      tier: "base",
      title: "喜欢跑步和足球，还有都不喜欢的同学",
      subtitle: "看懂两个圆的重叠区与圈外人数，全班人数一眼算出",
      defaultParams: { run: 25, football: 18, both: 8, neither: 5 },
      paramDefs: [
        { key: "run", label: "喜欢跑步人数", min: 15, max: 30, step: 1, unit: "人" },
        { key: "football", label: "喜欢足球人数", min: 12, max: 25, step: 1, unit: "人" },
        { key: "both", label: "两种都喜欢", min: 4, max: 10, step: 1, unit: "人" },
        { key: "neither", label: "都不喜欢", min: 2, max: 8, step: 1, unit: "人" },
      ],
      build: (params) => {
        const run = params.run ?? 25;
        const football = params.football ?? 18;
        const both = Math.min(run - 2, football - 2, Math.max(2, params.both ?? 8));
        const neither = params.neither ?? 5;
        const rawSum = run + football;
        const union = rawSum - both;
        const total = union + neither;

        const scene = (
          phase: number,
          highlightZone: "all" | "overlap" | "disjoint" | "neither",
          visibleValues: Array<"overlap" | "neither" | "union" | "disjoint">,
        ) => ({
          kind: "venn-set" as const,
          totalLabel: phase >= 4 ? "全班总人数" : "全班共 ? 人",
          totalCount: phase >= 4 ? total : 0,
          leftLabel: "跑步",
          leftTotal: run,
          rightLabel: "足球",
          rightTotal: football,
          overlapCount: both,
          neitherCount: neither,
          highlightZone,
          visibleValues,
          annotation:
            phase === 0
              ? `跑步 ${run} 人、足球 ${football} 人、两种都喜欢 ${both} 人、都不喜欢 ${neither} 人`
              : phase === 1
                ? "直接相加会把「都喜欢」的人数数两遍！"
                : phase === 2
                  ? "减掉重叠区多算的 1 次，算出圈里一共有多少人"
                  : phase === 3
                    ? "别忘圈外还站着两种都不喜欢的同学！"
                    : `验算：只跑步 ${run - both} + 都喜欢 ${both} + 只足球 ${football - both} + 都不喜欢 ${neither} = ${total} 人`,
        });

        return {
          problemStatement: `二（1）班喜欢跑步的有 ${run} 人，喜欢踢足球的有 ${football} 人，两种运动都喜欢的有 ${both} 人，两种都不喜欢的有 ${neither} 人。二（1）班一共有多少人？`,
          formulas: [
            {
              id: "vo-1",
              latex: `${run} + ${football} = ${rawSum}\\text{ (人次)}`,
              comment: "直接相加时，中间重叠区被算了 2 次",
            },
            {
              id: "vo-2",
              latex: `${rawSum} - ${both} = ${union}\\text{ (人)}`,
              comment: "减去重叠多算的 1 次，得到至少喜欢一种的人数",
            },
            {
              id: "vo-3",
              latex: `${union} + ${neither} = ${total}\\text{ (人)}`,
              comment: "再加上圈外两种都不喜欢的同学，得出全班人数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看懂韦恩图",
              title: "为什么不能把喜欢跑步、足球和都不喜欢的直接相加？",
              narration: `红圈里站着喜欢跑步的 ${run} 人，绿圈里站着喜欢足球的 ${football} 人。注意看中间两圈交叠的 ${both} 人——他们既喜欢跑步又喜欢足球！如果直接把 ${run} + ${football}，中间的 ${both} 人会被数几次？`,
              tipTitle: "韦恩图密码",
              tipBody: "遇到两类事情有「都参加/都喜欢」，先把重叠区圈出来！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "跑步 / 足球", value: `${run} / ${football} 人` },
                { label: "都喜欢", value: `${both} 人`, tone: "coral" },
                { label: "都不喜欢", value: `${neither} 人` },
                { label: "全班总人数", value: "? 人" },
              ],
              sceneState: scene(0, "all", ["overlap", "neither"]),
            },
            {
              tag: "先求人次",
              title: `先把跑步的 ${run} 人和足球的 ${football} 人加起来，共数出几人次？`,
              narration: `先把两个圈的人数合起来，记住此时中间那 ${both} 位同学被重复点名了一次！算一算一共点出了多少人次？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "跑步 + 足球", value: "? 人次", tone: "blue" },
                { label: "重复计算", value: `${both} 人` },
              ],
              checkpoint: numberCheckpoint(
                `跑步 ${run} 人和足球 ${football} 人直接相加，是多少人次？`,
                rawSum,
                " 人次",
                `${run} + ${football} = ${rawSum} 人次！`,
              ),
              sceneState: scene(1, "overlap", ["overlap", "neither"]),
            },
            {
              tag: "去掉重叠",
              title: `扣掉中间多算一次的 ${both} 人，两个圈里一共有多少人？`,
              narration: `刚才数出的 ${rawSum} 人次里，都喜欢的 ${both} 人多算了一遍。把多算的这一次减掉，算一算“至少喜欢一种运动”的有多少人？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "两圈人次", value: `${rawSum} 人次` },
                { label: "减重复1次", value: `−${both} 人` },
                { label: "圈内实际人数", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${rawSum} 人次减去多算一次的 ${both} 人，圈内实际有多少人？`,
                union,
                " 人",
                `${rawSum} − ${both} = ${union} 人！`,
              ),
              sceneState: scene(2, "disjoint", ["overlap", "neither", "union"]),
            },
            {
              tag: "加上圈外",
              title: `圈内有 ${union} 人，再加上圈外「都不喜欢」的 ${neither} 人，全班几人？`,
              narration: `两个圈合起来共有 ${union} 人，别忘了方框角落里还站着 ${neither} 位两种都不喜欢的同学！加上他们，全班一共多少人？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "圈内人数", value: `${union} 人`, tone: "teal" },
                { label: "圈外人数", value: `${neither} 人` },
                { label: "全班总人数", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `圈内 ${union} 人加上圈外 ${neither} 人，全班一共有多少人？`,
                total,
                " 人",
                `${union} + ${neither} = ${total} 人！`,
              ),
              sceneState: scene(3, "neither", ["overlap", "neither", "union", "disjoint"]),
            },
            {
              tag: "验证与回顾",
              title: "把图形拆成互不重叠的四块，相加验算一遍！",
              narration: `只跑步的有 ${run - both} 人，只足球的有 ${football - both} 人，都喜欢的 ${both} 人，都不喜欢的 ${neither} 人。加起来：${run - both} + ${both} + ${football - both} + ${neither} = ${total} 人，完全正确！`,
              tipTitle: "容斥原理口诀",
              tipBody: "两圆相加减重叠，算出圈内总人数；圈外人数别忘加，加完就是全班人！相关母题：排队问题（双向报数减 1）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "圈内人数", value: `${union} 人`, tone: "teal" },
                { label: "圈外人数", value: `${neither} 人` },
                { label: "全班总人数", value: `${total} 人`, tone: "coral" },
              ],
              sceneState: scene(4, "all", ["overlap", "neither", "union", "disjoint"]),
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 换问 · 木板重叠",
      bookPart: "A版",
      tier: "standard",
      title: "两块木板钉在一起，重叠部分有多长？",
      subtitle: "换问维度：这次反过来！已知拼后总长，反求中间重叠了多长",
      defaultParams: {},
      paramDefs: [],
      build: () => {
        const len1 = 50;
        const len2 = 65;
        const total = 90;
        const rawSum = len1 + len2;
        const overlap = rawSum - total;

        const scene = (phase: number) => ({
          kind: "overlap-story" as const,
          visual: "boards" as const,
          phase,
          labels: [
            "两块木板拼接",
            "第一块 50厘米",
            "第二块 65厘米",
            "全长90厘米，重叠？",
          ],
        });

        return {
          problemStatement: `把两块木板钉在一起后总长是 ${total} 厘米。已知第一块木板长 ${len1} 厘米，第二块木板长 ${len2} 厘米。请问两块木板中间重叠的部分有多长？`,
          formulas: [
            {
              id: "vov1-1",
              latex: `${len1} + ${len2} = ${rawSum}\\text{ (厘米)}`,
              comment: "两块木板如果不重叠直接接起来的总长",
            },
            {
              id: "vov1-2",
              latex: `${rawSum} - ${total} = ${overlap}\\text{ (厘米)}`,
              comment: "比实际全长多出来的长度，就是重叠部分的长度",
            },
          ],
          steps: teachingSteps([
            {
              tag: "观察猜想",
              title: "50 厘米和 65 厘米的木板，拼起来怎么只有 90 厘米？",
              narration: `和母题「已知重叠求总数」相反，这回已知拼完后的总长（${total} 厘米），要反过来找中间重叠的部分！两块木板本来各自长 ${len1} 厘米和 ${len2} 厘米，钉在一起变短了，想一想变短的那一截跑哪儿去了？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "第一块 / 第二块", value: `${len1} / ${len2} cm` },
                { label: "钉后全长", value: `${total} cm` },
                { label: "重叠长度", value: "? cm", tone: "coral" },
              ],
              sceneState: scene(0),
            },
            {
              tag: "假设不叠",
              title: `如果两块木板头接尾「不重叠」，合起来一共长多少厘米？`,
              narration: `先把两块木板拉开对比！如果不让它们叠在一起，头尾相接一共会有多长？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "两板长度之和", value: "? cm", tone: "blue" },
                { label: "实际全长", value: `${total} cm` },
              ],
              checkpoint: numberCheckpoint(
                `${len1} 厘米和 ${len2} 厘米直接加起来是多少厘米？`,
                rawSum,
                " 厘米",
                `${len1} + ${len2} = ${rawSum} 厘米！`,
              ),
              sceneState: scene(1),
            },
            {
              tag: "看清重叠",
              title: `理论总长 ${rawSum} 厘米，实际只有 ${total} 厘米，为什么变短了？`,
              narration: `看图上中间蓝色的钉合区！两块木板叠在了一起，所以重叠区被两块木板各占了一次，实际长度就缩水了！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "两板原长之和", value: `${rawSum} cm`, tone: "blue" },
                { label: "实际全长", value: `${total} cm` },
                { label: "缩水长度", value: "? cm", tone: "coral" },
              ],
              sceneState: scene(2),
            },
            {
              tag: "求重叠长",
              title: `${rawSum} 厘米比实际全长 ${total} 厘米多出几厘米？`,
              narration: `缩水掉的长度，正好就是重叠在一起的这一小截的长度！算一算中间重叠部分有多长？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "原长之和", value: `${rawSum} cm` },
                { label: "实际全长", value: `${total} cm` },
                { label: "重叠长度", value: "? cm", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${rawSum} 厘米减去实际全长 ${total} 厘米，重叠部分长几厘米？`,
                overlap,
                " 厘米",
                `${rawSum} − ${total} = ${overlap} 厘米！`,
              ),
              sceneState: scene(2),
            },
            {
              tag: "验证与回顾",
              title: "代入分段长度验算：总长正好 90 厘米！",
              narration: `第一块露在左边的部分是 ${len1} − ${overlap} = ${len1 - overlap} cm，第二块露在右边的部分是 ${len2} − ${overlap} = ${len2 - overlap} cm，加上中间重叠 ${overlap} cm：${len1 - overlap} + ${overlap} + ${len2 - overlap} = ${total} cm！`,
              tipTitle: "拼接重叠口诀",
              tipBody: "两段原长先相加，减去拼后实际长；多出那截去哪里？正好藏在重叠区！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "两板之和", value: `${rawSum} cm` },
                { label: "重叠部分", value: `${overlap} cm`, tone: "coral" },
                { label: "全长验算", value: `${total} cm`, tone: "teal" },
              ],
              sceneState: scene(3),
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "经典变式 · 加对象 · 四角重复",
      bookPart: "A版",
      tier: "standard",
      title: "正方形桌布每边镶 6 片，四个角也有！",
      subtitle: "加对象维度：从 2 块重叠扩到 4 条边、4 个角落共用！",
      defaultParams: { perSide: 6 },
      paramDefs: [
        { key: "perSide", label: "每条边装饰片数", min: 4, max: 8, step: 1, unit: "片" },
      ],
      build: (params) => {
        const perSide = params.perSide ?? 6;
        const sides = 4;
        const rawTotal = perSide * sides;
        const total = rawTotal - sides;

        const scene = (phase: number) => ({
          kind: "overlap-story" as const,
          visual: "polygon" as const,
          sides,
          perSide,
          phase,
          labels: ["正方形桌布镶嵌装饰片", `每边 ${perSide} 片，四个角也有装饰片`],
        });

        return {
          problemStatement: `有一块正方形的桌布，在它的四周及四个角上都镶嵌圆形装饰片，每条边上都数出 ${perSide} 片。这块桌布上一共镶嵌了多少片装饰片？`,
          formulas: [
            {
              id: "vov2-1",
              latex: `${perSide} \\times 4 = ${rawTotal}\\text{ (片次)}`,
              comment: "4 条边各数一遍，四个角被各数了 2 次",
            },
            {
              id: "vov2-2",
              latex: `${rawTotal} - 4 = ${total}\\text{ (片)}`,
              comment: "去掉 4 个角各自多算的 1 次，得到实际片数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清角点",
              title: `每边数出 ${perSide} 片，能不能直接 ${perSide} × 4 呢？`,
              narration: `前两题只有 1 处重叠，这一题升级成 4 条边、4 个角同时重叠！每条边上有 ${perSide} 片，仔细看那 4 个红色的角——每个角既在横边上又在竖边上。如果把 4 条边分别数一遍，每个角会被数几次？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "每条边有", value: `${perSide} 片` },
                { label: "正方形边数", value: "4 条" },
                { label: "四角被数", value: "? 次", tone: "coral" },
                { label: "总片数", value: "? 片" },
              ],
              sceneState: scene(0),
            },
            {
              tag: "按边全数",
              title: `如果先按 4 条边每边数 ${perSide} 片，一共数了多少片次？`,
              narration: `我们先沿着 4 条边各数一遍，算一算 ${perSide} × 4 一共数出了多少“片次”？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "4边各数", value: "? 片次", tone: "blue" },
                { label: "需要减角", value: "? 片" },
              ],
              checkpoint: numberCheckpoint(
                `4 条边每条数 ${perSide} 片，直接乘起来是多少片次？`,
                rawTotal,
                " 片次",
                `${perSide} × 4 = ${rawTotal} 片次！`,
              ),
              sceneState: scene(1),
            },
            {
              tag: "高亮重复角",
              title: "看！4 个角落的圆片上都被圈出「−1」！",
              narration: `因为每个角落同时属于两条相邻的边，所以这 4 个角都被数了 2 次，各自多算了 1 次！想一想，一共要从 ${rawTotal} 里减掉几片？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "按边总数", value: `${rawTotal} 片次` },
                { label: "多算角点数", value: "4 个角各多 1 次", tone: "coral" },
                { label: "实际片数", value: "? 片" },
              ],
              checkpoint: {
                question: "一共有 4 个角，每个角多算了 1 次，需要减掉多少？",
                options: ["只减 1 片", "减掉 4 片", "减掉 8 片"],
                correctIndex: 1,
                feedbackCorrect: "太棒了！4 个角各多算 1 次，一共多算 4 次，所以要减掉 4！",
                feedbackWrong: "数一数正方形有几个角？每个角被算 2 次就多出 1 次，4 个角共多出 4 次哦！",
              },
              sceneState: scene(2),
            },
            {
              tag: "算出总片数",
              title: `从 ${rawTotal} 里减去 4 个多算的角，实际共有几片？`,
              narration: `算一算：${rawTotal} 减去多算的 4 片，桌布四周一共镶嵌了多少片圆形装饰片？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "按边总数", value: `${rawTotal} 片次` },
                { label: "减重复角", value: "−4" },
                { label: "实际总片数", value: "? 片", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${rawTotal} 减去 4 个角多算的 4 次，一共多少片？`,
                total,
                " 片",
                `${rawTotal} − 4 = ${total} 片！`,
              ),
              sceneState: scene(2),
            },
            {
              tag: "验证与回顾",
              title: "用「每边先去掉 1 个角」再数一遍验算！",
              narration: `还有一种超巧的方法：每条边只管自己左（顺时针）边的角和中间，不管另一头的角，每组有 ${perSide} − 1 = ${perSide - 1} 片，4 组正好 (${perSide - 1}) × 4 = ${total} 片，和 ${rawTotal} − 4 = ${total} 完全一样！`,
              tipTitle: "方阵边角口诀",
              tipBody: "每边人数乘边数，再把角数减一次；或者每边先减 1，再去乘边更快捷！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "按边总数", value: `${rawTotal} 片次` },
                { label: "减重复四角", value: "−4" },
                { label: "实际总片数", value: `${total} 片`, tone: "coral" },
              ],
              sceneState: scene(3),
            },
          ]),
        };
      },
    },
    {
      id: "var-3",
      modeLabel: "拓展拔高 · 加对象 · 三集合容斥",
      bookPart: "B版",
      tier: "challenge",
      title: "画画、唱歌、跳舞三个兴趣班，至少报一项的有几人？",
      subtitle: "加对象维度：从 2 个圈变成 3 个圈！小心最中间被减了 3 次变空啦！",
      defaultParams: { abc: 3, onlyA: 6 },
      paramDefs: [
        { key: "abc", label: "三项都报人数", min: 2, max: 4, step: 1, unit: "人" },
        { key: "onlyA", label: "只报画画人数", min: 5, max: 8, step: 1, unit: "人" },
      ],
      build: (params) => {
        const abc = params.abc ?? 3;
        const onlyA = params.onlyA ?? 6;
        const onlyB = 5;
        const onlyC = 4;
        const abOnly = 3;
        const acOnly = 2;
        const bcOnly = 2;

        const a = onlyA + abOnly + acOnly + abc;
        const b = onlyB + abOnly + bcOnly + abc;
        const c = onlyC + acOnly + bcOnly + abc;
        const ab = abOnly + abc;
        const ac = acOnly + abc;
        const bc = bcOnly + abc;

        const sum3 = a + b + c;
        const sumPairs = ab + ac + bc;
        const afterMinusPairs = sum3 - sumPairs;
        const total = afterMinusPairs + abc;

        const scene = (
          phase: number,
          highlightZone: "all" | "overlap" | "disjoint" | "neither",
        ) => ({
          kind: "venn-set" as const,
          totalLabel: phase >= 4 ? `至少报一项：${total} 人` : "至少报一项：? 人",
          totalCount: total,
          hideTotalCount: true,
          leftLabel: "画画",
          leftTotal: a,
          rightLabel: "唱歌",
          rightTotal: b,
          overlapCount: ab,
          neitherCount: 0,
          highlightZone,
          visibleValues:
            phase >= 4
              ? (["overlap", "union", "disjoint"] as Array<
                  "overlap" | "neither" | "union" | "disjoint"
                >)
              : (["overlap"] as Array<"overlap" | "neither" | "union" | "disjoint">),
          thirdSet: {
            label: "跳舞",
            total: c,
            abOnly,
            acOnly,
            bcOnly,
            abc,
            visibleTriple: phase >= 2,
            visiblePairwise: phase >= 4,
            visibleSingles: phase >= 4,
          },
          annotation:
            phase === 0
              ? `画画 ${a} 人、唱歌 ${b} 人、跳舞 ${c} 人；两两分别 ${ab}、${ac}、${bc} 人；三项都报 ${abc} 人`
              : phase === 1
                ? "三圈相加后，减去 3 块两两重叠，最中心被算了几次？"
                : phase === 2
                  ? `最中心加了 3 次又减了 3 次（变 0 次！），必须加回 1 次（+${abc}）！`
                  : phase === 3
                    ? `算出最终总数：${afterMinusPairs} + ${abc} = ? 人`
                    : `验算 7 块区域之和：${onlyA}+${onlyB}+${onlyC}+${abOnly}+${acOnly}+${bcOnly}+${abc} = ${total} 人`,
        });

        return {
          problemStatement: `兴趣小组报名：报画画的有 ${a} 人，报唱歌的有 ${b} 人，报跳舞的有 ${c} 人；既报画画又报唱歌的有 ${ab} 人，既报画画又报跳舞的有 ${ac} 人，既报唱歌又报跳舞的有 ${bc} 人；三项全报的有 ${abc} 人。请问至少报了一项兴趣班的同学一共有多少人？`,
          formulas: [
            {
              id: "vov3-1",
              latex: `${a} + ${b} + ${c} = ${sum3}\\text{ (人次)}`,
              comment: "先求三个圈直接相加的总人次",
            },
            {
              id: "vov3-2",
              latex: `${sum3} - ${ab} - ${ac} - ${bc} = ${afterMinusPairs}`,
              comment: "减去三块两两重叠后，最中心被减了 3 次变成 0 次！",
            },
            {
              id: "vov3-3",
              latex: `${afterMinusPairs} + ${abc} = ${total}\\text{ (人)}`,
              comment: "把被挖空的最中心加回 1 次，得出实际总人数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "认识三圆",
              title: "从 2 个圈升级到 3 个圈！最中心那块被几个圈盖住了？",
              narration: `母题只有 2 个圈，这次增加到 3 个圈（画画、唱歌、跳舞）！先点一下画布上方「看最中心三圈交集」：如果把 ${a} + ${b} + ${c} 直接相加，最中心「三项都报」的 ${abc} 人一共被算了几次？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "画/唱/跳", value: `${a} / ${b} / ${c} 人` },
                { label: "三项都报", value: `${abc} 人`, tone: "coral" },
                { label: "至少报一项", value: "? 人" },
              ],
              sceneState: scene(0, "all"),
            },
            {
              tag: "先加三圈",
              title: `先把三个圈的人数合起来：${a} + ${b} + ${c} 是多少人次？`,
              narration: `像两圆容斥一样，我们先算三圈总人次：画画 ${a} 人 + 唱歌 ${b} 人 + 跳舞 ${c} 人，一共是多少人次？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "三圈直接相加", value: "? 人次", tone: "blue" },
                { label: "两两重叠共", value: `${ab}+${ac}+${bc}` },
              ],
              checkpoint: numberCheckpoint(
                `${a} + ${b} + ${c} 一共是多少人次？`,
                sum3,
                " 人次",
                `${a} + ${b} + ${c} = ${sum3} 人次！`,
              ),
              sceneState: scene(1, "all"),
            },
            {
              tag: "发现中心变空",
              title: `减掉 3 块两两重叠（${ab}、${ac}、${bc}）后，最中心被算了几次？`,
              narration: `超级关键的一步来了！三圈相加时，最中心被加了 3 次；可减掉「画唱 ${ab}」「画跳 ${ac}」「唱跳 ${bc}」时，这三块里面**每一块都包含最中心**！相当于最中心又被减掉了 3 次（3 − 3 = ?）。请问现在最中心还剩几次？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "三圈总人次", value: `${sum3} 人次` },
                { label: "减三块两两重叠", value: `剩 ${afterMinusPairs}` },
                { label: "最中心剩几次", value: "? 次", tone: "coral" },
              ],
              checkpoint: {
                question: "最中心先被加了 3 次，减三块两两重叠时又被减了 3 次，现在最中心被算了几次？",
                options: [
                  "0 次（被减空了，要加回 1 次！）",
                  "正好 1 次，不用动了",
                  "还多算了 1 次，要再减 1 次",
                ],
                correctIndex: 0,
                feedbackCorrect: `太神啦！3 − 3 = 0，最中心被挖空了，所以最后一定要把三项都报的 ${abc} 人加回 1 次！`,
                feedbackWrong: "扳手指算算：加 3 次（+3），然后 3 块两两重叠各含一次中心（−1−1−1），3 − 3 = 0 次哦！",
              },
              sceneState: scene(2, "overlap"),
            },
            {
              tag: "加回中心",
              title: `减去三块两两重叠后剩 ${afterMinusPairs}，把挖空的中心 ${abc} 人加回来，共几人？`,
              narration: `三圈总人次 ${sum3} − ${ab} − ${ac} − ${bc} = ${afterMinusPairs}。把刚才被减空的中心 ${abc} 人加回 1 次，算一算至少报了一项的一共有多少人？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "减两两重叠后", value: `${afterMinusPairs}`, tone: "teal" },
                { label: "加回三项中心", value: `+${abc} 人` },
                { label: "至少报一项", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${afterMinusPairs} 加上被挖空的三项中心 ${abc} 人，一共多少人？`,
                total,
                " 人",
                `${afterMinusPairs} + ${abc} = ${total} 人！`,
              ),
              sceneState: scene(3, "overlap"),
            },
            {
              tag: "验证与回顾",
              title: "把 7 块互不重叠的小块加起来验算，分毫不差！",
              narration: `画布已亮出 7 块小区域的真实人数：只报一项（${onlyA}+${onlyB}+${onlyC}）+ 只报两项（${abOnly}+${acOnly}+${bcOnly}）+ 三项全报（${abc}）= ${total} 人！`,
              tipTitle: "三集合容斥口诀",
              tipBody: "三圆相加减两两，中心减空别遗忘；最后加回三重叠，奇加偶减永不忘！相关母题：排队与方阵（多维重叠）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "三圈之和", value: `${sum3}` },
                { label: "两两重叠和", value: `${sumPairs}` },
                { label: "至少报一项", value: `${total} 人`, tone: "coral" },
              ],
              sceneState: scene(4, "all"),
            },
          ]),
        };
      },
    },
    {
      id: "var-4",
      modeLabel: "拓展拔高 · 求最值 · 至少几人都会",
      bookPart: "B版",
      tier: "challenge",
      title: "全班 30 人，22 人会游泳、20 人会轮滑，至少几人都会？",
      subtitle: "这次题目没说谁和谁重叠，也没说几人不会，怎样才能让两项都会的人尽量少？",
      defaultParams: { total: 30 },
      paramDefs: [
        { key: "total", label: "全班总人数", min: 26, max: 34, step: 2, unit: "人" },
      ],
      build: (params) => {
        const total = params.total ?? 30;
        const swim = 22;
        const skate = 20;
        const empty = total - swim;
        const minBoth = skate - empty;

        const scene = (phase: number, annotation: string) => ({
          kind: "venn-set" as const,
          totalLabel: "全班同学",
          totalCount: total,
          leftLabel: "游泳",
          leftTotal: swim,
          rightLabel: "轮滑",
          rightTotal: skate,
          overlapCount: minBoth,
          neitherCount: 0,
          highlightZone: "all" as const,
          stickerRow: {
            stageMode: (phase === 0 ? "raw" : "stickers") as "raw" | "stickers",
            extremumLabel: "至少" as const,
            leftPlaced: phase >= 2 ? swim : 0,
            rightPlaced: phase >= 4 ? skate : phase >= 3 ? empty : 0,
            rightFrom: "right" as const,
            focus: (phase === 2
              ? "empty"
              : phase === 4
                ? "double"
                : "none") as "none" | "empty" | "double",
            hideEmptyCount: phase === 2,
            hideRightRemain: phase === 3,
            revealDouble: phase >= 4,
            revealBreakdown: phase >= 5,
          },
          annotation,
        });

        return {
          problemStatement: `二（2）班一共有 ${total} 名同学，其中会游泳的有 ${swim} 人，会轮滑的有 ${skate} 人。请问「至少」有多少名同学两项运动都会？`,
          formulas: [
            {
              id: "vov4-1",
              latex: `${total} - ${swim} = ${empty}\\text{（人手里还空着）}`,
              comment: "蓝贴纸发完后，还没拿到贴纸的同学",
            },
            {
              id: "vov4-2",
              latex: `${skate} - ${empty} = ${minBoth}\\text{（张只能叠着贴）}`,
              comment: "绿贴纸先补满空位，补不下的只能贴给已有蓝贴纸的同学",
            },
            {
              id: "vov4-3",
              latex: `${swim} + ${skate} - ${total} = ${minBoth}\\text{（人）}`,
              comment: "快捷算法：贴纸总数比全班人数多出来的，就是至少重叠的",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题找办法",
              title: `全班 ${total} 人，${swim} 人会游泳、${skate} 人会轮滑，怎么把每个人会哪项标清楚？`,
              narration: `前面几题都告诉了我们几人两项都会，这一题没说谁会哪一项，也没说有几人不会，只问「至少」有几人两项都会！眼前站着 ${total} 名同学，我们要用什么好办法，一眼就能看出「谁会游泳、谁会轮滑、谁两项都会」呢？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "全班人数", value: `${total} 人` },
                { label: "会游泳 / 会轮滑", value: `${swim} / ${skate} 人` },
                { label: "至少两项都会", value: "? 人", tone: "coral" },
              ],
              checkpoint: {
                question: "想把「会游泳」「会轮滑」清清楚楚标在这排同学身上，哪种办法最直观？",
                options: [
                  "会游泳发 1 张蓝贴纸，会轮滑发 1 张绿贴纸——同时有两张就是两项都会",
                  "只记住 22 和 20 两个数，不用管谁是谁",
                  "把不会游泳的同学请出教室不数了",
                ],
                correctIndex: 0,
                feedbackCorrect: "太会想啦！把「会一项运动」变成「领 1 张贴纸」：发完后谁手里同时有蓝、绿两张贴纸，就说明他两项都会！",
                feedbackWrong: "只看两个数字很难看出有没有重合哦；如果用两种颜色的小贴纸分别代表两项运动，贴在同学身上是不是一眼就清清楚楚？",
              },
              sceneState: scene(0, `全班 ${total} 名同学：会游泳 ${swim} 人、会轮滑 ${skate} 人，至少几人两项都会？`),
            },
            {
              tag: "变身贴纸猜想",
              title: `准备好 ${swim} 张蓝贴纸和 ${skate} 张绿贴纸，能发得每人最多 1 张吗？`,
              narration: `好办法就位！我们把会游泳的 ${swim} 人变成 ${swim} 张蓝贴纸，把会轮滑的 ${skate} 人变成 ${skate} 张绿贴纸。贴纸还没发，先猜一猜：全班 ${total} 名同学，能不能发得每个人最多只拿 1 张贴纸？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "全班人数", value: `${total} 人` },
                { label: "蓝贴纸 / 绿贴纸", value: `${swim} / ${skate} 张` },
                { label: "至少两张都有", value: "? 人", tone: "coral" },
              ],
              checkpoint: {
                question: "能不能让每个同学最多只拿 1 张贴纸？",
                options: ["能，每人最多 1 张", "不能，一定有人要拿 2 张", "说不准"],
                correctIndex: 1,
                feedbackCorrect: `猜对了！光是蓝贴纸就有 ${swim} 张，全班才 ${total} 人，再来 ${skate} 张绿贴纸，人不够分，一定有人要拿 2 张！`,
                feedbackWrong: `看看贴纸有多少：蓝贴纸 ${swim} 张、绿贴纸 ${skate} 张，全班只有 ${total} 人，够每人只拿 1 张吗？`,
              },
              sceneState: scene(1, `用贴纸来标记：${swim} 张蓝贴纸（游泳）和 ${skate} 张绿贴纸（轮滑）准备发啦`),
            },
            {
              tag: "想发法",
              title: "蓝贴纸从左边发完了，绿贴纸应该先发给谁？",
              narration: `${swim} 张蓝贴纸从左往右发，每人 1 张。右边还有一些同学手里空着。题目问「至少」几人两项都会，也就是要让拿到两张贴纸的人尽量少。绿贴纸应该先发给谁呢？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "蓝贴纸", value: `${swim} 张发完`, tone: "blue" },
                { label: "手里空着", value: "? 人" },
                { label: "至少两张都有", value: "? 人", tone: "coral" },
              ],
              checkpoint: {
                question: "想让拿到两张贴纸的人尽量少，绿贴纸应该先发给谁？",
                options: ["手里还空着的同学", "已经有蓝贴纸的同学", "随便发都一样"],
                correctIndex: 0,
                feedbackCorrect: "真会想！先发给空着的同学，他们只拿 1 张，不会变成两张都有。",
                feedbackWrong: "如果把绿贴纸贴给已经有蓝贴纸的同学，他立刻就两张都有了。想让两张都有的人少，应该先发给谁？",
              },
              sceneState: scene(2, `蓝贴纸从左边发完，浅蓝底色里的同学手里还空着`),
            },
            {
              tag: "先补空位",
              title: `空着的 ${empty} 人先拿到绿贴纸，绿贴纸还剩几张？`,
              narration: `全班 ${total} 人，拿了蓝贴纸的有 ${swim} 人，手里空着的有 ${total} − ${swim} = ${empty} 人。绿贴纸先从右边发给这 ${empty} 人，每人 1 张。算一算，${skate} 张绿贴纸还剩几张？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "手里空着", value: `${empty} 人 → 补满`, tone: "teal" },
                { label: "绿贴纸还剩", value: "? 张", tone: "blue" },
                { label: "至少两张都有", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${skate} 张绿贴纸发掉 ${empty} 张，还剩几张？`,
                minBoth,
                " 张",
                `${skate} − ${empty} = ${minBoth} 张，还剩 ${minBoth} 张绿贴纸没发出去。`,
              ),
              sceneState: scene(3, `空着的 ${empty} 人先拿到绿贴纸，现在人人手里都有贴纸了`),
            },
            {
              tag: "还能更少吗",
              title: `剩下的 ${minBoth} 张贴上去后有 ${minBoth} 人两项都会，能比 ${minBoth} 人更少吗？`,
              narration: `绿贴纸还剩 ${skate} − ${empty} = ${minBoth} 张，可是现在全班没有空着的同学了，这 ${minBoth} 张贴在已有蓝贴纸的同学身上，珊瑚色区域里有 ${minBoth} 人同时拿到了两张贴纸。停下来想一想：换一种发法，能让两项都会的人比 ${minBoth} 更少吗？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "手里空着", value: "0 人" },
                { label: "剩下的绿贴纸", value: `${minBoth} 张`, tone: "teal" },
                { label: "当前两张都有", value: `${minBoth} 人`, tone: "coral" },
              ],
              checkpoint: {
                question: `换一种发法，能让两项都会的人比 ${minBoth} 人更少吗？`,
                options: [
                  `不能，空位只有 ${empty} 个，剩下的 ${minBoth} 张怎么发都要叠着贴`,
                  "能，只要把绿贴纸分开一点发就行",
                  "能，有几个同学不发贴纸就行了",
                ],
                correctIndex: 0,
                feedbackCorrect: `太棒了！空位最多只有 ${empty} 个，已经全被用光了；要是有空位不补，反而会有更多绿贴纸叠着贴！`,
                feedbackWrong: `想一想：全班只有 ${empty} 个空位，就算全用来放绿贴纸，也只能放下 ${empty} 张，剩下的 ${minBoth} 张绿贴纸还能发给谁呢？`,
              },
              sceneState: scene(4, `剩下的 ${minBoth} 张绿贴纸叠在蓝贴纸上（珊瑚色区域），还能更少吗？`),
            },
            {
              tag: "验证与回顾",
              title: `至少有 ${minBoth} 人两项都会：能做到，也不可能更少`,
              narration: `能做到：像这样发，只有游泳的 ${swim - minBoth} 人 + 两项都会的 ${minBoth} 人 + 只有轮滑的 ${empty} 人 = ${total} 人，正好是全班。不可能更少：空着的同学只有 ${empty} 个，绿贴纸不管怎么发，至少有 ${minBoth} 张要叠着贴。还有一个快捷算法：${swim} + ${skate} = ${swim + skate} 张贴纸，比全班 ${total} 人多 ${minBoth} 张，多出来的一定是叠着贴的。`,
              tipTitle: "最少重叠口诀",
              tipBody: "先补空位，补不下的就是重叠；也可以两数相加减全班。相关母题：抽屉原理（最不利情况）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "只有游泳", value: `${swim - minBoth} 人`, tone: "blue" },
                { label: "只有轮滑", value: `${empty} 人`, tone: "teal" },
                { label: "至少两项都会", value: `${minBoth} 人`, tone: "coral" },
              ],
              sceneState: scene(5, `验算：${swim - minBoth} + ${minBoth} + ${empty} = ${total} 人`),
            },
          ]),
        };
      },
    },
    {
      id: "var-5",
      modeLabel: "拓展拔高 · 换问+求最值 · 至多几人都会",
      bookPart: "B版",
      tier: "challenge",
      title: "全班 30 人，22 人会游泳、20 人会轮滑，最多几人都会？",
      subtitle: "和上一题反过来：人数条件完全一样，这次要让两项都会的人尽量多！",
      defaultParams: { skate: 20 },
      paramDefs: [
        { key: "skate", label: "会轮滑的人数", min: 14, max: 20, step: 2, unit: "人" },
      ],
      build: (params) => {
        const total = 30;
        const swim = 22;
        const skate = params.skate ?? 20;
        const maxBoth = skate;
        const onlySwim = swim - skate;
        const neither = total - swim;

        const scene = (phase: number, annotation: string) => ({
          kind: "venn-set" as const,
          totalLabel: "全班同学",
          totalCount: total,
          leftLabel: "游泳",
          leftTotal: swim,
          rightLabel: "轮滑",
          rightTotal: skate,
          overlapCount: maxBoth,
          neitherCount: neither,
          highlightZone: "all" as const,
          stickerRow: {
            stageMode: (phase === 0 ? "raw" : "stickers") as "raw" | "stickers",
            extremumLabel: "最多" as const,
            leftPlaced: phase >= 1 ? swim : 0,
            rightPlaced: phase >= 2 ? skate : 0,
            rightFrom: "left" as const,
            focus: (phase === 2 || phase === 3 ? "double" : "none") as
              | "none"
              | "empty"
              | "double",
            revealDouble: phase >= 3,
            revealBreakdown: phase >= 4,
          },
          annotation,
        });

        return {
          problemStatement: `二（2）班一共有 ${total} 名同学，其中会游泳的有 ${swim} 人，会轮滑的有 ${skate} 人。请问「最多」有多少名同学两项运动都会？`,
          formulas: [
            {
              id: "vov5-1",
              latex: `\\text{两项都会} \\le \\text{绿贴纸} = ${skate}\\text{ 张}`,
              comment: "两项都会的同学，每人都要用掉 1 张绿贴纸",
            },
            {
              id: "vov5-2",
              latex: `${swim} - ${skate} = ${onlySwim}\\text{（人只会游泳）}`,
              comment: "蓝贴纸比绿贴纸多出来的，只能单独贴",
            },
            {
              id: "vov5-3",
              latex: `${total} - ${swim} = ${neither}\\text{（人两项都不会）}`,
              comment: "一张贴纸都没拿到的同学",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题猜想",
              title: `还是 ${total} 名同学，这次问「最多」几人两项都会，可能 ${total} 人都会吗？`,
              narration: `和上一题比，人数条件完全一样，只是把「至少」换成了「最多」！先别急着动手，直觉猜一猜：有没有可能全班 ${total} 人全都两项运动都会？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "全班人数", value: `${total} 人` },
                { label: "会游泳 / 会轮滑", value: `${swim} / ${skate} 人` },
                { label: "最多两项都会", value: "? 人", tone: "coral" },
              ],
              checkpoint: {
                question: `有可能全班 ${total} 人都两项都会吗？`,
                options: ["有可能", "不可能", "说不准"],
                correctIndex: 1,
                feedbackCorrect: `没错！会游泳的只有 ${swim} 人，不可能 ${total} 人都会。接下来我们再用「发贴纸」的办法，看看最多能叠出几人！`,
                feedbackWrong: `看条件：会游泳的只有 ${swim} 人，比全班 ${total} 人少，全班可能人人都两项都会吗？`,
              },
              sceneState: scene(0, `全班 ${total} 名同学：会游泳 ${swim} 人、会轮滑 ${skate} 人，最多几人两项都会？`),
            },
            {
              tag: "用贴纸想发法",
              title: "请出蓝、绿贴纸！蓝贴纸发完后，想让两张都有的人尽量多，绿贴纸该发给谁？",
              narration: `和上一题一样，我们用蓝贴纸代表会游泳、绿贴纸代表会轮滑。${swim} 张蓝贴纸先从左往右发完了。这次我们希望两张都有的人越多越好，绿贴纸应该发给谁？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "蓝贴纸", value: `${swim} 张发完`, tone: "blue" },
                { label: "绿贴纸", value: `${skate} 张待发`, tone: "teal" },
                { label: "最多两张都有", value: "? 人", tone: "coral" },
              ],
              checkpoint: {
                question: "想让两张都有的人尽量多，绿贴纸应该发给谁？",
                options: ["已经有蓝贴纸的同学", "手里空着的同学", "随便发都一样"],
                correctIndex: 0,
                feedbackCorrect: "对！每张绿贴纸都叠在蓝贴纸上，每发 1 张就多 1 个两张都有的同学。",
                feedbackWrong: "如果发给空着的同学，他只拿 1 张，两张都有的人就没变多。再想想？",
              },
              sceneState: scene(1, "用贴纸来标记：蓝贴纸从左边发完，绿贴纸还没发"),
            },
            {
              tag: "全部叠上",
              title: "绿贴纸全部叠在蓝贴纸上，现在两张都有的有几人？",
              narration: `绿贴纸也从左边开始发，每张都贴给已经拿着蓝贴纸的同学。看珊瑚色底色里的同学，数一数现在两张都有的有几人？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "绿贴纸", value: "全部叠着贴", tone: "teal" },
                { label: "最多两张都有", value: "? 人", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "绿贴纸全部叠在蓝贴纸上，两张都有的有几人？",
                maxBoth,
                " 人",
                `${skate} 张绿贴纸每张都叠在蓝贴纸上，就有 ${maxBoth} 人两张都有。`,
              ),
              sceneState: scene(2, "绿贴纸全部贴给已经拿着蓝贴纸的同学"),
            },
            {
              tag: "还能更多吗",
              title: `已经有 ${maxBoth} 人两张都有了，还能再多吗？`,
              narration: `两项都会的同学，每人身上都有 1 张绿贴纸。绿贴纸一共只有 ${skate} 张，已经全部发完了。还有办法让两张都有的人超过 ${maxBoth} 吗？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "绿贴纸还剩", value: "0 张" },
                { label: "两张都有", value: `${maxBoth} 人`, tone: "coral" },
              ],
              checkpoint: {
                question: `两张都有的人能超过 ${maxBoth} 人吗？`,
                options: ["不能，绿贴纸已经用完了", "能，再找几个同学", "能，把蓝贴纸换成绿贴纸"],
                correctIndex: 0,
                feedbackCorrect: `对！每个两张都有的同学都要用 1 张绿贴纸，绿贴纸只有 ${skate} 张，最多就是 ${maxBoth} 人。`,
                feedbackWrong: `会轮滑的只有 ${skate} 人，贴纸不能凭空多出来。两张都有的同学每人要用掉 1 张绿贴纸哦。`,
              },
              sceneState: scene(3, `绿贴纸只有 ${skate} 张，全部都叠着贴了`),
            },
            {
              tag: "验证与回顾",
              title: `最多有 ${maxBoth} 人两项都会：能做到，也不可能更多`,
              narration: `能做到：只会游泳的 ${onlySwim} 人 + 两项都会的 ${maxBoth} 人 + 两项都不会的 ${neither} 人 = ${total} 人。不可能更多：两项都会的人一定也会轮滑，会轮滑的只有 ${skate} 人。把这两题放在一起看：两项都会的人，最多 ${maxBoth} 人，最少要看贴纸比全班多出几张。`,
              tipTitle: "最多重叠口诀",
              tipBody: "求最多：少的那一堆全部叠上去，最多就是人数少的那一项。求最少：先补空位，补不下的才叠。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "只会游泳", value: `${onlySwim} 人`, tone: "blue" },
                { label: "两项都不会", value: `${neither} 人` },
                { label: "最多两项都会", value: `${maxBoth} 人`, tone: "coral" },
              ],
              sceneState: scene(4, `验算：${onlySwim} + ${maxBoth} + ${neither} = ${total} 人`),
            },
          ]),
        };
      },
    },
  ],
};
