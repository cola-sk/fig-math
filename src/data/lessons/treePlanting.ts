import type { MathLesson } from "../../types/lesson";
import { numberCheckpoint, teachingSteps } from "../teachingSteps";
import { EDITION_MAPPINGS } from "./editionCatalogMap";

export const treePlantingLesson: MathLesson = {
  id: "tree-planting",
  chapterId: "02-intervals",
  chapterTitle: "对应思维训练",
  grade: 2,
  gradeLabel: "二年级",
  weekLabel: "第 3 讲",
  title: "植树与间隔问题（点与段的秘密）",
  summary:
    "种树、锯木头、爬楼梯、敲钟，全都是「点」和「段」的故事！分清两端栽不栽，永远不错算加 1 还是减 1。",
  engine: "number-line",
  keywords: ["植树问题", "间隔数", "两端都栽", "环形植树", "锯木头", "间隔思维"],
  editionMappings: EDITION_MAPPINGS["tree-planting"],
  variants: [
    {
      id: "example",
      modeLabel: "基础母题 · 直线两端都栽",
      bookPart: "A版",
      tier: "base",
      title: "马路一侧种树（两端都栽）",
      subtitle: "一棵树对应一段路，最后还有一棵在终点站岗",
      defaultParams: { intervals: 5, gap: 4 },
      paramDefs: [
        { key: "intervals", label: "间隔段数", min: 3, max: 7, step: 1, unit: "段" },
        { key: "gap", label: "每段间距", min: 3, max: 8, step: 1, unit: "米" },
      ],
      build: (params) => {
        const intervals = params.intervals ?? 5;
        const gap = params.gap ?? 4;
        const totalLength = intervals * gap;
        const treesCount = intervals + 1;

        const makeTrees = (
          count: number,
          status: "active" | "highlight" = "active",
        ): Array<{
          id: string;
          posRatio: number;
          status: "active" | "ghost" | "highlight";
          label?: string;
        }> =>
          Array.from({ length: count }, (_, idx) => ({
            id: `t-${idx}`,
            posRatio: idx / intervals,
            status: idx === count - 1 && status === "highlight" ? "highlight" : "active",
            label: `第${idx + 1}棵`,
          }));

        return {
          problemStatement: `在一条长 ${totalLength} 米的小路一侧植树，每隔 ${gap} 米种一棵，并且路的起点和终点（两端）都要栽树。一共需要栽多少棵树？`,
          formulas: [
            {
              id: "tp-1",
              latex: `${totalLength} \\div ${gap} = ${intervals}\\text{ (段)}`,
              comment: "先求总路长可以分成几段间隔",
            },
            {
              id: "tp-2",
              latex: `${intervals} + 1 = ${treesCount}\\text{ (棵)}`,
              comment: "两端都栽时，棵数比段数多 1",
            },
          ],
          steps: teachingSteps([
            {
              tag: "审题画路",
              title: `一条 ${totalLength} 米的路，每隔 ${gap} 米分一段，先算有几段？`,
              narration: `很多同学看到 ${totalLength} ÷ ${gap} 就以为是答案了！先停一下：除法算出来的是「路被分成的段数（间隔数）」还是「树的棵数」？先算出有几段间隔！`,
              tipTitle: "植树第一步",
              tipBody: "不管两端栽不栽，第一步永远先算「总长 ÷ 间距 = 间隔数」！",
              activeFormulaIndices: [],
              liveStats: [
                { label: "小路总长", value: `${totalLength} 米` },
                { label: "每段间距", value: `${gap} 米` },
                { label: "间隔段数", value: "? 段", tone: "coral" },
                { label: "树的总数", value: "? 棵" },
              ],
              checkpoint: numberCheckpoint(
                `长 ${totalLength} 米的路，每隔 ${gap} 米分一段，一共分成几段间隔？`,
                intervals,
                " 段",
                `${totalLength} ÷ ${gap} = ${intervals} 段！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals,
                showIntervalArcs: false,
                trees: [
                  { id: "start", posRatio: 0, status: "highlight", label: "起点" },
                  { id: "end", posRatio: 1, status: "highlight", label: "终点" },
                ],
              },
            },
            {
              tag: "看段与树",
              title: `分成 ${intervals} 段后，用「一棵树牵着一段路」来对应！`,
              narration: `看图上这 ${intervals} 条彩色弧线就是 ${intervals} 段路！如果把每 1 棵树和它后面跟着的那 1 段路拉起手来，${intervals} 段路能配 ${intervals} 棵树，终点那头还需不需要种树？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段`, tone: "teal" },
                { label: "前面配对的树", value: `${intervals} 棵` },
                { label: "终点还站着", value: "? 棵", tone: "coral" },
              ],
              checkpoint: {
                question: `题目要求「起点和终点都要栽」，前面 ${intervals} 段各配了 1 棵树后，终点还要栽吗？`,
                options: [
                  "要，终点还要再栽 1 棵",
                  "不要，棵数和段数一样多",
                  "要少栽 1 棵才对",
                ],
                correctIndex: 0,
                feedbackCorrect: "答对了！最后一段路的终点还没有树，所以终点还要再站 1 棵树！",
                feedbackWrong: "看图最右边：最后一段路结束在终点处，题目说两端都要栽，终点不能空着哦！",
              },
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals,
                showIntervalArcs: true,
                trees: makeTrees(intervals, "active"),
              },
            },
            {
              tag: "发现多1",
              title: "呀！终点还有 1 棵孤单的树！一共要栽几棵？",
              narration: `因为题目说「起点和终点都要栽」，前面 ${intervals} 段各牵着 1 棵树，最后终点还多出 1 棵！算一算一共要栽多少棵树？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段`, tone: "teal" },
                { label: "两端都栽规律", value: "棵数 = 段数 + 1" },
                { label: "总棵数", value: "? 棵", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `共有 ${intervals} 段间隔，两端都要栽树，一共栽几棵树？`,
                treesCount,
                " 棵",
                `棵数 = 段数 + 1 = ${intervals} + 1 = ${treesCount} 棵！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals,
                showIntervalArcs: true,
                trees: makeTrees(treesCount, "highlight"),
              },
            },
            {
              tag: "比一比",
              title: "手掌模拟一下：5 根手指之间有几个缝隙？",
              narration: `伸出你的小手比一比：5 根手指就像 5 棵树，手指之间的缝隙只有 4 个！所以两端都有的时候，「点（棵数）」永远比「段（间隔数）」多 1 个！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段`, tone: "teal" },
                { label: "树的棵数", value: `${treesCount} 棵`, tone: "coral" },
                { label: "相差规律", value: "多 1 棵" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals,
                showIntervalArcs: true,
                trees: makeTrees(treesCount, "active"),
              },
            },
            {
              tag: "验证与回顾",
              title: "一棵棵数验证一遍，记牢植树口诀！",
              narration: `从起点第 1 棵数到终点第 ${treesCount} 棵，中间正好有 ${intervals} 段 ${gap} 米，${intervals} × ${gap} = ${totalLength} 米！`,
              tipTitle: "植树歌谣",
              tipBody: "两端都栽树，棵数 = 段数 + 1；一棵牵一段，终点多 1 棵！相关母题：排队问题（点与段的一一对应）。",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段`, tone: "teal" },
                { label: "总棵数", value: `${treesCount} 棵`, tone: "coral" },
                { label: "路长验算", value: `${totalLength} 米`, tone: "teal" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals,
                showIntervalArcs: true,
                trees: makeTrees(treesCount, "highlight"),
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-1",
      modeLabel: "经典变式 · 换形 · 环形植树",
      bookPart: "A版",
      tier: "standard",
      title: "圆形池塘边种树（封闭图形）",
      subtitle: "换形对比：把直路弯成一个圆，起点和终点合二为一了！",
      defaultParams: { intervals: 6, gap: 5 },
      paramDefs: [
        { key: "intervals", label: "间隔段数", min: 4, max: 8, step: 1, unit: "段" },
        { key: "gap", label: "每段间距", min: 4, max: 10, step: 1, unit: "米" },
      ],
      build: (params) => {
        const intervals = params.intervals ?? 6;
        const gap = params.gap ?? 5;
        const perimeter = intervals * gap;

        const circleTrees = Array.from({ length: intervals }, (_, idx) => ({
          id: `ct-${idx}`,
          posRatio: idx / intervals,
          status: (idx === 0 ? "highlight" : "active") as "highlight" | "active",
          label: `第${idx + 1}棵`,
        }));

        return {
          problemStatement: `一个圆形池塘的周长是 ${perimeter} 米，沿着池塘周围每隔 ${gap} 米栽 1 棵柳树。一共要栽多少棵柳树？`,
          formulas: [
            {
              id: "tpv1-1",
              latex: `${perimeter} \\div ${gap} = ${intervals}\\text{ (段)}`,
              comment: "先算一圈一共有几段间隔",
            },
            {
              id: "tpv1-2",
              latex: `\\text{棵数} = \\text{段数} = ${intervals}\\text{ (棵)}`,
              comment: "封闭圆圈首尾重合，棵数等于段数",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清圆圈",
              title: `池塘周长 ${perimeter} 米，每隔 ${gap} 米种 1 棵，先算有几段？`,
              narration: `和母题的直马路不同，这回把路弯成了一个封闭的圆形池塘！但第一步还是不变：先算周长 ${perimeter} 米里一共有多少段 ${gap} 米的间隔？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "池塘周长", value: `${perimeter} 米` },
                { label: "每段间距", value: `${gap} 米` },
                { label: "间隔段数", value: "? 段", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `周长 ${perimeter} 米每隔 ${gap} 米分一段，一共分成几段？`,
                intervals,
                " 段",
                `${perimeter} ÷ ${gap} = ${intervals} 段！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "circle",
                totalLength: perimeter,
                unitLabel: "米",
                intervals,
                hideCountSummary: true,
                trees: [
                  { id: "c0", posRatio: 0, status: "highlight", label: "起点=终点" },
                ],
              },
            },
            {
              tag: "首尾合体",
              title: "把直线弯成圆形，原本多出来的那棵树去哪了？",
              narration: `想象把一条直路弯成圆圈：直路起点和终点原来各有 1 棵树，弯过来以后两棵树重合成了同 1 棵！那么现在「棵数」和「段数」是什么关系？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段`, tone: "teal" },
                { label: "封闭规律", value: "? 关系", tone: "coral" },
              ],
              checkpoint: {
                question: "在封闭的圆形池塘周围栽树，棵数和间隔段数有什么关系？",
                options: ["棵数 = 段数 + 1", "棵数 = 段数", "棵数 = 段数 − 1"],
                correctIndex: 1,
                feedbackCorrect: "答对啦！因为首尾合在了一起，刚好一棵对应一段，不多也不少！",
                feedbackWrong: "直路的两端在圆圈里碰头变成同一个点，少了一棵孤单的端点树哦！",
              },
              sceneState: {
                kind: "number-line",
                layout: "circle",
                totalLength: perimeter,
                unitLabel: "米",
                intervals,
                hideCountSummary: true,
                trees: circleTrees.slice(0, 3),
              },
            },
            {
              tag: "一一对应",
              title: `数一数图上的柳树，一共要栽多少棵？`,
              narration: `一棵柳树后面跟着一段 ${gap} 米，转一圈正好首尾相连！既然有 ${intervals} 段，那一共需要栽多少棵柳树？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段`, tone: "teal" },
                { label: "柳树棵数", value: "? 棵", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `共有 ${intervals} 段间隔的封闭圆圈，一共栽几棵树？`,
                intervals,
                " 棵",
                `封闭图形棵数 = 段数 = ${intervals} 棵！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "circle",
                totalLength: perimeter,
                unitLabel: "米",
                intervals,
                hideCountSummary: true,
                trees: circleTrees,
              },
            },
            {
              tag: "对比三种",
              title: `同样 ${intervals} 段：直路两端栽 vs 只栽一端 vs 封闭圆圈`,
              narration: `记住这个神奇对照：两端都栽是「段数 + 1」；一端栽一端不栽和封闭圆圈一样，都是「棵数 = 段数」；只有两端都不栽才是「段数 − 1」！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段` },
                { label: "柳树棵数", value: `${intervals} 棵`, tone: "teal" },
                { label: "一一对应", value: "正好相等" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "circle",
                totalLength: perimeter,
                unitLabel: "米",
                intervals,
                hideCountSummary: false,
                trees: circleTrees,
              },
            },
            {
              tag: "验证与回顾",
              title: "转圈点树验算完毕，口诀记牢！",
              narration: `一圈 ${intervals} 棵柳树，每两棵之间 ${gap} 米，${intervals} × ${gap} = ${perimeter} 米，正好围池塘一圈！`,
              tipTitle: "环形植树口诀",
              tipBody: "圆形、正方形围一圈，起点终点连成片；一棵对应一段路，棵数段数正相等！",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段`, tone: "teal" },
                { label: "柳树棵数", value: `${intervals} 棵`, tone: "coral" },
                { label: "周长验算", value: `${perimeter} 米`, tone: "teal" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "circle",
                totalLength: perimeter,
                unitLabel: "米",
                intervals,
                hideCountSummary: false,
                trees: circleTrees,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-2",
      modeLabel: "拓展拔高 · 跨模型 · 锯木头",
      bookPart: "B版",
      tier: "challenge",
      title: "锯木头问题（相当于两端不栽）",
      subtitle: "跨模型迁移：把锯口看成树，木头两头不用锯就是「两端不栽」！",
      defaultParams: { pieces: 5, minutesPerCut: 3 },
      paramDefs: [
        { key: "pieces", label: "要锯成几段", min: 3, max: 7, step: 1, unit: "段" },
        { key: "minutesPerCut", label: "每锯 1 次用时", min: 2, max: 5, step: 1, unit: "分" },
      ],
      build: (params) => {
        const pieces = params.pieces ?? 5;
        const minutesPerCut = params.minutesPerCut ?? 3;
        const cuts = pieces - 1;
        const totalMinutes = cuts * minutesPerCut;

        const cutNodes = Array.from({ length: cuts }, (_, idx) => ({
          id: `cut-${idx}`,
          posRatio: (idx + 1) / pieces,
          label: `第${idx + 1}刀`,
          role: "cut" as const,
        }));

        return {
          problemStatement: `一根长木头，木工叔叔想把它锯成 ${pieces} 段。每锯开 1 处需要 ${minutesPerCut} 分钟，请问全部锯完一共需要多少分钟？`,
          formulas: [
            {
              id: "tpv2-1",
              latex: `${pieces} - 1 = ${cuts}\\text{ (次)}`,
              comment: "锯成几段只要锯「段数 − 1」刀",
            },
            {
              id: "tpv2-2",
              latex: `${cuts} \\times ${minutesPerCut} = ${totalMinutes}\\text{ (分)}`,
              comment: "次数 × 每次用时 = 总时间",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清木头",
              title: `想把木头锯成 ${pieces} 段，木头两头需要锯吗？`,
              narration: `这回换了生活场景——不种树了，改锯木头！但背后的道理一模一样：木头的左头和右头本来就是断的（不用锯），只有中间接缝处要下锯，就像「两端不栽树」！先猜一猜：锯成 ${pieces} 段需要锯几刀？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "目标段数", value: `${pieces} 段` },
                { label: "每锯1次用时", value: `${minutesPerCut} 分` },
                { label: "需要锯几次", value: "? 次", tone: "coral" },
                { label: "总共用时", value: "? 分" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength: pieces,
                hideLengthLabel: true,
                unitLabel: "段",
                woodLog: { pieces, isSplit: false },
              },
            },
            {
              tag: "找准锯口",
              title: `木头分裂成 ${pieces} 段了，数一数中间有几个锯口？`,
              narration: `咔嚓咔嚓！木头已经分成了 ${pieces} 段。因为两头不需要锯，锯口都在木段和木段之间的空隙里。算一算一共锯了多少次？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "目标段数", value: `${pieces} 段` },
                { label: "需要锯几次", value: "? 次", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `把 1 根木头锯成 ${pieces} 段，一共需要锯几次？`,
                cuts,
                " 次",
                `次数 = 段数 − 1 = ${pieces} − 1 = ${cuts} 次！千万别用 ${pieces} 去乘！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength: pieces,
                hideLengthLabel: true,
                unitLabel: "段",
                woodLog: { pieces, isSplit: true },
                queueNodes: cutNodes,
              },
            },
            {
              tag: "别算段数",
              title: `为什么要乘「${cuts} 次」而不是「${pieces} 段」？`,
              narration: `木工叔叔收工费、算时间，是按「下锯的次数」来算的！锯下第 ${cuts} 刀的时候，最后两段同时就分开了，不用再锯第 ${pieces} 刀！`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "目标段数", value: `${pieces} 段` },
                { label: "实际锯的次数", value: `${cuts} 次`, tone: "teal" },
                { label: "每次用时", value: `${minutesPerCut} 分` },
              ],
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength: pieces,
                hideLengthLabel: true,
                unitLabel: "段",
                woodLog: { pieces, isSplit: true },
                queueNodes: cutNodes,
              },
            },
            {
              tag: "求总时间",
              title: `共锯 ${cuts} 次，每次 ${minutesPerCut} 分钟，一共要几分钟？`,
              narration: `已经确定只锯 ${cuts} 次，每次需要 ${minutesPerCut} 分钟。算一算全部锯完需要多少分钟？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "锯的次数", value: `${cuts} 次`, tone: "teal" },
                { label: "每次用时", value: `${minutesPerCut} 分` },
                { label: "总共用时", value: "? 分", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `锯 ${cuts} 次，每次 ${minutesPerCut} 分钟，一共需要几分钟？`,
                totalMinutes,
                " 分",
                `${cuts} × ${minutesPerCut} = ${totalMinutes} 分钟！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength: pieces,
                hideLengthLabel: true,
                unitLabel: "段",
                woodLog: { pieces, isSplit: true },
                queueNodes: cutNodes,
              },
            },
            {
              tag: "验证与回顾",
              title: "从第 1 刀数到最后一刀，再也不用怕锯木头！",
              narration: `第 1 刀得 2 段，第 2 刀得 3 段……第 ${cuts} 刀刚好得 ${pieces} 段，用时 ${cuts} × ${minutesPerCut} = ${totalMinutes} 分钟！`,
              tipTitle: "锯木头 / 爬楼梯通用口诀",
              tipBody: "锯木头看刀数，刀数 = 段数 − 1；爬楼梯看层数，层数 = 终楼 − 起楼！相关母题：排队问题（之间几人减 1）。",
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "木头段数", value: `${pieces} 段` },
                { label: "下锯次数", value: `${cuts} 次`, tone: "teal" },
                { label: "总共用时", value: `${totalMinutes} 分钟`, tone: "coral" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength: pieces,
                hideLengthLabel: true,
                unitLabel: "段",
                woodLog: { pieces, isSplit: true },
                queueNodes: cutNodes,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-3",
      modeLabel: "经典变式 · 换问 · 一端栽与两端不栽",
      bookPart: "A版",
      tier: "standard",
      title: "两栋教学楼之间种树（两端都不栽 vs 只栽一端）",
      subtitle: "换条件对比：当两端被房子挡住不能种树时，棵数比段数多 1 还是少 1？",
      defaultParams: { intervals: 6, gap: 4 },
      paramDefs: [
        { key: "intervals", label: "间隔段数", min: 4, max: 7, step: 1, unit: "段" },
        { key: "gap", label: "每段间距", min: 3, max: 6, step: 1, unit: "米" },
      ],
      build: (params) => {
        const intervals = params.intervals ?? 6;
        const gap = params.gap ?? 4;
        const totalLength = intervals * gap;
        const noEndsTrees = intervals - 1;
        const oneEndTrees = intervals;

        const makeTrees = (showGhostEnds: boolean, oneEndOnly = false) =>
          Array.from({ length: intervals + 1 }, (_, idx) => {
            const isStart = idx === 0;
            const isEnd = idx === intervals;
            if (oneEndOnly) {
              return {
                id: `oe-${idx}`,
                posRatio: idx / intervals,
                status: (isEnd ? "ghost" : "active") as "ghost" | "active",
                label: isEnd ? "楼(不栽)" : `第${idx + 1}棵`,
              };
            }
            const isGhost = isStart || isEnd;
            return {
              id: `ne-${idx}`,
              posRatio: idx / intervals,
              status: (isGhost ? "ghost" : "active") as "ghost" | "active",
              label: isStart
                ? "教学楼A"
                : isEnd
                  ? "教学楼B"
                  : showGhostEnds
                    ? `第${idx}棵`
                    : "?",
            };
          });

        return {
          problemStatement: `两栋教学楼之间的小路长 ${totalLength} 米，每隔 ${gap} 米栽 1 棵树，因为两端紧挨着教学楼都不能栽树。一共能栽多少棵树？（想一想：如果只有一头有教学楼呢？）`,
          formulas: [
            {
              id: "tpv3-1",
              latex: `${totalLength} \\div ${gap} = ${intervals}\\text{ (段)}`,
              comment: "第一步永远不变：先求间隔段数",
            },
            {
              id: "tpv3-2",
              latex: `\\text{两端都不栽：}${intervals} - 1 = ${noEndsTrees}\\text{ (棵)}`,
              comment: "去掉起点和终点两棵，棵数 = 段数 − 1",
            },
            {
              id: "tpv3-3",
              latex: `\\text{只栽一端：棵数} = \\text{段数} = ${oneEndTrees}\\text{ (棵)}`,
              comment: "只去掉一端时，一棵树对应一段路，正好相等",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清变化",
              title: `和母题「两端都栽」比，今天两头被教学楼挡住了，树变多还是变少？`,
              narration: `母题里小路两头空荡荡的都能种树；这一题改了一个关键条件——两头紧挨着教学楼，都不能种树！第一步还是先算：${totalLength} 米每隔 ${gap} 米分成几段间隔？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "小路总长", value: `${totalLength} 米` },
                { label: "每段间距", value: `${gap} 米` },
                { label: "间隔段数", value: "? 段", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `长 ${totalLength} 米的小路，每隔 ${gap} 米分一段，一共分成几段间隔？`,
                intervals,
                " 段",
                `${totalLength} ÷ ${gap} = ${intervals} 段！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals,
                showIntervalArcs: false,
                annotation: "注意看两头红叉叉：两栋教学楼挡住了起点和终点！",
                trees: [
                  { id: "s", posRatio: 0, status: "ghost", label: "教学楼A" },
                  { id: "e", posRatio: 1, status: "ghost", label: "教学楼B" },
                ],
              },
            },
            {
              tag: "只栽一端对比",
              title: `先看「只挡住右头（一端栽一端不栽）」：${intervals} 段路栽几棵树？`,
              narration: `先拿掉右边的树！左头能栽、右头有楼不能栽，每 1 棵树后面正好牵着 1 段路，不多也不少！想一想，一端栽一端不栽时，棵数和段数是什么关系？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段`, tone: "teal" },
                { label: "只栽一端", value: "? 棵", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `共有 ${intervals} 段间隔，如果只栽左端、右端不栽，一共栽几棵树？`,
                oneEndTrees,
                " 棵",
                `一端栽一端不栽时，一棵树配一段路，棵数 = 段数 = ${oneEndTrees} 棵！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals,
                showIntervalArcs: true,
                annotation: "只栽一端：一棵树牵一段路，棵数 = 段数",
                trees: makeTrees(true, true),
              },
            },
            {
              tag: "两端都不栽",
              title: `现在左头也盖上教学楼，起点那棵也拔掉！还剩几棵树？`,
              narration: `刚才只栽一端有 ${oneEndTrees} 棵树，现在左端也紧挨教学楼不能栽，再少掉 1 棵！算一算两端都不栽时，一共能栽几棵树？`,
              activeFormulaIndices: [0, 2],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段`, tone: "teal" },
                { label: "两端都挡住", value: "比段数少 1" },
                { label: "两端不栽棵数", value: "? 棵", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `共有 ${intervals} 段间隔，两端都不栽树，一共能栽多少棵树？`,
                noEndsTrees,
                " 棵",
                `${intervals} − 1 = ${noEndsTrees} 棵！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals,
                showIntervalArcs: true,
                annotation: "两端都被教学楼挡住：两端都不栽，棵数 = 段数 − 1",
                trees: makeTrees(false),
              },
            },
            {
              tag: "三类大合照",
              title: `同样 ${intervals} 段路：两端栽 ${intervals + 1} 棵、一端栽 ${intervals} 棵、都不栽 ${noEndsTrees} 棵！`,
              narration: `把三种情况放在一起对比太清楚了：都是先算 ${intervals} 段间隔，每多一端能栽就多 1 棵，每少一端能栽就少 1 棵！`,
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "两端都栽", value: `${intervals + 1} 棵` },
                { label: "只栽一端", value: `${oneEndTrees} 棵`, tone: "blue" },
                { label: "两端不栽", value: `${noEndsTrees} 棵`, tone: "coral" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals,
                showIntervalArcs: true,
                annotation: `答案揭晓：两端都不栽共 ${noEndsTrees} 棵（只栽一端共 ${oneEndTrees} 棵）`,
                trees: makeTrees(true),
              },
            },
            {
              tag: "验证与回顾",
              title: "手掌不画两端：4 个指缝里只夹着 3 根手指！",
              narration: `验算一下：${noEndsTrees} 棵树把小路分成 ${noEndsTrees + 1} = ${intervals} 段，每段 ${gap} 米，${intervals} × ${gap} = ${totalLength} 米完全吻合！`,
              tipTitle: "植树三兄弟口诀",
              tipBody: "两端都栽段加 1，只栽一端等于段；两端不栽段减 1，先求段数是关键！相关母题：排队问题（之间几人）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "间隔段数", value: `${intervals} 段`, tone: "teal" },
                { label: "两端不栽", value: `${noEndsTrees} 棵`, tone: "coral" },
                { label: "路长验算", value: `${totalLength} 米`, tone: "teal" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals,
                showIntervalArcs: true,
                annotation: `验算通过：两端不栽共栽 ${noEndsTrees} 棵树`,
                trees: makeTrees(true),
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-4",
      modeLabel: "经典变式 · 跨模型 · 爬楼梯问题",
      bookPart: "A版",
      tier: "standard",
      title: "从 1 楼走到 3 楼用 20 秒，走到 6 楼要几秒？",
      subtitle: "跨模型迁移：1 楼不用爬！楼层数就像「树的棵数」，楼梯段才是「间隔数」",
      defaultParams: { secPerFloor: 10, targetFloor: 6 },
      paramDefs: [
        { key: "secPerFloor", label: "每层楼梯用时", min: 8, max: 15, step: 1, unit: "秒" },
        { key: "targetFloor", label: "目标楼层", min: 5, max: 8, step: 1, unit: "楼" },
      ],
      build: (params) => {
        const secPerFloor = params.secPerFloor ?? 10;
        const targetFloor = params.targetFloor ?? 6;
        const midFloor = 3;
        const midFlights = midFloor - 1;
        const midSeconds = midFlights * secPerFloor;
        const totalFlights = targetFloor - 1;
        const totalSeconds = totalFlights * secPerFloor;

        const floorNodes = Array.from({ length: targetFloor }, (_, idx) => {
          const floor = idx + 1;
          return {
            id: `fl-${floor}`,
            posRatio: idx / totalFlights,
            label: `${floor}楼`,
            role: (floor === 1 || floor === midFloor
              ? "target"
              : floor === targetFloor
                ? "overlap"
                : "normal") as "target" | "overlap" | "normal",
          };
        });

        return {
          problemStatement: `小明家住在 ${targetFloor} 楼。他从 1 楼走到 ${midFloor} 楼一共用了 ${midSeconds} 秒。如果每层楼梯的台阶数相同、速度不变，小明从 1 楼走到 ${targetFloor} 楼一共需要多少秒？`,
          formulas: [
            {
              id: "tpv4-1",
              latex: `${midFloor} - 1 = ${midFlights}\\text{ (段楼梯)},\\quad ${midSeconds} \\div ${midFlights} = ${secPerFloor}\\text{ (秒/段)}`,
              comment: "从 1 楼到 3 楼只走了 2 段楼梯，不是 3 段！",
            },
            {
              id: "tpv4-2",
              latex: `${targetFloor} - 1 = ${totalFlights}\\text{ (段楼梯)}`,
              comment: `从 1 楼走到 ${targetFloor} 楼一共要走 ${totalFlights} 段楼梯`,
            },
            {
              id: "tpv4-3",
              latex: `${totalFlights} \\times ${secPerFloor} = ${totalSeconds}\\text{ (秒)}`,
              comment: "楼梯段数 × 每段用时 = 总时间",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清楼与段",
              title: `从 1 楼走到 ${midFloor} 楼，一共爬了几段楼梯？是 ${midFloor} 段吗？`,
              narration: `这回把植树模型搬到「爬楼梯」里！楼层牌（1楼、2楼、3楼……）就像路边一棵棵树，而楼层之间的楼梯才是我们要走的「间隔段」！1 楼在地面上不用爬，从 1 楼走到 ${midFloor} 楼只爬了几段楼梯？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "起点 → 中途", value: `1楼 → ${midFloor}楼` },
                { label: "中途用时", value: `${midSeconds} 秒` },
                { label: "实际爬的段数", value: "? 段", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `从 1 楼走到 ${midFloor} 楼，一共走了几段楼梯？`,
                midFlights,
                " 段",
                `${midFloor} − 1 = ${midFlights} 段！1 楼就在一楼地面，从 1 楼到 2 楼是第 1 段，2 楼到 3 楼是第 2 段！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength: totalFlights,
                hideLengthLabel: true,
                unitLabel: "段",
                intervals: totalFlights,
                showIntervalArcs: false,
                annotation: `小明从 1 楼走到 ${midFloor} 楼用了 ${midSeconds} 秒，照这样走到 ${targetFloor} 楼要几秒？`,
                queueNodes: floorNodes,
              },
            },
            {
              tag: "求每段用时",
              title: `爬 ${midFlights} 段楼梯用了 ${midSeconds} 秒，爬 1 段楼梯需要几秒？`,
              narration: `躲开了“除以 ${midFloor}”的大陷阱！既然走了 ${midFlights} 段楼梯一共花掉 ${midSeconds} 秒，算一算走 1 段楼梯需要多少秒？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "已走楼梯", value: `${midFlights} 段`, tone: "teal" },
                { label: "用时", value: `${midSeconds} 秒` },
                { label: "每段楼梯用时", value: "? 秒", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${midFlights} 段楼梯用时 ${midSeconds} 秒，每段楼梯要几秒？`,
                secPerFloor,
                " 秒",
                `${midSeconds} ÷ ${midFlights} = ${secPerFloor} 秒！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength: totalFlights,
                hideLengthLabel: true,
                unitLabel: "段",
                intervals: totalFlights,
                showIntervalArcs: true,
                highlightGap: {
                  fromRatio: 0,
                  toRatio: midFlights / totalFlights,
                  label: `1楼→${midFloor}楼：${midFlights}段 = ${midSeconds}秒`,
                },
                annotation: `先算每段楼梯用时：${midSeconds} ÷ ${midFlights}`,
                queueNodes: floorNodes,
              },
            },
            {
              tag: "数总楼梯段",
              title: `从 1 楼走到 ${targetFloor} 楼，一共要爬几段楼梯？`,
              narration: `别再掉进同一个坑啦！从 1 楼出发一直走到 ${targetFloor} 楼，一共要经过几段楼梯间隔？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "每段用时", value: `${secPerFloor} 秒`, tone: "teal" },
                { label: `1楼→${targetFloor}楼`, value: "? 段楼梯", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `从 1 楼走到 ${targetFloor} 楼，一共要走几段楼梯？`,
                totalFlights,
                " 段",
                `${targetFloor} − 1 = ${totalFlights} 段楼梯！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength: totalFlights,
                hideLengthLabel: true,
                unitLabel: "段",
                intervals: totalFlights,
                showIntervalArcs: true,
                annotation: `点一点「逐段数一数间隔」，数清 1 楼到 ${targetFloor} 楼有几段！`,
                queueNodes: floorNodes,
              },
            },
            {
              tag: "算总时间",
              title: `一共 ${totalFlights} 段楼梯，每段 ${secPerFloor} 秒，总共需要几秒？`,
              narration: `每段楼梯需要 ${secPerFloor} 秒，从 1 楼到 ${targetFloor} 楼一共 ${totalFlights} 段，乘起来就是总用时！`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "总楼梯段数", value: `${totalFlights} 段`, tone: "teal" },
                { label: "每段用时", value: `${secPerFloor} 秒` },
                { label: "总共用时", value: "? 秒", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${totalFlights} 段楼梯，每段 ${secPerFloor} 秒，一共需要多少秒？`,
                totalSeconds,
                " 秒",
                `${totalFlights} × ${secPerFloor} = ${totalSeconds} 秒！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength: totalFlights,
                hideLengthLabel: true,
                unitLabel: "段",
                intervals: totalFlights,
                showIntervalArcs: true,
                highlightGap: {
                  fromRatio: 0,
                  toRatio: 1,
                  label: `共 ${totalFlights} 段 × ${secPerFloor} 秒 = ?`,
                },
                annotation: `总用时 = ${totalFlights} 段 × ${secPerFloor} 秒`,
                queueNodes: floorNodes,
              },
            },
            {
              tag: "验证与回顾",
              title: `一段一段累加验算：总用时 ${totalSeconds} 秒！`,
              narration: `1楼到2楼 ${secPerFloor} 秒，到3楼 ${secPerFloor * 2} 秒……一直到 ${targetFloor} 楼正好走了 ${totalFlights} 段，用时 ${totalSeconds} 秒！`,
              tipTitle: "爬楼梯避坑口诀",
              tipBody: "一楼地面不用爬，楼梯段数 = 终楼 − 起楼；算时间要按段数算，千万别拿楼层直接乘！相关母题：植树两端都栽（点比段多 1）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "每段楼梯", value: `${secPerFloor} 秒` },
                { label: "总楼梯段", value: `${totalFlights} 段`, tone: "teal" },
                { label: "总共用时", value: `${totalSeconds} 秒`, tone: "coral" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength: totalFlights,
                hideLengthLabel: true,
                unitLabel: "段",
                intervals: totalFlights,
                showIntervalArcs: true,
                highlightGap: {
                  fromRatio: 0,
                  toRatio: 1,
                  label: `验算通过：${totalFlights} 段 = ${totalSeconds} 秒`,
                },
                annotation: `验算完成：从 1 楼走到 ${targetFloor} 楼共需 ${totalSeconds} 秒`,
                queueNodes: floorNodes,
              },
            },
          ]),
        };
      },
    },
    {
      id: "var-5",
      modeLabel: "拓展拔高 · 跨模型 · 改间距几棵不用移",
      bookPart: "B版",
      tier: "challenge",
      title: "每隔 4 米改成每隔 6 米，有几棵树不用移？",
      subtitle: "跨模型进阶：找两条间距刻度「碰头」的位置，打通植树与公倍数！",
      defaultParams: { blocks: 2 },
      paramDefs: [
        { key: "blocks", label: "12米重合段数", min: 2, max: 3, step: 1, unit: "段" },
      ],
      build: (params) => {
        const blocks = params.blocks ?? 2;
        const totalLength = blocks * 12;
        const oldGap = 4;
        const newGap = 6;
        const commonGap = 12;
        const stayTrees = blocks + 1;
        const oldCount = totalLength / oldGap + 1;

        const makeOriginalTrees = () =>
          Array.from({ length: oldCount }, (_, idx) => {
            const pos = idx * oldGap;
            return {
              id: `orig-${pos}`,
              posRatio: pos / totalLength,
              status: "active" as const,
              label: oldCount <= 7 || pos % commonGap === 0 ? `${pos}米` : undefined,
            };
          });

        const makeCompareTrees = (highlightOnlyStay: boolean) =>
          Array.from({ length: oldCount }, (_, idx) => {
            const pos = idx * oldGap;
            const isStay = pos % commonGap === 0;
            return {
              id: `st-${pos}`,
              posRatio: pos / totalLength,
              status: (highlightOnlyStay
                ? isStay
                  ? "highlight"
                  : "ghost"
                : isStay
                  ? "highlight"
                  : "active") as "highlight" | "ghost" | "active",
              label: isStay || oldCount <= 7 ? `${pos}米` : undefined,
            };
          });

        return {
          problemStatement: `一条长 ${totalLength} 米的小路一侧，原来每隔 ${oldGap} 米栽 1 棵树（两端都栽）。现在要改成每隔 ${newGap} 米栽 1 棵树，起点（0 米处）那棵树不动。请问一共有多少棵树不需要移动？`,
          formulas: [
            {
              id: "tpv5-1",
              latex: `4\\text{ 的刻度：}0, 4, 8, 12, \\dots；\\quad 6\\text{ 的刻度：}0, 6, 12, \\dots`,
              comment: "4 米和 6 米第一次重新碰头在 12 米处",
            },
            {
              id: "tpv5-2",
              latex: `${totalLength} \\div ${commonGap} = ${blocks}\\text{ (段)}`,
              comment: `全长 ${totalLength} 米里一共有 ${blocks} 个 12 米重合间隔`,
            },
            {
              id: "tpv5-3",
              latex: `${blocks} + 1 = ${stayTrees}\\text{ (棵)}`,
              comment: "起点 0 米那棵也不用移（两端都算），所以要加 1",
            },
          ],
          steps: teachingSteps([
            {
              tag: "看清改间距",
              title: "哪些位置上的树可以原地不动、不用挖起来移走？",
              narration: `这是植树里的王牌拔高题！原来每隔 4 米有一棵树（0、4、8、12……米），现在要改成每隔 6 米一棵（0、6、12……米）。什么样的树能“原地不动”？就是新旧两个刻度正好「重合碰头」的地方！`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "小路总长", value: `${totalLength} 米` },
                { label: "原间距 / 新间距", value: "4米 → 6米" },
                { label: "不用移的树", value: "? 棵", tone: "coral" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals: totalLength / oldGap,
                showIntervalArcs: false,
                annotation: `小路长 ${totalLength} 米，原来每隔 ${oldGap} 米栽 1 棵树，现在要改成每隔 ${newGap} 米栽 1 棵`,
                trees: makeOriginalTrees(),
              },
            },
            {
              tag: "找第一次碰头",
              title: "从 0 米出发，4 米跳一次和 6 米跳一次，下一次在几米处碰头？",
              narration: `我们来跳格子比一比：4 米一跳落在 0、4、8、12……；6 米一跳落在 0、6、12……。除了起点 0 米，它们下一次在哪一米处正好碰头重合？`,
              activeFormulaIndices: [],
              liveStats: [
                { label: "原树位置", value: "0, 4, 8, 12..." },
                { label: "新树位置", value: "0, 6, 12..." },
                { label: "重合间隔", value: "? 米", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                "每 4 米和每 6 米两种间距，从 0 米出发后第一次再次碰头在几米处？",
                commonGap,
                " 米",
                "12 米！12 既是 4 的 3 倍，又是 6 的 2 倍，所以每隔 12 米就会重合一次！",
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals: blocks,
                showIntervalArcs: false,
                highlightGap: {
                  fromRatio: 0,
                  toRatio: commonGap / totalLength,
                  label: "第一次重合间隔 = ? 米",
                },
                annotation: "找 4 米和 6 米的公共碰头刻度",
                trees: makeCompareTrees(true),
              },
            },
            {
              tag: "算重合段数",
              title: `每隔 12 米重合 1 次，${totalLength} 米长的小路有几段「12 米」？`,
              narration: `找到了超级规律：不用移的树每隔 12 米就出现 1 棵！把 ${totalLength} 米按每 12 米分成一段，一共分成几段？`,
              activeFormulaIndices: [0],
              liveStats: [
                { label: "重合间距", value: "12 米", tone: "teal" },
                { label: "小路总长", value: `${totalLength} 米` },
                { label: "重合段数", value: "? 段", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `${totalLength} 米长的小路，每隔 12 米分一段，一共分成几段？`,
                blocks,
                " 段",
                `${totalLength} ÷ 12 = ${blocks} 段！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals: blocks,
                showIntervalArcs: true,
                annotation: `按新的「重合间距 12 米」重新分段：${totalLength} ÷ 12 = ${blocks} 段`,
                trees: makeCompareTrees(true),
              },
            },
            {
              tag: "别忘加起点",
              title: `分成 ${blocks} 段，加上起点 0 米那棵，一共几棵树不用移？`,
              narration: `回到两端都栽的老本领啦！起点 0 米处那棵树一直稳稳站着，终点 ${totalLength} 米也正好重合！所以 ${blocks} 段重合间隔对应多少棵不用移的树？`,
              activeFormulaIndices: [0, 1],
              liveStats: [
                { label: "重合段数", value: `${blocks} 段`, tone: "teal" },
                { label: "两端都算", value: "段数 + 1" },
                { label: "不用移的树", value: "? 棵", tone: "coral" },
              ],
              checkpoint: numberCheckpoint(
                `共有 ${blocks} 段 12 米，加上起点那棵树，一共几棵树不需要移动？`,
                stayTrees,
                " 棵",
                `${blocks} + 1 = ${stayTrees} 棵！千万别忘了起点 0 米那一棵哦！`,
              ),
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals: blocks,
                showIntervalArcs: true,
                annotation: "红色树苗就是原地不动的树，数一数一共几棵！",
                trees: makeCompareTrees(true),
              },
            },
            {
              tag: "验证与回顾",
              title: `逐棵核对坐标，全部吻合！共有 ${stayTrees} 棵树不用移！`,
              narration: `不用移的树正好站在 ${Array.from({ length: stayTrees }, (_, i) => `${i * 12}米`).join("、")}，一共 ${stayTrees} 棵！原来这就是高年级「最小公倍数 + 植树」的经典合体题！`,
              tipTitle: "改间距不移树口诀",
              tipBody: "先找新旧间距碰头点，总长除以碰头距；起点那棵不用移，段数加 1 得答案！相关母题：周期问题（双周期重逢）。",
              activeFormulaIndices: [0, 1, 2],
              liveStats: [
                { label: "碰头间距", value: "12 米" },
                { label: "重合段数", value: `${blocks} 段`, tone: "teal" },
                { label: "不用移棵数", value: `${stayTrees} 棵`, tone: "coral" },
              ],
              sceneState: {
                kind: "number-line",
                layout: "line",
                totalLength,
                unitLabel: "米",
                intervals: blocks,
                showIntervalArcs: true,
                annotation: `验算通过：共 ${stayTrees} 棵红色树苗原地不动！`,
                trees: makeCompareTrees(true),
              },
            },
          ]),
        };
      },
    },
  ],
};
